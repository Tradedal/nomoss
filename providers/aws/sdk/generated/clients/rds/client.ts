import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import {
  AccountAttributesMessage,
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
  CreateCustomDBEngineVersionFault,
  CreateCustomDBEngineVersionMessage,
  CreateDBCapacityReservationRequest,
  CreateDBCapacityReservationResponse,
  CreateDBClusterEndpointMessage,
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
  DeleteCustomDBEngineVersionMessage,
  DeleteDBClusterAutomatedBackupMessage,
  DeleteDBClusterAutomatedBackupResult,
  DeleteDBClusterEndpointMessage,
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
  DescribeCertificatesMessage,
  DescribeDBCapacityReservationsRequest,
  DescribeDBCapacityReservationsResponse,
  DescribeDBClusterAutomatedBackupsMessage,
  DescribeDBClusterBacktracksMessage,
  DescribeDBClusterEndpointsMessage,
  DescribeDBClusterParameterGroupsMessage,
  DescribeDBClusterParametersMessage,
  DescribeDBClusterSnapshotAttributesMessage,
  DescribeDBClusterSnapshotAttributesResult,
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
  InsufficientDBClusterCapacityFault,
  InsufficientDBInstanceCapacityFault,
  InsufficientStorageClusterCapacityFault,
  Integration1,
  IntegrationAlreadyExistsFault,
  IntegrationConflictOperationFault,
  IntegrationNotFoundFault,
  IntegrationQuotaExceededFault,
  InvalidBlueGreenDeploymentStateFault,
  InvalidCustomDBEngineVersionStateFault,
  InvalidDBCapacityReservationStateFault,
  InvalidDBClusterAutomatedBackupStateFault,
  InvalidDBClusterCapacityFault,
  InvalidDBClusterEndpointStateFault,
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
  ModifyDBCapacityReservationRequest,
  ModifyDBCapacityReservationResponse,
  ModifyDBClusterEndpointMessage,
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
  RestoreDBClusterToPointInTimeMessage,
  RestoreDBClusterToPointInTimeResult,
  RestoreDBInstanceFromDBSnapshotMessage,
  RestoreDBInstanceFromDBSnapshotResult,
  RestoreDBInstanceFromS3Message,
  RestoreDBInstanceFromS3Result,
  RestoreDBInstanceToPointInTimeMessage,
  RestoreDBInstanceToPointInTimeResult,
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

const rdsErrors = {
  DBClusterNotFoundFault: {
    name: "DBClusterNotFoundFault",
    code: "DBClusterNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBClusterNotFoundFault,
  },
  DBClusterRoleAlreadyExistsFault: {
    name: "DBClusterRoleAlreadyExistsFault",
    code: "DBClusterRoleAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBClusterRoleAlreadyExistsFault,
  },
  DBClusterRoleQuotaExceededFault: {
    name: "DBClusterRoleQuotaExceededFault",
    code: "DBClusterRoleQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBClusterRoleQuotaExceededFault,
  },
  InvalidDBClusterStateFault: {
    name: "InvalidDBClusterStateFault",
    code: "InvalidDBClusterStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBClusterStateFault,
  },
  DBInstanceNotFoundFault: {
    name: "DBInstanceNotFoundFault",
    code: "DBInstanceNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBInstanceNotFoundFault,
  },
  DBInstanceRoleAlreadyExistsFault: {
    name: "DBInstanceRoleAlreadyExistsFault",
    code: "DBInstanceRoleAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBInstanceRoleAlreadyExistsFault,
  },
  DBInstanceRoleQuotaExceededFault: {
    name: "DBInstanceRoleQuotaExceededFault",
    code: "DBInstanceRoleQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBInstanceRoleQuotaExceededFault,
  },
  InvalidDBInstanceStateFault: {
    name: "InvalidDBInstanceStateFault",
    code: "InvalidDBInstanceState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBInstanceStateFault,
  },
  SourceNotFoundFault: {
    name: "SourceNotFoundFault",
    code: "SourceNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: SourceNotFoundFault,
  },
  SubscriptionNotFoundFault: {
    name: "SubscriptionNotFoundFault",
    code: "SubscriptionNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: SubscriptionNotFoundFault,
  },
  BlueGreenDeploymentNotFoundFault: {
    name: "BlueGreenDeploymentNotFoundFault",
    code: "BlueGreenDeploymentNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: BlueGreenDeploymentNotFoundFault,
  },
  DBCapacityReservationNotFoundFault: {
    name: "DBCapacityReservationNotFoundFault",
    code: "DBCapacityReservationNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBCapacityReservationNotFoundFault,
  },
  DBProxyEndpointNotFoundFault: {
    name: "DBProxyEndpointNotFoundFault",
    code: "DBProxyEndpointNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBProxyEndpointNotFoundFault,
  },
  DBProxyNotFoundFault: {
    name: "DBProxyNotFoundFault",
    code: "DBProxyNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBProxyNotFoundFault,
  },
  DBProxyTargetGroupNotFoundFault: {
    name: "DBProxyTargetGroupNotFoundFault",
    code: "DBProxyTargetGroupNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBProxyTargetGroupNotFoundFault,
  },
  DBShardGroupNotFoundFault: {
    name: "DBShardGroupNotFoundFault",
    code: "DBShardGroupNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBShardGroupNotFoundFault,
  },
  DBSnapshotNotFoundFault: {
    name: "DBSnapshotNotFoundFault",
    code: "DBSnapshotNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBSnapshotNotFoundFault,
  },
  DBSnapshotTenantDatabaseNotFoundFault: {
    name: "DBSnapshotTenantDatabaseNotFoundFault",
    code: "DBSnapshotTenantDatabaseNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBSnapshotTenantDatabaseNotFoundFault,
  },
  IntegrationNotFoundFault: {
    name: "IntegrationNotFoundFault",
    code: "IntegrationNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: IntegrationNotFoundFault,
  },
  InvalidDBClusterEndpointStateFault: {
    name: "InvalidDBClusterEndpointStateFault",
    code: "InvalidDBClusterEndpointStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBClusterEndpointStateFault,
  },
  TenantDatabaseNotFoundFault: {
    name: "TenantDatabaseNotFoundFault",
    code: "TenantDatabaseNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: TenantDatabaseNotFoundFault,
  },
  ResourceNotFoundFault: {
    name: "ResourceNotFoundFault",
    code: "ResourceNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundFault,
  },
  AuthorizationAlreadyExistsFault: {
    name: "AuthorizationAlreadyExistsFault",
    code: "AuthorizationAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AuthorizationAlreadyExistsFault,
  },
  AuthorizationQuotaExceededFault: {
    name: "AuthorizationQuotaExceededFault",
    code: "AuthorizationQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AuthorizationQuotaExceededFault,
  },
  DBSecurityGroupNotFoundFault: {
    name: "DBSecurityGroupNotFoundFault",
    code: "DBSecurityGroupNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBSecurityGroupNotFoundFault,
  },
  InvalidDBSecurityGroupStateFault: {
    name: "InvalidDBSecurityGroupStateFault",
    code: "InvalidDBSecurityGroupState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBSecurityGroupStateFault,
  },
  InvalidDBCapacityReservationStateFault: {
    name: "InvalidDBCapacityReservationStateFault",
    code: "InvalidDBCapacityReservationState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBCapacityReservationStateFault,
  },
  ExportTaskNotFoundFault: {
    name: "ExportTaskNotFoundFault",
    code: "ExportTaskNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ExportTaskNotFoundFault,
  },
  InvalidExportTaskStateFault: {
    name: "InvalidExportTaskStateFault",
    code: "InvalidExportTaskStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExportTaskStateFault,
  },
  DBParameterGroupAlreadyExistsFault: {
    name: "DBParameterGroupAlreadyExistsFault",
    code: "DBParameterGroupAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBParameterGroupAlreadyExistsFault,
  },
  DBParameterGroupNotFoundFault: {
    name: "DBParameterGroupNotFoundFault",
    code: "DBParameterGroupNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBParameterGroupNotFoundFault,
  },
  DBParameterGroupQuotaExceededFault: {
    name: "DBParameterGroupQuotaExceededFault",
    code: "DBParameterGroupQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBParameterGroupQuotaExceededFault,
  },
  DBClusterSnapshotAlreadyExistsFault: {
    name: "DBClusterSnapshotAlreadyExistsFault",
    code: "DBClusterSnapshotAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBClusterSnapshotAlreadyExistsFault,
  },
  DBClusterSnapshotNotFoundFault: {
    name: "DBClusterSnapshotNotFoundFault",
    code: "DBClusterSnapshotNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBClusterSnapshotNotFoundFault,
  },
  InvalidDBClusterSnapshotStateFault: {
    name: "InvalidDBClusterSnapshotStateFault",
    code: "InvalidDBClusterSnapshotStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBClusterSnapshotStateFault,
  },
  KMSKeyNotAccessibleFault: {
    name: "KMSKeyNotAccessibleFault",
    code: "KMSKeyNotAccessibleFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KMSKeyNotAccessibleFault,
  },
  SnapshotQuotaExceededFault: {
    name: "SnapshotQuotaExceededFault",
    code: "SnapshotQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SnapshotQuotaExceededFault,
  },
  CustomAvailabilityZoneNotFoundFault: {
    name: "CustomAvailabilityZoneNotFoundFault",
    code: "CustomAvailabilityZoneNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: CustomAvailabilityZoneNotFoundFault,
  },
  DBSnapshotAlreadyExistsFault: {
    name: "DBSnapshotAlreadyExistsFault",
    code: "DBSnapshotAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSnapshotAlreadyExistsFault,
  },
  InvalidDBSnapshotStateFault: {
    name: "InvalidDBSnapshotStateFault",
    code: "InvalidDBSnapshotState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBSnapshotStateFault,
  },
  OptionGroupAlreadyExistsFault: {
    name: "OptionGroupAlreadyExistsFault",
    code: "OptionGroupAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OptionGroupAlreadyExistsFault,
  },
  OptionGroupNotFoundFault: {
    name: "OptionGroupNotFoundFault",
    code: "OptionGroupNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: OptionGroupNotFoundFault,
  },
  OptionGroupQuotaExceededFault: {
    name: "OptionGroupQuotaExceededFault",
    code: "OptionGroupQuotaExceededFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OptionGroupQuotaExceededFault,
  },
  BlueGreenDeploymentAlreadyExistsFault: {
    name: "BlueGreenDeploymentAlreadyExistsFault",
    code: "BlueGreenDeploymentAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BlueGreenDeploymentAlreadyExistsFault,
  },
  DBClusterParameterGroupNotFoundFault: {
    name: "DBClusterParameterGroupNotFoundFault",
    code: "DBClusterParameterGroupNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBClusterParameterGroupNotFoundFault,
  },
  DBClusterQuotaExceededFault: {
    name: "DBClusterQuotaExceededFault",
    code: "DBClusterQuotaExceededFault",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: DBClusterQuotaExceededFault,
  },
  InstanceQuotaExceededFault: {
    name: "InstanceQuotaExceededFault",
    code: "InstanceQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InstanceQuotaExceededFault,
  },
  SourceClusterNotSupportedFault: {
    name: "SourceClusterNotSupportedFault",
    code: "SourceClusterNotSupportedFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SourceClusterNotSupportedFault,
  },
  SourceDatabaseNotSupportedFault: {
    name: "SourceDatabaseNotSupportedFault",
    code: "SourceDatabaseNotSupportedFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SourceDatabaseNotSupportedFault,
  },
  StorageQuotaExceededFault: {
    name: "StorageQuotaExceededFault",
    code: "StorageQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StorageQuotaExceededFault,
  },
  CreateCustomDBEngineVersionFault: {
    name: "CreateCustomDBEngineVersionFault",
    code: "CreateCustomDBEngineVersionFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CreateCustomDBEngineVersionFault,
  },
  CustomDBEngineVersionAlreadyExistsFault: {
    name: "CustomDBEngineVersionAlreadyExistsFault",
    code: "CustomDBEngineVersionAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CustomDBEngineVersionAlreadyExistsFault,
  },
  CustomDBEngineVersionNotFoundFault: {
    name: "CustomDBEngineVersionNotFoundFault",
    code: "CustomDBEngineVersionNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: CustomDBEngineVersionNotFoundFault,
  },
  CustomDBEngineVersionQuotaExceededFault: {
    name: "CustomDBEngineVersionQuotaExceededFault",
    code: "CustomDBEngineVersionQuotaExceededFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CustomDBEngineVersionQuotaExceededFault,
  },
  Ec2ImagePropertiesNotSupportedFault: {
    name: "Ec2ImagePropertiesNotSupportedFault",
    code: "Ec2ImagePropertiesNotSupportedFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: Ec2ImagePropertiesNotSupportedFault,
  },
  InvalidCustomDBEngineVersionStateFault: {
    name: "InvalidCustomDBEngineVersionStateFault",
    code: "InvalidCustomDBEngineVersionStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidCustomDBEngineVersionStateFault,
  },
  DBCapacityReservationAlreadyExistsFault: {
    name: "DBCapacityReservationAlreadyExistsFault",
    code: "DBCapacityReservationAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBCapacityReservationAlreadyExistsFault,
  },
  DBCapacityReservationUnsupportedFault: {
    name: "DBCapacityReservationUnsupportedFault",
    code: "DBCapacityReservationUnsupported",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBCapacityReservationUnsupportedFault,
  },
  InsufficientDBInstanceCapacityFault: {
    name: "InsufficientDBInstanceCapacityFault",
    code: "InsufficientDBInstanceCapacity",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientDBInstanceCapacityFault,
  },
  DBClusterAlreadyExistsFault: {
    name: "DBClusterAlreadyExistsFault",
    code: "DBClusterAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBClusterAlreadyExistsFault,
  },
  DBSubnetGroupDoesNotCoverEnoughAZs: {
    name: "DBSubnetGroupDoesNotCoverEnoughAZs",
    code: "DBSubnetGroupDoesNotCoverEnoughAZs",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSubnetGroupDoesNotCoverEnoughAZs,
  },
  DBSubnetGroupNotFoundFault: {
    name: "DBSubnetGroupNotFoundFault",
    code: "DBSubnetGroupNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBSubnetGroupNotFoundFault,
  },
  DomainNotFoundFault: {
    name: "DomainNotFoundFault",
    code: "DomainNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DomainNotFoundFault,
  },
  GlobalClusterNotFoundFault: {
    name: "GlobalClusterNotFoundFault",
    code: "GlobalClusterNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: GlobalClusterNotFoundFault,
  },
  InsufficientStorageClusterCapacityFault: {
    name: "InsufficientStorageClusterCapacityFault",
    code: "InsufficientStorageClusterCapacity",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientStorageClusterCapacityFault,
  },
  InvalidDBSubnetGroupFault: {
    name: "InvalidDBSubnetGroupFault",
    code: "InvalidDBSubnetGroupFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBSubnetGroupFault,
  },
  InvalidDBSubnetGroupStateFault: {
    name: "InvalidDBSubnetGroupStateFault",
    code: "InvalidDBSubnetGroupStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBSubnetGroupStateFault,
  },
  InvalidGlobalClusterStateFault: {
    name: "InvalidGlobalClusterStateFault",
    code: "InvalidGlobalClusterStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidGlobalClusterStateFault,
  },
  InvalidSubnet: {
    name: "InvalidSubnet",
    code: "InvalidSubnet",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSubnet,
  },
  InvalidVPCNetworkStateFault: {
    name: "InvalidVPCNetworkStateFault",
    code: "InvalidVPCNetworkStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidVPCNetworkStateFault,
  },
  NetworkTypeNotSupported: {
    name: "NetworkTypeNotSupported",
    code: "NetworkTypeNotSupported",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NetworkTypeNotSupported,
  },
  StorageTypeNotSupportedFault: {
    name: "StorageTypeNotSupportedFault",
    code: "StorageTypeNotSupported",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StorageTypeNotSupportedFault,
  },
  VpcEncryptionControlViolationException: {
    name: "VpcEncryptionControlViolationException",
    code: "VpcEncryptionControlViolationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: VpcEncryptionControlViolationException,
  },
  DBClusterEndpointAlreadyExistsFault: {
    name: "DBClusterEndpointAlreadyExistsFault",
    code: "DBClusterEndpointAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBClusterEndpointAlreadyExistsFault,
  },
  DBClusterEndpointQuotaExceededFault: {
    name: "DBClusterEndpointQuotaExceededFault",
    code: "DBClusterEndpointQuotaExceededFault",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: DBClusterEndpointQuotaExceededFault,
  },
  AuthorizationNotFoundFault: {
    name: "AuthorizationNotFoundFault",
    code: "AuthorizationNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: AuthorizationNotFoundFault,
  },
  BackupPolicyNotFoundFault: {
    name: "BackupPolicyNotFoundFault",
    code: "BackupPolicyNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: BackupPolicyNotFoundFault,
  },
  CertificateNotFoundFault: {
    name: "CertificateNotFoundFault",
    code: "CertificateNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: CertificateNotFoundFault,
  },
  DBInstanceAlreadyExistsFault: {
    name: "DBInstanceAlreadyExistsFault",
    code: "DBInstanceAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBInstanceAlreadyExistsFault,
  },
  ProvisionedIopsNotAvailableInAZFault: {
    name: "ProvisionedIopsNotAvailableInAZFault",
    code: "ProvisionedIopsNotAvailableInAZFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ProvisionedIopsNotAvailableInAZFault,
  },
  TenantDatabaseQuotaExceededFault: {
    name: "TenantDatabaseQuotaExceededFault",
    code: "TenantDatabaseQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TenantDatabaseQuotaExceededFault,
  },
  DBSubnetGroupNotAllowedFault: {
    name: "DBSubnetGroupNotAllowedFault",
    code: "DBSubnetGroupNotAllowedFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSubnetGroupNotAllowedFault,
  },
  DBProxyAlreadyExistsFault: {
    name: "DBProxyAlreadyExistsFault",
    code: "DBProxyAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBProxyAlreadyExistsFault,
  },
  DBProxyQuotaExceededFault: {
    name: "DBProxyQuotaExceededFault",
    code: "DBProxyQuotaExceededFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBProxyQuotaExceededFault,
  },
  DBProxyEndpointAlreadyExistsFault: {
    name: "DBProxyEndpointAlreadyExistsFault",
    code: "DBProxyEndpointAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBProxyEndpointAlreadyExistsFault,
  },
  DBProxyEndpointQuotaExceededFault: {
    name: "DBProxyEndpointQuotaExceededFault",
    code: "DBProxyEndpointQuotaExceededFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBProxyEndpointQuotaExceededFault,
  },
  InvalidDBProxyStateFault: {
    name: "InvalidDBProxyStateFault",
    code: "InvalidDBProxyStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBProxyStateFault,
  },
  DBSecurityGroupAlreadyExistsFault: {
    name: "DBSecurityGroupAlreadyExistsFault",
    code: "DBSecurityGroupAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSecurityGroupAlreadyExistsFault,
  },
  DBSecurityGroupNotSupportedFault: {
    name: "DBSecurityGroupNotSupportedFault",
    code: "DBSecurityGroupNotSupported",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSecurityGroupNotSupportedFault,
  },
  DBSecurityGroupQuotaExceededFault: {
    name: "DBSecurityGroupQuotaExceededFault",
    code: "QuotaExceeded.DBSecurityGroup",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSecurityGroupQuotaExceededFault,
  },
  DBShardGroupAlreadyExistsFault: {
    name: "DBShardGroupAlreadyExistsFault",
    code: "DBShardGroupAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBShardGroupAlreadyExistsFault,
  },
  MaxDBShardGroupLimitReached: {
    name: "MaxDBShardGroupLimitReached",
    code: "MaxDBShardGroupLimitReached",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxDBShardGroupLimitReached,
  },
  UnsupportedDBEngineVersionFault: {
    name: "UnsupportedDBEngineVersionFault",
    code: "UnsupportedDBEngineVersion",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedDBEngineVersionFault,
  },
  DBSubnetGroupAlreadyExistsFault: {
    name: "DBSubnetGroupAlreadyExistsFault",
    code: "DBSubnetGroupAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSubnetGroupAlreadyExistsFault,
  },
  DBSubnetGroupQuotaExceededFault: {
    name: "DBSubnetGroupQuotaExceededFault",
    code: "DBSubnetGroupQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSubnetGroupQuotaExceededFault,
  },
  DBSubnetQuotaExceededFault: {
    name: "DBSubnetQuotaExceededFault",
    code: "DBSubnetQuotaExceededFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBSubnetQuotaExceededFault,
  },
  EventSubscriptionQuotaExceededFault: {
    name: "EventSubscriptionQuotaExceededFault",
    code: "EventSubscriptionQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EventSubscriptionQuotaExceededFault,
  },
  SNSInvalidTopicFault: {
    name: "SNSInvalidTopicFault",
    code: "SNSInvalidTopic",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SNSInvalidTopicFault,
  },
  SNSNoAuthorizationFault: {
    name: "SNSNoAuthorizationFault",
    code: "SNSNoAuthorization",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SNSNoAuthorizationFault,
  },
  SNSTopicArnNotFoundFault: {
    name: "SNSTopicArnNotFoundFault",
    code: "SNSTopicArnNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: SNSTopicArnNotFoundFault,
  },
  SubscriptionAlreadyExistFault: {
    name: "SubscriptionAlreadyExistFault",
    code: "SubscriptionAlreadyExist",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SubscriptionAlreadyExistFault,
  },
  SubscriptionCategoryNotFoundFault: {
    name: "SubscriptionCategoryNotFoundFault",
    code: "SubscriptionCategoryNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: SubscriptionCategoryNotFoundFault,
  },
  GlobalClusterAlreadyExistsFault: {
    name: "GlobalClusterAlreadyExistsFault",
    code: "GlobalClusterAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GlobalClusterAlreadyExistsFault,
  },
  GlobalClusterQuotaExceededFault: {
    name: "GlobalClusterQuotaExceededFault",
    code: "GlobalClusterQuotaExceededFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GlobalClusterQuotaExceededFault,
  },
  InvalidDBShardGroupStateFault: {
    name: "InvalidDBShardGroupStateFault",
    code: "InvalidDBShardGroupState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBShardGroupStateFault,
  },
  IntegrationAlreadyExistsFault: {
    name: "IntegrationAlreadyExistsFault",
    code: "IntegrationAlreadyExistsFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IntegrationAlreadyExistsFault,
  },
  IntegrationConflictOperationFault: {
    name: "IntegrationConflictOperationFault",
    code: "IntegrationConflictOperationFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IntegrationConflictOperationFault,
  },
  IntegrationQuotaExceededFault: {
    name: "IntegrationQuotaExceededFault",
    code: "IntegrationQuotaExceededFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IntegrationQuotaExceededFault,
  },
  TenantDatabaseAlreadyExistsFault: {
    name: "TenantDatabaseAlreadyExistsFault",
    code: "TenantDatabaseAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TenantDatabaseAlreadyExistsFault,
  },
  InvalidBlueGreenDeploymentStateFault: {
    name: "InvalidBlueGreenDeploymentStateFault",
    code: "InvalidBlueGreenDeploymentStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidBlueGreenDeploymentStateFault,
  },
  DBClusterAutomatedBackupQuotaExceededFault: {
    name: "DBClusterAutomatedBackupQuotaExceededFault",
    code: "DBClusterAutomatedBackupQuotaExceededFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBClusterAutomatedBackupQuotaExceededFault,
  },
  DBClusterAutomatedBackupNotFoundFault: {
    name: "DBClusterAutomatedBackupNotFoundFault",
    code: "DBClusterAutomatedBackupNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBClusterAutomatedBackupNotFoundFault,
  },
  InvalidDBClusterAutomatedBackupStateFault: {
    name: "InvalidDBClusterAutomatedBackupStateFault",
    code: "InvalidDBClusterAutomatedBackupStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBClusterAutomatedBackupStateFault,
  },
  DBClusterEndpointNotFoundFault: {
    name: "DBClusterEndpointNotFoundFault",
    code: "DBClusterEndpointNotFoundFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBClusterEndpointNotFoundFault,
  },
  InvalidDBParameterGroupStateFault: {
    name: "InvalidDBParameterGroupStateFault",
    code: "InvalidDBParameterGroupState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBParameterGroupStateFault,
  },
  DBInstanceAutomatedBackupQuotaExceededFault: {
    name: "DBInstanceAutomatedBackupQuotaExceededFault",
    code: "DBInstanceAutomatedBackupQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBInstanceAutomatedBackupQuotaExceededFault,
  },
  DBInstanceAutomatedBackupNotFoundFault: {
    name: "DBInstanceAutomatedBackupNotFoundFault",
    code: "DBInstanceAutomatedBackupNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBInstanceAutomatedBackupNotFoundFault,
  },
  InvalidDBInstanceAutomatedBackupStateFault: {
    name: "InvalidDBInstanceAutomatedBackupStateFault",
    code: "InvalidDBInstanceAutomatedBackupState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBInstanceAutomatedBackupStateFault,
  },
  InvalidDBProxyEndpointStateFault: {
    name: "InvalidDBProxyEndpointStateFault",
    code: "InvalidDBProxyEndpointStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBProxyEndpointStateFault,
  },
  InvalidDBSubnetStateFault: {
    name: "InvalidDBSubnetStateFault",
    code: "InvalidDBSubnetStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBSubnetStateFault,
  },
  InvalidEventSubscriptionStateFault: {
    name: "InvalidEventSubscriptionStateFault",
    code: "InvalidEventSubscriptionState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEventSubscriptionStateFault,
  },
  InvalidIntegrationStateFault: {
    name: "InvalidIntegrationStateFault",
    code: "InvalidIntegrationStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidIntegrationStateFault,
  },
  InvalidOptionGroupStateFault: {
    name: "InvalidOptionGroupStateFault",
    code: "InvalidOptionGroupStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidOptionGroupStateFault,
  },
  DBProxyTargetNotFoundFault: {
    name: "DBProxyTargetNotFoundFault",
    code: "DBProxyTargetNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBProxyTargetNotFoundFault,
  },
  DBClusterBacktrackNotFoundFault: {
    name: "DBClusterBacktrackNotFoundFault",
    code: "DBClusterBacktrackNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBClusterBacktrackNotFoundFault,
  },
  DBInstanceNotReadyFault: {
    name: "DBInstanceNotReadyFault",
    code: "DBInstanceNotReady",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBInstanceNotReadyFault,
  },
  ReservedDBInstanceNotFoundFault: {
    name: "ReservedDBInstanceNotFoundFault",
    code: "ReservedDBInstanceNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ReservedDBInstanceNotFoundFault,
  },
  ReservedDBInstancesOfferingNotFoundFault: {
    name: "ReservedDBInstancesOfferingNotFoundFault",
    code: "ReservedDBInstancesOfferingNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ReservedDBInstancesOfferingNotFoundFault,
  },
  InvalidResourceStateFault: {
    name: "InvalidResourceStateFault",
    code: "InvalidResourceStateFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidResourceStateFault,
  },
  DBLogFileNotFoundFault: {
    name: "DBLogFileNotFoundFault",
    code: "DBLogFileNotFoundFault",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBLogFileNotFoundFault,
  },
  InvalidDBClusterCapacityFault: {
    name: "InvalidDBClusterCapacityFault",
    code: "InvalidDBClusterCapacityFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDBClusterCapacityFault,
  },
  StorageTypeNotAvailableFault: {
    name: "StorageTypeNotAvailableFault",
    code: "StorageTypeNotAvailableFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StorageTypeNotAvailableFault,
  },
  SharedSnapshotQuotaExceededFault: {
    name: "SharedSnapshotQuotaExceededFault",
    code: "SharedSnapshotQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SharedSnapshotQuotaExceededFault,
  },
  DBUpgradeDependencyFailureFault: {
    name: "DBUpgradeDependencyFailureFault",
    code: "DBUpgradeDependencyFailure",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBUpgradeDependencyFailureFault,
  },
  SubnetAlreadyInUse: {
    name: "SubnetAlreadyInUse",
    code: "SubnetAlreadyInUse",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SubnetAlreadyInUse,
  },
  ReservedDBInstanceAlreadyExistsFault: {
    name: "ReservedDBInstanceAlreadyExistsFault",
    code: "ReservedDBInstanceAlreadyExists",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ReservedDBInstanceAlreadyExistsFault,
  },
  ReservedDBInstanceQuotaExceededFault: {
    name: "ReservedDBInstanceQuotaExceededFault",
    code: "ReservedDBInstanceQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReservedDBInstanceQuotaExceededFault,
  },
  DBProxyTargetAlreadyRegisteredFault: {
    name: "DBProxyTargetAlreadyRegisteredFault",
    code: "DBProxyTargetAlreadyRegisteredFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DBProxyTargetAlreadyRegisteredFault,
  },
  InsufficientAvailableIPsInSubnetFault: {
    name: "InsufficientAvailableIPsInSubnetFault",
    code: "InsufficientAvailableIPsInSubnetFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientAvailableIPsInSubnetFault,
  },
  DBClusterRoleNotFoundFault: {
    name: "DBClusterRoleNotFoundFault",
    code: "DBClusterRoleNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBClusterRoleNotFoundFault,
  },
  DBInstanceRoleNotFoundFault: {
    name: "DBInstanceRoleNotFoundFault",
    code: "DBInstanceRoleNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: DBInstanceRoleNotFoundFault,
  },
  InvalidS3BucketFault: {
    name: "InvalidS3BucketFault",
    code: "InvalidS3BucketFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidS3BucketFault,
  },
  InsufficientDBClusterCapacityFault: {
    name: "InsufficientDBClusterCapacityFault",
    code: "InsufficientDBClusterCapacityFault",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: InsufficientDBClusterCapacityFault,
  },
  InvalidRestoreFault: {
    name: "InvalidRestoreFault",
    code: "InvalidRestoreFault",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRestoreFault,
  },
  PointInTimeRestoreNotEnabledFault: {
    name: "PointInTimeRestoreNotEnabledFault",
    code: "PointInTimeRestoreNotEnabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PointInTimeRestoreNotEnabledFault,
  },
  ExportTaskAlreadyExistsFault: {
    name: "ExportTaskAlreadyExistsFault",
    code: "ExportTaskAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExportTaskAlreadyExistsFault,
  },
  IamRoleMissingPermissionsFault: {
    name: "IamRoleMissingPermissionsFault",
    code: "IamRoleMissingPermissions",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IamRoleMissingPermissionsFault,
  },
  IamRoleNotFoundFault: {
    name: "IamRoleNotFoundFault",
    code: "IamRoleNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: IamRoleNotFoundFault,
  },
  InvalidExportOnlyFault: {
    name: "InvalidExportOnlyFault",
    code: "InvalidExportOnly",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExportOnlyFault,
  },
  InvalidExportSourceStateFault: {
    name: "InvalidExportSourceStateFault",
    code: "InvalidExportSourceState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExportSourceStateFault,
  },
};

const addRoleToDBClusterOperation = {
  name: "AddRoleToDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: AddRoleToDBClusterMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterRoleAlreadyExistsFault,
    rdsErrors.DBClusterRoleQuotaExceededFault,
    rdsErrors.InvalidDBClusterStateFault,
  ],
} as const;

