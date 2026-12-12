import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as FxSchema from "effect/Schema";
import * as Schemas from "./schemas.js";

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

const rdsErrorDBClusterNotFoundFault = {
  name: "DBClusterNotFoundFault",
  code: "DBClusterNotFoundFault",
  retryable: null,
  schema: Schemas.DBClusterNotFoundFault,
};

const rdsErrorDBClusterRoleAlreadyExistsFault = {
  name: "DBClusterRoleAlreadyExistsFault",
  code: "DBClusterRoleAlreadyExists",
  retryable: null,
  schema: Schemas.DBClusterRoleAlreadyExistsFault,
};

const rdsErrorDBClusterRoleQuotaExceededFault = {
  name: "DBClusterRoleQuotaExceededFault",
  code: "DBClusterRoleQuotaExceeded",
  retryable: null,
  schema: Schemas.DBClusterRoleQuotaExceededFault,
};

const rdsErrorInvalidDBClusterStateFault = {
  name: "InvalidDBClusterStateFault",
  code: "InvalidDBClusterStateFault",
  retryable: null,
  schema: Schemas.InvalidDBClusterStateFault,
};

const rdsErrorDBInstanceNotFoundFault = {
  name: "DBInstanceNotFoundFault",
  code: "DBInstanceNotFound",
  retryable: null,
  schema: Schemas.DBInstanceNotFoundFault,
};

const rdsErrorDBInstanceRoleAlreadyExistsFault = {
  name: "DBInstanceRoleAlreadyExistsFault",
  code: "DBInstanceRoleAlreadyExists",
  retryable: null,
  schema: Schemas.DBInstanceRoleAlreadyExistsFault,
};

const rdsErrorDBInstanceRoleQuotaExceededFault = {
  name: "DBInstanceRoleQuotaExceededFault",
  code: "DBInstanceRoleQuotaExceeded",
  retryable: null,
  schema: Schemas.DBInstanceRoleQuotaExceededFault,
};

const rdsErrorInvalidDBInstanceStateFault = {
  name: "InvalidDBInstanceStateFault",
  code: "InvalidDBInstanceState",
  retryable: null,
  schema: Schemas.InvalidDBInstanceStateFault,
};

const rdsErrorSourceNotFoundFault = {
  name: "SourceNotFoundFault",
  code: "SourceNotFound",
  retryable: null,
  schema: Schemas.SourceNotFoundFault,
};

const rdsErrorSubscriptionNotFoundFault = {
  name: "SubscriptionNotFoundFault",
  code: "SubscriptionNotFound",
  retryable: null,
  schema: Schemas.SubscriptionNotFoundFault,
};

const rdsErrorBlueGreenDeploymentNotFoundFault = {
  name: "BlueGreenDeploymentNotFoundFault",
  code: "BlueGreenDeploymentNotFoundFault",
  retryable: null,
  schema: Schemas.BlueGreenDeploymentNotFoundFault,
};

const rdsErrorDBCapacityReservationNotFoundFault = {
  name: "DBCapacityReservationNotFoundFault",
  code: "DBCapacityReservationNotFound",
  retryable: null,
  schema: Schemas.DBCapacityReservationNotFoundFault,
};

const rdsErrorDBProxyEndpointNotFoundFault = {
  name: "DBProxyEndpointNotFoundFault",
  code: "DBProxyEndpointNotFoundFault",
  retryable: null,
  schema: Schemas.DBProxyEndpointNotFoundFault,
};

const rdsErrorDBProxyNotFoundFault = {
  name: "DBProxyNotFoundFault",
  code: "DBProxyNotFoundFault",
  retryable: null,
  schema: Schemas.DBProxyNotFoundFault,
};

const rdsErrorDBProxyTargetGroupNotFoundFault = {
  name: "DBProxyTargetGroupNotFoundFault",
  code: "DBProxyTargetGroupNotFoundFault",
  retryable: null,
  schema: Schemas.DBProxyTargetGroupNotFoundFault,
};

const rdsErrorDBShardGroupNotFoundFault = {
  name: "DBShardGroupNotFoundFault",
  code: "DBShardGroupNotFound",
  retryable: null,
  schema: Schemas.DBShardGroupNotFoundFault,
};

const rdsErrorDBSnapshotNotFoundFault = {
  name: "DBSnapshotNotFoundFault",
  code: "DBSnapshotNotFound",
  retryable: null,
  schema: Schemas.DBSnapshotNotFoundFault,
};

const rdsErrorDBSnapshotTenantDatabaseNotFoundFault = {
  name: "DBSnapshotTenantDatabaseNotFoundFault",
  code: "DBSnapshotTenantDatabaseNotFoundFault",
  retryable: null,
  schema: Schemas.DBSnapshotTenantDatabaseNotFoundFault,
};

const rdsErrorIntegrationNotFoundFault = {
  name: "IntegrationNotFoundFault",
  code: "IntegrationNotFoundFault",
  retryable: null,
  schema: Schemas.IntegrationNotFoundFault,
};

const rdsErrorInvalidDBClusterEndpointStateFault = {
  name: "InvalidDBClusterEndpointStateFault",
  code: "InvalidDBClusterEndpointStateFault",
  retryable: null,
  schema: Schemas.InvalidDBClusterEndpointStateFault,
};

const rdsErrorTenantDatabaseNotFoundFault = {
  name: "TenantDatabaseNotFoundFault",
  code: "TenantDatabaseNotFound",
  retryable: null,
  schema: Schemas.TenantDatabaseNotFoundFault,
};

const rdsErrorResourceNotFoundFault = {
  name: "ResourceNotFoundFault",
  code: "ResourceNotFoundFault",
  retryable: null,
  schema: Schemas.ResourceNotFoundFault,
};

const rdsErrorAuthorizationAlreadyExistsFault = {
  name: "AuthorizationAlreadyExistsFault",
  code: "AuthorizationAlreadyExists",
  retryable: null,
  schema: Schemas.AuthorizationAlreadyExistsFault,
};

const rdsErrorAuthorizationQuotaExceededFault = {
  name: "AuthorizationQuotaExceededFault",
  code: "AuthorizationQuotaExceeded",
  retryable: null,
  schema: Schemas.AuthorizationQuotaExceededFault,
};

const rdsErrorDBSecurityGroupNotFoundFault = {
  name: "DBSecurityGroupNotFoundFault",
  code: "DBSecurityGroupNotFound",
  retryable: null,
  schema: Schemas.DBSecurityGroupNotFoundFault,
};

const rdsErrorInvalidDBSecurityGroupStateFault = {
  name: "InvalidDBSecurityGroupStateFault",
  code: "InvalidDBSecurityGroupState",
  retryable: null,
  schema: Schemas.InvalidDBSecurityGroupStateFault,
};

const rdsErrorInvalidDBCapacityReservationStateFault = {
  name: "InvalidDBCapacityReservationStateFault",
  code: "InvalidDBCapacityReservationState",
  retryable: null,
  schema: Schemas.InvalidDBCapacityReservationStateFault,
};

const rdsErrorExportTaskNotFoundFault = {
  name: "ExportTaskNotFoundFault",
  code: "ExportTaskNotFound",
  retryable: null,
  schema: Schemas.ExportTaskNotFoundFault,
};

const rdsErrorInvalidExportTaskStateFault = {
  name: "InvalidExportTaskStateFault",
  code: "InvalidExportTaskStateFault",
  retryable: null,
  schema: Schemas.InvalidExportTaskStateFault,
};

const rdsErrorDBParameterGroupAlreadyExistsFault = {
  name: "DBParameterGroupAlreadyExistsFault",
  code: "DBParameterGroupAlreadyExists",
  retryable: null,
  schema: Schemas.DBParameterGroupAlreadyExistsFault,
};

const rdsErrorDBParameterGroupNotFoundFault = {
  name: "DBParameterGroupNotFoundFault",
  code: "DBParameterGroupNotFound",
  retryable: null,
  schema: Schemas.DBParameterGroupNotFoundFault,
};

const rdsErrorDBParameterGroupQuotaExceededFault = {
  name: "DBParameterGroupQuotaExceededFault",
  code: "DBParameterGroupQuotaExceeded",
  retryable: null,
  schema: Schemas.DBParameterGroupQuotaExceededFault,
};

const rdsErrorDBClusterSnapshotAlreadyExistsFault = {
  name: "DBClusterSnapshotAlreadyExistsFault",
  code: "DBClusterSnapshotAlreadyExistsFault",
  retryable: null,
  schema: Schemas.DBClusterSnapshotAlreadyExistsFault,
};

const rdsErrorDBClusterSnapshotNotFoundFault = {
  name: "DBClusterSnapshotNotFoundFault",
  code: "DBClusterSnapshotNotFoundFault",
  retryable: null,
  schema: Schemas.DBClusterSnapshotNotFoundFault,
};

const rdsErrorInvalidDBClusterSnapshotStateFault = {
  name: "InvalidDBClusterSnapshotStateFault",
  code: "InvalidDBClusterSnapshotStateFault",
  retryable: null,
  schema: Schemas.InvalidDBClusterSnapshotStateFault,
};

const rdsErrorKMSKeyNotAccessibleFault = {
  name: "KMSKeyNotAccessibleFault",
  code: "KMSKeyNotAccessibleFault",
  retryable: null,
  schema: Schemas.KMSKeyNotAccessibleFault,
};

const rdsErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceeded",
  retryable: null,
  schema: Schemas.SnapshotQuotaExceededFault,
};

const rdsErrorCustomAvailabilityZoneNotFoundFault = {
  name: "CustomAvailabilityZoneNotFoundFault",
  code: "CustomAvailabilityZoneNotFound",
  retryable: null,
  schema: Schemas.CustomAvailabilityZoneNotFoundFault,
};

const rdsErrorDBSnapshotAlreadyExistsFault = {
  name: "DBSnapshotAlreadyExistsFault",
  code: "DBSnapshotAlreadyExists",
  retryable: null,
  schema: Schemas.DBSnapshotAlreadyExistsFault,
};

const rdsErrorInvalidDBSnapshotStateFault = {
  name: "InvalidDBSnapshotStateFault",
  code: "InvalidDBSnapshotState",
  retryable: null,
  schema: Schemas.InvalidDBSnapshotStateFault,
};

const rdsErrorOptionGroupAlreadyExistsFault = {
  name: "OptionGroupAlreadyExistsFault",
  code: "OptionGroupAlreadyExistsFault",
  retryable: null,
  schema: Schemas.OptionGroupAlreadyExistsFault,
};

const rdsErrorOptionGroupNotFoundFault = {
  name: "OptionGroupNotFoundFault",
  code: "OptionGroupNotFoundFault",
  retryable: null,
  schema: Schemas.OptionGroupNotFoundFault,
};

const rdsErrorOptionGroupQuotaExceededFault = {
  name: "OptionGroupQuotaExceededFault",
  code: "OptionGroupQuotaExceededFault",
  retryable: null,
  schema: Schemas.OptionGroupQuotaExceededFault,
};

const rdsErrorBlueGreenDeploymentAlreadyExistsFault = {
  name: "BlueGreenDeploymentAlreadyExistsFault",
  code: "BlueGreenDeploymentAlreadyExistsFault",
  retryable: null,
  schema: Schemas.BlueGreenDeploymentAlreadyExistsFault,
};

const rdsErrorDBClusterParameterGroupNotFoundFault = {
  name: "DBClusterParameterGroupNotFoundFault",
  code: "DBClusterParameterGroupNotFound",
  retryable: null,
  schema: Schemas.DBClusterParameterGroupNotFoundFault,
};

const rdsErrorDBClusterQuotaExceededFault = {
  name: "DBClusterQuotaExceededFault",
  code: "DBClusterQuotaExceededFault",
  retryable: null,
  schema: Schemas.DBClusterQuotaExceededFault,
};

const rdsErrorInstanceQuotaExceededFault = {
  name: "InstanceQuotaExceededFault",
  code: "InstanceQuotaExceeded",
  retryable: null,
  schema: Schemas.InstanceQuotaExceededFault,
};

const rdsErrorSourceClusterNotSupportedFault = {
  name: "SourceClusterNotSupportedFault",
  code: "SourceClusterNotSupportedFault",
  retryable: null,
  schema: Schemas.SourceClusterNotSupportedFault,
};

const rdsErrorSourceDatabaseNotSupportedFault = {
  name: "SourceDatabaseNotSupportedFault",
  code: "SourceDatabaseNotSupportedFault",
  retryable: null,
  schema: Schemas.SourceDatabaseNotSupportedFault,
};

const rdsErrorStorageQuotaExceededFault = {
  name: "StorageQuotaExceededFault",
  code: "StorageQuotaExceeded",
  retryable: null,
  schema: Schemas.StorageQuotaExceededFault,
};

const rdsErrorCreateCustomDBEngineVersionFault = {
  name: "CreateCustomDBEngineVersionFault",
  code: "CreateCustomDBEngineVersionFault",
  retryable: null,
  schema: Schemas.CreateCustomDBEngineVersionFault,
};

const rdsErrorCustomDBEngineVersionAlreadyExistsFault = {
  name: "CustomDBEngineVersionAlreadyExistsFault",
  code: "CustomDBEngineVersionAlreadyExistsFault",
  retryable: null,
  schema: Schemas.CustomDBEngineVersionAlreadyExistsFault,
};

const rdsErrorCustomDBEngineVersionNotFoundFault = {
  name: "CustomDBEngineVersionNotFoundFault",
  code: "CustomDBEngineVersionNotFoundFault",
  retryable: null,
  schema: Schemas.CustomDBEngineVersionNotFoundFault,
};

const rdsErrorCustomDBEngineVersionQuotaExceededFault = {
  name: "CustomDBEngineVersionQuotaExceededFault",
  code: "CustomDBEngineVersionQuotaExceededFault",
  retryable: null,
  schema: Schemas.CustomDBEngineVersionQuotaExceededFault,
};

const rdsErrorEc2ImagePropertiesNotSupportedFault = {
  name: "Ec2ImagePropertiesNotSupportedFault",
  code: "Ec2ImagePropertiesNotSupportedFault",
  retryable: null,
  schema: Schemas.Ec2ImagePropertiesNotSupportedFault,
};

const rdsErrorInvalidCustomDBEngineVersionStateFault = {
  name: "InvalidCustomDBEngineVersionStateFault",
  code: "InvalidCustomDBEngineVersionStateFault",
  retryable: null,
  schema: Schemas.InvalidCustomDBEngineVersionStateFault,
};

const rdsErrorDBCapacityReservationAlreadyExistsFault = {
  name: "DBCapacityReservationAlreadyExistsFault",
  code: "DBCapacityReservationAlreadyExists",
  retryable: null,
  schema: Schemas.DBCapacityReservationAlreadyExistsFault,
};

const rdsErrorDBCapacityReservationUnsupportedFault = {
  name: "DBCapacityReservationUnsupportedFault",
  code: "DBCapacityReservationUnsupported",
  retryable: null,
  schema: Schemas.DBCapacityReservationUnsupportedFault,
};

const rdsErrorInsufficientDBInstanceCapacityFault = {
  name: "InsufficientDBInstanceCapacityFault",
  code: "InsufficientDBInstanceCapacity",
  retryable: null,
  schema: Schemas.InsufficientDBInstanceCapacityFault,
};

const rdsErrorDBClusterAlreadyExistsFault = {
  name: "DBClusterAlreadyExistsFault",
  code: "DBClusterAlreadyExistsFault",
  retryable: null,
  schema: Schemas.DBClusterAlreadyExistsFault,
};

const rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs = {
  name: "DBSubnetGroupDoesNotCoverEnoughAZs",
  code: "DBSubnetGroupDoesNotCoverEnoughAZs",
  retryable: null,
  schema: Schemas.DBSubnetGroupDoesNotCoverEnoughAZs,
};

const rdsErrorDBSubnetGroupNotFoundFault = {
  name: "DBSubnetGroupNotFoundFault",
  code: "DBSubnetGroupNotFoundFault",
  retryable: null,
  schema: Schemas.DBSubnetGroupNotFoundFault,
};

const rdsErrorDomainNotFoundFault = {
  name: "DomainNotFoundFault",
  code: "DomainNotFoundFault",
  retryable: null,
  schema: Schemas.DomainNotFoundFault,
};

const rdsErrorGlobalClusterNotFoundFault = {
  name: "GlobalClusterNotFoundFault",
  code: "GlobalClusterNotFoundFault",
  retryable: null,
  schema: Schemas.GlobalClusterNotFoundFault,
};

const rdsErrorInsufficientStorageClusterCapacityFault = {
  name: "InsufficientStorageClusterCapacityFault",
  code: "InsufficientStorageClusterCapacity",
  retryable: null,
  schema: Schemas.InsufficientStorageClusterCapacityFault,
};

const rdsErrorInvalidDBSubnetGroupFault = {
  name: "InvalidDBSubnetGroupFault",
  code: "InvalidDBSubnetGroupFault",
  retryable: null,
  schema: Schemas.InvalidDBSubnetGroupFault,
};

const rdsErrorInvalidDBSubnetGroupStateFault = {
  name: "InvalidDBSubnetGroupStateFault",
  code: "InvalidDBSubnetGroupStateFault",
  retryable: null,
  schema: Schemas.InvalidDBSubnetGroupStateFault,
};

const rdsErrorInvalidGlobalClusterStateFault = {
  name: "InvalidGlobalClusterStateFault",
  code: "InvalidGlobalClusterStateFault",
  retryable: null,
  schema: Schemas.InvalidGlobalClusterStateFault,
};

const rdsErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas.InvalidSubnet,
};

const rdsErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: Schemas.InvalidVPCNetworkStateFault,
};

const rdsErrorNetworkTypeNotSupported = {
  name: "NetworkTypeNotSupported",
  code: "NetworkTypeNotSupported",
  retryable: null,
  schema: Schemas.NetworkTypeNotSupported,
};

const rdsErrorStorageTypeNotSupportedFault = {
  name: "StorageTypeNotSupportedFault",
  code: "StorageTypeNotSupported",
  retryable: null,
  schema: Schemas.StorageTypeNotSupportedFault,
};

const rdsErrorVpcEncryptionControlViolationException = {
  name: "VpcEncryptionControlViolationException",
  code: "VpcEncryptionControlViolationException",
  retryable: null,
  schema: Schemas.VpcEncryptionControlViolationException,
};

const rdsErrorDBClusterEndpointAlreadyExistsFault = {
  name: "DBClusterEndpointAlreadyExistsFault",
  code: "DBClusterEndpointAlreadyExistsFault",
  retryable: null,
  schema: Schemas.DBClusterEndpointAlreadyExistsFault,
};

const rdsErrorDBClusterEndpointQuotaExceededFault = {
  name: "DBClusterEndpointQuotaExceededFault",
  code: "DBClusterEndpointQuotaExceededFault",
  retryable: null,
  schema: Schemas.DBClusterEndpointQuotaExceededFault,
};

const rdsErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: Schemas.AuthorizationNotFoundFault,
};

const rdsErrorBackupPolicyNotFoundFault = {
  name: "BackupPolicyNotFoundFault",
  code: "BackupPolicyNotFoundFault",
  retryable: null,
  schema: Schemas.BackupPolicyNotFoundFault,
};

const rdsErrorCertificateNotFoundFault = {
  name: "CertificateNotFoundFault",
  code: "CertificateNotFound",
  retryable: null,
  schema: Schemas.CertificateNotFoundFault,
};

const rdsErrorDBInstanceAlreadyExistsFault = {
  name: "DBInstanceAlreadyExistsFault",
  code: "DBInstanceAlreadyExists",
  retryable: null,
  schema: Schemas.DBInstanceAlreadyExistsFault,
};

const rdsErrorProvisionedIopsNotAvailableInAZFault = {
  name: "ProvisionedIopsNotAvailableInAZFault",
  code: "ProvisionedIopsNotAvailableInAZFault",
  retryable: null,
  schema: Schemas.ProvisionedIopsNotAvailableInAZFault,
};

const rdsErrorTenantDatabaseQuotaExceededFault = {
  name: "TenantDatabaseQuotaExceededFault",
  code: "TenantDatabaseQuotaExceeded",
  retryable: null,
  schema: Schemas.TenantDatabaseQuotaExceededFault,
};

const rdsErrorDBSubnetGroupNotAllowedFault = {
  name: "DBSubnetGroupNotAllowedFault",
  code: "DBSubnetGroupNotAllowedFault",
  retryable: null,
  schema: Schemas.DBSubnetGroupNotAllowedFault,
};

const rdsErrorDBProxyAlreadyExistsFault = {
  name: "DBProxyAlreadyExistsFault",
  code: "DBProxyAlreadyExistsFault",
  retryable: null,
  schema: Schemas.DBProxyAlreadyExistsFault,
};

const rdsErrorDBProxyQuotaExceededFault = {
  name: "DBProxyQuotaExceededFault",
  code: "DBProxyQuotaExceededFault",
  retryable: null,
  schema: Schemas.DBProxyQuotaExceededFault,
};

const rdsErrorDBProxyEndpointAlreadyExistsFault = {
  name: "DBProxyEndpointAlreadyExistsFault",
  code: "DBProxyEndpointAlreadyExistsFault",
  retryable: null,
  schema: Schemas.DBProxyEndpointAlreadyExistsFault,
};

const rdsErrorDBProxyEndpointQuotaExceededFault = {
  name: "DBProxyEndpointQuotaExceededFault",
  code: "DBProxyEndpointQuotaExceededFault",
  retryable: null,
  schema: Schemas.DBProxyEndpointQuotaExceededFault,
};

const rdsErrorInvalidDBProxyStateFault = {
  name: "InvalidDBProxyStateFault",
  code: "InvalidDBProxyStateFault",
  retryable: null,
  schema: Schemas.InvalidDBProxyStateFault,
};

const rdsErrorDBSecurityGroupAlreadyExistsFault = {
  name: "DBSecurityGroupAlreadyExistsFault",
  code: "DBSecurityGroupAlreadyExists",
  retryable: null,
  schema: Schemas.DBSecurityGroupAlreadyExistsFault,
};

const rdsErrorDBSecurityGroupNotSupportedFault = {
  name: "DBSecurityGroupNotSupportedFault",
  code: "DBSecurityGroupNotSupported",
  retryable: null,
  schema: Schemas.DBSecurityGroupNotSupportedFault,
};

const rdsErrorDBSecurityGroupQuotaExceededFault = {
  name: "DBSecurityGroupQuotaExceededFault",
  code: "QuotaExceeded.DBSecurityGroup",
  retryable: null,
  schema: Schemas.DBSecurityGroupQuotaExceededFault,
};

const rdsErrorDBShardGroupAlreadyExistsFault = {
  name: "DBShardGroupAlreadyExistsFault",
  code: "DBShardGroupAlreadyExists",
  retryable: null,
  schema: Schemas.DBShardGroupAlreadyExistsFault,
};

const rdsErrorMaxDBShardGroupLimitReached = {
  name: "MaxDBShardGroupLimitReached",
  code: "MaxDBShardGroupLimitReached",
  retryable: null,
  schema: Schemas.MaxDBShardGroupLimitReached,
};

const rdsErrorUnsupportedDBEngineVersionFault = {
  name: "UnsupportedDBEngineVersionFault",
  code: "UnsupportedDBEngineVersion",
  retryable: null,
  schema: Schemas.UnsupportedDBEngineVersionFault,
};

const rdsErrorDBSubnetGroupAlreadyExistsFault = {
  name: "DBSubnetGroupAlreadyExistsFault",
  code: "DBSubnetGroupAlreadyExists",
  retryable: null,
  schema: Schemas.DBSubnetGroupAlreadyExistsFault,
};

const rdsErrorDBSubnetGroupQuotaExceededFault = {
  name: "DBSubnetGroupQuotaExceededFault",
  code: "DBSubnetGroupQuotaExceeded",
  retryable: null,
  schema: Schemas.DBSubnetGroupQuotaExceededFault,
};

const rdsErrorDBSubnetQuotaExceededFault = {
  name: "DBSubnetQuotaExceededFault",
  code: "DBSubnetQuotaExceededFault",
  retryable: null,
  schema: Schemas.DBSubnetQuotaExceededFault,
};

const rdsErrorEventSubscriptionQuotaExceededFault = {
  name: "EventSubscriptionQuotaExceededFault",
  code: "EventSubscriptionQuotaExceeded",
  retryable: null,
  schema: Schemas.EventSubscriptionQuotaExceededFault,
};

const rdsErrorSNSInvalidTopicFault = {
  name: "SNSInvalidTopicFault",
  code: "SNSInvalidTopic",
  retryable: null,
  schema: Schemas.SNSInvalidTopicFault,
};

const rdsErrorSNSNoAuthorizationFault = {
  name: "SNSNoAuthorizationFault",
  code: "SNSNoAuthorization",
  retryable: null,
  schema: Schemas.SNSNoAuthorizationFault,
};

const rdsErrorSNSTopicArnNotFoundFault = {
  name: "SNSTopicArnNotFoundFault",
  code: "SNSTopicArnNotFound",
  retryable: null,
  schema: Schemas.SNSTopicArnNotFoundFault,
};

const rdsErrorSubscriptionAlreadyExistFault = {
  name: "SubscriptionAlreadyExistFault",
  code: "SubscriptionAlreadyExist",
  retryable: null,
  schema: Schemas.SubscriptionAlreadyExistFault,
};

const rdsErrorSubscriptionCategoryNotFoundFault = {
  name: "SubscriptionCategoryNotFoundFault",
  code: "SubscriptionCategoryNotFound",
  retryable: null,
  schema: Schemas.SubscriptionCategoryNotFoundFault,
};

const rdsErrorGlobalClusterAlreadyExistsFault = {
  name: "GlobalClusterAlreadyExistsFault",
  code: "GlobalClusterAlreadyExistsFault",
  retryable: null,
  schema: Schemas.GlobalClusterAlreadyExistsFault,
};

const rdsErrorGlobalClusterQuotaExceededFault = {
  name: "GlobalClusterQuotaExceededFault",
  code: "GlobalClusterQuotaExceededFault",
  retryable: null,
  schema: Schemas.GlobalClusterQuotaExceededFault,
};

const rdsErrorInvalidDBShardGroupStateFault = {
  name: "InvalidDBShardGroupStateFault",
  code: "InvalidDBShardGroupState",
  retryable: null,
  schema: Schemas.InvalidDBShardGroupStateFault,
};

const rdsErrorIntegrationAlreadyExistsFault = {
  name: "IntegrationAlreadyExistsFault",
  code: "IntegrationAlreadyExistsFault",
  retryable: null,
  schema: Schemas.IntegrationAlreadyExistsFault,
};

const rdsErrorIntegrationConflictOperationFault = {
  name: "IntegrationConflictOperationFault",
  code: "IntegrationConflictOperationFault",
  retryable: null,
  schema: Schemas.IntegrationConflictOperationFault,
};