const addRoleToDBInstanceOperation = {
  name: "AddRoleToDBInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: AddRoleToDBInstanceMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBInstanceRoleAlreadyExistsFault,
    rdsErrors.DBInstanceRoleQuotaExceededFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const addSourceIdentifierToSubscriptionOperation = {
  name: "AddSourceIdentifierToSubscription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: AddSourceIdentifierToSubscriptionMessage,
  output: AddSourceIdentifierToSubscriptionResult,
  errors: [rdsErrors.SourceNotFoundFault, rdsErrors.SubscriptionNotFoundFault],
} as const;

const addTagsToResourceOperation = {
  name: "AddTagsToResource",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: AddTagsToResourceMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.BlueGreenDeploymentNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBProxyEndpointNotFoundFault,
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.DBProxyTargetGroupNotFoundFault,
    rdsErrors.DBShardGroupNotFoundFault,
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.DBSnapshotTenantDatabaseNotFoundFault,
    rdsErrors.IntegrationNotFoundFault,
    rdsErrors.InvalidDBClusterEndpointStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.TenantDatabaseNotFoundFault,
  ],
} as const;

const applyPendingMaintenanceActionOperation = {
  name: "ApplyPendingMaintenanceAction",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ApplyPendingMaintenanceActionMessage,
  output: ApplyPendingMaintenanceActionResult,
  errors: [
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.ResourceNotFoundFault,
  ],
} as const;