const rdsErrorIntegrationQuotaExceededFault = {
  name: "IntegrationQuotaExceededFault",
  code: "IntegrationQuotaExceededFault",
  retryable: null,
  schema: Schemas.IntegrationQuotaExceededFault,
};

const rdsErrorTenantDatabaseAlreadyExistsFault = {
  name: "TenantDatabaseAlreadyExistsFault",
  code: "TenantDatabaseAlreadyExists",
  retryable: null,
  schema: Schemas.TenantDatabaseAlreadyExistsFault,
};

const rdsErrorInvalidBlueGreenDeploymentStateFault = {
  name: "InvalidBlueGreenDeploymentStateFault",
  code: "InvalidBlueGreenDeploymentStateFault",
  retryable: null,
  schema: Schemas.InvalidBlueGreenDeploymentStateFault,
};

const rdsErrorDBClusterAutomatedBackupQuotaExceededFault = {
  name: "DBClusterAutomatedBackupQuotaExceededFault",
  code: "DBClusterAutomatedBackupQuotaExceededFault",
  retryable: null,
  schema: Schemas.DBClusterAutomatedBackupQuotaExceededFault,
};

const rdsErrorDBClusterAutomatedBackupNotFoundFault = {
  name: "DBClusterAutomatedBackupNotFoundFault",
  code: "DBClusterAutomatedBackupNotFoundFault",
  retryable: null,
  schema: Schemas.DBClusterAutomatedBackupNotFoundFault,
};

const rdsErrorInvalidDBClusterAutomatedBackupStateFault = {
  name: "InvalidDBClusterAutomatedBackupStateFault",
  code: "InvalidDBClusterAutomatedBackupStateFault",
  retryable: null,
  schema: Schemas.InvalidDBClusterAutomatedBackupStateFault,
};

const rdsErrorDBClusterEndpointNotFoundFault = {
  name: "DBClusterEndpointNotFoundFault",
  code: "DBClusterEndpointNotFoundFault",
  retryable: null,
  schema: Schemas.DBClusterEndpointNotFoundFault,
};

const rdsErrorInvalidDBParameterGroupStateFault = {
  name: "InvalidDBParameterGroupStateFault",
  code: "InvalidDBParameterGroupState",
  retryable: null,
  schema: Schemas.InvalidDBParameterGroupStateFault,
};

const rdsErrorDBInstanceAutomatedBackupQuotaExceededFault = {
  name: "DBInstanceAutomatedBackupQuotaExceededFault",
  code: "DBInstanceAutomatedBackupQuotaExceeded",
  retryable: null,
  schema: Schemas.DBInstanceAutomatedBackupQuotaExceededFault,
};

const rdsErrorDBInstanceAutomatedBackupNotFoundFault = {
  name: "DBInstanceAutomatedBackupNotFoundFault",
  code: "DBInstanceAutomatedBackupNotFound",
  retryable: null,
  schema: Schemas.DBInstanceAutomatedBackupNotFoundFault,
};

const rdsErrorInvalidDBInstanceAutomatedBackupStateFault = {
  name: "InvalidDBInstanceAutomatedBackupStateFault",
  code: "InvalidDBInstanceAutomatedBackupState",
  retryable: null,
  schema: Schemas.InvalidDBInstanceAutomatedBackupStateFault,
};

const rdsErrorInvalidDBProxyEndpointStateFault = {
  name: "InvalidDBProxyEndpointStateFault",
  code: "InvalidDBProxyEndpointStateFault",
  retryable: null,
  schema: Schemas.InvalidDBProxyEndpointStateFault,
};

const rdsErrorInvalidDBSubnetStateFault = {
  name: "InvalidDBSubnetStateFault",
  code: "InvalidDBSubnetStateFault",
  retryable: null,
  schema: Schemas.InvalidDBSubnetStateFault,
};

const rdsErrorInvalidEventSubscriptionStateFault = {
  name: "InvalidEventSubscriptionStateFault",
  code: "InvalidEventSubscriptionState",
  retryable: null,
  schema: Schemas.InvalidEventSubscriptionStateFault,
};

const rdsErrorInvalidIntegrationStateFault = {
  name: "InvalidIntegrationStateFault",
  code: "InvalidIntegrationStateFault",
  retryable: null,
  schema: Schemas.InvalidIntegrationStateFault,
};

const rdsErrorInvalidOptionGroupStateFault = {
  name: "InvalidOptionGroupStateFault",
  code: "InvalidOptionGroupStateFault",
  retryable: null,
  schema: Schemas.InvalidOptionGroupStateFault,
};

const rdsErrorDBProxyTargetNotFoundFault = {
  name: "DBProxyTargetNotFoundFault",
  code: "DBProxyTargetNotFoundFault",
  retryable: null,
  schema: Schemas.DBProxyTargetNotFoundFault,
};

const rdsErrorDBClusterBacktrackNotFoundFault = {
  name: "DBClusterBacktrackNotFoundFault",
  code: "DBClusterBacktrackNotFoundFault",
  retryable: null,
  schema: Schemas.DBClusterBacktrackNotFoundFault,
};

const rdsErrorDBInstanceNotReadyFault = {
  name: "DBInstanceNotReadyFault",
  code: "DBInstanceNotReady",
  retryable: null,
  schema: Schemas.DBInstanceNotReadyFault,
};

const rdsErrorReservedDBInstanceNotFoundFault = {
  name: "ReservedDBInstanceNotFoundFault",
  code: "ReservedDBInstanceNotFound",
  retryable: null,
  schema: Schemas.ReservedDBInstanceNotFoundFault,
};

const rdsErrorReservedDBInstancesOfferingNotFoundFault = {
  name: "ReservedDBInstancesOfferingNotFoundFault",
  code: "ReservedDBInstancesOfferingNotFound",
  retryable: null,
  schema: Schemas.ReservedDBInstancesOfferingNotFoundFault,
};

const rdsErrorInvalidResourceStateFault = {
  name: "InvalidResourceStateFault",
  code: "InvalidResourceStateFault",
  retryable: null,
  schema: Schemas.InvalidResourceStateFault,
};

const rdsErrorDBLogFileNotFoundFault = {
  name: "DBLogFileNotFoundFault",
  code: "DBLogFileNotFoundFault",
  retryable: null,
  schema: Schemas.DBLogFileNotFoundFault,
};

const rdsErrorInvalidDBClusterCapacityFault = {
  name: "InvalidDBClusterCapacityFault",
  code: "InvalidDBClusterCapacityFault",
  retryable: null,
  schema: Schemas.InvalidDBClusterCapacityFault,
};

const rdsErrorStorageTypeNotAvailableFault = {
  name: "StorageTypeNotAvailableFault",
  code: "StorageTypeNotAvailableFault",
  retryable: null,
  schema: Schemas.StorageTypeNotAvailableFault,
};

const rdsErrorSharedSnapshotQuotaExceededFault = {
  name: "SharedSnapshotQuotaExceededFault",
  code: "SharedSnapshotQuotaExceeded",
  retryable: null,
  schema: Schemas.SharedSnapshotQuotaExceededFault,
};

const rdsErrorDBUpgradeDependencyFailureFault = {
  name: "DBUpgradeDependencyFailureFault",
  code: "DBUpgradeDependencyFailure",
  retryable: null,
  schema: Schemas.DBUpgradeDependencyFailureFault,
};

const rdsErrorSubnetAlreadyInUse = {
  name: "SubnetAlreadyInUse",
  code: "SubnetAlreadyInUse",
  retryable: null,
  schema: Schemas.SubnetAlreadyInUse,
};

const rdsErrorReservedDBInstanceAlreadyExistsFault = {
  name: "ReservedDBInstanceAlreadyExistsFault",
  code: "ReservedDBInstanceAlreadyExists",
  retryable: null,
  schema: Schemas.ReservedDBInstanceAlreadyExistsFault,
};

const rdsErrorReservedDBInstanceQuotaExceededFault = {
  name: "ReservedDBInstanceQuotaExceededFault",
  code: "ReservedDBInstanceQuotaExceeded",
  retryable: null,
  schema: Schemas.ReservedDBInstanceQuotaExceededFault,
};

const rdsErrorDBProxyTargetAlreadyRegisteredFault = {
  name: "DBProxyTargetAlreadyRegisteredFault",
  code: "DBProxyTargetAlreadyRegisteredFault",
  retryable: null,
  schema: Schemas.DBProxyTargetAlreadyRegisteredFault,
};

const rdsErrorInsufficientAvailableIPsInSubnetFault = {
  name: "InsufficientAvailableIPsInSubnetFault",
  code: "InsufficientAvailableIPsInSubnetFault",
  retryable: null,
  schema: Schemas.InsufficientAvailableIPsInSubnetFault,
};

const rdsErrorDBClusterRoleNotFoundFault = {
  name: "DBClusterRoleNotFoundFault",
  code: "DBClusterRoleNotFound",
  retryable: null,
  schema: Schemas.DBClusterRoleNotFoundFault,
};

const rdsErrorDBInstanceRoleNotFoundFault = {
  name: "DBInstanceRoleNotFoundFault",
  code: "DBInstanceRoleNotFound",
  retryable: null,
  schema: Schemas.DBInstanceRoleNotFoundFault,
};

const rdsErrorInvalidS3BucketFault = {
  name: "InvalidS3BucketFault",
  code: "InvalidS3BucketFault",
  retryable: null,
  schema: Schemas.InvalidS3BucketFault,
};

const rdsErrorInsufficientDBClusterCapacityFault = {
  name: "InsufficientDBClusterCapacityFault",
  code: "InsufficientDBClusterCapacityFault",
  retryable: null,
  schema: Schemas.InsufficientDBClusterCapacityFault,
};

const rdsErrorInvalidRestoreFault = {
  name: "InvalidRestoreFault",
  code: "InvalidRestoreFault",
  retryable: null,
  schema: Schemas.InvalidRestoreFault,
};

const rdsErrorPointInTimeRestoreNotEnabledFault = {
  name: "PointInTimeRestoreNotEnabledFault",
  code: "PointInTimeRestoreNotEnabled",
  retryable: null,
  schema: Schemas.PointInTimeRestoreNotEnabledFault,
};

const rdsErrorExportTaskAlreadyExistsFault = {
  name: "ExportTaskAlreadyExistsFault",
  code: "ExportTaskAlreadyExists",
  retryable: null,
  schema: Schemas.ExportTaskAlreadyExistsFault,
};

const rdsErrorIamRoleMissingPermissionsFault = {
  name: "IamRoleMissingPermissionsFault",
  code: "IamRoleMissingPermissions",
  retryable: null,
  schema: Schemas.IamRoleMissingPermissionsFault,
};

const rdsErrorIamRoleNotFoundFault = {
  name: "IamRoleNotFoundFault",
  code: "IamRoleNotFound",
  retryable: null,
  schema: Schemas.IamRoleNotFoundFault,
};

const rdsErrorInvalidExportOnlyFault = {
  name: "InvalidExportOnlyFault",
  code: "InvalidExportOnly",
  retryable: null,
  schema: Schemas.InvalidExportOnlyFault,
};

const rdsErrorInvalidExportSourceStateFault = {
  name: "InvalidExportSourceStateFault",
  code: "InvalidExportSourceState",
  retryable: null,
  schema: Schemas.InvalidExportSourceStateFault,
};

const addRoleToDBClusterOperation = () =>
  queryOperation({
    name: "AddRoleToDBCluster",
    input: Schemas.AddRoleToDBClusterMessage,
    output: FxSchema.Void,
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
    input: Schemas.AddRoleToDBInstanceMessage,
    output: FxSchema.Void,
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
    input: Schemas.AddSourceIdentifierToSubscriptionMessage,
    output: Schemas.AddSourceIdentifierToSubscriptionResult,
    errors: [rdsErrorSourceNotFoundFault, rdsErrorSubscriptionNotFoundFault],
  } as const);

const addTagsToResourceOperation = () =>
  queryOperation({
    name: "AddTagsToResource",
    input: Schemas.AddTagsToResourceMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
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
    input: Schemas.ApplyPendingMaintenanceActionMessage,
    output: Schemas.ApplyPendingMaintenanceActionResult,
    errors: [
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorResourceNotFoundFault,
    ],
  } as const);

const authorizeDBSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "AuthorizeDBSecurityGroupIngress",
    input: Schemas.AuthorizeDBSecurityGroupIngressMessage,
    output: Schemas.AuthorizeDBSecurityGroupIngressResult,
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
    input: Schemas.BacktrackDBClusterMessage,
    output: Schemas.DBClusterBacktrack1,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const cancelDBCapacityReservationOperation = () =>
  queryOperation({
    name: "CancelDBCapacityReservation",
    input: Schemas.CancelDBCapacityReservationRequest,
    output: Schemas.CancelDBCapacityReservationResponse,
    errors: [
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
    ],
  } as const);

const cancelExportTaskOperation = () =>
  queryOperation({
    name: "CancelExportTask",
    input: Schemas.CancelExportTaskMessage,
    output: Schemas.ExportTask1,
    errors: [
      rdsErrorExportTaskNotFoundFault,
      rdsErrorInvalidExportTaskStateFault,
    ],
  } as const);

const copyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CopyDBClusterParameterGroup",
    input: Schemas.CopyDBClusterParameterGroupMessage,
    output: Schemas.CopyDBClusterParameterGroupResult,
    errors: [
      rdsErrorDBParameterGroupAlreadyExistsFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const copyDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CopyDBClusterSnapshot",
    input: Schemas.CopyDBClusterSnapshotMessage,
    output: Schemas.CopyDBClusterSnapshotResult,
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
    input: Schemas.CopyDBParameterGroupMessage,
    output: Schemas.CopyDBParameterGroupResult,
    errors: [
      rdsErrorDBParameterGroupAlreadyExistsFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const copyDBSnapshotOperation = () =>
  queryOperation({
    name: "CopyDBSnapshot",
    input: Schemas.CopyDBSnapshotMessage,
    output: Schemas.CopyDBSnapshotResult,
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
    input: Schemas.CopyOptionGroupMessage,
    output: Schemas.CopyOptionGroupResult,
    errors: [
      rdsErrorOptionGroupAlreadyExistsFault,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorOptionGroupQuotaExceededFault,
    ],
  } as const);

const createBlueGreenDeploymentOperation = () =>
  queryOperation({
    name: "CreateBlueGreenDeployment",
    input: Schemas.CreateBlueGreenDeploymentRequest,
    output: Schemas.CreateBlueGreenDeploymentResponse,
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

const createCustomDBEngineVersionOperation = () =>
  queryOperation({
    name: "CreateCustomDBEngineVersion",
    input: Schemas.CreateCustomDBEngineVersionMessage,
    output: Schemas.DBEngineVersion1,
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
    input: Schemas.CreateDBCapacityReservationRequest,
    output: Schemas.CreateDBCapacityReservationResponse,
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
    input: Schemas.CreateDBClusterMessage,
    output: Schemas.CreateDBClusterResult,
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
    input: Schemas.CreateDBClusterEndpointMessage,
    output: Schemas.DBClusterEndpoint1,
    errors: [
      rdsErrorDBClusterEndpointAlreadyExistsFault,
      rdsErrorDBClusterEndpointQuotaExceededFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const createDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CreateDBClusterParameterGroup",
    input: Schemas.CreateDBClusterParameterGroupMessage,
    output: Schemas.CreateDBClusterParameterGroupResult,
    errors: [
      rdsErrorDBParameterGroupAlreadyExistsFault,
      rdsErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CreateDBClusterSnapshot",
    input: Schemas.CreateDBClusterSnapshotMessage,
    output: Schemas.CreateDBClusterSnapshotResult,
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
    input: Schemas.CreateDBInstanceMessage,
    output: Schemas.CreateDBInstanceResult,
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
    input: Schemas.CreateDBInstanceReadReplicaMessage,
    output: Schemas.CreateDBInstanceReadReplicaResult,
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
    input: Schemas.CreateDBParameterGroupMessage,
    output: Schemas.CreateDBParameterGroupResult,
    errors: [
      rdsErrorDBParameterGroupAlreadyExistsFault,
      rdsErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBProxyOperation = () =>
  queryOperation({
    name: "CreateDBProxy",
    input: Schemas.CreateDBProxyRequest,
    output: Schemas.CreateDBProxyResponse,
    errors: [
      rdsErrorDBProxyAlreadyExistsFault,
      rdsErrorDBProxyQuotaExceededFault,
      rdsErrorInvalidSubnet,
    ],
  } as const);

const createDBProxyEndpointOperation = () =>
  queryOperation({
    name: "CreateDBProxyEndpoint",
    input: Schemas.CreateDBProxyEndpointRequest,
    output: Schemas.CreateDBProxyEndpointResponse,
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
    input: Schemas.CreateDBSecurityGroupMessage,
    output: Schemas.CreateDBSecurityGroupResult,
    errors: [
      rdsErrorDBSecurityGroupAlreadyExistsFault,
      rdsErrorDBSecurityGroupNotSupportedFault,
      rdsErrorDBSecurityGroupQuotaExceededFault,
    ],
  } as const);

const createDBShardGroupOperation = () =>
  queryOperation({
    name: "CreateDBShardGroup",
    input: Schemas.CreateDBShardGroupMessage,
    output: Schemas.DBShardGroup1,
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
    input: Schemas.CreateDBSnapshotMessage,
    output: Schemas.CreateDBSnapshotResult,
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
    input: Schemas.CreateDBSubnetGroupMessage,
    output: Schemas.CreateDBSubnetGroupResult,
    errors: [
      rdsErrorDBSubnetGroupAlreadyExistsFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupQuotaExceededFault,
      rdsErrorDBSubnetQuotaExceededFault,
      rdsErrorInvalidSubnet,
    ],
  } as const);

const createEventSubscriptionOperation = () =>
  queryOperation({
    name: "CreateEventSubscription",
    input: Schemas.CreateEventSubscriptionMessage,
    output: Schemas.CreateEventSubscriptionResult,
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
    input: Schemas.CreateGlobalClusterMessage,
    output: Schemas.CreateGlobalClusterResult,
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
    input: Schemas.CreateIntegrationMessage,
    output: Schemas.Integration1,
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
    input: Schemas.CreateOptionGroupMessage,
    output: Schemas.CreateOptionGroupResult,
    errors: [
      rdsErrorOptionGroupAlreadyExistsFault,
      rdsErrorOptionGroupQuotaExceededFault,
    ],
  } as const);

const createTenantDatabaseOperation = () =>
  queryOperation({
    name: "CreateTenantDatabase",
    input: Schemas.CreateTenantDatabaseMessage,
    output: Schemas.CreateTenantDatabaseResult,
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
    input: Schemas.DeleteBlueGreenDeploymentRequest,
    output: Schemas.DeleteBlueGreenDeploymentResponse,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorInvalidBlueGreenDeploymentStateFault,
    ],
  } as const);

const deleteCustomDBEngineVersionOperation = () =>
  queryOperation({
    name: "DeleteCustomDBEngineVersion",
    input: Schemas.DeleteCustomDBEngineVersionMessage,
    output: Schemas.DBEngineVersion1,
    errors: [
      rdsErrorCustomDBEngineVersionNotFoundFault,
      rdsErrorInvalidCustomDBEngineVersionStateFault,
    ],
  } as const);

const deleteDBClusterOperation = () =>
  queryOperation({
    name: "DeleteDBCluster",
    input: Schemas.DeleteDBClusterMessage,
    output: Schemas.DeleteDBClusterResult,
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
    input: Schemas.DeleteDBClusterAutomatedBackupMessage,
    output: Schemas.DeleteDBClusterAutomatedBackupResult,
    errors: [
      rdsErrorDBClusterAutomatedBackupNotFoundFault,
      rdsErrorInvalidDBClusterAutomatedBackupStateFault,
    ],
  } as const);

const deleteDBClusterEndpointOperation = () =>
  queryOperation({
    name: "DeleteDBClusterEndpoint",
    input: Schemas.DeleteDBClusterEndpointMessage,
    output: Schemas.DBClusterEndpoint1,
    errors: [
      rdsErrorDBClusterEndpointNotFoundFault,
      rdsErrorInvalidDBClusterEndpointStateFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const deleteDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBClusterParameterGroup",
    input: Schemas.DeleteDBClusterParameterGroupMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBClusterSnapshot",
    input: Schemas.DeleteDBClusterSnapshotMessage,
    output: Schemas.DeleteDBClusterSnapshotResult,
    errors: [
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
    ],
  } as const);

const deleteDBInstanceOperation = () =>
  queryOperation({
    name: "DeleteDBInstance",
    input: Schemas.DeleteDBInstanceMessage,
    output: Schemas.DeleteDBInstanceResult,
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
    input: Schemas.DeleteDBInstanceAutomatedBackupMessage,
    output: Schemas.DeleteDBInstanceAutomatedBackupResult,
    errors: [
      rdsErrorDBInstanceAutomatedBackupNotFoundFault,
      rdsErrorInvalidDBInstanceAutomatedBackupStateFault,
    ],
  } as const);

const deleteDBParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBParameterGroup",
    input: Schemas.DeleteDBParameterGroupMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBProxyOperation = () =>
  queryOperation({
    name: "DeleteDBProxy",
    input: Schemas.DeleteDBProxyRequest,
    output: Schemas.DeleteDBProxyResponse,
    errors: [rdsErrorDBProxyNotFoundFault, rdsErrorInvalidDBProxyStateFault],
  } as const);

const deleteDBProxyEndpointOperation = () =>
  queryOperation({
    name: "DeleteDBProxyEndpoint",
    input: Schemas.DeleteDBProxyEndpointRequest,
    output: Schemas.DeleteDBProxyEndpointResponse,
    errors: [
      rdsErrorDBProxyEndpointNotFoundFault,
      rdsErrorInvalidDBProxyEndpointStateFault,
    ],
  } as const);

const deleteDBSecurityGroupOperation = () =>
  queryOperation({
    name: "DeleteDBSecurityGroup",
    input: Schemas.DeleteDBSecurityGroupMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorInvalidDBSecurityGroupStateFault,
    ],
  } as const);

const deleteDBShardGroupOperation = () =>
  queryOperation({
    name: "DeleteDBShardGroup",
    input: Schemas.DeleteDBShardGroupMessage,
    output: Schemas.DBShardGroup1,
    errors: [
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBShardGroupStateFault,
    ],
  } as const);

const deleteDBSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBSnapshot",
    input: Schemas.DeleteDBSnapshotMessage,
    output: Schemas.DeleteDBSnapshotResult,
    errors: [
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorInvalidDBSnapshotStateFault,
    ],
  } as const);

const deleteDBSubnetGroupOperation = () =>
  queryOperation({
    name: "DeleteDBSubnetGroup",
    input: Schemas.DeleteDBSubnetGroupMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorInvalidDBSubnetGroupStateFault,
      rdsErrorInvalidDBSubnetStateFault,
    ],
  } as const);

const deleteEventSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteEventSubscription",
    input: Schemas.DeleteEventSubscriptionMessage,
    output: Schemas.DeleteEventSubscriptionResult,
    errors: [
      rdsErrorInvalidEventSubscriptionStateFault,
      rdsErrorSubscriptionNotFoundFault,
    ],
  } as const);

const deleteGlobalClusterOperation = () =>
  queryOperation({
    name: "DeleteGlobalCluster",
    input: Schemas.DeleteGlobalClusterMessage,
    output: Schemas.DeleteGlobalClusterResult,
    errors: [
      rdsErrorGlobalClusterNotFoundFault,
      rdsErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const deleteIntegrationOperation = () =>
  queryOperation({
    name: "DeleteIntegration",
    input: Schemas.DeleteIntegrationMessage,
    output: Schemas.Integration1,
    errors: [
      rdsErrorIntegrationConflictOperationFault,
      rdsErrorIntegrationNotFoundFault,
      rdsErrorInvalidIntegrationStateFault,
    ],
  } as const);

const deleteOptionGroupOperation = () =>
  queryOperation({
    name: "DeleteOptionGroup",
    input: Schemas.DeleteOptionGroupMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorInvalidOptionGroupStateFault,
      rdsErrorOptionGroupNotFoundFault,
    ],
  } as const);

const deleteTenantDatabaseOperation = () =>
  queryOperation({
    name: "DeleteTenantDatabase",
    input: Schemas.DeleteTenantDatabaseMessage,
    output: Schemas.DeleteTenantDatabaseResult,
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
    input: Schemas.DeregisterDBProxyTargetsRequest,
    output: Schemas.DeregisterDBProxyTargetsResponse,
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
    input: Schemas.DescribeAccountAttributesMessage,
    output: Schemas.AccountAttributesMessage,
    errors: [],
  } as const);

const describeBlueGreenDeploymentsOperation = () =>
  queryOperation({
    name: "DescribeBlueGreenDeployments",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeBlueGreenDeploymentsRequest,
    output: Schemas.DescribeBlueGreenDeploymentsResponse,
    errors: [rdsErrorBlueGreenDeploymentNotFoundFault],
  } as const);

const describeCertificatesOperation = () =>
  queryOperation({
    name: "DescribeCertificates",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeCertificatesMessage,
    output: Schemas.CertificateMessage,
    errors: [rdsErrorCertificateNotFoundFault],
  } as const);

const describeDBCapacityReservationsOperation = () =>
  queryOperation({
    name: "DescribeDBCapacityReservations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBCapacityReservationsRequest,
    output: Schemas.DescribeDBCapacityReservationsResponse,
    errors: [rdsErrorDBCapacityReservationNotFoundFault],
  } as const);

const describeDBClusterAutomatedBackupsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterAutomatedBackups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBClusterAutomatedBackupsMessage,
    output: Schemas.DBClusterAutomatedBackupMessage,
    errors: [rdsErrorDBClusterAutomatedBackupNotFoundFault],
  } as const);

const describeDBClusterBacktracksOperation = () =>
  queryOperation({
    name: "DescribeDBClusterBacktracks",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBClusterBacktracksMessage,
    output: Schemas.DBClusterBacktrackMessage,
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
    input: Schemas.DescribeDBClusterEndpointsMessage,
    output: Schemas.DBClusterEndpointMessage,
    errors: [rdsErrorDBClusterNotFoundFault],
  } as const);

const describeDBClusterParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBClusterParameterGroupsMessage,
    output: Schemas.DBClusterParameterGroupsMessage,
    errors: [rdsErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeDBClusterParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBClusterParametersMessage,
    output: Schemas.DBClusterParameterGroupDetails,
    errors: [rdsErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterSnapshotAttributesOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshotAttributes",
    input: Schemas.DescribeDBClusterSnapshotAttributesMessage,
    output: Schemas.DescribeDBClusterSnapshotAttributesResult,
    errors: [rdsErrorDBClusterSnapshotNotFoundFault],
  } as const);

const describeDBClusterSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshots",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBClusterSnapshotsMessage,
    output: Schemas.DBClusterSnapshotMessage,
    errors: [rdsErrorDBClusterSnapshotNotFoundFault],
  } as const);

const describeDBClustersOperation = () =>
  queryOperation({
    name: "DescribeDBClusters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBClustersMessage,
    output: Schemas.DBClusterMessage,
    errors: [rdsErrorDBClusterNotFoundFault],
  } as const);

const describeDBEngineVersionsOperation = () =>
  queryOperation({
    name: "DescribeDBEngineVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBEngineVersionsMessage,
    output: Schemas.DBEngineVersionMessage,
    errors: [],
  } as const);

const describeDBInstanceAutomatedBackupsOperation = () =>
  queryOperation({
    name: "DescribeDBInstanceAutomatedBackups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBInstanceAutomatedBackupsMessage,
    output: Schemas.DBInstanceAutomatedBackupMessage,
    errors: [rdsErrorDBInstanceAutomatedBackupNotFoundFault],
  } as const);

const describeDBInstancesOperation = () =>
  queryOperation({
    name: "DescribeDBInstances",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBInstancesMessage,
    output: Schemas.DBInstanceMessage,
    errors: [rdsErrorDBInstanceNotFoundFault],
  } as const);

const describeDBLogFilesOperation = () =>
  queryOperation({
    name: "DescribeDBLogFiles",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBLogFilesMessage,
    output: Schemas.DescribeDBLogFilesResponse,
    errors: [rdsErrorDBInstanceNotFoundFault, rdsErrorDBInstanceNotReadyFault],
  } as const);

const describeDBMajorEngineVersionsOperation = () =>
  queryOperation({
    name: "DescribeDBMajorEngineVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBMajorEngineVersionsRequest,
    output: Schemas.DescribeDBMajorEngineVersionsResponse,
    errors: [],
  } as const);

const describeDBParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBParameterGroupsMessage,
    output: Schemas.DBParameterGroupsMessage,
    errors: [rdsErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBParametersOperation = () =>
  queryOperation({
    name: "DescribeDBParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBParametersMessage,
    output: Schemas.DBParameterGroupDetails,
    errors: [rdsErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBProxiesOperation = () =>
  queryOperation({
    name: "DescribeDBProxies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBProxiesRequest,
    output: Schemas.DescribeDBProxiesResponse,
    errors: [rdsErrorDBProxyNotFoundFault],
  } as const);

const describeDBProxyEndpointsOperation = () =>
  queryOperation({
    name: "DescribeDBProxyEndpoints",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBProxyEndpointsRequest,
    output: Schemas.DescribeDBProxyEndpointsResponse,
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
    input: Schemas.DescribeDBProxyTargetGroupsRequest,
    output: Schemas.DescribeDBProxyTargetGroupsResponse,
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
    input: Schemas.DescribeDBProxyTargetsRequest,
    output: Schemas.DescribeDBProxyTargetsResponse,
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
    input: Schemas.DescribeDBRecommendationsMessage,
    output: Schemas.DBRecommendationsMessage,
    errors: [],
  } as const);

const describeDBSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBSecurityGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBSecurityGroupsMessage,
    output: Schemas.DBSecurityGroupMessage,
    errors: [rdsErrorDBSecurityGroupNotFoundFault],
  } as const);

const describeDBShardGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBShardGroups",
    input: Schemas.DescribeDBShardGroupsMessage,
    output: Schemas.DescribeDBShardGroupsResponse,
    errors: [rdsErrorDBClusterNotFoundFault, rdsErrorDBShardGroupNotFoundFault],
  } as const);

const describeDBSnapshotAttributesOperation = () =>
  queryOperation({
    name: "DescribeDBSnapshotAttributes",
    input: Schemas.DescribeDBSnapshotAttributesMessage,
    output: Schemas.DescribeDBSnapshotAttributesResult,
    errors: [rdsErrorDBSnapshotNotFoundFault],
  } as const);

const describeDBSnapshotTenantDatabasesOperation = () =>
  queryOperation({
    name: "DescribeDBSnapshotTenantDatabases",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBSnapshotTenantDatabasesMessage,
    output: Schemas.DBSnapshotTenantDatabasesMessage,
    errors: [rdsErrorDBSnapshotNotFoundFault],
  } as const);

const describeDBSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeDBSnapshots",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBSnapshotsMessage,
    output: Schemas.DBSnapshotMessage,
    errors: [rdsErrorDBSnapshotNotFoundFault],
  } as const);

const describeDBSubnetGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBSubnetGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeDBSubnetGroupsMessage,
    output: Schemas.DBSubnetGroupMessage,
    errors: [rdsErrorDBSubnetGroupNotFoundFault],
  } as const);

const describeEngineDefaultClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultClusterParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "EngineDefaults.Marker",
    },
    input: Schemas.DescribeEngineDefaultClusterParametersMessage,
    output: Schemas.DescribeEngineDefaultClusterParametersResult,
    errors: [],
  } as const);

const describeEngineDefaultParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "EngineDefaults.Marker",
    },
    input: Schemas.DescribeEngineDefaultParametersMessage,
    output: Schemas.DescribeEngineDefaultParametersResult,
    errors: [],
  } as const);

const describeEventCategoriesOperation = () =>
  queryOperation({
    name: "DescribeEventCategories",
    input: Schemas.DescribeEventCategoriesMessage,
    output: Schemas.EventCategoriesMessage,
    errors: [],
  } as const);

const describeEventSubscriptionsOperation = () =>
  queryOperation({
    name: "DescribeEventSubscriptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeEventSubscriptionsMessage,
    output: Schemas.EventSubscriptionsMessage,
    errors: [rdsErrorSubscriptionNotFoundFault],
  } as const);

const describeEventsOperation = () =>
  queryOperation({
    name: "DescribeEvents",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeEventsMessage,
    output: Schemas.EventsMessage,
    errors: [],
  } as const);

const describeExportTasksOperation = () =>
  queryOperation({
    name: "DescribeExportTasks",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeExportTasksMessage,
    output: Schemas.ExportTasksMessage,
    errors: [rdsErrorExportTaskNotFoundFault],
  } as const);

const describeGlobalClustersOperation = () =>
  queryOperation({
    name: "DescribeGlobalClusters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeGlobalClustersMessage,
    output: Schemas.GlobalClustersMessage,
    errors: [rdsErrorGlobalClusterNotFoundFault],
  } as const);

const describeIntegrationsOperation = () =>
  queryOperation({
    name: "DescribeIntegrations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeIntegrationsMessage,
    output: Schemas.DescribeIntegrationsResponse,
    errors: [rdsErrorIntegrationNotFoundFault],
  } as const);

const describeOptionGroupOptionsOperation = () =>
  queryOperation({
    name: "DescribeOptionGroupOptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeOptionGroupOptionsMessage,
    output: Schemas.OptionGroupOptionsMessage,
    errors: [],
  } as const);

const describeOptionGroupsOperation = () =>
  queryOperation({
    name: "DescribeOptionGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeOptionGroupsMessage,
    output: Schemas.OptionGroups,
    errors: [rdsErrorOptionGroupNotFoundFault],
  } as const);

const describeOrderableDBInstanceOptionsOperation = () =>
  queryOperation({
    name: "DescribeOrderableDBInstanceOptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeOrderableDBInstanceOptionsMessage,
    output: Schemas.OrderableDBInstanceOptionsMessage,
    errors: [],
  } as const);

const describePendingMaintenanceActionsOperation = () =>
  queryOperation({
    name: "DescribePendingMaintenanceActions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribePendingMaintenanceActionsMessage,
    output: Schemas.PendingMaintenanceActionsMessage,
    errors: [rdsErrorResourceNotFoundFault],
  } as const);

const describeReservedDBInstancesOperation = () =>
  queryOperation({
    name: "DescribeReservedDBInstances",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeReservedDBInstancesMessage,
    output: Schemas.ReservedDBInstanceMessage,
    errors: [rdsErrorReservedDBInstanceNotFoundFault],
  } as const);

const describeReservedDBInstancesOfferingsOperation = () =>
  queryOperation({
    name: "DescribeReservedDBInstancesOfferings",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeReservedDBInstancesOfferingsMessage,
    output: Schemas.ReservedDBInstancesOfferingMessage,
    errors: [rdsErrorReservedDBInstancesOfferingNotFoundFault],
  } as const);

const describeServerlessV2PlatformVersionsOperation = () =>
  queryOperation({
    name: "DescribeServerlessV2PlatformVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeServerlessV2PlatformVersionsMessage,
    output: Schemas.ServerlessV2PlatformVersionsMessage,
    errors: [],
  } as const);

const describeSourceRegionsOperation = () =>
  queryOperation({
    name: "DescribeSourceRegions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeSourceRegionsMessage,
    output: Schemas.SourceRegionMessage,
    errors: [],
  } as const);

const describeTenantDatabasesOperation = () =>
  queryOperation({
    name: "DescribeTenantDatabases",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DescribeTenantDatabasesMessage,
    output: Schemas.TenantDatabasesMessage,
    errors: [rdsErrorDBInstanceNotFoundFault],
  } as const);