const authorizeDBSecurityGroupIngressOperation = {
  name: "AuthorizeDBSecurityGroupIngress",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: AuthorizeDBSecurityGroupIngressMessage,
  output: AuthorizeDBSecurityGroupIngressResult,
  errors: [
    rdsErrors.AuthorizationAlreadyExistsFault,
    rdsErrors.AuthorizationQuotaExceededFault,
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.InvalidDBSecurityGroupStateFault,
  ],
} as const;

const backtrackDBClusterOperation = {
  name: "BacktrackDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: BacktrackDBClusterMessage,
  output: DBClusterBacktrack1,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
  ],
} as const;

const cancelDBCapacityReservationOperation = {
  name: "CancelDBCapacityReservation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CancelDBCapacityReservationRequest,
  output: CancelDBCapacityReservationResponse,
  errors: [
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
  ],
} as const;

const cancelExportTaskOperation = {
  name: "CancelExportTask",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CancelExportTaskMessage,
  output: ExportTask1,
  errors: [
    rdsErrors.ExportTaskNotFoundFault,
    rdsErrors.InvalidExportTaskStateFault,
  ],
} as const;

const copyDBClusterParameterGroupOperation = {
  name: "CopyDBClusterParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CopyDBClusterParameterGroupMessage,
  output: CopyDBClusterParameterGroupResult,
  errors: [
    rdsErrors.DBParameterGroupAlreadyExistsFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBParameterGroupQuotaExceededFault,
  ],
} as const;

const copyDBClusterSnapshotOperation = {
  name: "CopyDBClusterSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CopyDBClusterSnapshotMessage,
  output: CopyDBClusterSnapshotResult,
  errors: [
    rdsErrors.DBClusterSnapshotAlreadyExistsFault,
    rdsErrors.DBClusterSnapshotNotFoundFault,
    rdsErrors.InvalidDBClusterSnapshotStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.SnapshotQuotaExceededFault,
  ],
} as const;

const copyDBParameterGroupOperation = {
  name: "CopyDBParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CopyDBParameterGroupMessage,
  output: CopyDBParameterGroupResult,
  errors: [
    rdsErrors.DBParameterGroupAlreadyExistsFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBParameterGroupQuotaExceededFault,
  ],
} as const;

const copyDBSnapshotOperation = {
  name: "CopyDBSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CopyDBSnapshotMessage,
  output: CopyDBSnapshotResult,
  errors: [
    rdsErrors.CustomAvailabilityZoneNotFoundFault,
    rdsErrors.DBSnapshotAlreadyExistsFault,
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.InvalidDBSnapshotStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.SnapshotQuotaExceededFault,
  ],
} as const;

const copyOptionGroupOperation = {
  name: "CopyOptionGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CopyOptionGroupMessage,
  output: CopyOptionGroupResult,
  errors: [
    rdsErrors.OptionGroupAlreadyExistsFault,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.OptionGroupQuotaExceededFault,
  ],
} as const;

const createBlueGreenDeploymentOperation = {
  name: "CreateBlueGreenDeployment",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateBlueGreenDeploymentRequest,
  output: CreateBlueGreenDeploymentResponse,
  errors: [
    rdsErrors.BlueGreenDeploymentAlreadyExistsFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterParameterGroupNotFoundFault,
    rdsErrors.DBClusterQuotaExceededFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.InstanceQuotaExceededFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.SourceClusterNotSupportedFault,
    rdsErrors.SourceDatabaseNotSupportedFault,
    rdsErrors.StorageQuotaExceededFault,
  ],
} as const;

const createCustomDBEngineVersionOperation = {
  name: "CreateCustomDBEngineVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateCustomDBEngineVersionMessage,
  output: DBEngineVersion1,
  errors: [
    rdsErrors.CreateCustomDBEngineVersionFault,
    rdsErrors.CustomDBEngineVersionAlreadyExistsFault,
    rdsErrors.CustomDBEngineVersionNotFoundFault,
    rdsErrors.CustomDBEngineVersionQuotaExceededFault,
    rdsErrors.Ec2ImagePropertiesNotSupportedFault,
    rdsErrors.InvalidCustomDBEngineVersionStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
  ],
} as const;

const createDBCapacityReservationOperation = {
  name: "CreateDBCapacityReservation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBCapacityReservationRequest,
  output: CreateDBCapacityReservationResponse,
  errors: [
    rdsErrors.DBCapacityReservationAlreadyExistsFault,
    rdsErrors.DBCapacityReservationUnsupportedFault,
    rdsErrors.InstanceQuotaExceededFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
  ],
} as const;

const createDBClusterOperation = {
  name: "CreateDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBClusterMessage,
  output: CreateDBClusterResult,
  errors: [
    rdsErrors.DBClusterAlreadyExistsFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterParameterGroupNotFoundFault,
    rdsErrors.DBClusterQuotaExceededFault,
    rdsErrors.DBClusterRoleQuotaExceededFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.GlobalClusterNotFoundFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InsufficientStorageClusterCapacityFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidDBSubnetGroupFault,
    rdsErrors.InvalidDBSubnetGroupStateFault,
    rdsErrors.InvalidGlobalClusterStateFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const createDBClusterEndpointOperation = {
  name: "CreateDBClusterEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBClusterEndpointMessage,
  output: DBClusterEndpoint1,
  errors: [
    rdsErrors.DBClusterEndpointAlreadyExistsFault,
    rdsErrors.DBClusterEndpointQuotaExceededFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const createDBClusterParameterGroupOperation = {
  name: "CreateDBClusterParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBClusterParameterGroupMessage,
  output: CreateDBClusterParameterGroupResult,
  errors: [
    rdsErrors.DBParameterGroupAlreadyExistsFault,
    rdsErrors.DBParameterGroupQuotaExceededFault,
  ],
} as const;

const createDBClusterSnapshotOperation = {
  name: "CreateDBClusterSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBClusterSnapshotMessage,
  output: CreateDBClusterSnapshotResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterSnapshotAlreadyExistsFault,
    rdsErrors.InvalidDBClusterSnapshotStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.SnapshotQuotaExceededFault,
  ],
} as const;

const createDBInstanceOperation = {
  name: "CreateDBInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBInstanceMessage,
  output: CreateDBInstanceResult,
  errors: [
    rdsErrors.AuthorizationNotFoundFault,
    rdsErrors.BackupPolicyNotFoundFault,
    rdsErrors.CertificateNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceAlreadyExistsFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InstanceQuotaExceededFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.ProvisionedIopsNotAvailableInAZFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.TenantDatabaseQuotaExceededFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const createDBInstanceReadReplicaOperation = {
  name: "CreateDBInstanceReadReplica",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBInstanceReadReplicaMessage,
  output: CreateDBInstanceReadReplicaResult,
  errors: [
    rdsErrors.CertificateNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceAlreadyExistsFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotAllowedFault,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InstanceQuotaExceededFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidDBSubnetGroupFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.ProvisionedIopsNotAvailableInAZFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.TenantDatabaseQuotaExceededFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const createDBParameterGroupOperation = {
  name: "CreateDBParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBParameterGroupMessage,
  output: CreateDBParameterGroupResult,
  errors: [
    rdsErrors.DBParameterGroupAlreadyExistsFault,
    rdsErrors.DBParameterGroupQuotaExceededFault,
  ],
} as const;

const createDBProxyOperation = {
  name: "CreateDBProxy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBProxyRequest,
  output: CreateDBProxyResponse,
  errors: [
    rdsErrors.DBProxyAlreadyExistsFault,
    rdsErrors.DBProxyQuotaExceededFault,
    rdsErrors.InvalidSubnet,
  ],
} as const;

const createDBProxyEndpointOperation = {
  name: "CreateDBProxyEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBProxyEndpointRequest,
  output: CreateDBProxyEndpointResponse,
  errors: [
    rdsErrors.DBProxyEndpointAlreadyExistsFault,
    rdsErrors.DBProxyEndpointQuotaExceededFault,
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.InvalidDBProxyStateFault,
    rdsErrors.InvalidSubnet,
  ],
} as const;

const createDBSecurityGroupOperation = {
  name: "CreateDBSecurityGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBSecurityGroupMessage,
  output: CreateDBSecurityGroupResult,
  errors: [
    rdsErrors.DBSecurityGroupAlreadyExistsFault,
    rdsErrors.DBSecurityGroupNotSupportedFault,
    rdsErrors.DBSecurityGroupQuotaExceededFault,
  ],
} as const;

const createDBShardGroupOperation = {
  name: "CreateDBShardGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBShardGroupMessage,
  output: DBShardGroup1,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBShardGroupAlreadyExistsFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.MaxDBShardGroupLimitReached,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.UnsupportedDBEngineVersionFault,
  ],
} as const;

const createDBSnapshotOperation = {
  name: "CreateDBSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBSnapshotMessage,
  output: CreateDBSnapshotResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBSnapshotAlreadyExistsFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.SnapshotQuotaExceededFault,
  ],
} as const;

const createDBSubnetGroupOperation = {
  name: "CreateDBSubnetGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateDBSubnetGroupMessage,
  output: CreateDBSubnetGroupResult,
  errors: [
    rdsErrors.DBSubnetGroupAlreadyExistsFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupQuotaExceededFault,
    rdsErrors.DBSubnetQuotaExceededFault,
    rdsErrors.InvalidSubnet,
  ],
} as const;

const createEventSubscriptionOperation = {
  name: "CreateEventSubscription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateEventSubscriptionMessage,
  output: CreateEventSubscriptionResult,
  errors: [
    rdsErrors.EventSubscriptionQuotaExceededFault,
    rdsErrors.SNSInvalidTopicFault,
    rdsErrors.SNSNoAuthorizationFault,
    rdsErrors.SNSTopicArnNotFoundFault,
    rdsErrors.SourceNotFoundFault,
    rdsErrors.SubscriptionAlreadyExistFault,
    rdsErrors.SubscriptionCategoryNotFoundFault,
  ],
} as const;

const createGlobalClusterOperation = {
  name: "CreateGlobalCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateGlobalClusterMessage,
  output: CreateGlobalClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.GlobalClusterAlreadyExistsFault,
    rdsErrors.GlobalClusterQuotaExceededFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBShardGroupStateFault,
    rdsErrors.ResourceNotFoundFault,
  ],
} as const;

const createIntegrationOperation = {
  name: "CreateIntegration",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateIntegrationMessage,
  output: Integration1,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.IntegrationAlreadyExistsFault,
    rdsErrors.IntegrationConflictOperationFault,
    rdsErrors.IntegrationQuotaExceededFault,
    rdsErrors.KMSKeyNotAccessibleFault,
  ],
} as const;

const createOptionGroupOperation = {
  name: "CreateOptionGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateOptionGroupMessage,
  output: CreateOptionGroupResult,
  errors: [
    rdsErrors.OptionGroupAlreadyExistsFault,
    rdsErrors.OptionGroupQuotaExceededFault,
  ],
} as const;

const createTenantDatabaseOperation = {
  name: "CreateTenantDatabase",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: CreateTenantDatabaseMessage,
  output: CreateTenantDatabaseResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.TenantDatabaseAlreadyExistsFault,
    rdsErrors.TenantDatabaseQuotaExceededFault,
  ],
} as const;

const deleteBlueGreenDeploymentOperation = {
  name: "DeleteBlueGreenDeployment",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteBlueGreenDeploymentRequest,
  output: DeleteBlueGreenDeploymentResponse,
  errors: [
    rdsErrors.BlueGreenDeploymentNotFoundFault,
    rdsErrors.InvalidBlueGreenDeploymentStateFault,
  ],
} as const;

const deleteCustomDBEngineVersionOperation = {
  name: "DeleteCustomDBEngineVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteCustomDBEngineVersionMessage,
  output: DBEngineVersion1,
  errors: [
    rdsErrors.CustomDBEngineVersionNotFoundFault,
    rdsErrors.InvalidCustomDBEngineVersionStateFault,
  ],
} as const;

const deleteDBClusterOperation = {
  name: "DeleteDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBClusterMessage,
  output: DeleteDBClusterResult,
  errors: [
    rdsErrors.DBClusterAutomatedBackupQuotaExceededFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterSnapshotAlreadyExistsFault,
    rdsErrors.InvalidDBClusterSnapshotStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidGlobalClusterStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.SnapshotQuotaExceededFault,
  ],
} as const;

const deleteDBClusterAutomatedBackupOperation = {
  name: "DeleteDBClusterAutomatedBackup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBClusterAutomatedBackupMessage,
  output: DeleteDBClusterAutomatedBackupResult,
  errors: [
    rdsErrors.DBClusterAutomatedBackupNotFoundFault,
    rdsErrors.InvalidDBClusterAutomatedBackupStateFault,
  ],
} as const;

const deleteDBClusterEndpointOperation = {
  name: "DeleteDBClusterEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBClusterEndpointMessage,
  output: DBClusterEndpoint1,
  errors: [
    rdsErrors.DBClusterEndpointNotFoundFault,
    rdsErrors.InvalidDBClusterEndpointStateFault,
    rdsErrors.InvalidDBClusterStateFault,
  ],
} as const;

const deleteDBClusterParameterGroupOperation = {
  name: "DeleteDBClusterParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBClusterParameterGroupMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.InvalidDBParameterGroupStateFault,
  ],
} as const;

const deleteDBClusterSnapshotOperation = {
  name: "DeleteDBClusterSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBClusterSnapshotMessage,
  output: DeleteDBClusterSnapshotResult,
  errors: [
    rdsErrors.DBClusterSnapshotNotFoundFault,
    rdsErrors.InvalidDBClusterSnapshotStateFault,
  ],
} as const;

const deleteDBInstanceOperation = {
  name: "DeleteDBInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBInstanceMessage,
  output: DeleteDBInstanceResult,
  errors: [
    rdsErrors.DBInstanceAutomatedBackupQuotaExceededFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBSnapshotAlreadyExistsFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.SnapshotQuotaExceededFault,
  ],
} as const;

const deleteDBInstanceAutomatedBackupOperation = {
  name: "DeleteDBInstanceAutomatedBackup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBInstanceAutomatedBackupMessage,
  output: DeleteDBInstanceAutomatedBackupResult,
  errors: [
    rdsErrors.DBInstanceAutomatedBackupNotFoundFault,
    rdsErrors.InvalidDBInstanceAutomatedBackupStateFault,
  ],
} as const;

const deleteDBParameterGroupOperation = {
  name: "DeleteDBParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBParameterGroupMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.InvalidDBParameterGroupStateFault,
  ],
} as const;