const describeValidDBInstanceModificationsOperation = () =>
  queryOperation({
    name: "DescribeValidDBInstanceModifications",
    input: Schemas.DescribeValidDBInstanceModificationsMessage,
    output: Schemas.DescribeValidDBInstanceModificationsResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const disableHttpEndpointOperation = () =>
  queryOperation({
    name: "DisableHttpEndpoint",
    input: Schemas.DisableHttpEndpointRequest,
    output: Schemas.DisableHttpEndpointResponse,
    errors: [rdsErrorInvalidResourceStateFault, rdsErrorResourceNotFoundFault],
  } as const);

const downloadDBLogFilePortionOperation = () =>
  queryOperation({
    name: "DownloadDBLogFilePortion",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas.DownloadDBLogFilePortionMessage,
    output: Schemas.DownloadDBLogFilePortionDetails,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBInstanceNotReadyFault,
      rdsErrorDBLogFileNotFoundFault,
    ],
  } as const);

const enableHttpEndpointOperation = () =>
  queryOperation({
    name: "EnableHttpEndpoint",
    input: Schemas.EnableHttpEndpointRequest,
    output: Schemas.EnableHttpEndpointResponse,
    errors: [rdsErrorInvalidResourceStateFault, rdsErrorResourceNotFoundFault],
  } as const);

const failoverDBClusterOperation = () =>
  queryOperation({
    name: "FailoverDBCluster",
    input: Schemas.FailoverDBClusterMessage,
    output: Schemas.FailoverDBClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const failoverGlobalClusterOperation = () =>
  queryOperation({
    name: "FailoverGlobalCluster",
    input: Schemas.FailoverGlobalClusterMessage,
    output: Schemas.FailoverGlobalClusterResult,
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
    input: Schemas.ListTagsForResourceMessage,
    output: Schemas.TagListMessage,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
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
    input: Schemas.ModifyActivityStreamRequest,
    output: Schemas.ModifyActivityStreamResponse,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorResourceNotFoundFault,
    ],
  } as const);

const modifyCertificatesOperation = () =>
  queryOperation({
    name: "ModifyCertificates",
    input: Schemas.ModifyCertificatesMessage,
    output: Schemas.ModifyCertificatesResult,
    errors: [rdsErrorCertificateNotFoundFault],
  } as const);

const modifyCurrentDBClusterCapacityOperation = () =>
  queryOperation({
    name: "ModifyCurrentDBClusterCapacity",
    input: Schemas.ModifyCurrentDBClusterCapacityMessage,
    output: Schemas.DBClusterCapacityInfo,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterCapacityFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const modifyCustomDBEngineVersionOperation = () =>
  queryOperation({
    name: "ModifyCustomDBEngineVersion",
    input: Schemas.ModifyCustomDBEngineVersionMessage,
    output: Schemas.DBEngineVersion1,
    errors: [
      rdsErrorCustomDBEngineVersionNotFoundFault,
      rdsErrorInvalidCustomDBEngineVersionStateFault,
    ],
  } as const);

const modifyDBCapacityReservationOperation = () =>
  queryOperation({
    name: "ModifyDBCapacityReservation",
    input: Schemas.ModifyDBCapacityReservationRequest,
    output: Schemas.ModifyDBCapacityReservationResponse,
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
    input: Schemas.ModifyDBClusterMessage,
    output: Schemas.ModifyDBClusterResult,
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
    input: Schemas.ModifyDBClusterEndpointMessage,
    output: Schemas.DBClusterEndpoint1,
    errors: [
      rdsErrorDBClusterEndpointNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBClusterEndpointStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const modifyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ModifyDBClusterParameterGroup",
    input: Schemas.ModifyDBClusterParameterGroupMessage,
    output: Schemas.DBClusterParameterGroupNameMessage,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBClusterSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifyDBClusterSnapshotAttribute",
    input: Schemas.ModifyDBClusterSnapshotAttributeMessage,
    output: Schemas.ModifyDBClusterSnapshotAttributeResult,
    errors: [
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
      rdsErrorSharedSnapshotQuotaExceededFault,
    ],
  } as const);

const modifyDBInstanceOperation = () =>
  queryOperation({
    name: "ModifyDBInstance",
    input: Schemas.ModifyDBInstanceMessage,
    output: Schemas.ModifyDBInstanceResult,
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
    input: Schemas.ModifyDBParameterGroupMessage,
    output: Schemas.DBParameterGroupNameMessage,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBProxyOperation = () =>
  queryOperation({
    name: "ModifyDBProxy",
    input: Schemas.ModifyDBProxyRequest,
    output: Schemas.ModifyDBProxyResponse,
    errors: [
      rdsErrorDBProxyAlreadyExistsFault,
      rdsErrorDBProxyNotFoundFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const modifyDBProxyEndpointOperation = () =>
  queryOperation({
    name: "ModifyDBProxyEndpoint",
    input: Schemas.ModifyDBProxyEndpointRequest,
    output: Schemas.ModifyDBProxyEndpointResponse,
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
    input: Schemas.ModifyDBProxyTargetGroupRequest,
    output: Schemas.ModifyDBProxyTargetGroupResponse,
    errors: [
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const modifyDBRecommendationOperation = () =>
  queryOperation({
    name: "ModifyDBRecommendation",
    input: Schemas.ModifyDBRecommendationMessage,
    output: Schemas.DBRecommendationMessage,
    errors: [],
  } as const);

const modifyDBShardGroupOperation = () =>
  queryOperation({
    name: "ModifyDBShardGroup",
    input: Schemas.ModifyDBShardGroupMessage,
    output: Schemas.DBShardGroup1,
    errors: [
      rdsErrorDBShardGroupAlreadyExistsFault,
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const modifyDBSnapshotOperation = () =>
  queryOperation({
    name: "ModifyDBSnapshot",
    input: Schemas.ModifyDBSnapshotMessage,
    output: Schemas.ModifyDBSnapshotResult,
    errors: [
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorInvalidDBSnapshotStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const modifyDBSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifyDBSnapshotAttribute",
    input: Schemas.ModifyDBSnapshotAttributeMessage,
    output: Schemas.ModifyDBSnapshotAttributeResult,
    errors: [
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorInvalidDBSnapshotStateFault,
      rdsErrorSharedSnapshotQuotaExceededFault,
    ],
  } as const);

const modifyDBSubnetGroupOperation = () =>
  queryOperation({
    name: "ModifyDBSubnetGroup",
    input: Schemas.ModifyDBSubnetGroupMessage,
    output: Schemas.ModifyDBSubnetGroupResult,
    errors: [
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDBSubnetQuotaExceededFault,
      rdsErrorInvalidDBSubnetGroupStateFault,
      rdsErrorInvalidSubnet,
      rdsErrorSubnetAlreadyInUse,
    ],
  } as const);

const modifyEventSubscriptionOperation = () =>
  queryOperation({
    name: "ModifyEventSubscription",
    input: Schemas.ModifyEventSubscriptionMessage,
    output: Schemas.ModifyEventSubscriptionResult,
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
    input: Schemas.ModifyGlobalClusterMessage,
    output: Schemas.ModifyGlobalClusterResult,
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
    input: Schemas.ModifyIntegrationMessage,
    output: Schemas.Integration1,
    errors: [
      rdsErrorIntegrationConflictOperationFault,
      rdsErrorIntegrationNotFoundFault,
      rdsErrorInvalidIntegrationStateFault,
    ],
  } as const);

const modifyOptionGroupOperation = () =>
  queryOperation({
    name: "ModifyOptionGroup",
    input: Schemas.ModifyOptionGroupMessage,
    output: Schemas.ModifyOptionGroupResult,
    errors: [
      rdsErrorInvalidOptionGroupStateFault,
      rdsErrorOptionGroupNotFoundFault,
    ],
  } as const);

const modifyTenantDatabaseOperation = () =>
  queryOperation({
    name: "ModifyTenantDatabase",
    input: Schemas.ModifyTenantDatabaseMessage,
    output: Schemas.ModifyTenantDatabaseResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorTenantDatabaseAlreadyExistsFault,
      rdsErrorTenantDatabaseNotFoundFault,
    ],
  } as const);

const promoteReadReplicaOperation = () =>
  queryOperation({
    name: "PromoteReadReplica",
    input: Schemas.PromoteReadReplicaMessage,
    output: Schemas.PromoteReadReplicaResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const promoteReadReplicaDBClusterOperation = () =>
  queryOperation({
    name: "PromoteReadReplicaDBCluster",
    input: Schemas.PromoteReadReplicaDBClusterMessage,
    output: Schemas.PromoteReadReplicaDBClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const purchaseReservedDBInstancesOfferingOperation = () =>
  queryOperation({
    name: "PurchaseReservedDBInstancesOffering",
    input: Schemas.PurchaseReservedDBInstancesOfferingMessage,
    output: Schemas.PurchaseReservedDBInstancesOfferingResult,
    errors: [
      rdsErrorReservedDBInstanceAlreadyExistsFault,
      rdsErrorReservedDBInstanceQuotaExceededFault,
      rdsErrorReservedDBInstancesOfferingNotFoundFault,
    ],
  } as const);

const rebootDBClusterOperation = () =>
  queryOperation({
    name: "RebootDBCluster",
    input: Schemas.RebootDBClusterMessage,
    output: Schemas.RebootDBClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const rebootDBInstanceOperation = () =>
  queryOperation({
    name: "RebootDBInstance",
    input: Schemas.RebootDBInstanceMessage,
    output: Schemas.RebootDBInstanceResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const rebootDBShardGroupOperation = () =>
  queryOperation({
    name: "RebootDBShardGroup",
    input: Schemas.RebootDBShardGroupMessage,
    output: Schemas.DBShardGroup1,
    errors: [
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorInvalidDBShardGroupStateFault,
    ],
  } as const);

const registerDBProxyTargetsOperation = () =>
  queryOperation({
    name: "RegisterDBProxyTargets",
    input: Schemas.RegisterDBProxyTargetsRequest,
    output: Schemas.RegisterDBProxyTargetsResponse,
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

const removeFromGlobalClusterOperation = () =>
  queryOperation({
    name: "RemoveFromGlobalCluster",
    input: Schemas.RemoveFromGlobalClusterMessage,
    output: Schemas.RemoveFromGlobalClusterResult,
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
    input: Schemas.RemoveRoleFromDBClusterMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterRoleNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const removeRoleFromDBInstanceOperation = () =>
  queryOperation({
    name: "RemoveRoleFromDBInstance",
    input: Schemas.RemoveRoleFromDBInstanceMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBInstanceRoleNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const removeSourceIdentifierFromSubscriptionOperation = () =>
  queryOperation({
    name: "RemoveSourceIdentifierFromSubscription",
    input: Schemas.RemoveSourceIdentifierFromSubscriptionMessage,
    output: Schemas.RemoveSourceIdentifierFromSubscriptionResult,
    errors: [rdsErrorSourceNotFoundFault, rdsErrorSubscriptionNotFoundFault],
  } as const);

const removeTagsFromResourceOperation = () =>
  queryOperation({
    name: "RemoveTagsFromResource",
    input: Schemas.RemoveTagsFromResourceMessage,
    output: FxSchema.Void,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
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
    input: Schemas.ResetDBClusterParameterGroupMessage,
    output: Schemas.DBClusterParameterGroupNameMessage,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const resetDBParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBParameterGroup",
    input: Schemas.ResetDBParameterGroupMessage,
    output: Schemas.DBParameterGroupNameMessage,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const restoreDBClusterFromS3Operation = () =>
  queryOperation({
    name: "RestoreDBClusterFromS3",
    input: Schemas.RestoreDBClusterFromS3Message,
    output: Schemas.RestoreDBClusterFromS3Result,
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
    input: Schemas.RestoreDBClusterFromSnapshotMessage,
    output: Schemas.RestoreDBClusterFromSnapshotResult,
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

const restoreDBClusterToPointInTimeOperation = () =>
  queryOperation({
    name: "RestoreDBClusterToPointInTime",
    input: Schemas.RestoreDBClusterToPointInTimeMessage,
    output: Schemas.RestoreDBClusterToPointInTimeResult,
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
    input: Schemas.RestoreDBInstanceFromDBSnapshotMessage,
    output: Schemas.RestoreDBInstanceFromDBSnapshotResult,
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
    input: Schemas.RestoreDBInstanceFromS3Message,
    output: Schemas.RestoreDBInstanceFromS3Result,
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
    input: Schemas.RestoreDBInstanceToPointInTimeMessage,
    output: Schemas.RestoreDBInstanceToPointInTimeResult,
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

const revokeDBSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "RevokeDBSecurityGroupIngress",
    input: Schemas.RevokeDBSecurityGroupIngressMessage,
    output: Schemas.RevokeDBSecurityGroupIngressResult,
    errors: [
      rdsErrorAuthorizationNotFoundFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorInvalidDBSecurityGroupStateFault,
    ],
  } as const);

const startActivityStreamOperation = () =>
  queryOperation({
    name: "StartActivityStream",
    input: Schemas.StartActivityStreamRequest,
    output: Schemas.StartActivityStreamResponse,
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
    input: Schemas.StartDBClusterMessage,
    output: Schemas.StartDBClusterResult,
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
    input: Schemas.StartDBInstanceMessage,
    output: Schemas.StartDBInstanceResult,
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
    input: Schemas.StartDBInstanceAutomatedBackupsReplicationMessage,
    output: Schemas.StartDBInstanceAutomatedBackupsReplicationResult,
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
    input: Schemas.StartExportTaskMessage,
    output: Schemas.ExportTask1,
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
    input: Schemas.StopActivityStreamRequest,
    output: Schemas.StopActivityStreamResponse,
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
    input: Schemas.StopDBClusterMessage,
    output: Schemas.StopDBClusterResult,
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
    input: Schemas.StopDBInstanceMessage,
    output: Schemas.StopDBInstanceResult,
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
    input: Schemas.StopDBInstanceAutomatedBackupsReplicationMessage,
    output: Schemas.StopDBInstanceAutomatedBackupsReplicationResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const switchoverBlueGreenDeploymentOperation = () =>
  queryOperation({
    name: "SwitchoverBlueGreenDeployment",
    input: Schemas.SwitchoverBlueGreenDeploymentRequest,
    output: Schemas.SwitchoverBlueGreenDeploymentResponse,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorInvalidBlueGreenDeploymentStateFault,
    ],
  } as const);

const switchoverGlobalClusterOperation = () =>
  queryOperation({
    name: "SwitchoverGlobalCluster",
    input: Schemas.SwitchoverGlobalClusterMessage,
    output: Schemas.SwitchoverGlobalClusterResult,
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
    input: Schemas.SwitchoverReadReplicaMessage,
    output: Schemas.SwitchoverReadReplicaResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(rdsService.version);

/** Associates an Identity and Access Management (IAM) role with a DB cluster. Success means AWS accepted the request. */
export const makeAddRoleToDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(addRoleToDBClusterOperation()),
  );

/** Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance. Success means AWS accepted the request. */
export const makeAddRoleToDBInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(addRoleToDBInstanceOperation()),
  );

/** Adds a source identifier to an existing RDS event notification subscription. */
export const makeAddSourceIdentifierToSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(addSourceIdentifierToSubscriptionOperation()),
  );

/** Adds metadata tags to an Amazon RDS resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon RDS resources, or used in a Condition statement in an IAM policy for Amazon RDS. Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(addTagsToResourceOperation()),
  );

/** Applies a pending maintenance action to a resource (for example, to a DB instance). */
export const makeApplyPendingMaintenanceAction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(applyPendingMaintenanceActionOperation()),
  );

/** Enables ingress to a DBSecurityGroup using one of two forms of authorization. First, EC2 or VPC security groups can be added to the DBSecurityGroup if the application using the database is running on EC2 or VPC instances. Second, IP ranges are available if the application accessing your database is running on the internet. Required parameters for this API are one of CIDR range, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId for non-VPC). */
export const makeAuthorizeDBSecurityGroupIngress = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(authorizeDBSecurityGroupIngressOperation()),
  );

/** Backtracks a DB cluster to a specific time, without creating a new DB cluster. */
export const makeBacktrackDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(backtrackDBClusterOperation()),
  );

/** Cancels a DB capacity reservation. Amazon RDS changes the state of the reservation to cancelled and stops reporting available capacity for it. Amazon RDS then releases the reserved capacity. */
export const makeCancelDBCapacityReservation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(cancelDBCapacityReservationOperation()),
  );

/** Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed. */
export const makeCancelExportTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(cancelExportTaskOperation()),
  );

/** Copies the specified DB cluster parameter group. */
export const makeCopyDBClusterParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(copyDBClusterParameterGroupOperation()),
  );

/** Copies a snapshot of a DB cluster. */
export const makeCopyDBClusterSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(copyDBClusterSnapshotOperation()),
  );

/** Copies the specified DB parameter group. */
export const makeCopyDBParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(copyDBParameterGroupOperation()),
  );

/** Copies the specified DB snapshot. The source DB snapshot must be in the available state. */
export const makeCopyDBSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(copyDBSnapshotOperation()),
  );

/** Copies the specified option group. */
export const makeCopyOptionGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(copyOptionGroupOperation()),
  );

/** Creates a blue/green deployment. */
export const makeCreateBlueGreenDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createBlueGreenDeploymentOperation()),
  );

/** Creates a custom DB engine version (CEV). */
export const makeCreateCustomDBEngineVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createCustomDBEngineVersionOperation()),
  );

/** Creates a DB capacity reservation. A DB capacity reservation reserves compute and memory capacity for DB instances of one DB instance class and one database engine. Amazon RDS reserves that capacity in each Availability Zone that you specify. */
export const makeCreateDBCapacityReservation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBCapacityReservationOperation()),
  );

/** Creates a new Amazon Aurora DB cluster or Multi-AZ DB cluster. */
export const makeCreateDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterOperation()),
  );

/** Creates a new custom endpoint and associates it with an Amazon Aurora DB cluster. */
export const makeCreateDBClusterEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterEndpointOperation()),
  );

/** Creates a new DB cluster parameter group. */
export const makeCreateDBClusterParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterParameterGroupOperation()),
  );

/** Creates a snapshot of a DB cluster. */
export const makeCreateDBClusterSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterSnapshotOperation()),
  );

/** Creates a new DB instance. */
export const makeCreateDBInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBInstanceOperation()),
  );

/** Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running Db2, MariaDB, MySQL, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see Working with read replicas and Migrating from a Multi-AZ DB cluster to a DB instance using a read replica in the Amazon RDS User Guide. */
export const makeCreateDBInstanceReadReplica = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBInstanceReadReplicaOperation()),
  );

/** Creates a new DB parameter group. */
export const makeCreateDBParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBParameterGroupOperation()),
  );

/** Creates a new DB proxy. */
export const makeCreateDBProxy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBProxyOperation()),
  );

/** Creates a DBProxyEndpoint. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC. */
export const makeCreateDBProxyEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBProxyEndpointOperation()),
  );

/** Creates a new DB security group. DB security groups control access to a DB instance. */
export const makeCreateDBSecurityGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBSecurityGroupOperation()),
  );

/** Creates a new DB shard group for Aurora Limitless Database. You must enable Aurora Limitless Database to create a DB shard group. */
export const makeCreateDBShardGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBShardGroupOperation()),
  );

/** Creates a snapshot of a DB instance. The source DB instance must be in the available or storage-optimization state. */
export const makeCreateDBSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBSnapshotOperation()),
  );

/** Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region. */
export const makeCreateDBSubnetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createDBSubnetGroupOperation()),
  );

/** Creates an RDS event notification subscription. This operation requires a topic Amazon Resource Name (ARN) created by either the RDS console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
export const makeCreateEventSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createEventSubscriptionOperation()),
  );

/** Creates an Aurora global database spread across multiple Amazon Web Services Regions. The global database contains a single primary cluster with read-write capability, and a read-only secondary cluster that receives data from the primary cluster through high-speed replication performed by the Aurora storage subsystem. */
export const makeCreateGlobalCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createGlobalClusterOperation()),
  );

/** Creates a zero-ETL integration with Amazon Redshift. */
export const makeCreateIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createIntegrationOperation()),
  );

/** Creates a new option group. You can create up to 20 option groups. */
export const makeCreateOptionGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createOptionGroupOperation()),
  );

/** Creates a tenant database in a DB instance that uses the multi-tenant configuration. Only RDS for Oracle container database (CDB) instances are supported. */
export const makeCreateTenantDatabase = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(createTenantDatabaseOperation()),
  );

/** Deletes a blue/green deployment. */
export const makeDeleteBlueGreenDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteBlueGreenDeploymentOperation()),
  );

/** Deletes a custom engine version. To run this command, make sure you meet the following prerequisites: */
export const makeDeleteCustomDBEngineVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteCustomDBEngineVersionOperation()),
  );

/** The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted. */
export const makeDeleteDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterOperation()),
  );

/** Deletes automated backups using the DbClusterResourceId value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups. */
export const makeDeleteDBClusterAutomatedBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterAutomatedBackupOperation()),
  );

/** Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster. */
export const makeDeleteDBClusterEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterEndpointOperation()),
  );

/** Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters. Success means AWS accepted the request. */
export const makeDeleteDBClusterParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterParameterGroupOperation()),
  );

/** Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
export const makeDeleteDBClusterSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterSnapshotOperation()),
  );

/** Deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. However, manual DB snapshots of the DB instance aren't deleted. */
export const makeDeleteDBInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBInstanceOperation()),
  );

/** Deletes automated backups using the DbiResourceId value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups. */
export const makeDeleteDBInstanceAutomatedBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBInstanceAutomatedBackupOperation()),
  );

/** Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances. Success means AWS accepted the request. */
export const makeDeleteDBParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBParameterGroupOperation()),
  );

/** Deletes an existing DB proxy. */
export const makeDeleteDBProxy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBProxyOperation()),
  );

/** Deletes a DBProxyEndpoint. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC. */
export const makeDeleteDBProxyEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBProxyEndpointOperation()),
  );

/** Deletes a DB security group. Success means AWS accepted the request. */
export const makeDeleteDBSecurityGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBSecurityGroupOperation()),
  );

/** Deletes an Aurora Limitless Database DB shard group. */
export const makeDeleteDBShardGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBShardGroupOperation()),
  );

/** Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated. */
export const makeDeleteDBSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBSnapshotOperation()),
  );

/** Deletes a DB subnet group. Success means AWS accepted the request. */
export const makeDeleteDBSubnetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBSubnetGroupOperation()),
  );

/** Deletes an RDS event notification subscription. */
export const makeDeleteEventSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteEventSubscriptionOperation()),
  );

/** Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first. */
export const makeDeleteGlobalCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteGlobalClusterOperation()),
  );

/** Deletes a zero-ETL integration with Amazon Redshift. */
export const makeDeleteIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteIntegrationOperation()),
  );

/** Deletes an existing option group. Success means AWS accepted the request. */
export const makeDeleteOptionGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteOptionGroupOperation()),
  );

/** Deletes a tenant database from your DB instance. This command only applies to RDS for Oracle container database (CDB) instances. */
export const makeDeleteTenantDatabase = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deleteTenantDatabaseOperation()),
  );

/** Remove the association between one or more DBProxyTarget data structures and a DBProxyTargetGroup. */
export const makeDeregisterDBProxyTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(deregisterDBProxyTargetsOperation()),
  );

/** Lists all of the attributes for a customer account. The attributes include Amazon RDS quotas for the account, such as the number of DB instances allowed. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value. */
export const makeDescribeAccountAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeAccountAttributesOperation()),
  );

/** Describes one or more blue/green deployments. This call returns one page. Use describeBlueGreenDeploymentsPages to read subsequent pages. */
export const makeDescribeBlueGreenDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeBlueGreenDeploymentsOperation()),
  );

/** Lists the set of certificate authority (CA) certificates provided by Amazon RDS for this Amazon Web Services account. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
export const makeDescribeCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeCertificatesOperation()),
  );

/** Describes one or more DB capacity reservations. A DB capacity reservation reserves capacity for Amazon RDS DB instances in one or more Availability Zones. This call returns one page. Use describeDBCapacityReservationsPages to read subsequent pages. */
export const makeDescribeDBCapacityReservations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBCapacityReservationsOperation()),
  );

/** Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the DescribeDBClusterAutomatedBackups and DescribeDBClusters operations. This call returns one page. Use describeDBClusterAutomatedBackupsPages to read subsequent pages. */
export const makeDescribeDBClusterAutomatedBackups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterAutomatedBackupsOperation()),
  );

/** Returns information about backtracks for a DB cluster. This call returns one page. Use describeDBClusterBacktracksPages to read subsequent pages. */
export const makeDescribeDBClusterBacktracks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterBacktracksOperation()),
  );

/** Returns information about endpoints for an Amazon Aurora DB cluster. This call returns one page. Use describeDBClusterEndpointsPages to read subsequent pages. */
export const makeDescribeDBClusterEndpoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterEndpointsOperation()),
  );

/** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list will contain only the description of the specified DB cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBClusterParameterGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterParameterGroupsOperation()),
  );

/** Returns the detailed parameter list for a particular DB cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
export const makeDescribeDBClusterParameters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterParametersOperation()),
  );

/** Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot. */
export const makeDescribeDBClusterSnapshotAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeDBClusterSnapshotAttributesOperation(),
    ),
  );

/** Returns information about DB cluster snapshots. This API action supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
export const makeDescribeDBClusterSnapshots = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterSnapshotsOperation()),
  );

/** Describes existing Amazon Aurora DB clusters and Multi-AZ DB clusters. This API supports pagination. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
export const makeDescribeDBClusters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClustersOperation()),
  );

/** Describes the properties of specific versions of DB engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
export const makeDescribeDBEngineVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBEngineVersionsOperation()),
  );

/** Displays backups for both current and deleted instances. For example, use this operation to find details about automated backups for previously deleted instances. Current instances with retention periods greater than zero (0) are returned for both the DescribeDBInstanceAutomatedBackups and DescribeDBInstances operations. This call returns one page. Use describeDBInstanceAutomatedBackupsPages to read subsequent pages. */
export const makeDescribeDBInstanceAutomatedBackups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeDBInstanceAutomatedBackupsOperation(),
    ),
  );

/** Describes provisioned RDS instances. This API supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
export const makeDescribeDBInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBInstancesOperation()),
  );

/** Returns a list of DB log files for the DB instance. This call returns one page. Use describeDBLogFilesPages to read subsequent pages. */
export const makeDescribeDBLogFiles = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBLogFilesOperation()),
  );

/** Describes the properties of specific major versions of DB engines. This call returns one page. Use describeDBMajorEngineVersionsPages to read subsequent pages. */
export const makeDescribeDBMajorEngineVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBMajorEngineVersionsOperation()),
  );

/** Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the list will contain only the description of the specified DB parameter group. This call returns one page. Use describeDBParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBParameterGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBParameterGroupsOperation()),
  );

/** Returns the detailed parameter list for a particular DB parameter group. This call returns one page. Use describeDBParametersPages to read subsequent pages. */
export const makeDescribeDBParameters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBParametersOperation()),
  );

/** Returns information about DB proxies. This call returns one page. Use describeDBProxiesPages to read subsequent pages. */
export const makeDescribeDBProxies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBProxiesOperation()),
  );

/** Returns information about DB proxy endpoints. This call returns one page. Use describeDBProxyEndpointsPages to read subsequent pages. */
export const makeDescribeDBProxyEndpoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBProxyEndpointsOperation()),
  );

/** Returns information about DB proxy target groups, represented by DBProxyTargetGroup data structures. This call returns one page. Use describeDBProxyTargetGroupsPages to read subsequent pages. */
export const makeDescribeDBProxyTargetGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBProxyTargetGroupsOperation()),
  );

/** Returns information about DBProxyTarget objects. This API supports pagination. This call returns one page. Use describeDBProxyTargetsPages to read subsequent pages. */
export const makeDescribeDBProxyTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBProxyTargetsOperation()),
  );

/** Describes the recommendations to resolve the issues for your DB instances, DB clusters, and DB parameter groups. This call returns one page. Use describeDBRecommendationsPages to read subsequent pages. */
export const makeDescribeDBRecommendations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBRecommendationsOperation()),
  );

/** Returns a list of DBSecurityGroup descriptions. If a DBSecurityGroupName is specified, the list will contain only the descriptions of the specified DB security group. This call returns one page. Use describeDBSecurityGroupsPages to read subsequent pages. */
export const makeDescribeDBSecurityGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSecurityGroupsOperation()),
  );

/** Describes existing Aurora Limitless Database DB shard groups. */
export const makeDescribeDBShardGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBShardGroupsOperation()),
  );

/** Returns a list of DB snapshot attribute names and values for a manual DB snapshot. */
export const makeDescribeDBSnapshotAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSnapshotAttributesOperation()),
  );

/** Describes the tenant databases that exist in a DB snapshot. This command only applies to RDS for Oracle DB instances in the multi-tenant configuration. This call returns one page. Use describeDBSnapshotTenantDatabasesPages to read subsequent pages. */
export const makeDescribeDBSnapshotTenantDatabases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSnapshotTenantDatabasesOperation()),
  );

/** Returns information about DB snapshots. This API action supports pagination. This call returns one page. Use describeDBSnapshotsPages to read subsequent pages. */
export const makeDescribeDBSnapshots = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSnapshotsOperation()),
  );

/** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
export const makeDescribeDBSubnetGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSubnetGroupsOperation()),
  );

/** Returns the default engine and system parameter information for the cluster database engine. This call returns one page. Use describeEngineDefaultClusterParametersPages to read subsequent pages. */
export const makeDescribeEngineDefaultClusterParameters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeEngineDefaultClusterParametersOperation(),
    ),
  );

/** Returns the default engine and system parameter information for the specified database engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
export const makeDescribeEngineDefaultParameters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeEngineDefaultParametersOperation()),
  );

/** Displays a list of categories for all event source types, or, if specified, for a specified source type. You can also see this list in the "Amazon RDS event categories and event messages" section of the Amazon RDS User Guide or the Amazon Aurora User Guide . */
export const makeDescribeEventCategories = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeEventCategoriesOperation()),
  );

/** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
export const makeDescribeEventSubscriptions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeEventSubscriptionsOperation()),
  );

/** Returns events related to DB instances, DB clusters, DB parameter groups, DB security groups, DB snapshots, DB cluster snapshots, and RDS Proxies for the past 14 days. Events specific to a particular DB instance, DB cluster, DB parameter group, DB security group, DB snapshot, DB cluster snapshot group, or RDS Proxy can be obtained by providing the name as a parameter. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeEventsOperation()),
  );

/** Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination. This call returns one page. Use describeExportTasksPages to read subsequent pages. */
export const makeDescribeExportTasks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeExportTasksOperation()),
  );

/** Returns information about Aurora global database clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
export const makeDescribeGlobalClusters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeGlobalClustersOperation()),
  );

/** Describe one or more zero-ETL integrations with Amazon Redshift. This call returns one page. Use describeIntegrationsPages to read subsequent pages. */
export const makeDescribeIntegrations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeIntegrationsOperation()),
  );

/** Describes all available options for the specified engine. This call returns one page. Use describeOptionGroupOptionsPages to read subsequent pages. */
export const makeDescribeOptionGroupOptions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeOptionGroupOptionsOperation()),
  );