const deleteDBProxyOperation = {
  name: "DeleteDBProxy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBProxyRequest,
  output: DeleteDBProxyResponse,
  errors: [rdsErrors.DBProxyNotFoundFault, rdsErrors.InvalidDBProxyStateFault],
} as const;

const deleteDBProxyEndpointOperation = {
  name: "DeleteDBProxyEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBProxyEndpointRequest,
  output: DeleteDBProxyEndpointResponse,
  errors: [
    rdsErrors.DBProxyEndpointNotFoundFault,
    rdsErrors.InvalidDBProxyEndpointStateFault,
  ],
} as const;

const deleteDBSecurityGroupOperation = {
  name: "DeleteDBSecurityGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBSecurityGroupMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.InvalidDBSecurityGroupStateFault,
  ],
} as const;

const deleteDBShardGroupOperation = {
  name: "DeleteDBShardGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBShardGroupMessage,
  output: DBShardGroup1,
  errors: [
    rdsErrors.DBShardGroupNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBShardGroupStateFault,
  ],
} as const;

const deleteDBSnapshotOperation = {
  name: "DeleteDBSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBSnapshotMessage,
  output: DeleteDBSnapshotResult,
  errors: [
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.InvalidDBSnapshotStateFault,
  ],
} as const;

const deleteDBSubnetGroupOperation = {
  name: "DeleteDBSubnetGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteDBSubnetGroupMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.InvalidDBSubnetGroupStateFault,
    rdsErrors.InvalidDBSubnetStateFault,
  ],
} as const;

const deleteEventSubscriptionOperation = {
  name: "DeleteEventSubscription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteEventSubscriptionMessage,
  output: DeleteEventSubscriptionResult,
  errors: [
    rdsErrors.InvalidEventSubscriptionStateFault,
    rdsErrors.SubscriptionNotFoundFault,
  ],
} as const;

const deleteGlobalClusterOperation = {
  name: "DeleteGlobalCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteGlobalClusterMessage,
  output: DeleteGlobalClusterResult,
  errors: [
    rdsErrors.GlobalClusterNotFoundFault,
    rdsErrors.InvalidGlobalClusterStateFault,
  ],
} as const;

const deleteIntegrationOperation = {
  name: "DeleteIntegration",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteIntegrationMessage,
  output: Integration1,
  errors: [
    rdsErrors.IntegrationConflictOperationFault,
    rdsErrors.IntegrationNotFoundFault,
    rdsErrors.InvalidIntegrationStateFault,
  ],
} as const;

const deleteOptionGroupOperation = {
  name: "DeleteOptionGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteOptionGroupMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.InvalidOptionGroupStateFault,
    rdsErrors.OptionGroupNotFoundFault,
  ],
} as const;

const deleteTenantDatabaseOperation = {
  name: "DeleteTenantDatabase",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeleteTenantDatabaseMessage,
  output: DeleteTenantDatabaseResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBSnapshotAlreadyExistsFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.TenantDatabaseNotFoundFault,
  ],
} as const;

const deregisterDBProxyTargetsOperation = {
  name: "DeregisterDBProxyTargets",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DeregisterDBProxyTargetsRequest,
  output: DeregisterDBProxyTargetsResponse,
  errors: [
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.DBProxyTargetGroupNotFoundFault,
    rdsErrors.DBProxyTargetNotFoundFault,
    rdsErrors.InvalidDBProxyStateFault,
  ],
} as const;

const describeAccountAttributesOperation = {
  name: "DescribeAccountAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DescribeAccountAttributesMessage,
  output: AccountAttributesMessage,
  errors: [],
} as const;

const describeBlueGreenDeploymentsOperation = {
  name: "DescribeBlueGreenDeployments",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "BlueGreenDeployments",
    pageSize: "MaxRecords",
  },
  input: DescribeBlueGreenDeploymentsRequest,
  output: DescribeBlueGreenDeploymentsResponse,
  errors: [rdsErrors.BlueGreenDeploymentNotFoundFault],
} as const;

const describeCertificatesOperation = {
  name: "DescribeCertificates",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Certificates",
    pageSize: "MaxRecords",
  },
  input: DescribeCertificatesMessage,
  output: CertificateMessage,
  errors: [rdsErrors.CertificateNotFoundFault],
} as const;

const describeDBCapacityReservationsOperation = {
  name: "DescribeDBCapacityReservations",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBCapacityReservations",
    pageSize: "MaxRecords",
  },
  input: DescribeDBCapacityReservationsRequest,
  output: DescribeDBCapacityReservationsResponse,
  errors: [rdsErrors.DBCapacityReservationNotFoundFault],
} as const;

const describeDBClusterAutomatedBackupsOperation = {
  name: "DescribeDBClusterAutomatedBackups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBClusterAutomatedBackups",
    pageSize: "MaxRecords",
  },
  input: DescribeDBClusterAutomatedBackupsMessage,
  output: DBClusterAutomatedBackupMessage,
  errors: [rdsErrors.DBClusterAutomatedBackupNotFoundFault],
} as const;

const describeDBClusterBacktracksOperation = {
  name: "DescribeDBClusterBacktracks",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBClusterBacktracks",
    pageSize: "MaxRecords",
  },
  input: DescribeDBClusterBacktracksMessage,
  output: DBClusterBacktrackMessage,
  errors: [
    rdsErrors.DBClusterBacktrackNotFoundFault,
    rdsErrors.DBClusterNotFoundFault,
  ],
} as const;

const describeDBClusterEndpointsOperation = {
  name: "DescribeDBClusterEndpoints",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBClusterEndpoints",
    pageSize: "MaxRecords",
  },
  input: DescribeDBClusterEndpointsMessage,
  output: DBClusterEndpointMessage,
  errors: [rdsErrors.DBClusterNotFoundFault],
} as const;

const describeDBClusterParameterGroupsOperation = {
  name: "DescribeDBClusterParameterGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBClusterParameterGroups",
    pageSize: "MaxRecords",
  },
  input: DescribeDBClusterParameterGroupsMessage,
  output: DBClusterParameterGroupsMessage,
  errors: [rdsErrors.DBParameterGroupNotFoundFault],
} as const;

const describeDBClusterParametersOperation = {
  name: "DescribeDBClusterParameters",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Parameters",
    pageSize: "MaxRecords",
  },
  input: DescribeDBClusterParametersMessage,
  output: DBClusterParameterGroupDetails,
  errors: [rdsErrors.DBParameterGroupNotFoundFault],
} as const;

const describeDBClusterSnapshotAttributesOperation = {
  name: "DescribeDBClusterSnapshotAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DescribeDBClusterSnapshotAttributesMessage,
  output: DescribeDBClusterSnapshotAttributesResult,
  errors: [rdsErrors.DBClusterSnapshotNotFoundFault],
} as const;

const describeDBClusterSnapshotsOperation = {
  name: "DescribeDBClusterSnapshots",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBClusterSnapshots",
    pageSize: "MaxRecords",
  },
  input: DescribeDBClusterSnapshotsMessage,
  output: DBClusterSnapshotMessage,
  errors: [rdsErrors.DBClusterSnapshotNotFoundFault],
} as const;

const describeDBClustersOperation = {
  name: "DescribeDBClusters",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBClusters",
    pageSize: "MaxRecords",
  },
  input: DescribeDBClustersMessage,
  output: DBClusterMessage,
  errors: [rdsErrors.DBClusterNotFoundFault],
} as const;

const describeDBEngineVersionsOperation = {
  name: "DescribeDBEngineVersions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBEngineVersions",
    pageSize: "MaxRecords",
  },
  input: DescribeDBEngineVersionsMessage,
  output: DBEngineVersionMessage,
  errors: [],
} as const;

const describeDBInstanceAutomatedBackupsOperation = {
  name: "DescribeDBInstanceAutomatedBackups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBInstanceAutomatedBackups",
    pageSize: "MaxRecords",
  },
  input: DescribeDBInstanceAutomatedBackupsMessage,
  output: DBInstanceAutomatedBackupMessage,
  errors: [rdsErrors.DBInstanceAutomatedBackupNotFoundFault],
} as const;

const describeDBInstancesOperation = {
  name: "DescribeDBInstances",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBInstances",
    pageSize: "MaxRecords",
  },
  input: DescribeDBInstancesMessage,
  output: DBInstanceMessage,
  errors: [rdsErrors.DBInstanceNotFoundFault],
} as const;

const describeDBLogFilesOperation = {
  name: "DescribeDBLogFiles",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DescribeDBLogFiles",
    pageSize: "MaxRecords",
  },
  input: DescribeDBLogFilesMessage,
  output: DescribeDBLogFilesResponse,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBInstanceNotReadyFault,
  ],
} as const;

const describeDBMajorEngineVersionsOperation = {
  name: "DescribeDBMajorEngineVersions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBMajorEngineVersions",
    pageSize: "MaxRecords",
  },
  input: DescribeDBMajorEngineVersionsRequest,
  output: DescribeDBMajorEngineVersionsResponse,
  errors: [],
} as const;

const describeDBParameterGroupsOperation = {
  name: "DescribeDBParameterGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBParameterGroups",
    pageSize: "MaxRecords",
  },
  input: DescribeDBParameterGroupsMessage,
  output: DBParameterGroupsMessage,
  errors: [rdsErrors.DBParameterGroupNotFoundFault],
} as const;

const describeDBParametersOperation = {
  name: "DescribeDBParameters",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Parameters",
    pageSize: "MaxRecords",
  },
  input: DescribeDBParametersMessage,
  output: DBParameterGroupDetails,
  errors: [rdsErrors.DBParameterGroupNotFoundFault],
} as const;

const describeDBProxiesOperation = {
  name: "DescribeDBProxies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBProxies",
    pageSize: "MaxRecords",
  },
  input: DescribeDBProxiesRequest,
  output: DescribeDBProxiesResponse,
  errors: [rdsErrors.DBProxyNotFoundFault],
} as const;

const describeDBProxyEndpointsOperation = {
  name: "DescribeDBProxyEndpoints",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBProxyEndpoints",
    pageSize: "MaxRecords",
  },
  input: DescribeDBProxyEndpointsRequest,
  output: DescribeDBProxyEndpointsResponse,
  errors: [
    rdsErrors.DBProxyEndpointNotFoundFault,
    rdsErrors.DBProxyNotFoundFault,
  ],
} as const;

const describeDBProxyTargetGroupsOperation = {
  name: "DescribeDBProxyTargetGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "TargetGroups",
    pageSize: "MaxRecords",
  },
  input: DescribeDBProxyTargetGroupsRequest,
  output: DescribeDBProxyTargetGroupsResponse,
  errors: [
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.DBProxyTargetGroupNotFoundFault,
    rdsErrors.InvalidDBProxyStateFault,
  ],
} as const;

const describeDBProxyTargetsOperation = {
  name: "DescribeDBProxyTargets",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Targets",
    pageSize: "MaxRecords",
  },
  input: DescribeDBProxyTargetsRequest,
  output: DescribeDBProxyTargetsResponse,
  errors: [
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.DBProxyTargetGroupNotFoundFault,
    rdsErrors.DBProxyTargetNotFoundFault,
    rdsErrors.InvalidDBProxyStateFault,
  ],
} as const;

const describeDBRecommendationsOperation = {
  name: "DescribeDBRecommendations",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBRecommendations",
    pageSize: "MaxRecords",
  },
  input: DescribeDBRecommendationsMessage,
  output: DBRecommendationsMessage,
  errors: [],
} as const;

const describeDBSecurityGroupsOperation = {
  name: "DescribeDBSecurityGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBSecurityGroups",
    pageSize: "MaxRecords",
  },
  input: DescribeDBSecurityGroupsMessage,
  output: DBSecurityGroupMessage,
  errors: [rdsErrors.DBSecurityGroupNotFoundFault],
} as const;

const describeDBShardGroupsOperation = {
  name: "DescribeDBShardGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DescribeDBShardGroupsMessage,
  output: DescribeDBShardGroupsResponse,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBShardGroupNotFoundFault,
  ],
} as const;

const describeDBSnapshotAttributesOperation = {
  name: "DescribeDBSnapshotAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DescribeDBSnapshotAttributesMessage,
  output: DescribeDBSnapshotAttributesResult,
  errors: [rdsErrors.DBSnapshotNotFoundFault],
} as const;

const describeDBSnapshotTenantDatabasesOperation = {
  name: "DescribeDBSnapshotTenantDatabases",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBSnapshotTenantDatabases",
    pageSize: "MaxRecords",
  },
  input: DescribeDBSnapshotTenantDatabasesMessage,
  output: DBSnapshotTenantDatabasesMessage,
  errors: [rdsErrors.DBSnapshotNotFoundFault],
} as const;

const describeDBSnapshotsOperation = {
  name: "DescribeDBSnapshots",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBSnapshots",
    pageSize: "MaxRecords",
  },
  input: DescribeDBSnapshotsMessage,
  output: DBSnapshotMessage,
  errors: [rdsErrors.DBSnapshotNotFoundFault],
} as const;

const describeDBSubnetGroupsOperation = {
  name: "DescribeDBSubnetGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "DBSubnetGroups",
    pageSize: "MaxRecords",
  },
  input: DescribeDBSubnetGroupsMessage,
  output: DBSubnetGroupMessage,
  errors: [rdsErrors.DBSubnetGroupNotFoundFault],
} as const;

const describeEngineDefaultClusterParametersOperation = {
  name: "DescribeEngineDefaultClusterParameters",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "EngineDefaults.Marker",
    items: "EngineDefaults.Parameters",
    pageSize: "MaxRecords",
  },
  input: DescribeEngineDefaultClusterParametersMessage,
  output: DescribeEngineDefaultClusterParametersResult,
  errors: [],
} as const;

const describeEngineDefaultParametersOperation = {
  name: "DescribeEngineDefaultParameters",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "EngineDefaults.Marker",
    items: "EngineDefaults.Parameters",
    pageSize: "MaxRecords",
  },
  input: DescribeEngineDefaultParametersMessage,
  output: DescribeEngineDefaultParametersResult,
  errors: [],
} as const;

const describeEventCategoriesOperation = {
  name: "DescribeEventCategories",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DescribeEventCategoriesMessage,
  output: EventCategoriesMessage,
  errors: [],
} as const;

const describeEventSubscriptionsOperation = {
  name: "DescribeEventSubscriptions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "EventSubscriptionsList",
    pageSize: "MaxRecords",
  },
  input: DescribeEventSubscriptionsMessage,
  output: EventSubscriptionsMessage,
  errors: [rdsErrors.SubscriptionNotFoundFault],
} as const;

const describeEventsOperation = {
  name: "DescribeEvents",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Events",
    pageSize: "MaxRecords",
  },
  input: DescribeEventsMessage,
  output: EventsMessage,
  errors: [],
} as const;