/** Describes the available option groups. This call returns one page. Use describeOptionGroupsPages to read subsequent pages. */
export const makeDescribeOptionGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeOptionGroupsOperation()),
  );

/** Describes the orderable DB instance options for a specified DB engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
export const makeDescribeOrderableDBInstanceOptions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeOrderableDBInstanceOptionsOperation(),
    ),
  );

/** Returns a list of resources (for example, DB instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
export const makeDescribePendingMaintenanceActions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describePendingMaintenanceActionsOperation()),
  );

/** Returns information about reserved DB instances for this account, or about a specified reserved DB instance. This call returns one page. Use describeReservedDBInstancesPages to read subsequent pages. */
export const makeDescribeReservedDBInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeReservedDBInstancesOperation()),
  );

/** Lists available reserved DB instance offerings. This call returns one page. Use describeReservedDBInstancesOfferingsPages to read subsequent pages. */
export const makeDescribeReservedDBInstancesOfferings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeReservedDBInstancesOfferingsOperation(),
    ),
  );

/** Describes the properties of specific platform versions for Aurora Serverless v2. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
export const makeDescribeServerlessV2PlatformVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeServerlessV2PlatformVersionsOperation(),
    ),
  );

/** Returns a list of the source Amazon Web Services Regions where the current Amazon Web Services Region can create a read replica, copy a DB snapshot from, or replicate automated backups from. This call returns one page. Use describeSourceRegionsPages to read subsequent pages. */
export const makeDescribeSourceRegions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeSourceRegionsOperation()),
  );

/** Describes the tenant databases in a DB instance that uses the multi-tenant configuration. Only RDS for Oracle CDB instances are supported. This call returns one page. Use describeTenantDatabasesPages to read subsequent pages. */
export const makeDescribeTenantDatabases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(describeTenantDatabasesOperation()),
  );

/** You can call DescribeValidDBInstanceModifications to learn what modifications you can make to your DB instance. You can use this information when you call ModifyDBInstance. */
export const makeDescribeValidDBInstanceModifications = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeValidDBInstanceModificationsOperation(),
    ),
  );

/** Disables the HTTP endpoint for the specified DB cluster. Disabling this endpoint disables RDS Data API. */
export const makeDisableHttpEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(disableHttpEndpointOperation()),
  );

/** Downloads all or a portion of the specified log file, up to 1 MB in size. This call returns one page. Use downloadDBLogFilePortionPages to read subsequent pages. */
export const makeDownloadDBLogFilePortion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(downloadDBLogFilePortionOperation()),
  );

/** Enables the HTTP endpoint for the DB cluster. By default, the HTTP endpoint isn't enabled. */
export const makeEnableHttpEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(enableHttpEndpointOperation()),
  );

/** Forces a failover for a DB cluster. */
export const makeFailoverDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(failoverDBClusterOperation()),
  );

/** Promotes the specified secondary DB cluster to be the primary DB cluster in the global database cluster to fail over or switch over a global database. Switchover operations were previously called "managed planned failovers." */
export const makeFailoverGlobalCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(failoverGlobalClusterOperation()),
  );

/** Lists all tags on an Amazon RDS resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(listTagsForResourceOperation()),
  );

/** Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn't required. For more information, see Modifying a database activity stream in the Amazon RDS User Guide. */
export const makeModifyActivityStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyActivityStreamOperation()),
  );

/** Override the system-default Secure Sockets Layer/Transport Layer Security (SSL/TLS) certificate for Amazon RDS for new DB instances, or remove the override. */
export const makeModifyCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyCertificatesOperation()),
  );

/** Set the capacity of an Aurora Serverless v1 DB cluster to a specific value. */
export const makeModifyCurrentDBClusterCapacity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyCurrentDBClusterCapacityOperation()),
  );

/** Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling DescribeDBEngineVersions. */
export const makeModifyCustomDBEngineVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyCustomDBEngineVersionOperation()),
  );

/** Modifies a DB capacity reservation. You can change the reserved capacity in each Availability Zone of the reservation, and you can change the end date of the reservation. You can't change the Availability Zones of an existing reservation. */
export const makeModifyDBCapacityReservation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBCapacityReservationOperation()),
  );

/** Modifies the settings of an Amazon Aurora DB cluster or a Multi-AZ DB cluster. You can change one or more settings by specifying these parameters and the new values in the request. */
export const makeModifyDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterOperation()),
  );

/** Modifies the properties of an endpoint in an Amazon Aurora DB cluster. */
export const makeModifyDBClusterEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterEndpointOperation()),
  );

/** Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBClusterParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterParameterGroupOperation()),
  );

/** Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot. */
export const makeModifyDBClusterSnapshotAttribute = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterSnapshotAttributeOperation()),
  );

/** Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call DescribeValidDBInstanceModifications before you call ModifyDBInstance. */
export const makeModifyDBInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBInstanceOperation()),
  );

/** Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBParameterGroupOperation()),
  );

/** Changes the settings for an existing DB proxy. */
export const makeModifyDBProxy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBProxyOperation()),
  );

/** Changes the settings for an existing DB proxy endpoint. */
export const makeModifyDBProxyEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBProxyEndpointOperation()),
  );

/** Modifies the properties of a DBProxyTargetGroup. */
export const makeModifyDBProxyTargetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBProxyTargetGroupOperation()),
  );

/** Updates the recommendation status and recommended action status for the specified recommendation. */
export const makeModifyDBRecommendation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBRecommendationOperation()),
  );

/** Modifies the settings of an Aurora Limitless Database DB shard group. You can change one or more settings by specifying these parameters and the new values in the request. */
export const makeModifyDBShardGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBShardGroupOperation()),
  );

/** Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. */
export const makeModifyDBSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBSnapshotOperation()),
  );

/** Adds an attribute and values to, or removes an attribute and values from, a manual DB snapshot. */
export const makeModifyDBSnapshotAttribute = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBSnapshotAttributeOperation()),
  );

/** Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region. */
export const makeModifyDBSubnetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBSubnetGroupOperation()),
  );

/** Modifies an existing RDS event notification subscription. You can't modify the source identifiers using this call. To change source identifiers for a subscription, use the AddSourceIdentifierToSubscription and RemoveSourceIdentifierFromSubscription calls. */
export const makeModifyEventSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyEventSubscriptionOperation()),
  );

/** Modifies a setting for an Amazon Aurora global database cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see What is Amazon Aurora? in the Amazon Aurora User Guide. */
export const makeModifyGlobalCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyGlobalClusterOperation()),
  );

/** Modifies a zero-ETL integration with Amazon Redshift. */
export const makeModifyIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyIntegrationOperation()),
  );

/** Modifies an existing option group. */
export const makeModifyOptionGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyOptionGroupOperation()),
  );

/** Modifies an existing tenant database in a DB instance. You can change the tenant database name or the master user password. This operation is supported only for RDS for Oracle CDB instances using the multi-tenant configuration. */
export const makeModifyTenantDatabase = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(modifyTenantDatabaseOperation()),
  );

/** Promotes a read replica DB instance to a standalone DB instance. */
export const makePromoteReadReplica = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(promoteReadReplicaOperation()),
  );

/** Promotes a read replica DB cluster to a standalone DB cluster. */
export const makePromoteReadReplicaDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(promoteReadReplicaDBClusterOperation()),
  );

/** Purchases a reserved DB instance offering. */
export const makePurchaseReservedDBInstancesOffering = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      purchaseReservedDBInstancesOfferingOperation(),
    ),
  );

/** You might need to reboot your DB cluster, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB cluster parameter group associated with the DB cluster, reboot the DB cluster for the changes to take effect. */
export const makeRebootDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(rebootDBClusterOperation()),
  );

/** You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. */
export const makeRebootDBInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(rebootDBInstanceOperation()),
  );

/** You might need to reboot your DB shard group, usually for maintenance reasons. For example, if you make certain modifications, reboot the DB shard group for the changes to take effect. */
export const makeRebootDBShardGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(rebootDBShardGroupOperation()),
  );

/** Associate one or more DBProxyTarget data structures with a DBProxyTargetGroup. */
export const makeRegisterDBProxyTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(registerDBProxyTargetsOperation()),
  );

/** Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region. */
export const makeRemoveFromGlobalCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(removeFromGlobalClusterOperation()),
  );

/** Removes the asssociation of an Amazon Web Services Identity and Access Management (IAM) role from a DB cluster. Success means AWS accepted the request. */
export const makeRemoveRoleFromDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(removeRoleFromDBClusterOperation()),
  );

/** Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance. Success means AWS accepted the request. */
export const makeRemoveRoleFromDBInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(removeRoleFromDBInstanceOperation()),
  );

/** Removes a source identifier from an existing RDS event notification subscription. */
export const makeRemoveSourceIdentifierFromSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      removeSourceIdentifierFromSubscriptionOperation(),
    ),
  );

/** Removes metadata tags from an Amazon RDS resource. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(removeTagsFromResourceOperation()),
  );

/** Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
export const makeResetDBClusterParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(resetDBClusterParameterGroupOperation()),
  );

/** Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request. */
export const makeResetDBParameterGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(resetDBParameterGroupOperation()),
  );

/** Creates an Amazon Aurora DB cluster from MySQL data stored in an Amazon S3 bucket. Amazon RDS must be authorized to access the Amazon S3 bucket and the data must be created using the Percona XtraBackup utility as described in Migrating Data from MySQL by Using an Amazon S3 Bucket in the Amazon Aurora User Guide. */
export const makeRestoreDBClusterFromS3 = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBClusterFromS3Operation()),
  );

/** Creates a new DB cluster from a DB snapshot or DB cluster snapshot. */
export const makeRestoreDBClusterFromSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBClusterFromSnapshotOperation()),
  );

/** Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group. Unless the RestoreType is set to copy-on-write, the restore may occur in a different Availability Zone (AZ) from the original DB cluster. The AZ where RDS restores the DB cluster depends on the AZs in the specified subnet group. */
export const makeRestoreDBClusterToPointInTime = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBClusterToPointInTimeOperation()),
  );

/** Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment. */
export const makeRestoreDBInstanceFromDBSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBInstanceFromDBSnapshotOperation()),
  );

/** Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see Restoring a backup into an Amazon RDS for MySQL DB instance in the Amazon RDS User Guide. */
export const makeRestoreDBInstanceFromS3 = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBInstanceFromS3Operation()),
  );

/** Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property. */
export const makeRestoreDBInstanceToPointInTime = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBInstanceToPointInTimeOperation()),
  );

/** Revokes ingress from a DBSecurityGroup for previously authorized IP ranges or EC2 or VPC security groups. Required parameters for this API are one of CIDRIP, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId). */
export const makeRevokeDBSecurityGroupIngress = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(revokeDBSecurityGroupIngressOperation()),
  );

/** Starts a database activity stream to monitor activity on the database. For more information, see Monitoring Amazon Aurora with Database Activity Streams in the Amazon Aurora User Guide or Monitoring Amazon RDS with Database Activity Streams in the Amazon RDS User Guide. */
export const makeStartActivityStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(startActivityStreamOperation()),
  );

/** Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster operation. */
export const makeStartDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(startDBClusterOperation()),
  );

/** Starts an Amazon RDS DB instance that was stopped using the Amazon Web Services console, the stop-db-instance CLI command, or the StopDBInstance operation. */
export const makeStartDBInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(startDBInstanceOperation()),
  );

/** Enables replication of automated backups to a different Amazon Web Services Region. */
export const makeStartDBInstanceAutomatedBackupsReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      startDBInstanceAutomatedBackupsReplicationOperation(),
    ),
  );

/** Starts an export of DB snapshot or DB cluster data to Amazon S3. The provided IAM role must have access to the S3 bucket. */
export const makeStartExportTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(startExportTaskOperation()),
  );

/** Stops a database activity stream that was started using the Amazon Web Services console, the start-activity-stream CLI command, or the StartActivityStream operation. */
export const makeStopActivityStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(stopActivityStreamOperation()),
  );

/** Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster's metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary. */
export const makeStopDBCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(stopDBClusterOperation()),
  );

/** Stops an Amazon RDS DB instance temporarily. When you stop a DB instance, Amazon RDS retains the DB instance's metadata, including its endpoint, DB parameter group, and option group membership. Amazon RDS also retains the transaction logs so you can do a point-in-time restore if necessary. The instance restarts automatically after 7 days. */
export const makeStopDBInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(stopDBInstanceOperation()),
  );

/** Stops automated backup replication for a DB instance. */
export const makeStopDBInstanceAutomatedBackupsReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(
      stopDBInstanceAutomatedBackupsReplicationOperation(),
    ),
  );

/** Switches over a blue/green deployment. */
export const makeSwitchoverBlueGreenDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(switchoverBlueGreenDeploymentOperation()),
  );

/** Switches over the specified secondary DB cluster to be the new primary DB cluster in the global database cluster. Switchover operations were previously called "managed planned failovers." */
export const makeSwitchoverGlobalCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(switchoverGlobalClusterOperation()),
  );

/** Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database. */
export const makeSwitchoverReadReplica = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(rdsService)(switchoverReadReplicaOperation()),
  );

/** The makeRDSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRDSClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(rdsService);
  const bindOperationPages = aws.bindOperationPages(rdsService);
  const describeBlueGreenDeploymentsOperationDefinition =
    describeBlueGreenDeploymentsOperation();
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
  const describeDBClusterParameterGroupsOperationDefinition =
    describeDBClusterParameterGroupsOperation();
  const describeDBClusterParametersOperationDefinition =
    describeDBClusterParametersOperation();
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