const describeExportTasksOperation = {
  name: "DescribeExportTasks",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "ExportTasks",
    pageSize: "MaxRecords",
  },
  input: DescribeExportTasksMessage,
  output: ExportTasksMessage,
  errors: [rdsErrors.ExportTaskNotFoundFault],
} as const;

const describeGlobalClustersOperation = {
  name: "DescribeGlobalClusters",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "GlobalClusters",
    pageSize: "MaxRecords",
  },
  input: DescribeGlobalClustersMessage,
  output: GlobalClustersMessage,
  errors: [rdsErrors.GlobalClusterNotFoundFault],
} as const;

const describeIntegrationsOperation = {
  name: "DescribeIntegrations",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Integrations",
    pageSize: "MaxRecords",
  },
  input: DescribeIntegrationsMessage,
  output: DescribeIntegrationsResponse,
  errors: [rdsErrors.IntegrationNotFoundFault],
} as const;

const describeOptionGroupOptionsOperation = {
  name: "DescribeOptionGroupOptions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "OptionGroupOptions",
    pageSize: "MaxRecords",
  },
  input: DescribeOptionGroupOptionsMessage,
  output: OptionGroupOptionsMessage,
  errors: [],
} as const;

const describeOptionGroupsOperation = {
  name: "DescribeOptionGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "OptionGroupsList",
    pageSize: "MaxRecords",
  },
  input: DescribeOptionGroupsMessage,
  output: OptionGroups,
  errors: [rdsErrors.OptionGroupNotFoundFault],
} as const;

const describeOrderableDBInstanceOptionsOperation = {
  name: "DescribeOrderableDBInstanceOptions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "OrderableDBInstanceOptions",
    pageSize: "MaxRecords",
  },
  input: DescribeOrderableDBInstanceOptionsMessage,
  output: OrderableDBInstanceOptionsMessage,
  errors: [],
} as const;

const describePendingMaintenanceActionsOperation = {
  name: "DescribePendingMaintenanceActions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "PendingMaintenanceActions",
    pageSize: "MaxRecords",
  },
  input: DescribePendingMaintenanceActionsMessage,
  output: PendingMaintenanceActionsMessage,
  errors: [rdsErrors.ResourceNotFoundFault],
} as const;

const describeReservedDBInstancesOperation = {
  name: "DescribeReservedDBInstances",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "ReservedDBInstances",
    pageSize: "MaxRecords",
  },
  input: DescribeReservedDBInstancesMessage,
  output: ReservedDBInstanceMessage,
  errors: [rdsErrors.ReservedDBInstanceNotFoundFault],
} as const;

const describeReservedDBInstancesOfferingsOperation = {
  name: "DescribeReservedDBInstancesOfferings",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "ReservedDBInstancesOfferings",
    pageSize: "MaxRecords",
  },
  input: DescribeReservedDBInstancesOfferingsMessage,
  output: ReservedDBInstancesOfferingMessage,
  errors: [rdsErrors.ReservedDBInstancesOfferingNotFoundFault],
} as const;

const describeServerlessV2PlatformVersionsOperation = {
  name: "DescribeServerlessV2PlatformVersions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "ServerlessV2PlatformVersions",
    pageSize: "MaxRecords",
  },
  input: DescribeServerlessV2PlatformVersionsMessage,
  output: ServerlessV2PlatformVersionsMessage,
  errors: [],
} as const;

const describeSourceRegionsOperation = {
  name: "DescribeSourceRegions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "SourceRegions",
    pageSize: "MaxRecords",
  },
  input: DescribeSourceRegionsMessage,
  output: SourceRegionMessage,
  errors: [],
} as const;

const describeTenantDatabasesOperation = {
  name: "DescribeTenantDatabases",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "TenantDatabases",
    pageSize: "MaxRecords",
  },
  input: DescribeTenantDatabasesMessage,
  output: TenantDatabasesMessage,
  errors: [rdsErrors.DBInstanceNotFoundFault],
} as const;

const describeValidDBInstanceModificationsOperation = {
  name: "DescribeValidDBInstanceModifications",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DescribeValidDBInstanceModificationsMessage,
  output: DescribeValidDBInstanceModificationsResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const disableHttpEndpointOperation = {
  name: "DisableHttpEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: DisableHttpEndpointRequest,
  output: DisableHttpEndpointResponse,
  errors: [
    rdsErrors.InvalidResourceStateFault,
    rdsErrors.ResourceNotFoundFault,
  ],
} as const;

const downloadDBLogFilePortionOperation = {
  name: "DownloadDBLogFilePortion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    pageSize: "NumberOfLines",
  },
  input: DownloadDBLogFilePortionMessage,
  output: DownloadDBLogFilePortionDetails,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBInstanceNotReadyFault,
    rdsErrors.DBLogFileNotFoundFault,
  ],
} as const;

const enableHttpEndpointOperation = {
  name: "EnableHttpEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: EnableHttpEndpointRequest,
  output: EnableHttpEndpointResponse,
  errors: [
    rdsErrors.InvalidResourceStateFault,
    rdsErrors.ResourceNotFoundFault,
  ],
} as const;

const failoverDBClusterOperation = {
  name: "FailoverDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: FailoverDBClusterMessage,
  output: FailoverDBClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const failoverGlobalClusterOperation = {
  name: "FailoverGlobalCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: FailoverGlobalClusterMessage,
  output: FailoverGlobalClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.GlobalClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidGlobalClusterStateFault,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ListTagsForResourceMessage,
  output: TagListMessage,
  errors: [
    rdsErrors.BlueGreenDeploymentNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBProxyEndpointNotFoundFault,
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.DBProxyTargetGroupNotFoundFault,
    rdsErrors.DBShardGroupNotFoundFault,
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.DBSnapshotTenantDatabaseNotFoundFault,
    rdsErrors.IntegrationNotFoundFault,
    rdsErrors.TenantDatabaseNotFoundFault,
  ],
} as const;

const modifyActivityStreamOperation = {
  name: "ModifyActivityStream",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyActivityStreamRequest,
  output: ModifyActivityStreamResponse,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.ResourceNotFoundFault,
  ],
} as const;

const modifyCertificatesOperation = {
  name: "ModifyCertificates",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyCertificatesMessage,
  output: ModifyCertificatesResult,
  errors: [rdsErrors.CertificateNotFoundFault],
} as const;

const modifyCurrentDBClusterCapacityOperation = {
  name: "ModifyCurrentDBClusterCapacity",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyCurrentDBClusterCapacityMessage,
  output: DBClusterCapacityInfo,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.InvalidDBClusterCapacityFault,
    rdsErrors.InvalidDBClusterStateFault,
  ],
} as const;

const modifyCustomDBEngineVersionOperation = {
  name: "ModifyCustomDBEngineVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyCustomDBEngineVersionMessage,
  output: DBEngineVersion1,
  errors: [
    rdsErrors.CustomDBEngineVersionNotFoundFault,
    rdsErrors.InvalidCustomDBEngineVersionStateFault,
  ],
} as const;

const modifyDBCapacityReservationOperation = {
  name: "ModifyDBCapacityReservation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBCapacityReservationRequest,
  output: ModifyDBCapacityReservationResponse,
  errors: [
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.InstanceQuotaExceededFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
  ],
} as const;

const modifyDBClusterOperation = {
  name: "ModifyDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBClusterMessage,
  output: ModifyDBClusterResult,
  errors: [
    rdsErrors.DBClusterAlreadyExistsFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterParameterGroupNotFoundFault,
    rdsErrors.DBInstanceAlreadyExistsFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidDBSecurityGroupStateFault,
    rdsErrors.InvalidDBSubnetGroupStateFault,
    rdsErrors.InvalidGlobalClusterStateFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotAvailableFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const modifyDBClusterEndpointOperation = {
  name: "ModifyDBClusterEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBClusterEndpointMessage,
  output: DBClusterEndpoint1,
  errors: [
    rdsErrors.DBClusterEndpointNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBClusterEndpointStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const modifyDBClusterParameterGroupOperation = {
  name: "ModifyDBClusterParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBClusterParameterGroupMessage,
  output: DBClusterParameterGroupNameMessage,
  errors: [
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.InvalidDBParameterGroupStateFault,
  ],
} as const;

const modifyDBClusterSnapshotAttributeOperation = {
  name: "ModifyDBClusterSnapshotAttribute",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBClusterSnapshotAttributeMessage,
  output: ModifyDBClusterSnapshotAttributeResult,
  errors: [
    rdsErrors.DBClusterSnapshotNotFoundFault,
    rdsErrors.InvalidDBClusterSnapshotStateFault,
    rdsErrors.SharedSnapshotQuotaExceededFault,
  ],
} as const;

const modifyDBInstanceOperation = {
  name: "ModifyDBInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBInstanceMessage,
  output: ModifyDBInstanceResult,
  errors: [
    rdsErrors.AuthorizationNotFoundFault,
    rdsErrors.BackupPolicyNotFoundFault,
    rdsErrors.CertificateNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBInstanceAlreadyExistsFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.DBUpgradeDependencyFailureFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidDBSecurityGroupStateFault,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.ProvisionedIopsNotAvailableInAZFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.TenantDatabaseQuotaExceededFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const modifyDBParameterGroupOperation = {
  name: "ModifyDBParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBParameterGroupMessage,
  output: DBParameterGroupNameMessage,
  errors: [
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.InvalidDBParameterGroupStateFault,
  ],
} as const;

const modifyDBProxyOperation = {
  name: "ModifyDBProxy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBProxyRequest,
  output: ModifyDBProxyResponse,
  errors: [
    rdsErrors.DBProxyAlreadyExistsFault,
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.InvalidDBProxyStateFault,
  ],
} as const;

const modifyDBProxyEndpointOperation = {
  name: "ModifyDBProxyEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBProxyEndpointRequest,
  output: ModifyDBProxyEndpointResponse,
  errors: [
    rdsErrors.DBProxyEndpointAlreadyExistsFault,
    rdsErrors.DBProxyEndpointNotFoundFault,
    rdsErrors.InvalidDBProxyEndpointStateFault,
    rdsErrors.InvalidDBProxyStateFault,
  ],
} as const;

const modifyDBProxyTargetGroupOperation = {
  name: "ModifyDBProxyTargetGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBProxyTargetGroupRequest,
  output: ModifyDBProxyTargetGroupResponse,
  errors: [
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.DBProxyTargetGroupNotFoundFault,
    rdsErrors.InvalidDBProxyStateFault,
  ],
} as const;

const modifyDBRecommendationOperation = {
  name: "ModifyDBRecommendation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBRecommendationMessage,
  output: DBRecommendationMessage,
  errors: [],
} as const;

const modifyDBShardGroupOperation = {
  name: "ModifyDBShardGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBShardGroupMessage,
  output: DBShardGroup1,
  errors: [
    rdsErrors.DBShardGroupAlreadyExistsFault,
    rdsErrors.DBShardGroupNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
  ],
} as const;

const modifyDBSnapshotOperation = {
  name: "ModifyDBSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBSnapshotMessage,
  output: ModifyDBSnapshotResult,
  errors: [
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.InvalidDBSnapshotStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
  ],
} as const;

const modifyDBSnapshotAttributeOperation = {
  name: "ModifyDBSnapshotAttribute",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBSnapshotAttributeMessage,
  output: ModifyDBSnapshotAttributeResult,
  errors: [
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.InvalidDBSnapshotStateFault,
    rdsErrors.SharedSnapshotQuotaExceededFault,
  ],
} as const;

const modifyDBSubnetGroupOperation = {
  name: "ModifyDBSubnetGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyDBSubnetGroupMessage,
  output: ModifyDBSubnetGroupResult,
  errors: [
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DBSubnetQuotaExceededFault,
    rdsErrors.InvalidDBSubnetGroupStateFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.SubnetAlreadyInUse,
  ],
} as const;

const modifyEventSubscriptionOperation = {
  name: "ModifyEventSubscription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyEventSubscriptionMessage,
  output: ModifyEventSubscriptionResult,
  errors: [
    rdsErrors.EventSubscriptionQuotaExceededFault,
    rdsErrors.SNSInvalidTopicFault,
    rdsErrors.SNSNoAuthorizationFault,
    rdsErrors.SNSTopicArnNotFoundFault,
    rdsErrors.SubscriptionCategoryNotFoundFault,
    rdsErrors.SubscriptionNotFoundFault,
  ],
} as const;

const modifyGlobalClusterOperation = {
  name: "ModifyGlobalCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyGlobalClusterMessage,
  output: ModifyGlobalClusterResult,
  errors: [
    rdsErrors.GlobalClusterAlreadyExistsFault,
    rdsErrors.GlobalClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidGlobalClusterStateFault,
  ],
} as const;

const modifyIntegrationOperation = {
  name: "ModifyIntegration",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyIntegrationMessage,
  output: Integration1,
  errors: [
    rdsErrors.IntegrationConflictOperationFault,
    rdsErrors.IntegrationNotFoundFault,
    rdsErrors.InvalidIntegrationStateFault,
  ],
} as const;

const modifyOptionGroupOperation = {
  name: "ModifyOptionGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyOptionGroupMessage,
  output: ModifyOptionGroupResult,
  errors: [
    rdsErrors.InvalidOptionGroupStateFault,
    rdsErrors.OptionGroupNotFoundFault,
  ],
} as const;

const modifyTenantDatabaseOperation = {
  name: "ModifyTenantDatabase",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ModifyTenantDatabaseMessage,
  output: ModifyTenantDatabaseResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.TenantDatabaseAlreadyExistsFault,
    rdsErrors.TenantDatabaseNotFoundFault,
  ],
} as const;

const promoteReadReplicaOperation = {
  name: "PromoteReadReplica",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: PromoteReadReplicaMessage,
  output: PromoteReadReplicaResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const promoteReadReplicaDBClusterOperation = {
  name: "PromoteReadReplicaDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: PromoteReadReplicaDBClusterMessage,
  output: PromoteReadReplicaDBClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
  ],
} as const;

const purchaseReservedDBInstancesOfferingOperation = {
  name: "PurchaseReservedDBInstancesOffering",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: PurchaseReservedDBInstancesOfferingMessage,
  output: PurchaseReservedDBInstancesOfferingResult,
  errors: [
    rdsErrors.ReservedDBInstanceAlreadyExistsFault,
    rdsErrors.ReservedDBInstanceQuotaExceededFault,
    rdsErrors.ReservedDBInstancesOfferingNotFoundFault,
  ],
} as const;

const rebootDBClusterOperation = {
  name: "RebootDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RebootDBClusterMessage,
  output: RebootDBClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const rebootDBInstanceOperation = {
  name: "RebootDBInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RebootDBInstanceMessage,
  output: RebootDBInstanceResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
  ],
} as const;

const rebootDBShardGroupOperation = {
  name: "RebootDBShardGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RebootDBShardGroupMessage,
  output: DBShardGroup1,
  errors: [
    rdsErrors.DBShardGroupNotFoundFault,
    rdsErrors.InvalidDBShardGroupStateFault,
  ],
} as const;

const registerDBProxyTargetsOperation = {
  name: "RegisterDBProxyTargets",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RegisterDBProxyTargetsRequest,
  output: RegisterDBProxyTargetsResponse,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.DBProxyTargetAlreadyRegisteredFault,
    rdsErrors.DBProxyTargetGroupNotFoundFault,
    rdsErrors.InsufficientAvailableIPsInSubnetFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidDBProxyStateFault,
  ],
} as const;

const removeFromGlobalClusterOperation = {
  name: "RemoveFromGlobalCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RemoveFromGlobalClusterMessage,
  output: RemoveFromGlobalClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.GlobalClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidGlobalClusterStateFault,
  ],
} as const;

const removeRoleFromDBClusterOperation = {
  name: "RemoveRoleFromDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RemoveRoleFromDBClusterMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterRoleNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
  ],
} as const;

const removeRoleFromDBInstanceOperation = {
  name: "RemoveRoleFromDBInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RemoveRoleFromDBInstanceMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBInstanceRoleNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const removeSourceIdentifierFromSubscriptionOperation = {
  name: "RemoveSourceIdentifierFromSubscription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RemoveSourceIdentifierFromSubscriptionMessage,
  output: RemoveSourceIdentifierFromSubscriptionResult,
  errors: [rdsErrors.SourceNotFoundFault, rdsErrors.SubscriptionNotFoundFault],
} as const;

const removeTagsFromResourceOperation = {
  name: "RemoveTagsFromResource",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RemoveTagsFromResourceMessage,
  output: Schema.Void,
  errors: [
    rdsErrors.BlueGreenDeploymentNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBProxyEndpointNotFoundFault,
    rdsErrors.DBProxyNotFoundFault,
    rdsErrors.DBProxyTargetGroupNotFoundFault,
    rdsErrors.DBShardGroupNotFoundFault,
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.DBSnapshotTenantDatabaseNotFoundFault,
    rdsErrors.IntegrationNotFoundFault,
    rdsErrors.InvalidDBClusterEndpointStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.TenantDatabaseNotFoundFault,
  ],
} as const;

const resetDBClusterParameterGroupOperation = {
  name: "ResetDBClusterParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ResetDBClusterParameterGroupMessage,
  output: DBClusterParameterGroupNameMessage,
  errors: [
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.InvalidDBParameterGroupStateFault,
  ],
} as const;

const resetDBParameterGroupOperation = {
  name: "ResetDBParameterGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: ResetDBParameterGroupMessage,
  output: DBParameterGroupNameMessage,
  errors: [
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.InvalidDBParameterGroupStateFault,
  ],
} as const;

const restoreDBClusterFromS3Operation = {
  name: "RestoreDBClusterFromS3",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RestoreDBClusterFromS3Message,
  output: RestoreDBClusterFromS3Result,
  errors: [
    rdsErrors.DBClusterAlreadyExistsFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterParameterGroupNotFoundFault,
    rdsErrors.DBClusterQuotaExceededFault,
    rdsErrors.DBClusterRoleQuotaExceededFault,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InsufficientStorageClusterCapacityFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBSubnetGroupStateFault,
    rdsErrors.InvalidS3BucketFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
  ],
} as const;

const restoreDBClusterFromSnapshotOperation = {
  name: "RestoreDBClusterFromSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RestoreDBClusterFromSnapshotMessage,
  output: RestoreDBClusterFromSnapshotResult,
  errors: [
    rdsErrors.DBClusterAlreadyExistsFault,
    rdsErrors.DBClusterParameterGroupNotFoundFault,
    rdsErrors.DBClusterQuotaExceededFault,
    rdsErrors.DBClusterRoleQuotaExceededFault,
    rdsErrors.DBClusterSnapshotNotFoundFault,
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InsufficientDBClusterCapacityFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InsufficientStorageClusterCapacityFault,
    rdsErrors.InvalidDBClusterSnapshotStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidDBSnapshotStateFault,
    rdsErrors.InvalidRestoreFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const restoreDBClusterToPointInTimeOperation = {
  name: "RestoreDBClusterToPointInTime",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RestoreDBClusterToPointInTimeMessage,
  output: RestoreDBClusterToPointInTimeResult,
  errors: [
    rdsErrors.DBClusterAlreadyExistsFault,
    rdsErrors.DBClusterAutomatedBackupNotFoundFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterParameterGroupNotFoundFault,
    rdsErrors.DBClusterQuotaExceededFault,
    rdsErrors.DBClusterRoleQuotaExceededFault,
    rdsErrors.DBClusterSnapshotNotFoundFault,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InsufficientDBClusterCapacityFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InsufficientStorageClusterCapacityFault,
    rdsErrors.InvalidDBClusterSnapshotStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBSnapshotStateFault,
    rdsErrors.InvalidRestoreFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const restoreDBInstanceFromDBSnapshotOperation = {
  name: "RestoreDBInstanceFromDBSnapshot",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RestoreDBInstanceFromDBSnapshotMessage,
  output: RestoreDBInstanceFromDBSnapshotResult,
  errors: [
    rdsErrors.AuthorizationNotFoundFault,
    rdsErrors.BackupPolicyNotFoundFault,
    rdsErrors.CertificateNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBClusterSnapshotNotFoundFault,
    rdsErrors.DBInstanceAlreadyExistsFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InstanceQuotaExceededFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
    rdsErrors.InvalidDBSnapshotStateFault,
    rdsErrors.InvalidRestoreFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.ProvisionedIopsNotAvailableInAZFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.TenantDatabaseQuotaExceededFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const restoreDBInstanceFromS3Operation = {
  name: "RestoreDBInstanceFromS3",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RestoreDBInstanceFromS3Message,
  output: RestoreDBInstanceFromS3Result,
  errors: [
    rdsErrors.AuthorizationNotFoundFault,
    rdsErrors.BackupPolicyNotFoundFault,
    rdsErrors.CertificateNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBInstanceAlreadyExistsFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.InstanceQuotaExceededFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
    rdsErrors.InvalidS3BucketFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.ProvisionedIopsNotAvailableInAZFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const restoreDBInstanceToPointInTimeOperation = {
  name: "RestoreDBInstanceToPointInTime",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RestoreDBInstanceToPointInTimeMessage,
  output: RestoreDBInstanceToPointInTimeResult,
  errors: [
    rdsErrors.AuthorizationNotFoundFault,
    rdsErrors.BackupPolicyNotFoundFault,
    rdsErrors.CertificateNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBInstanceAlreadyExistsFault,
    rdsErrors.DBInstanceAutomatedBackupNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBParameterGroupNotFoundFault,
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.DomainNotFoundFault,
    rdsErrors.InstanceQuotaExceededFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidRestoreFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.NetworkTypeNotSupported,
    rdsErrors.OptionGroupNotFoundFault,
    rdsErrors.PointInTimeRestoreNotEnabledFault,
    rdsErrors.ProvisionedIopsNotAvailableInAZFault,
    rdsErrors.StorageQuotaExceededFault,
    rdsErrors.StorageTypeNotSupportedFault,
    rdsErrors.TenantDatabaseQuotaExceededFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const revokeDBSecurityGroupIngressOperation = {
  name: "RevokeDBSecurityGroupIngress",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: RevokeDBSecurityGroupIngressMessage,
  output: RevokeDBSecurityGroupIngressResult,
  errors: [
    rdsErrors.AuthorizationNotFoundFault,
    rdsErrors.DBSecurityGroupNotFoundFault,
    rdsErrors.InvalidDBSecurityGroupStateFault,
  ],
} as const;

const startActivityStreamOperation = {
  name: "StartActivityStream",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StartActivityStreamRequest,
  output: StartActivityStreamResponse,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.ResourceNotFoundFault,
  ],
} as const;

const startDBClusterOperation = {
  name: "StartDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StartDBClusterMessage,
  output: StartDBClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidDBShardGroupStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const startDBInstanceOperation = {
  name: "StartDBInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StartDBInstanceMessage,
  output: StartDBInstanceResult,
  errors: [
    rdsErrors.AuthorizationNotFoundFault,
    rdsErrors.DBCapacityReservationNotFoundFault,
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBSubnetGroupDoesNotCoverEnoughAZs,
    rdsErrors.DBSubnetGroupNotFoundFault,
    rdsErrors.InsufficientDBInstanceCapacityFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidSubnet,
    rdsErrors.InvalidVPCNetworkStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.VpcEncryptionControlViolationException,
  ],
} as const;

const startDBInstanceAutomatedBackupsReplicationOperation = {
  name: "StartDBInstanceAutomatedBackupsReplication",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StartDBInstanceAutomatedBackupsReplicationMessage,
  output: StartDBInstanceAutomatedBackupsReplicationResult,
  errors: [
    rdsErrors.DBInstanceAutomatedBackupQuotaExceededFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceAutomatedBackupStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.KMSKeyNotAccessibleFault,
    rdsErrors.StorageTypeNotSupportedFault,
  ],
} as const;

const startExportTaskOperation = {
  name: "StartExportTask",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StartExportTaskMessage,
  output: ExportTask1,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBClusterSnapshotNotFoundFault,
    rdsErrors.DBSnapshotNotFoundFault,
    rdsErrors.ExportTaskAlreadyExistsFault,
    rdsErrors.IamRoleMissingPermissionsFault,
    rdsErrors.IamRoleNotFoundFault,
    rdsErrors.InvalidExportOnlyFault,
    rdsErrors.InvalidExportSourceStateFault,
    rdsErrors.InvalidS3BucketFault,
    rdsErrors.KMSKeyNotAccessibleFault,
  ],
} as const;

const stopActivityStreamOperation = {
  name: "StopActivityStream",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StopActivityStreamRequest,
  output: StopActivityStreamResponse,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.ResourceNotFoundFault,
  ],
} as const;

const stopDBClusterOperation = {
  name: "StopDBCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StopDBClusterMessage,
  output: StopDBClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.InvalidDBShardGroupStateFault,
  ],
} as const;

const stopDBInstanceOperation = {
  name: "StopDBInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StopDBInstanceMessage,
  output: StopDBInstanceResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.DBSnapshotAlreadyExistsFault,
    rdsErrors.InvalidDBCapacityReservationStateFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidDBInstanceStateFault,
    rdsErrors.SnapshotQuotaExceededFault,
  ],
} as const;

const stopDBInstanceAutomatedBackupsReplicationOperation = {
  name: "StopDBInstanceAutomatedBackupsReplication",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: StopDBInstanceAutomatedBackupsReplicationMessage,
  output: StopDBInstanceAutomatedBackupsReplicationResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

const switchoverBlueGreenDeploymentOperation = {
  name: "SwitchoverBlueGreenDeployment",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: SwitchoverBlueGreenDeploymentRequest,
  output: SwitchoverBlueGreenDeploymentResponse,
  errors: [
    rdsErrors.BlueGreenDeploymentNotFoundFault,
    rdsErrors.InvalidBlueGreenDeploymentStateFault,
  ],
} as const;

const switchoverGlobalClusterOperation = {
  name: "SwitchoverGlobalCluster",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: SwitchoverGlobalClusterMessage,
  output: SwitchoverGlobalClusterResult,
  errors: [
    rdsErrors.DBClusterNotFoundFault,
    rdsErrors.GlobalClusterNotFoundFault,
    rdsErrors.InvalidDBClusterStateFault,
    rdsErrors.InvalidGlobalClusterStateFault,
  ],
} as const;

const switchoverReadReplicaOperation = {
  name: "SwitchoverReadReplica",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  input: SwitchoverReadReplicaMessage,
  output: SwitchoverReadReplicaResult,
  errors: [
    rdsErrors.DBInstanceNotFoundFault,
    rdsErrors.InvalidDBInstanceStateFault,
  ],
} as const;

/** The makeRDSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRDSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(rdsService);
  const bindOperationPages = aws.bindOperationPages(rdsService);
  return {
    /** Associates an Identity and Access Management (IAM) role with a DB cluster. Success means AWS accepted the request. */
    addRoleToDBCluster: bindOperation(addRoleToDBClusterOperation),
    /** Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance. Success means AWS accepted the request. */
    addRoleToDBInstance: bindOperation(addRoleToDBInstanceOperation),
    /** Adds a source identifier to an existing RDS event notification subscription. */
    addSourceIdentifierToSubscription: bindOperation(
      addSourceIdentifierToSubscriptionOperation,
    ),
    /** Adds metadata tags to an Amazon RDS resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon RDS resources, or used in a Condition statement in an IAM policy for Amazon RDS. Success means AWS accepted the request. */
    addTagsToResource: bindOperation(addTagsToResourceOperation),
    /** Applies a pending maintenance action to a resource (for example, to a DB instance). */
    applyPendingMaintenanceAction: bindOperation(
      applyPendingMaintenanceActionOperation,
    ),
    /** Enables ingress to a DBSecurityGroup using one of two forms of authorization. First, EC2 or VPC security groups can be added to the DBSecurityGroup if the application using the database is running on EC2 or VPC instances. Second, IP ranges are available if the application accessing your database is running on the internet. Required parameters for this API are one of CIDR range, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId for non-VPC). */
    authorizeDBSecurityGroupIngress: bindOperation(
      authorizeDBSecurityGroupIngressOperation,
    ),
    /** Backtracks a DB cluster to a specific time, without creating a new DB cluster. */
    backtrackDBCluster: bindOperation(backtrackDBClusterOperation),
    /** Cancels a DB capacity reservation. Amazon RDS changes the state of the reservation to cancelled and stops reporting available capacity for it. Amazon RDS then releases the reserved capacity. */
    cancelDBCapacityReservation: bindOperation(
      cancelDBCapacityReservationOperation,
    ),
    /** Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed. */
    cancelExportTask: bindOperation(cancelExportTaskOperation),
    /** Copies the specified DB cluster parameter group. */
    copyDBClusterParameterGroup: bindOperation(
      copyDBClusterParameterGroupOperation,
    ),
    /** Copies a snapshot of a DB cluster. */
    copyDBClusterSnapshot: bindOperation(copyDBClusterSnapshotOperation),
    /** Copies the specified DB parameter group. */
    copyDBParameterGroup: bindOperation(copyDBParameterGroupOperation),
    /** Copies the specified DB snapshot. The source DB snapshot must be in the available state. */
    copyDBSnapshot: bindOperation(copyDBSnapshotOperation),
    /** Copies the specified option group. */
    copyOptionGroup: bindOperation(copyOptionGroupOperation),
    /** Creates a blue/green deployment. */
    createBlueGreenDeployment: bindOperation(
      createBlueGreenDeploymentOperation,
    ),
    /** Creates a custom DB engine version (CEV). */
    createCustomDBEngineVersion: bindOperation(
      createCustomDBEngineVersionOperation,
    ),
    /** Creates a DB capacity reservation. A DB capacity reservation reserves compute and memory capacity for DB instances of one DB instance class and one database engine. Amazon RDS reserves that capacity in each Availability Zone that you specify. */
    createDBCapacityReservation: bindOperation(
      createDBCapacityReservationOperation,
    ),
    /** Creates a new Amazon Aurora DB cluster or Multi-AZ DB cluster. */
    createDBCluster: bindOperation(createDBClusterOperation),
    /** Creates a new custom endpoint and associates it with an Amazon Aurora DB cluster. */
    createDBClusterEndpoint: bindOperation(createDBClusterEndpointOperation),
    /** Creates a new DB cluster parameter group. */
    createDBClusterParameterGroup: bindOperation(
      createDBClusterParameterGroupOperation,
    ),
    /** Creates a snapshot of a DB cluster. */
    createDBClusterSnapshot: bindOperation(createDBClusterSnapshotOperation),
    /** Creates a new DB instance. */
    createDBInstance: bindOperation(createDBInstanceOperation),
    /** Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running Db2, MariaDB, MySQL, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see Working with read replicas and Migrating from a Multi-AZ DB cluster to a DB instance using a read replica in the Amazon RDS User Guide. */
    createDBInstanceReadReplica: bindOperation(
      createDBInstanceReadReplicaOperation,
    ),
    /** Creates a new DB parameter group. */
    createDBParameterGroup: bindOperation(createDBParameterGroupOperation),
    /** Creates a new DB proxy. */
    createDBProxy: bindOperation(createDBProxyOperation),
    /** Creates a DBProxyEndpoint. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC. */
    createDBProxyEndpoint: bindOperation(createDBProxyEndpointOperation),
    /** Creates a new DB security group. DB security groups control access to a DB instance. */
    createDBSecurityGroup: bindOperation(createDBSecurityGroupOperation),
    /** Creates a new DB shard group for Aurora Limitless Database. You must enable Aurora Limitless Database to create a DB shard group. */
    createDBShardGroup: bindOperation(createDBShardGroupOperation),
    /** Creates a snapshot of a DB instance. The source DB instance must be in the available or storage-optimization state. */
    createDBSnapshot: bindOperation(createDBSnapshotOperation),
    /** Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region. */
    createDBSubnetGroup: bindOperation(createDBSubnetGroupOperation),
    /** Creates an RDS event notification subscription. This operation requires a topic Amazon Resource Name (ARN) created by either the RDS console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
    createEventSubscription: bindOperation(createEventSubscriptionOperation),
    /** Creates an Aurora global database spread across multiple Amazon Web Services Regions. The global database contains a single primary cluster with read-write capability, and a read-only secondary cluster that receives data from the primary cluster through high-speed replication performed by the Aurora storage subsystem. */
    createGlobalCluster: bindOperation(createGlobalClusterOperation),
    /** Creates a zero-ETL integration with Amazon Redshift. */
    createIntegration: bindOperation(createIntegrationOperation),
    /** Creates a new option group. You can create up to 20 option groups. */
    createOptionGroup: bindOperation(createOptionGroupOperation),
    /** Creates a tenant database in a DB instance that uses the multi-tenant configuration. Only RDS for Oracle container database (CDB) instances are supported. */
    createTenantDatabase: bindOperation(createTenantDatabaseOperation),
    /** Deletes a blue/green deployment. */
    deleteBlueGreenDeployment: bindOperation(
      deleteBlueGreenDeploymentOperation,
    ),
    /** Deletes a custom engine version. To run this command, make sure you meet the following prerequisites: */
    deleteCustomDBEngineVersion: bindOperation(
      deleteCustomDBEngineVersionOperation,
    ),
    /** The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted. */
    deleteDBCluster: bindOperation(deleteDBClusterOperation),
    /** Deletes automated backups using the DbClusterResourceId value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups. */
    deleteDBClusterAutomatedBackup: bindOperation(
      deleteDBClusterAutomatedBackupOperation,
    ),
    /** Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster. */
    deleteDBClusterEndpoint: bindOperation(deleteDBClusterEndpointOperation),
    /** Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters. Success means AWS accepted the request. */
    deleteDBClusterParameterGroup: bindOperation(
      deleteDBClusterParameterGroupOperation,
    ),
    /** Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
    deleteDBClusterSnapshot: bindOperation(deleteDBClusterSnapshotOperation),
    /** Deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. However, manual DB snapshots of the DB instance aren't deleted. */
    deleteDBInstance: bindOperation(deleteDBInstanceOperation),
    /** Deletes automated backups using the DbiResourceId value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups. */
    deleteDBInstanceAutomatedBackup: bindOperation(
      deleteDBInstanceAutomatedBackupOperation,
    ),
    /** Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances. Success means AWS accepted the request. */
    deleteDBParameterGroup: bindOperation(deleteDBParameterGroupOperation),
    /** Deletes an existing DB proxy. */
    deleteDBProxy: bindOperation(deleteDBProxyOperation),
    /** Deletes a DBProxyEndpoint. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC. */
    deleteDBProxyEndpoint: bindOperation(deleteDBProxyEndpointOperation),
    /** Deletes a DB security group. Success means AWS accepted the request. */
    deleteDBSecurityGroup: bindOperation(deleteDBSecurityGroupOperation),
    /** Deletes an Aurora Limitless Database DB shard group. */
    deleteDBShardGroup: bindOperation(deleteDBShardGroupOperation),
    /** Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated. */
    deleteDBSnapshot: bindOperation(deleteDBSnapshotOperation),
    /** Deletes a DB subnet group. Success means AWS accepted the request. */
    deleteDBSubnetGroup: bindOperation(deleteDBSubnetGroupOperation),
    /** Deletes an RDS event notification subscription. */
    deleteEventSubscription: bindOperation(deleteEventSubscriptionOperation),
    /** Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first. */
    deleteGlobalCluster: bindOperation(deleteGlobalClusterOperation),
    /** Deletes a zero-ETL integration with Amazon Redshift. */
    deleteIntegration: bindOperation(deleteIntegrationOperation),
    /** Deletes an existing option group. Success means AWS accepted the request. */
    deleteOptionGroup: bindOperation(deleteOptionGroupOperation),
    /** Deletes a tenant database from your DB instance. This command only applies to RDS for Oracle container database (CDB) instances. */
    deleteTenantDatabase: bindOperation(deleteTenantDatabaseOperation),
    /** Remove the association between one or more DBProxyTarget data structures and a DBProxyTargetGroup. */
    deregisterDBProxyTargets: bindOperation(deregisterDBProxyTargetsOperation),
    /** Lists all of the attributes for a customer account. The attributes include Amazon RDS quotas for the account, such as the number of DB instances allowed. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value. */
    describeAccountAttributes: bindOperation(
      describeAccountAttributesOperation,
    ),
    /** Describes one or more blue/green deployments. This call returns one page. Use describeBlueGreenDeploymentsPages to read subsequent pages. */
    describeBlueGreenDeployments: bindOperation(
      describeBlueGreenDeploymentsOperation,
    ),
    /** Lists the set of certificate authority (CA) certificates provided by Amazon RDS for this Amazon Web Services account. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
    describeCertificates: bindOperation(describeCertificatesOperation),
    /** Describes one or more DB capacity reservations. A DB capacity reservation reserves capacity for Amazon RDS DB instances in one or more Availability Zones. This call returns one page. Use describeDBCapacityReservationsPages to read subsequent pages. */
    describeDBCapacityReservations: bindOperation(
      describeDBCapacityReservationsOperation,
    ),
    /** Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the DescribeDBClusterAutomatedBackups and DescribeDBClusters operations. This call returns one page. Use describeDBClusterAutomatedBackupsPages to read subsequent pages. */
    describeDBClusterAutomatedBackups: bindOperation(
      describeDBClusterAutomatedBackupsOperation,
    ),
    /** Returns information about backtracks for a DB cluster. This call returns one page. Use describeDBClusterBacktracksPages to read subsequent pages. */
    describeDBClusterBacktracks: bindOperation(
      describeDBClusterBacktracksOperation,
    ),
    /** Returns information about endpoints for an Amazon Aurora DB cluster. This call returns one page. Use describeDBClusterEndpointsPages to read subsequent pages. */
    describeDBClusterEndpoints: bindOperation(
      describeDBClusterEndpointsOperation,
    ),
    /** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list will contain only the description of the specified DB cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
    describeDBClusterParameterGroups: bindOperation(
      describeDBClusterParameterGroupsOperation,
    ),
    /** Returns the detailed parameter list for a particular DB cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
    describeDBClusterParameters: bindOperation(
      describeDBClusterParametersOperation,
    ),
    /** Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot. */
    describeDBClusterSnapshotAttributes: bindOperation(
      describeDBClusterSnapshotAttributesOperation,
    ),
    /** Returns information about DB cluster snapshots. This API action supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
    describeDBClusterSnapshots: bindOperation(
      describeDBClusterSnapshotsOperation,
    ),
    /** Describes existing Amazon Aurora DB clusters and Multi-AZ DB clusters. This API supports pagination. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
    describeDBClusters: bindOperation(describeDBClustersOperation),
    /** Describes the properties of specific versions of DB engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
    describeDBEngineVersions: bindOperation(describeDBEngineVersionsOperation),
    /** Displays backups for both current and deleted instances. For example, use this operation to find details about automated backups for previously deleted instances. Current instances with retention periods greater than zero (0) are returned for both the DescribeDBInstanceAutomatedBackups and DescribeDBInstances operations. This call returns one page. Use describeDBInstanceAutomatedBackupsPages to read subsequent pages. */
    describeDBInstanceAutomatedBackups: bindOperation(
      describeDBInstanceAutomatedBackupsOperation,
    ),
    /** Describes provisioned RDS instances. This API supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
    describeDBInstances: bindOperation(describeDBInstancesOperation),
    /** Returns a list of DB log files for the DB instance. This call returns one page. Use describeDBLogFilesPages to read subsequent pages. */
    describeDBLogFiles: bindOperation(describeDBLogFilesOperation),
    /** Describes the properties of specific major versions of DB engines. This call returns one page. Use describeDBMajorEngineVersionsPages to read subsequent pages. */
    describeDBMajorEngineVersions: bindOperation(
      describeDBMajorEngineVersionsOperation,
    ),
    /** Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the list will contain only the description of the specified DB parameter group. This call returns one page. Use describeDBParameterGroupsPages to read subsequent pages. */
    describeDBParameterGroups: bindOperation(
      describeDBParameterGroupsOperation,
    ),
    /** Returns the detailed parameter list for a particular DB parameter group. This call returns one page. Use describeDBParametersPages to read subsequent pages. */
    describeDBParameters: bindOperation(describeDBParametersOperation),
    /** Returns information about DB proxies. This call returns one page. Use describeDBProxiesPages to read subsequent pages. */
    describeDBProxies: bindOperation(describeDBProxiesOperation),
    /** Returns information about DB proxy endpoints. This call returns one page. Use describeDBProxyEndpointsPages to read subsequent pages. */
    describeDBProxyEndpoints: bindOperation(describeDBProxyEndpointsOperation),
    /** Returns information about DB proxy target groups, represented by DBProxyTargetGroup data structures. This call returns one page. Use describeDBProxyTargetGroupsPages to read subsequent pages. */
    describeDBProxyTargetGroups: bindOperation(
      describeDBProxyTargetGroupsOperation,
    ),
    /** Returns information about DBProxyTarget objects. This API supports pagination. This call returns one page. Use describeDBProxyTargetsPages to read subsequent pages. */
    describeDBProxyTargets: bindOperation(describeDBProxyTargetsOperation),
    /** Describes the recommendations to resolve the issues for your DB instances, DB clusters, and DB parameter groups. This call returns one page. Use describeDBRecommendationsPages to read subsequent pages. */
    describeDBRecommendations: bindOperation(
      describeDBRecommendationsOperation,
    ),
    /** Returns a list of DBSecurityGroup descriptions. If a DBSecurityGroupName is specified, the list will contain only the descriptions of the specified DB security group. This call returns one page. Use describeDBSecurityGroupsPages to read subsequent pages. */
    describeDBSecurityGroups: bindOperation(describeDBSecurityGroupsOperation),
    /** Describes existing Aurora Limitless Database DB shard groups. */
    describeDBShardGroups: bindOperation(describeDBShardGroupsOperation),
    /** Returns a list of DB snapshot attribute names and values for a manual DB snapshot. */
    describeDBSnapshotAttributes: bindOperation(
      describeDBSnapshotAttributesOperation,
    ),
    /** Describes the tenant databases that exist in a DB snapshot. This command only applies to RDS for Oracle DB instances in the multi-tenant configuration. This call returns one page. Use describeDBSnapshotTenantDatabasesPages to read subsequent pages. */
    describeDBSnapshotTenantDatabases: bindOperation(
      describeDBSnapshotTenantDatabasesOperation,
    ),
    /** Returns information about DB snapshots. This API action supports pagination. This call returns one page. Use describeDBSnapshotsPages to read subsequent pages. */
    describeDBSnapshots: bindOperation(describeDBSnapshotsOperation),
    /** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
    describeDBSubnetGroups: bindOperation(describeDBSubnetGroupsOperation),
    /** Returns the default engine and system parameter information for the cluster database engine. This call returns one page. Use describeEngineDefaultClusterParametersPages to read subsequent pages. */
    describeEngineDefaultClusterParameters: bindOperation(
      describeEngineDefaultClusterParametersOperation,
    ),
    /** Returns the default engine and system parameter information for the specified database engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
    describeEngineDefaultParameters: bindOperation(
      describeEngineDefaultParametersOperation,
    ),
    /** Displays a list of categories for all event source types, or, if specified, for a specified source type. You can also see this list in the "Amazon RDS event categories and event messages" section of the Amazon RDS User Guide or the Amazon Aurora User Guide . */
    describeEventCategories: bindOperation(describeEventCategoriesOperation),
    /** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
    describeEventSubscriptions: bindOperation(
      describeEventSubscriptionsOperation,
    ),
    /** Returns events related to DB instances, DB clusters, DB parameter groups, DB security groups, DB snapshots, DB cluster snapshots, and RDS Proxies for the past 14 days. Events specific to a particular DB instance, DB cluster, DB parameter group, DB security group, DB snapshot, DB cluster snapshot group, or RDS Proxy can be obtained by providing the name as a parameter. This call returns one page. Use describeEventsPages to read subsequent pages. */
    describeEvents: bindOperation(describeEventsOperation),
    /** Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination. This call returns one page. Use describeExportTasksPages to read subsequent pages. */
    describeExportTasks: bindOperation(describeExportTasksOperation),
    /** Returns information about Aurora global database clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
    describeGlobalClusters: bindOperation(describeGlobalClustersOperation),
    /** Describe one or more zero-ETL integrations with Amazon Redshift. This call returns one page. Use describeIntegrationsPages to read subsequent pages. */
    describeIntegrations: bindOperation(describeIntegrationsOperation),
    /** Describes all available options for the specified engine. This call returns one page. Use describeOptionGroupOptionsPages to read subsequent pages. */
    describeOptionGroupOptions: bindOperation(
      describeOptionGroupOptionsOperation,
    ),
    /** Describes the available option groups. This call returns one page. Use describeOptionGroupsPages to read subsequent pages. */
    describeOptionGroups: bindOperation(describeOptionGroupsOperation),
    /** Describes the orderable DB instance options for a specified DB engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
    describeOrderableDBInstanceOptions: bindOperation(
      describeOrderableDBInstanceOptionsOperation,
    ),
    /** Returns a list of resources (for example, DB instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
    describePendingMaintenanceActions: bindOperation(
      describePendingMaintenanceActionsOperation,
    ),
    /** Returns information about reserved DB instances for this account, or about a specified reserved DB instance. This call returns one page. Use describeReservedDBInstancesPages to read subsequent pages. */
    describeReservedDBInstances: bindOperation(
      describeReservedDBInstancesOperation,
    ),
    /** Lists available reserved DB instance offerings. This call returns one page. Use describeReservedDBInstancesOfferingsPages to read subsequent pages. */
    describeReservedDBInstancesOfferings: bindOperation(
      describeReservedDBInstancesOfferingsOperation,
    ),
    /** Describes the properties of specific platform versions for Aurora Serverless v2. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
    describeServerlessV2PlatformVersions: bindOperation(
      describeServerlessV2PlatformVersionsOperation,
    ),
    /** Returns a list of the source Amazon Web Services Regions where the current Amazon Web Services Region can create a read replica, copy a DB snapshot from, or replicate automated backups from. This call returns one page. Use describeSourceRegionsPages to read subsequent pages. */
    describeSourceRegions: bindOperation(describeSourceRegionsOperation),
    /** Describes the tenant databases in a DB instance that uses the multi-tenant configuration. Only RDS for Oracle CDB instances are supported. This call returns one page. Use describeTenantDatabasesPages to read subsequent pages. */
    describeTenantDatabases: bindOperation(describeTenantDatabasesOperation),
    /** You can call DescribeValidDBInstanceModifications to learn what modifications you can make to your DB instance. You can use this information when you call ModifyDBInstance. */
    describeValidDBInstanceModifications: bindOperation(
      describeValidDBInstanceModificationsOperation,
    ),
    /** Disables the HTTP endpoint for the specified DB cluster. Disabling this endpoint disables RDS Data API. */
    disableHttpEndpoint: bindOperation(disableHttpEndpointOperation),
    /** Downloads all or a portion of the specified log file, up to 1 MB in size. This call returns one page. Use downloadDBLogFilePortionPages to read subsequent pages. */
    downloadDBLogFilePortion: bindOperation(downloadDBLogFilePortionOperation),
    /** Enables the HTTP endpoint for the DB cluster. By default, the HTTP endpoint isn't enabled. */
    enableHttpEndpoint: bindOperation(enableHttpEndpointOperation),
    /** Forces a failover for a DB cluster. */
    failoverDBCluster: bindOperation(failoverDBClusterOperation),
    /** Promotes the specified secondary DB cluster to be the primary DB cluster in the global database cluster to fail over or switch over a global database. Switchover operations were previously called "managed planned failovers." */
    failoverGlobalCluster: bindOperation(failoverGlobalClusterOperation),
    /** Lists all tags on an Amazon RDS resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn't required. For more information, see Modifying a database activity stream in the Amazon RDS User Guide. */
    modifyActivityStream: bindOperation(modifyActivityStreamOperation),
    /** Override the system-default Secure Sockets Layer/Transport Layer Security (SSL/TLS) certificate for Amazon RDS for new DB instances, or remove the override. */
    modifyCertificates: bindOperation(modifyCertificatesOperation),
    /** Set the capacity of an Aurora Serverless v1 DB cluster to a specific value. */
    modifyCurrentDBClusterCapacity: bindOperation(
      modifyCurrentDBClusterCapacityOperation,
    ),
    /** Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling DescribeDBEngineVersions. */
    modifyCustomDBEngineVersion: bindOperation(
      modifyCustomDBEngineVersionOperation,
    ),
    /** Modifies a DB capacity reservation. You can change the reserved capacity in each Availability Zone of the reservation, and you can change the end date of the reservation. You can't change the Availability Zones of an existing reservation. */
    modifyDBCapacityReservation: bindOperation(
      modifyDBCapacityReservationOperation,
    ),
    /** Modifies the settings of an Amazon Aurora DB cluster or a Multi-AZ DB cluster. You can change one or more settings by specifying these parameters and the new values in the request. */
    modifyDBCluster: bindOperation(modifyDBClusterOperation),
    /** Modifies the properties of an endpoint in an Amazon Aurora DB cluster. */
    modifyDBClusterEndpoint: bindOperation(modifyDBClusterEndpointOperation),
    /** Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
    modifyDBClusterParameterGroup: bindOperation(
      modifyDBClusterParameterGroupOperation,
    ),
    /** Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot. */
    modifyDBClusterSnapshotAttribute: bindOperation(
      modifyDBClusterSnapshotAttributeOperation,
    ),
    /** Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call DescribeValidDBInstanceModifications before you call ModifyDBInstance. */
    modifyDBInstance: bindOperation(modifyDBInstanceOperation),
    /** Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
    modifyDBParameterGroup: bindOperation(modifyDBParameterGroupOperation),
    /** Changes the settings for an existing DB proxy. */
    modifyDBProxy: bindOperation(modifyDBProxyOperation),
    /** Changes the settings for an existing DB proxy endpoint. */
    modifyDBProxyEndpoint: bindOperation(modifyDBProxyEndpointOperation),
    /** Modifies the properties of a DBProxyTargetGroup. */
    modifyDBProxyTargetGroup: bindOperation(modifyDBProxyTargetGroupOperation),
    /** Updates the recommendation status and recommended action status for the specified recommendation. */
    modifyDBRecommendation: bindOperation(modifyDBRecommendationOperation),
    /** Modifies the settings of an Aurora Limitless Database DB shard group. You can change one or more settings by specifying these parameters and the new values in the request. */
    modifyDBShardGroup: bindOperation(modifyDBShardGroupOperation),
    /** Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. */
    modifyDBSnapshot: bindOperation(modifyDBSnapshotOperation),
    /** Adds an attribute and values to, or removes an attribute and values from, a manual DB snapshot. */
    modifyDBSnapshotAttribute: bindOperation(
      modifyDBSnapshotAttributeOperation,
    ),
    /** Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region. */
    modifyDBSubnetGroup: bindOperation(modifyDBSubnetGroupOperation),
    /** Modifies an existing RDS event notification subscription. You can't modify the source identifiers using this call. To change source identifiers for a subscription, use the AddSourceIdentifierToSubscription and RemoveSourceIdentifierFromSubscription calls. */
    modifyEventSubscription: bindOperation(modifyEventSubscriptionOperation),
    /** Modifies a setting for an Amazon Aurora global database cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see What is Amazon Aurora? in the Amazon Aurora User Guide. */
    modifyGlobalCluster: bindOperation(modifyGlobalClusterOperation),
    /** Modifies a zero-ETL integration with Amazon Redshift. */
    modifyIntegration: bindOperation(modifyIntegrationOperation),
    /** Modifies an existing option group. */
    modifyOptionGroup: bindOperation(modifyOptionGroupOperation),
    /** Modifies an existing tenant database in a DB instance. You can change the tenant database name or the master user password. This operation is supported only for RDS for Oracle CDB instances using the multi-tenant configuration. */
    modifyTenantDatabase: bindOperation(modifyTenantDatabaseOperation),
    /** Promotes a read replica DB instance to a standalone DB instance. */
    promoteReadReplica: bindOperation(promoteReadReplicaOperation),
    /** Promotes a read replica DB cluster to a standalone DB cluster. */
    promoteReadReplicaDBCluster: bindOperation(
      promoteReadReplicaDBClusterOperation,
    ),
    /** Purchases a reserved DB instance offering. */
    purchaseReservedDBInstancesOffering: bindOperation(
      purchaseReservedDBInstancesOfferingOperation,
    ),
    /** You might need to reboot your DB cluster, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB cluster parameter group associated with the DB cluster, reboot the DB cluster for the changes to take effect. */
    rebootDBCluster: bindOperation(rebootDBClusterOperation),
    /** You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. */
    rebootDBInstance: bindOperation(rebootDBInstanceOperation),
    /** You might need to reboot your DB shard group, usually for maintenance reasons. For example, if you make certain modifications, reboot the DB shard group for the changes to take effect. */
    rebootDBShardGroup: bindOperation(rebootDBShardGroupOperation),
    /** Associate one or more DBProxyTarget data structures with a DBProxyTargetGroup. */
    registerDBProxyTargets: bindOperation(registerDBProxyTargetsOperation),
    /** Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region. */
    removeFromGlobalCluster: bindOperation(removeFromGlobalClusterOperation),
    /** Removes the asssociation of an Amazon Web Services Identity and Access Management (IAM) role from a DB cluster. Success means AWS accepted the request. */
    removeRoleFromDBCluster: bindOperation(removeRoleFromDBClusterOperation),
    /** Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance. Success means AWS accepted the request. */
    removeRoleFromDBInstance: bindOperation(removeRoleFromDBInstanceOperation),
    /** Removes a source identifier from an existing RDS event notification subscription. */
    removeSourceIdentifierFromSubscription: bindOperation(
      removeSourceIdentifierFromSubscriptionOperation,
    ),
    /** Removes metadata tags from an Amazon RDS resource. Success means AWS accepted the request. */
    removeTagsFromResource: bindOperation(removeTagsFromResourceOperation),
    /** Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
    resetDBClusterParameterGroup: bindOperation(
      resetDBClusterParameterGroupOperation,
    ),
    /** Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request. */
    resetDBParameterGroup: bindOperation(resetDBParameterGroupOperation),
    /** Creates an Amazon Aurora DB cluster from MySQL data stored in an Amazon S3 bucket. Amazon RDS must be authorized to access the Amazon S3 bucket and the data must be created using the Percona XtraBackup utility as described in Migrating Data from MySQL by Using an Amazon S3 Bucket in the Amazon Aurora User Guide. */
    restoreDBClusterFromS3: bindOperation(restoreDBClusterFromS3Operation),
    /** Creates a new DB cluster from a DB snapshot or DB cluster snapshot. */
    restoreDBClusterFromSnapshot: bindOperation(
      restoreDBClusterFromSnapshotOperation,
    ),
    /** Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group. Unless the RestoreType is set to copy-on-write, the restore may occur in a different Availability Zone (AZ) from the original DB cluster. The AZ where RDS restores the DB cluster depends on the AZs in the specified subnet group. */
    restoreDBClusterToPointInTime: bindOperation(
      restoreDBClusterToPointInTimeOperation,
    ),
    /** Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment. */
    restoreDBInstanceFromDBSnapshot: bindOperation(
      restoreDBInstanceFromDBSnapshotOperation,
    ),
    /** Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see Restoring a backup into an Amazon RDS for MySQL DB instance in the Amazon RDS User Guide. */
    restoreDBInstanceFromS3: bindOperation(restoreDBInstanceFromS3Operation),
    /** Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property. */
    restoreDBInstanceToPointInTime: bindOperation(
      restoreDBInstanceToPointInTimeOperation,
    ),
    /** Revokes ingress from a DBSecurityGroup for previously authorized IP ranges or EC2 or VPC security groups. Required parameters for this API are one of CIDRIP, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId). */
    revokeDBSecurityGroupIngress: bindOperation(
      revokeDBSecurityGroupIngressOperation,
    ),
    /** Starts a database activity stream to monitor activity on the database. For more information, see Monitoring Amazon Aurora with Database Activity Streams in the Amazon Aurora User Guide or Monitoring Amazon RDS with Database Activity Streams in the Amazon RDS User Guide. */
    startActivityStream: bindOperation(startActivityStreamOperation),
    /** Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster operation. */
    startDBCluster: bindOperation(startDBClusterOperation),
    /** Starts an Amazon RDS DB instance that was stopped using the Amazon Web Services console, the stop-db-instance CLI command, or the StopDBInstance operation. */
    startDBInstance: bindOperation(startDBInstanceOperation),
    /** Enables replication of automated backups to a different Amazon Web Services Region. */
    startDBInstanceAutomatedBackupsReplication: bindOperation(
      startDBInstanceAutomatedBackupsReplicationOperation,
    ),
    /** Starts an export of DB snapshot or DB cluster data to Amazon S3. The provided IAM role must have access to the S3 bucket. */
    startExportTask: bindOperation(startExportTaskOperation),
    /** Stops a database activity stream that was started using the Amazon Web Services console, the start-activity-stream CLI command, or the StartActivityStream operation. */
    stopActivityStream: bindOperation(stopActivityStreamOperation),
    /** Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster's metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary. */
    stopDBCluster: bindOperation(stopDBClusterOperation),
    /** Stops an Amazon RDS DB instance temporarily. When you stop a DB instance, Amazon RDS retains the DB instance's metadata, including its endpoint, DB parameter group, and option group membership. Amazon RDS also retains the transaction logs so you can do a point-in-time restore if necessary. The instance restarts automatically after 7 days. */
    stopDBInstance: bindOperation(stopDBInstanceOperation),
    /** Stops automated backup replication for a DB instance. */
    stopDBInstanceAutomatedBackupsReplication: bindOperation(
      stopDBInstanceAutomatedBackupsReplicationOperation,
    ),
    /** Switches over a blue/green deployment. */
    switchoverBlueGreenDeployment: bindOperation(
      switchoverBlueGreenDeploymentOperation,
    ),
    /** Switches over the specified secondary DB cluster to be the new primary DB cluster in the global database cluster. Switchover operations were previously called "managed planned failovers." */
    switchoverGlobalCluster: bindOperation(switchoverGlobalClusterOperation),
    /** Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database. */
    switchoverReadReplica: bindOperation(switchoverReadReplicaOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBlueGreenDeploymentsPages: bindOperationPages(
      describeBlueGreenDeploymentsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCertificatesPages: bindOperationPages(
      describeCertificatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBCapacityReservationsPages: bindOperationPages(
      describeDBCapacityReservationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterAutomatedBackupsPages: bindOperationPages(
      describeDBClusterAutomatedBackupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterBacktracksPages: bindOperationPages(
      describeDBClusterBacktracksOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterEndpointsPages: bindOperationPages(
      describeDBClusterEndpointsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterParameterGroupsPages: bindOperationPages(
      describeDBClusterParameterGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterParametersPages: bindOperationPages(
      describeDBClusterParametersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterSnapshotsPages: bindOperationPages(
      describeDBClusterSnapshotsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClustersPages: bindOperationPages(describeDBClustersOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBEngineVersionsPages: bindOperationPages(
      describeDBEngineVersionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBInstanceAutomatedBackupsPages: bindOperationPages(
      describeDBInstanceAutomatedBackupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBInstancesPages: bindOperationPages(describeDBInstancesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBLogFilesPages: bindOperationPages(describeDBLogFilesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBMajorEngineVersionsPages: bindOperationPages(
      describeDBMajorEngineVersionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBParameterGroupsPages: bindOperationPages(
      describeDBParameterGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBParametersPages: bindOperationPages(
      describeDBParametersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBProxiesPages: bindOperationPages(describeDBProxiesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBProxyEndpointsPages: bindOperationPages(
      describeDBProxyEndpointsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBProxyTargetGroupsPages: bindOperationPages(
      describeDBProxyTargetGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBProxyTargetsPages: bindOperationPages(
      describeDBProxyTargetsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBRecommendationsPages: bindOperationPages(
      describeDBRecommendationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBSecurityGroupsPages: bindOperationPages(
      describeDBSecurityGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBSnapshotTenantDatabasesPages: bindOperationPages(
      describeDBSnapshotTenantDatabasesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBSnapshotsPages: bindOperationPages(describeDBSnapshotsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBSubnetGroupsPages: bindOperationPages(
      describeDBSubnetGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEngineDefaultClusterParametersPages: bindOperationPages(
      describeEngineDefaultClusterParametersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEngineDefaultParametersPages: bindOperationPages(
      describeEngineDefaultParametersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEventSubscriptionsPages: bindOperationPages(
      describeEventSubscriptionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEventsPages: bindOperationPages(describeEventsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeExportTasksPages: bindOperationPages(describeExportTasksOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeGlobalClustersPages: bindOperationPages(
      describeGlobalClustersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIntegrationsPages: bindOperationPages(
      describeIntegrationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOptionGroupOptionsPages: bindOperationPages(
      describeOptionGroupOptionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOptionGroupsPages: bindOperationPages(
      describeOptionGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrderableDBInstanceOptionsPages: bindOperationPages(
      describeOrderableDBInstanceOptionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePendingMaintenanceActionsPages: bindOperationPages(
      describePendingMaintenanceActionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReservedDBInstancesPages: bindOperationPages(
      describeReservedDBInstancesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReservedDBInstancesOfferingsPages: bindOperationPages(
      describeReservedDBInstancesOfferingsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeServerlessV2PlatformVersionsPages: bindOperationPages(
      describeServerlessV2PlatformVersionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSourceRegionsPages: bindOperationPages(
      describeSourceRegionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTenantDatabasesPages: bindOperationPages(
      describeTenantDatabasesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    downloadDBLogFilePortionPages: bindOperationPages(
      downloadDBLogFilePortionOperation,
    ),
  };
});
