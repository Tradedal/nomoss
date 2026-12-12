// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]*:role\\/.*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:[A-Za-z][0-9A-Za-z-:._]*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z-_.]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^db\\.[0-9a-z]{2,6}\\.[0-9a-z]{4,9}$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-]{1,35}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z0-9_.-]{1,60}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:\\-\\/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^db\\.[0-9a-z]{2,6}\\.[0-9a-z\\.]{4,20}$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:(cluster|db):[a-z][a-z0-9]*(-[a-z0-9]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp('^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$', "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\\-]+:)?[a-z][a-z0-9\\-]{0,255}$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:rds(-[a-z]+)?:[a-z0-9-]*:[0-9]{12}:(cluster|db):[a-zA-Z][a-zA-Z0-9-]{0,62}$",
      "u",
    ),
  ),
);

export const DBClusterNotFoundFault = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DBClusterNotFoundFault = typeof DBClusterNotFoundFault.Type;

export const DBClusterRoleAlreadyExistsFault = DBClusterNotFoundFault;

export type DBClusterRoleAlreadyExistsFault =
  typeof DBClusterRoleAlreadyExistsFault.Type;

export const DBClusterRoleQuotaExceededFault = DBClusterNotFoundFault;

export type DBClusterRoleQuotaExceededFault =
  typeof DBClusterRoleQuotaExceededFault.Type;

export const InvalidDBClusterStateFault = DBClusterNotFoundFault;

export type InvalidDBClusterStateFault = typeof InvalidDBClusterStateFault.Type;

export const AddRoleToDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBInstanceIdentifier: Schema.String,
    RoleArn: Schema.String,
    FeatureName: Schema.String,
  }),
);

export type AddRoleToDBInstanceMessage = typeof AddRoleToDBInstanceMessage.Type;

export const DBInstanceNotFoundFault = DBClusterNotFoundFault;

export type DBInstanceNotFoundFault = typeof DBInstanceNotFoundFault.Type;

export const DBInstanceRoleAlreadyExistsFault = DBClusterNotFoundFault;

export type DBInstanceRoleAlreadyExistsFault =
  typeof DBInstanceRoleAlreadyExistsFault.Type;

export const DBInstanceRoleQuotaExceededFault = DBClusterNotFoundFault;

export type DBInstanceRoleQuotaExceededFault =
  typeof DBInstanceRoleQuotaExceededFault.Type;

export const InvalidDBInstanceStateFault = DBClusterNotFoundFault;

export type InvalidDBInstanceStateFault =
  typeof InvalidDBInstanceStateFault.Type;

export const AddSourceIdentifierToSubscriptionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubscriptionName: Schema.String,
      SourceIdentifier: Schema.String,
    }),
  );

export type AddSourceIdentifierToSubscriptionMessage =
  typeof AddSourceIdentifierToSubscriptionMessage.Type;

export const SourceNotFoundFault = DBClusterNotFoundFault;

export type SourceNotFoundFault = typeof SourceNotFoundFault.Type;

export const SubscriptionNotFoundFault = DBClusterNotFoundFault;

export type SubscriptionNotFoundFault = typeof SubscriptionNotFoundFault.Type;

export const BlueGreenDeploymentNotFoundFault = DBClusterNotFoundFault;

export type BlueGreenDeploymentNotFoundFault =
  typeof BlueGreenDeploymentNotFoundFault.Type;

export const DBCapacityReservationNotFoundFault = DBClusterNotFoundFault;

export type DBCapacityReservationNotFoundFault =
  typeof DBCapacityReservationNotFoundFault.Type;

export const DBProxyEndpointNotFoundFault = DBClusterNotFoundFault;

export type DBProxyEndpointNotFoundFault =
  typeof DBProxyEndpointNotFoundFault.Type;

export const DBProxyNotFoundFault = DBClusterNotFoundFault;

export type DBProxyNotFoundFault = typeof DBProxyNotFoundFault.Type;

export const DBProxyTargetGroupNotFoundFault = DBClusterNotFoundFault;

export type DBProxyTargetGroupNotFoundFault =
  typeof DBProxyTargetGroupNotFoundFault.Type;

export const DBShardGroupNotFoundFault = DBClusterNotFoundFault;

export type DBShardGroupNotFoundFault = typeof DBShardGroupNotFoundFault.Type;

export const DBSnapshotNotFoundFault = DBClusterNotFoundFault;

export type DBSnapshotNotFoundFault = typeof DBSnapshotNotFoundFault.Type;

export const DBSnapshotTenantDatabaseNotFoundFault = DBClusterNotFoundFault;

export type DBSnapshotTenantDatabaseNotFoundFault =
  typeof DBSnapshotTenantDatabaseNotFoundFault.Type;

export const IntegrationNotFoundFault = DBClusterNotFoundFault;

export type IntegrationNotFoundFault = typeof IntegrationNotFoundFault.Type;

export const InvalidDBClusterEndpointStateFault = DBClusterNotFoundFault;

export type InvalidDBClusterEndpointStateFault =
  typeof InvalidDBClusterEndpointStateFault.Type;

export const TenantDatabaseNotFoundFault = DBClusterNotFoundFault;

export type TenantDatabaseNotFoundFault =
  typeof TenantDatabaseNotFoundFault.Type;

export const ApplyPendingMaintenanceActionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceIdentifier: Schema.String,
      ApplyAction: Schema.String,
      OptInType: Schema.String,
    }),
  );

export type ApplyPendingMaintenanceActionMessage =
  typeof ApplyPendingMaintenanceActionMessage.Type;

export const ResourceNotFoundFault = DBClusterNotFoundFault;

export type ResourceNotFoundFault = typeof ResourceNotFoundFault.Type;

export const AuthorizeDBSecurityGroupIngressMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBSecurityGroupName: Schema.String,
      CIDRIP: Schema.optionalKey(Schema.String),
      EC2SecurityGroupName: Schema.optionalKey(Schema.String),
      EC2SecurityGroupId: Schema.optionalKey(Schema.String),
      EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
    }),
  );

export type AuthorizeDBSecurityGroupIngressMessage =
  typeof AuthorizeDBSecurityGroupIngressMessage.Type;

export const AuthorizationAlreadyExistsFault = DBClusterNotFoundFault;

export type AuthorizationAlreadyExistsFault =
  typeof AuthorizationAlreadyExistsFault.Type;

export const AuthorizationQuotaExceededFault = DBClusterNotFoundFault;

export type AuthorizationQuotaExceededFault =
  typeof AuthorizationQuotaExceededFault.Type;

export const DBSecurityGroupNotFoundFault = DBClusterNotFoundFault;

export type DBSecurityGroupNotFoundFault =
  typeof DBSecurityGroupNotFoundFault.Type;

export const InvalidDBSecurityGroupStateFault = DBClusterNotFoundFault;

export type InvalidDBSecurityGroupStateFault =
  typeof InvalidDBSecurityGroupStateFault.Type;

export const BacktrackDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBClusterIdentifier: Schema.String,
    BacktrackTo: Schema.String.annotate({ format: "date-time" }),
    Force: Schema.optionalKey(Schema.Boolean),
    UseEarliestTimeOnPointInTimeUnavailable: Schema.optionalKey(Schema.Boolean),
  }),
);

export type BacktrackDBClusterMessage = typeof BacktrackDBClusterMessage.Type;

export const DBClusterBacktrack1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      BacktrackIdentifier: Schema.optionalKey(Schema.String),
      BacktrackTo: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      BacktrackedFrom: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      BacktrackRequestCreationTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Status: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DBClusterBacktrack1 = typeof DBClusterBacktrack1.Type;

export const InvalidDBCapacityReservationStateFault = DBClusterNotFoundFault;

export type InvalidDBCapacityReservationStateFault =
  typeof InvalidDBCapacityReservationStateFault.Type;

export const CancelExportTaskMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExportTaskIdentifier: Schema.String,
  }),
);

export type CancelExportTaskMessage = typeof CancelExportTaskMessage.Type;

export const ExportTaskNotFoundFault = DBClusterNotFoundFault;

export type ExportTaskNotFoundFault = typeof ExportTaskNotFoundFault.Type;

export const InvalidExportTaskStateFault = DBClusterNotFoundFault;

export type InvalidExportTaskStateFault =
  typeof InvalidExportTaskStateFault.Type;

export const DBParameterGroupAlreadyExistsFault = DBClusterNotFoundFault;

export type DBParameterGroupAlreadyExistsFault =
  typeof DBParameterGroupAlreadyExistsFault.Type;

export const DBParameterGroupNotFoundFault = DBClusterNotFoundFault;

export type DBParameterGroupNotFoundFault =
  typeof DBParameterGroupNotFoundFault.Type;

export const DBParameterGroupQuotaExceededFault = DBClusterNotFoundFault;

export type DBParameterGroupQuotaExceededFault =
  typeof DBParameterGroupQuotaExceededFault.Type;

export const DBClusterSnapshotAlreadyExistsFault = DBClusterNotFoundFault;

export type DBClusterSnapshotAlreadyExistsFault =
  typeof DBClusterSnapshotAlreadyExistsFault.Type;

export const DBClusterSnapshotNotFoundFault = DBClusterNotFoundFault;

export type DBClusterSnapshotNotFoundFault =
  typeof DBClusterSnapshotNotFoundFault.Type;

export const InvalidDBClusterSnapshotStateFault = DBClusterNotFoundFault;

export type InvalidDBClusterSnapshotStateFault =
  typeof InvalidDBClusterSnapshotStateFault.Type;

export const KMSKeyNotAccessibleFault = DBClusterNotFoundFault;

export type KMSKeyNotAccessibleFault = typeof KMSKeyNotAccessibleFault.Type;

export const SnapshotQuotaExceededFault = DBClusterNotFoundFault;

export type SnapshotQuotaExceededFault = typeof SnapshotQuotaExceededFault.Type;

export const CustomAvailabilityZoneNotFoundFault = DBClusterNotFoundFault;

export type CustomAvailabilityZoneNotFoundFault =
  typeof CustomAvailabilityZoneNotFoundFault.Type;

export const DBSnapshotAlreadyExistsFault = DBClusterNotFoundFault;

export type DBSnapshotAlreadyExistsFault =
  typeof DBSnapshotAlreadyExistsFault.Type;

export const InvalidDBSnapshotStateFault = DBClusterNotFoundFault;

export type InvalidDBSnapshotStateFault =
  typeof InvalidDBSnapshotStateFault.Type;

export const OptionGroupAlreadyExistsFault = DBClusterNotFoundFault;

export type OptionGroupAlreadyExistsFault =
  typeof OptionGroupAlreadyExistsFault.Type;

export const OptionGroupNotFoundFault = DBClusterNotFoundFault;

export type OptionGroupNotFoundFault = typeof OptionGroupNotFoundFault.Type;

export const OptionGroupQuotaExceededFault = DBClusterNotFoundFault;

export type OptionGroupQuotaExceededFault =
  typeof OptionGroupQuotaExceededFault.Type;

export const BlueGreenDeploymentAlreadyExistsFault = DBClusterNotFoundFault;

export type BlueGreenDeploymentAlreadyExistsFault =
  typeof BlueGreenDeploymentAlreadyExistsFault.Type;

export const DBClusterParameterGroupNotFoundFault = DBClusterNotFoundFault;

export type DBClusterParameterGroupNotFoundFault =
  typeof DBClusterParameterGroupNotFoundFault.Type;

export const DBClusterQuotaExceededFault = DBClusterNotFoundFault;

export type DBClusterQuotaExceededFault =
  typeof DBClusterQuotaExceededFault.Type;

export const InstanceQuotaExceededFault = DBClusterNotFoundFault;

export type InstanceQuotaExceededFault = typeof InstanceQuotaExceededFault.Type;

export const SourceClusterNotSupportedFault = DBClusterNotFoundFault;

export type SourceClusterNotSupportedFault =
  typeof SourceClusterNotSupportedFault.Type;

export const SourceDatabaseNotSupportedFault = DBClusterNotFoundFault;

export type SourceDatabaseNotSupportedFault =
  typeof SourceDatabaseNotSupportedFault.Type;

export const StorageQuotaExceededFault = DBClusterNotFoundFault;

export type StorageQuotaExceededFault = typeof StorageQuotaExceededFault.Type;

export const CreateCustomDBEngineVersionFault = DBClusterNotFoundFault;

export type CreateCustomDBEngineVersionFault =
  typeof CreateCustomDBEngineVersionFault.Type;

export const CustomDBEngineVersionAlreadyExistsFault = DBClusterNotFoundFault;

export type CustomDBEngineVersionAlreadyExistsFault =
  typeof CustomDBEngineVersionAlreadyExistsFault.Type;

export const CustomDBEngineVersionNotFoundFault = DBClusterNotFoundFault;

export type CustomDBEngineVersionNotFoundFault =
  typeof CustomDBEngineVersionNotFoundFault.Type;

export const CustomDBEngineVersionQuotaExceededFault = DBClusterNotFoundFault;

export type CustomDBEngineVersionQuotaExceededFault =
  typeof CustomDBEngineVersionQuotaExceededFault.Type;

export const Ec2ImagePropertiesNotSupportedFault = DBClusterNotFoundFault;

export type Ec2ImagePropertiesNotSupportedFault =
  typeof Ec2ImagePropertiesNotSupportedFault.Type;

export const InvalidCustomDBEngineVersionStateFault = DBClusterNotFoundFault;

export type InvalidCustomDBEngineVersionStateFault =
  typeof InvalidCustomDBEngineVersionStateFault.Type;

export const DBCapacityReservationAlreadyExistsFault = DBClusterNotFoundFault;

export type DBCapacityReservationAlreadyExistsFault =
  typeof DBCapacityReservationAlreadyExistsFault.Type;

export const DBCapacityReservationUnsupportedFault = DBClusterNotFoundFault;

export type DBCapacityReservationUnsupportedFault =
  typeof DBCapacityReservationUnsupportedFault.Type;

export const InsufficientDBInstanceCapacityFault = DBClusterNotFoundFault;

export type InsufficientDBInstanceCapacityFault =
  typeof InsufficientDBInstanceCapacityFault.Type;

export const DBClusterAlreadyExistsFault = DBClusterNotFoundFault;

export type DBClusterAlreadyExistsFault =
  typeof DBClusterAlreadyExistsFault.Type;

export const DBSubnetGroupDoesNotCoverEnoughAZs = DBClusterNotFoundFault;

export type DBSubnetGroupDoesNotCoverEnoughAZs =
  typeof DBSubnetGroupDoesNotCoverEnoughAZs.Type;

export const DBSubnetGroupNotFoundFault = DBClusterNotFoundFault;

export type DBSubnetGroupNotFoundFault = typeof DBSubnetGroupNotFoundFault.Type;

export const DomainNotFoundFault = DBClusterNotFoundFault;

export type DomainNotFoundFault = typeof DomainNotFoundFault.Type;

export const GlobalClusterNotFoundFault = DBClusterNotFoundFault;

export type GlobalClusterNotFoundFault = typeof GlobalClusterNotFoundFault.Type;

export const InsufficientStorageClusterCapacityFault = DBClusterNotFoundFault;

export type InsufficientStorageClusterCapacityFault =
  typeof InsufficientStorageClusterCapacityFault.Type;

export const InvalidDBSubnetGroupFault = DBClusterNotFoundFault;

export type InvalidDBSubnetGroupFault = typeof InvalidDBSubnetGroupFault.Type;

export const InvalidDBSubnetGroupStateFault = DBClusterNotFoundFault;

export type InvalidDBSubnetGroupStateFault =
  typeof InvalidDBSubnetGroupStateFault.Type;

export const InvalidGlobalClusterStateFault = DBClusterNotFoundFault;

export type InvalidGlobalClusterStateFault =
  typeof InvalidGlobalClusterStateFault.Type;

export const InvalidSubnet = DBClusterNotFoundFault;

export type InvalidSubnet = typeof InvalidSubnet.Type;

export const InvalidVPCNetworkStateFault = DBClusterNotFoundFault;

export type InvalidVPCNetworkStateFault =
  typeof InvalidVPCNetworkStateFault.Type;

export const NetworkTypeNotSupported = DBClusterNotFoundFault;

export type NetworkTypeNotSupported = typeof NetworkTypeNotSupported.Type;

export const StorageTypeNotSupportedFault = DBClusterNotFoundFault;

export type StorageTypeNotSupportedFault =
  typeof StorageTypeNotSupportedFault.Type;

export const VpcEncryptionControlViolationException = DBClusterNotFoundFault;

export type VpcEncryptionControlViolationException =
  typeof VpcEncryptionControlViolationException.Type;

export const DBClusterEndpoint1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterEndpointIdentifier: Schema.optionalKey(Schema.String),
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      DBClusterEndpointResourceIdentifier: Schema.optionalKey(Schema.String),
      Endpoint: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      EndpointType: Schema.optionalKey(Schema.String),
      CustomEndpointType: Schema.optionalKey(Schema.String),
      StaticMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ExcludedMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      DBClusterEndpointArn: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DBClusterEndpoint1 = typeof DBClusterEndpoint1.Type;

export const DBClusterEndpointAlreadyExistsFault = DBClusterNotFoundFault;

export type DBClusterEndpointAlreadyExistsFault =
  typeof DBClusterEndpointAlreadyExistsFault.Type;

export const DBClusterEndpointQuotaExceededFault = DBClusterNotFoundFault;

export type DBClusterEndpointQuotaExceededFault =
  typeof DBClusterEndpointQuotaExceededFault.Type;

export const AuthorizationNotFoundFault = DBClusterNotFoundFault;

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFault.Type;

export const BackupPolicyNotFoundFault = DBClusterNotFoundFault;

export type BackupPolicyNotFoundFault = typeof BackupPolicyNotFoundFault.Type;

export const CertificateNotFoundFault = DBClusterNotFoundFault;

export type CertificateNotFoundFault = typeof CertificateNotFoundFault.Type;

export const DBInstanceAlreadyExistsFault = DBClusterNotFoundFault;

export type DBInstanceAlreadyExistsFault =
  typeof DBInstanceAlreadyExistsFault.Type;

export const ProvisionedIopsNotAvailableInAZFault = DBClusterNotFoundFault;

export type ProvisionedIopsNotAvailableInAZFault =
  typeof ProvisionedIopsNotAvailableInAZFault.Type;

export const TenantDatabaseQuotaExceededFault = DBClusterNotFoundFault;

export type TenantDatabaseQuotaExceededFault =
  typeof TenantDatabaseQuotaExceededFault.Type;

export const DBSubnetGroupNotAllowedFault = DBClusterNotFoundFault;

export type DBSubnetGroupNotAllowedFault =
  typeof DBSubnetGroupNotAllowedFault.Type;

export const DBProxyAlreadyExistsFault = DBClusterNotFoundFault;

export type DBProxyAlreadyExistsFault = typeof DBProxyAlreadyExistsFault.Type;

export const DBProxyQuotaExceededFault = DBClusterNotFoundFault;

export type DBProxyQuotaExceededFault = typeof DBProxyQuotaExceededFault.Type;

export const DBProxyEndpointAlreadyExistsFault = DBClusterNotFoundFault;

export type DBProxyEndpointAlreadyExistsFault =
  typeof DBProxyEndpointAlreadyExistsFault.Type;

export const DBProxyEndpointQuotaExceededFault = DBClusterNotFoundFault;

export type DBProxyEndpointQuotaExceededFault =
  typeof DBProxyEndpointQuotaExceededFault.Type;

export const InvalidDBProxyStateFault = DBClusterNotFoundFault;

export type InvalidDBProxyStateFault = typeof InvalidDBProxyStateFault.Type;

export const DBSecurityGroupAlreadyExistsFault = DBClusterNotFoundFault;

export type DBSecurityGroupAlreadyExistsFault =
  typeof DBSecurityGroupAlreadyExistsFault.Type;

export const DBSecurityGroupNotSupportedFault = DBClusterNotFoundFault;

export type DBSecurityGroupNotSupportedFault =
  typeof DBSecurityGroupNotSupportedFault.Type;

export const DBSecurityGroupQuotaExceededFault = DBClusterNotFoundFault;

export type DBSecurityGroupQuotaExceededFault =
  typeof DBSecurityGroupQuotaExceededFault.Type;

export const DBShardGroupAlreadyExistsFault = DBClusterNotFoundFault;

export type DBShardGroupAlreadyExistsFault =
  typeof DBShardGroupAlreadyExistsFault.Type;

export const MaxDBShardGroupLimitReached = DBClusterNotFoundFault;

export type MaxDBShardGroupLimitReached =
  typeof MaxDBShardGroupLimitReached.Type;

export const UnsupportedDBEngineVersionFault = DBClusterNotFoundFault;

export type UnsupportedDBEngineVersionFault =
  typeof UnsupportedDBEngineVersionFault.Type;

export const DBSubnetGroupAlreadyExistsFault = DBClusterNotFoundFault;

export type DBSubnetGroupAlreadyExistsFault =
  typeof DBSubnetGroupAlreadyExistsFault.Type;

export const DBSubnetGroupQuotaExceededFault = DBClusterNotFoundFault;

export type DBSubnetGroupQuotaExceededFault =
  typeof DBSubnetGroupQuotaExceededFault.Type;

export const DBSubnetQuotaExceededFault = DBClusterNotFoundFault;

export type DBSubnetQuotaExceededFault = typeof DBSubnetQuotaExceededFault.Type;

export const EventSubscriptionQuotaExceededFault = DBClusterNotFoundFault;

export type EventSubscriptionQuotaExceededFault =
  typeof EventSubscriptionQuotaExceededFault.Type;

export const SNSInvalidTopicFault = DBClusterNotFoundFault;

export type SNSInvalidTopicFault = typeof SNSInvalidTopicFault.Type;

export const SNSNoAuthorizationFault = DBClusterNotFoundFault;

export type SNSNoAuthorizationFault = typeof SNSNoAuthorizationFault.Type;

export const SNSTopicArnNotFoundFault = DBClusterNotFoundFault;

export type SNSTopicArnNotFoundFault = typeof SNSTopicArnNotFoundFault.Type;

export const SubscriptionAlreadyExistFault = DBClusterNotFoundFault;

export type SubscriptionAlreadyExistFault =
  typeof SubscriptionAlreadyExistFault.Type;

export const SubscriptionCategoryNotFoundFault = DBClusterNotFoundFault;

export type SubscriptionCategoryNotFoundFault =
  typeof SubscriptionCategoryNotFoundFault.Type;

export const GlobalClusterAlreadyExistsFault = DBClusterNotFoundFault;

export type GlobalClusterAlreadyExistsFault =
  typeof GlobalClusterAlreadyExistsFault.Type;

export const GlobalClusterQuotaExceededFault = DBClusterNotFoundFault;

export type GlobalClusterQuotaExceededFault =
  typeof GlobalClusterQuotaExceededFault.Type;

export const InvalidDBShardGroupStateFault = DBClusterNotFoundFault;

export type InvalidDBShardGroupStateFault =
  typeof InvalidDBShardGroupStateFault.Type;

export const IntegrationAlreadyExistsFault = DBClusterNotFoundFault;

export type IntegrationAlreadyExistsFault =
  typeof IntegrationAlreadyExistsFault.Type;

export const IntegrationConflictOperationFault = DBClusterNotFoundFault;

export type IntegrationConflictOperationFault =
  typeof IntegrationConflictOperationFault.Type;

export const IntegrationQuotaExceededFault = DBClusterNotFoundFault;

export type IntegrationQuotaExceededFault =
  typeof IntegrationQuotaExceededFault.Type;

export const TenantDatabaseAlreadyExistsFault = DBClusterNotFoundFault;

export type TenantDatabaseAlreadyExistsFault =
  typeof TenantDatabaseAlreadyExistsFault.Type;

export const InvalidBlueGreenDeploymentStateFault = DBClusterNotFoundFault;

export type InvalidBlueGreenDeploymentStateFault =
  typeof InvalidBlueGreenDeploymentStateFault.Type;

export const DeleteDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBClusterIdentifier: Schema.String,
    SkipFinalSnapshot: Schema.optionalKey(Schema.Boolean),
    FinalDBSnapshotIdentifier: Schema.optionalKey(Schema.String),
    DeleteAutomatedBackups: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteDBClusterMessage = typeof DeleteDBClusterMessage.Type;

export const DBClusterAutomatedBackupQuotaExceededFault =
  DBClusterNotFoundFault;

export type DBClusterAutomatedBackupQuotaExceededFault =
  typeof DBClusterAutomatedBackupQuotaExceededFault.Type;

export const DeleteDBClusterAutomatedBackupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DbClusterResourceId: Schema.String,
    }),
  );

export type DeleteDBClusterAutomatedBackupMessage =
  typeof DeleteDBClusterAutomatedBackupMessage.Type;

export const DBClusterAutomatedBackupNotFoundFault = DBClusterNotFoundFault;

export type DBClusterAutomatedBackupNotFoundFault =
  typeof DBClusterAutomatedBackupNotFoundFault.Type;

export const InvalidDBClusterAutomatedBackupStateFault = DBClusterNotFoundFault;

export type InvalidDBClusterAutomatedBackupStateFault =
  typeof InvalidDBClusterAutomatedBackupStateFault.Type;

export const DeleteDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBClusterEndpointIdentifier: Schema.String,
    }),
);

export type DeleteDBClusterEndpointMessage =
  typeof DeleteDBClusterEndpointMessage.Type;

export const DBClusterEndpointNotFoundFault = DBClusterNotFoundFault;

export type DBClusterEndpointNotFoundFault =
  typeof DBClusterEndpointNotFoundFault.Type;

export const DeleteDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterParameterGroupName: Schema.String,
    }),
  );

export type DeleteDBClusterParameterGroupMessage =
  typeof DeleteDBClusterParameterGroupMessage.Type;

export const InvalidDBParameterGroupStateFault = DBClusterNotFoundFault;

export type InvalidDBParameterGroupStateFault =
  typeof InvalidDBParameterGroupStateFault.Type;

export const DeleteDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBClusterSnapshotIdentifier: Schema.String,
    }),
);

export type DeleteDBClusterSnapshotMessage =
  typeof DeleteDBClusterSnapshotMessage.Type;

export const DeleteDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBInstanceIdentifier: Schema.String,
    SkipFinalSnapshot: Schema.optionalKey(Schema.Boolean),
    FinalDBSnapshotIdentifier: Schema.optionalKey(Schema.String),
    DeleteAutomatedBackups: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteDBInstanceMessage = typeof DeleteDBInstanceMessage.Type;

export const DBInstanceAutomatedBackupQuotaExceededFault =
  DBClusterNotFoundFault;

export type DBInstanceAutomatedBackupQuotaExceededFault =
  typeof DBInstanceAutomatedBackupQuotaExceededFault.Type;

export const DeleteDBInstanceAutomatedBackupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DbiResourceId: Schema.optionalKey(Schema.String),
        DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DeleteDBInstanceAutomatedBackupMessage =
  typeof DeleteDBInstanceAutomatedBackupMessage.Type;

export const DBInstanceAutomatedBackupNotFoundFault = DBClusterNotFoundFault;

export type DBInstanceAutomatedBackupNotFoundFault =
  typeof DBInstanceAutomatedBackupNotFoundFault.Type;

export const InvalidDBInstanceAutomatedBackupStateFault =
  DBClusterNotFoundFault;

export type InvalidDBInstanceAutomatedBackupStateFault =
  typeof InvalidDBInstanceAutomatedBackupStateFault.Type;

export const DeleteDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBParameterGroupName: Schema.String,
    }),
);

export type DeleteDBParameterGroupMessage =
  typeof DeleteDBParameterGroupMessage.Type;

export const InvalidDBProxyEndpointStateFault = DBClusterNotFoundFault;

export type InvalidDBProxyEndpointStateFault =
  typeof InvalidDBProxyEndpointStateFault.Type;

export const DeleteDBSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBSecurityGroupName: Schema.String,
    }),
);

export type DeleteDBSecurityGroupMessage =
  typeof DeleteDBSecurityGroupMessage.Type;

export const DeleteDBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBSnapshotIdentifier: Schema.String,
  }),
);

export type DeleteDBSnapshotMessage = typeof DeleteDBSnapshotMessage.Type;

export const DeleteDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBSubnetGroupName: Schema.String,
  }),
);

export type DeleteDBSubnetGroupMessage = typeof DeleteDBSubnetGroupMessage.Type;

export const InvalidDBSubnetStateFault = DBClusterNotFoundFault;

export type InvalidDBSubnetStateFault = typeof InvalidDBSubnetStateFault.Type;

export const DeleteEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SubscriptionName: Schema.String,
    }),
);

export type DeleteEventSubscriptionMessage =
  typeof DeleteEventSubscriptionMessage.Type;

export const InvalidEventSubscriptionStateFault = DBClusterNotFoundFault;

export type InvalidEventSubscriptionStateFault =
  typeof InvalidEventSubscriptionStateFault.Type;

export const InvalidIntegrationStateFault = DBClusterNotFoundFault;

export type InvalidIntegrationStateFault =
  typeof InvalidIntegrationStateFault.Type;

export const DeleteOptionGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OptionGroupName: Schema.String,
  }),
);

export type DeleteOptionGroupMessage = typeof DeleteOptionGroupMessage.Type;

export const InvalidOptionGroupStateFault = DBClusterNotFoundFault;

export type InvalidOptionGroupStateFault =
  typeof InvalidOptionGroupStateFault.Type;

export const DeleteTenantDatabaseMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBInstanceIdentifier: Schema.String,
      TenantDBName: Schema.String,
      SkipFinalSnapshot: Schema.optionalKey(Schema.Boolean),
      FinalDBSnapshotIdentifier: Schema.optionalKey(Schema.String),
    }),
);

export type DeleteTenantDatabaseMessage =
  typeof DeleteTenantDatabaseMessage.Type;

export const DeregisterDBProxyTargetsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  );

export type DeregisterDBProxyTargetsResponse =
  typeof DeregisterDBProxyTargetsResponse.Type;

export const DBProxyTargetNotFoundFault = DBClusterNotFoundFault;

export type DBProxyTargetNotFoundFault = typeof DBProxyTargetNotFoundFault.Type;

export const DescribeAccountAttributesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(Schema.String, Schema.Never),
  );

export type DescribeAccountAttributesMessage =
  typeof DescribeAccountAttributesMessage.Type;

export const DBClusterBacktrackNotFoundFault = DBClusterNotFoundFault;

export type DBClusterBacktrackNotFoundFault =
  typeof DBClusterBacktrackNotFoundFault.Type;

export const DescribeDBClusterSnapshotAttributesMessage =
  DeleteDBClusterSnapshotMessage;

export type DescribeDBClusterSnapshotAttributesMessage =
  typeof DescribeDBClusterSnapshotAttributesMessage.Type;

export const DBInstanceNotReadyFault = DBClusterNotFoundFault;

export type DBInstanceNotReadyFault = typeof DBInstanceNotReadyFault.Type;

export const DescribeDBSnapshotAttributesMessage = DeleteDBSnapshotMessage;

export type DescribeDBSnapshotAttributesMessage =
  typeof DescribeDBSnapshotAttributesMessage.Type;

export const ReservedDBInstanceNotFoundFault = DBClusterNotFoundFault;

export type ReservedDBInstanceNotFoundFault =
  typeof ReservedDBInstanceNotFoundFault.Type;

export const ReservedDBInstancesOfferingNotFoundFault = DBClusterNotFoundFault;

export type ReservedDBInstancesOfferingNotFoundFault =
  typeof ReservedDBInstancesOfferingNotFoundFault.Type;

export const DescribeValidDBInstanceModificationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBInstanceIdentifier: Schema.String,
    }),
  );

export type DescribeValidDBInstanceModificationsMessage =
  typeof DescribeValidDBInstanceModificationsMessage.Type;

export const DisableHttpEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
  }),
);

export type DisableHttpEndpointRequest = typeof DisableHttpEndpointRequest.Type;

export const DisableHttpEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ResourceArn: Schema.optionalKey(Schema.String),
        HttpEndpointEnabled: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type DisableHttpEndpointResponse =
  typeof DisableHttpEndpointResponse.Type;

export const InvalidResourceStateFault = DBClusterNotFoundFault;

export type InvalidResourceStateFault = typeof InvalidResourceStateFault.Type;

export const DownloadDBLogFilePortionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBInstanceIdentifier: Schema.String,
      LogFileName: Schema.String,
      Marker: Schema.optionalKey(Schema.String),
      NumberOfLines: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type DownloadDBLogFilePortionMessage =
  typeof DownloadDBLogFilePortionMessage.Type;

export const DownloadDBLogFilePortionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        LogFileData: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        Marker: Schema.optionalKey(Schema.String),
        AdditionalDataPending: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type DownloadDBLogFilePortionDetails =
  typeof DownloadDBLogFilePortionDetails.Type;

export const DBLogFileNotFoundFault = DBClusterNotFoundFault;

export type DBLogFileNotFoundFault = typeof DBLogFileNotFoundFault.Type;

export const EnableHttpEndpointRequest = DisableHttpEndpointRequest;

export type EnableHttpEndpointRequest = typeof EnableHttpEndpointRequest.Type;

export const EnableHttpEndpointResponse = DisableHttpEndpointResponse;

export type EnableHttpEndpointResponse = typeof EnableHttpEndpointResponse.Type;

export const FailoverDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBClusterIdentifier: Schema.String,
    TargetDBInstanceIdentifier: Schema.optionalKey(Schema.String),
  }),
);

export type FailoverDBClusterMessage = typeof FailoverDBClusterMessage.Type;

export const ModifyCertificatesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CertificateIdentifier: Schema.optionalKey(Schema.String),
      RemoveCustomerOverride: Schema.optionalKey(Schema.Boolean),
    }),
  ),
);

export type ModifyCertificatesMessage = typeof ModifyCertificatesMessage.Type;

export const ModifyCurrentDBClusterCapacityMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterIdentifier: Schema.String,
      Capacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      SecondsBeforeTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TimeoutAction: Schema.optionalKey(Schema.String),
    }),
  );

export type ModifyCurrentDBClusterCapacityMessage =
  typeof ModifyCurrentDBClusterCapacityMessage.Type;

export const DBClusterCapacityInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      PendingCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      CurrentCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      SecondsBeforeTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TimeoutAction: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DBClusterCapacityInfo = typeof DBClusterCapacityInfo.Type;

export const InvalidDBClusterCapacityFault = DBClusterNotFoundFault;

export type InvalidDBClusterCapacityFault =
  typeof InvalidDBClusterCapacityFault.Type;

export const StorageTypeNotAvailableFault = DBClusterNotFoundFault;

export type StorageTypeNotAvailableFault =
  typeof StorageTypeNotAvailableFault.Type;

export const ModifyDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBClusterEndpointIdentifier: Schema.String,
      EndpointType: Schema.optionalKey(Schema.String),
      StaticMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ExcludedMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }),
);

export type ModifyDBClusterEndpointMessage =
  typeof ModifyDBClusterEndpointMessage.Type;

export const DBClusterParameterGroupNameMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DBClusterParameterGroupNameMessage =
  typeof DBClusterParameterGroupNameMessage.Type;

export const ModifyDBClusterSnapshotAttributeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterSnapshotIdentifier: Schema.String,
      AttributeName: Schema.String,
      ValuesToAdd: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
      ),
      ValuesToRemove: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
      ),
    }),
  );

export type ModifyDBClusterSnapshotAttributeMessage =
  typeof ModifyDBClusterSnapshotAttributeMessage.Type;

export const SharedSnapshotQuotaExceededFault = DBClusterNotFoundFault;

export type SharedSnapshotQuotaExceededFault =
  typeof SharedSnapshotQuotaExceededFault.Type;

export const DBUpgradeDependencyFailureFault = DBClusterNotFoundFault;

export type DBUpgradeDependencyFailureFault =
  typeof DBUpgradeDependencyFailureFault.Type;

export const DBParameterGroupNameMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBParameterGroupName: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DBParameterGroupNameMessage =
  typeof DBParameterGroupNameMessage.Type;

export const ModifyDBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBSnapshotIdentifier: Schema.String,
    EngineVersion: Schema.optionalKey(Schema.String),
    OptionGroupName: Schema.optionalKey(Schema.String),
  }),
);

export type ModifyDBSnapshotMessage = typeof ModifyDBSnapshotMessage.Type;

export const ModifyDBSnapshotAttributeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBSnapshotIdentifier: Schema.String,
      AttributeName: Schema.String,
      ValuesToAdd: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
      ),
      ValuesToRemove: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
      ),
    }),
  );

export type ModifyDBSnapshotAttributeMessage =
  typeof ModifyDBSnapshotAttributeMessage.Type;

export const ModifyDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBSubnetGroupName: Schema.String,
    DBSubnetGroupDescription: Schema.optionalKey(Schema.String),
    SubnetIds: awsXmlList(
      Schema.Array(Schema.String),
      "SubnetIdentifier",
      true,
    ),
  }),
);

export type ModifyDBSubnetGroupMessage = typeof ModifyDBSubnetGroupMessage.Type;

export const SubnetAlreadyInUse = DBClusterNotFoundFault;

export type SubnetAlreadyInUse = typeof SubnetAlreadyInUse.Type;

export const ModifyEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SubscriptionName: Schema.String,
      SnsTopicArn: Schema.optionalKey(Schema.String),
      SourceType: Schema.optionalKey(Schema.String),
      EventCategories: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
      ),
      Enabled: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ModifyEventSubscriptionMessage =
  typeof ModifyEventSubscriptionMessage.Type;

export const ModifyTenantDatabaseMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBInstanceIdentifier: Schema.String,
      TenantDBName: Schema.String,
      MasterUserPassword: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      NewTenantDBName: Schema.optionalKey(Schema.String),
      ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
      RotateMasterUserPassword: Schema.optionalKey(Schema.Boolean),
      MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
    }),
);

export type ModifyTenantDatabaseMessage =
  typeof ModifyTenantDatabaseMessage.Type;

export const PromoteReadReplicaDBClusterMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterIdentifier: Schema.String,
    }),
  );

export type PromoteReadReplicaDBClusterMessage =
  typeof PromoteReadReplicaDBClusterMessage.Type;

export const ReservedDBInstanceAlreadyExistsFault = DBClusterNotFoundFault;

export type ReservedDBInstanceAlreadyExistsFault =
  typeof ReservedDBInstanceAlreadyExistsFault.Type;

export const ReservedDBInstanceQuotaExceededFault = DBClusterNotFoundFault;

export type ReservedDBInstanceQuotaExceededFault =
  typeof ReservedDBInstanceQuotaExceededFault.Type;

export const RebootDBClusterMessage = PromoteReadReplicaDBClusterMessage;

export type RebootDBClusterMessage = typeof RebootDBClusterMessage.Type;

export const RebootDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBInstanceIdentifier: Schema.String,
    ForceFailover: Schema.optionalKey(Schema.Boolean),
  }),
);

export type RebootDBInstanceMessage = typeof RebootDBInstanceMessage.Type;

export const DBProxyTargetAlreadyRegisteredFault = DBClusterNotFoundFault;

export type DBProxyTargetAlreadyRegisteredFault =
  typeof DBProxyTargetAlreadyRegisteredFault.Type;

export const InsufficientAvailableIPsInSubnetFault = DBClusterNotFoundFault;

export type InsufficientAvailableIPsInSubnetFault =
  typeof InsufficientAvailableIPsInSubnetFault.Type;

export const DBClusterRoleNotFoundFault = DBClusterNotFoundFault;

export type DBClusterRoleNotFoundFault = typeof DBClusterRoleNotFoundFault.Type;

export const RemoveRoleFromDBInstanceMessage = AddRoleToDBInstanceMessage;

export type RemoveRoleFromDBInstanceMessage =
  typeof RemoveRoleFromDBInstanceMessage.Type;

export const DBInstanceRoleNotFoundFault = DBClusterNotFoundFault;

export type DBInstanceRoleNotFoundFault =
  typeof DBInstanceRoleNotFoundFault.Type;

export const RemoveSourceIdentifierFromSubscriptionMessage =
  AddSourceIdentifierToSubscriptionMessage;

export type RemoveSourceIdentifierFromSubscriptionMessage =
  typeof RemoveSourceIdentifierFromSubscriptionMessage.Type;

export const RemoveTagsFromResourceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceName: Schema.String,
      TagKeys: awsXmlList(Schema.Array(Schema.String), "member", true),
    }),
);

export type RemoveTagsFromResourceMessage =
  typeof RemoveTagsFromResourceMessage.Type;

export const InvalidS3BucketFault = DBClusterNotFoundFault;

export type InvalidS3BucketFault = typeof InvalidS3BucketFault.Type;

export const InsufficientDBClusterCapacityFault = DBClusterNotFoundFault;

export type InsufficientDBClusterCapacityFault =
  typeof InsufficientDBClusterCapacityFault.Type;

export const InvalidRestoreFault = DBClusterNotFoundFault;

export type InvalidRestoreFault = typeof InvalidRestoreFault.Type;

export const PointInTimeRestoreNotEnabledFault = DBClusterNotFoundFault;

export type PointInTimeRestoreNotEnabledFault =
  typeof PointInTimeRestoreNotEnabledFault.Type;

export const RevokeDBSecurityGroupIngressMessage =
  AuthorizeDBSecurityGroupIngressMessage;

export type RevokeDBSecurityGroupIngressMessage =
  typeof RevokeDBSecurityGroupIngressMessage.Type;

export const StartDBClusterMessage = PromoteReadReplicaDBClusterMessage;

export type StartDBClusterMessage = typeof StartDBClusterMessage.Type;

export const StartExportTaskMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExportTaskIdentifier: Schema.String,
    SourceArn: Schema.String,
    S3BucketName: Schema.String,
    IamRoleArn: Schema.String,
    KmsKeyId: Schema.String,
    S3Prefix: Schema.optionalKey(Schema.String),
    ExportOnly: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }),
);

export type StartExportTaskMessage = typeof StartExportTaskMessage.Type;

export const ExportTaskAlreadyExistsFault = DBClusterNotFoundFault;

export type ExportTaskAlreadyExistsFault =
  typeof ExportTaskAlreadyExistsFault.Type;

export const IamRoleMissingPermissionsFault = DBClusterNotFoundFault;

export type IamRoleMissingPermissionsFault =
  typeof IamRoleMissingPermissionsFault.Type;

export const IamRoleNotFoundFault = DBClusterNotFoundFault;

export type IamRoleNotFoundFault = typeof IamRoleNotFoundFault.Type;

export const InvalidExportOnlyFault = DBClusterNotFoundFault;

export type InvalidExportOnlyFault = typeof InvalidExportOnlyFault.Type;

export const InvalidExportSourceStateFault = DBClusterNotFoundFault;

export type InvalidExportSourceStateFault =
  typeof InvalidExportSourceStateFault.Type;

export const StopActivityStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    ApplyImmediately: Schema.optionalKey(Schema.Boolean),
  }),
);

export type StopActivityStreamRequest = typeof StopActivityStreamRequest.Type;

export const StopDBClusterMessage = PromoteReadReplicaDBClusterMessage;

export type StopDBClusterMessage = typeof StopDBClusterMessage.Type;

export const StopDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBInstanceIdentifier: Schema.String,
    DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
    DetachFromDBCapacityReservation: Schema.optionalKey(Schema.Boolean),
  }),
);

export type StopDBInstanceMessage = typeof StopDBInstanceMessage.Type;

export const StopDBInstanceAutomatedBackupsReplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceDBInstanceArn: Schema.String,
    }),
  );

export type StopDBInstanceAutomatedBackupsReplicationMessage =
  typeof StopDBInstanceAutomatedBackupsReplicationMessage.Type;

export const SwitchoverReadReplicaMessage =
  DescribeValidDBInstanceModificationsMessage;

export type SwitchoverReadReplicaMessage =
  typeof SwitchoverReadReplicaMessage.Type;

export const IAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern.annotate({ identifier: "IAMRoleArn" }),
  ),
);

export type IAMRoleArn = typeof IAMRoleArn.Type;

export const EventSubscription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CustomerAwsId: Schema.optionalKey(Schema.String),
      CustSubscriptionId: Schema.optionalKey(Schema.String),
      SnsTopicArn: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      SubscriptionCreationTime: Schema.optionalKey(Schema.String),
      SourceType: Schema.optionalKey(Schema.String),
      SourceIdsList: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "SourceId", true),
      ),
      EventCategoriesList: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
      ),
      Enabled: Schema.optionalKey(Schema.Boolean),
      EventSubscriptionArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "EventSubscription" }),
  ),
);

export type EventSubscription = typeof EventSubscription.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const DBCapacityReservationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
      schemaPattern_2.annotate({
        identifier: "DBCapacityReservationIdentifier",
      }),
    ),
);

export type DBCapacityReservationIdentifier =
  typeof DBCapacityReservationIdentifier.Type;

export const ExportSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SNAPSHOT"),
    Schema.Literal("CLUSTER"),
  ]).annotate({ identifier: "ExportSourceType" }),
);

export type ExportSourceType = typeof ExportSourceType.Type;

export const DBClusterParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
      DBParameterGroupFamily: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      DBClusterParameterGroupArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBClusterParameterGroup" }),
  ),
);

export type DBClusterParameterGroup = typeof DBClusterParameterGroup.Type;

export const DBParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBParameterGroupName: Schema.optionalKey(Schema.String),
      DBParameterGroupFamily: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      DBParameterGroupArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBParameterGroup" }),
  ),
);

export type DBParameterGroup = typeof DBParameterGroup.Type;

export const BlueGreenDeploymentName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(60).annotate({
      expected: "a string with at most 60 code points",
    }),
    schemaPattern_3.annotate({ identifier: "BlueGreenDeploymentName" }),
  ),
);

export type BlueGreenDeploymentName = typeof BlueGreenDeploymentName.Type;

export const DatabaseArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_4.annotate({ identifier: "DatabaseArn" }),
  ),
);

export type DatabaseArn = typeof DatabaseArn.Type;

export const TargetEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_5.annotate({ identifier: "TargetEngineVersion" }),
  ),
);

export type TargetEngineVersion = typeof TargetEngineVersion.Type;

export const TargetDBParameterGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_6.annotate({ identifier: "TargetDBParameterGroupName" }),
  ),
);

export type TargetDBParameterGroupName = typeof TargetDBParameterGroupName.Type;

export const TargetDBClusterParameterGroupName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_6.annotate({
        identifier: "TargetDBClusterParameterGroupName",
      }),
    ),
  );

export type TargetDBClusterParameterGroupName =
  typeof TargetDBClusterParameterGroupName.Type;

export const TargetDBInstanceClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_7.annotate({ identifier: "TargetDBInstanceClass" }),
  ),
);

export type TargetDBInstanceClass = typeof TargetDBInstanceClass.Type;

export const CustomEngineName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(35).annotate({
      expected: "a string with at most 35 code points",
    }),
    schemaPattern_8.annotate({ identifier: "CustomEngineName" }),
  ),
);

export type CustomEngineName = typeof CustomEngineName.Type;

export const CustomEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(60).annotate({
      expected: "a string with at most 60 code points",
    }),
    schemaPattern_9.annotate({ identifier: "CustomEngineVersion" }),
  ),
);

export type CustomEngineVersion = typeof CustomEngineVersion.Type;

export const BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_10.annotate({ identifier: "BucketName" }),
  ),
);

export type BucketName = typeof BucketName.Type;

export const String255 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_10.annotate({ identifier: "String255" }),
  ),
);

export type String255 = typeof String255.Type;

export const KmsKeyIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_11.annotate({ identifier: "KmsKeyIdOrArn" }),
  ),
);

export type KmsKeyIdOrArn = typeof KmsKeyIdOrArn.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_10.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const CustomDBEngineVersionManifest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(51000).annotate({
        expected: "a string with at most 51000 code points",
      }),
      schemaPattern_12.annotate({
        identifier: "CustomDBEngineVersionManifest",
      }),
    ),
);

export type CustomDBEngineVersionManifest =
  typeof CustomDBEngineVersionManifest.Type;

export const CharacterSet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CharacterSetName: Schema.optionalKey(Schema.String),
      CharacterSetDescription: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CharacterSet" }),
  ),
);

export type CharacterSet = typeof CharacterSet.Type;

export const CustomDBEngineVersionAMI = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ImageId: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CustomDBEngineVersionAMI" }),
  ),
);

export type CustomDBEngineVersionAMI = typeof CustomDBEngineVersionAMI.Type;

export const UpgradeTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Engine: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      AutoUpgrade: Schema.optionalKey(Schema.Boolean),
      IsMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
      SupportedEngineModes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportsParallelQuery: Schema.optionalKey(Schema.Boolean),
      SupportsGlobalDatabases: Schema.optionalKey(Schema.Boolean),
      SupportsBabelfish: Schema.optionalKey(Schema.Boolean),
      SupportsLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
      SupportsLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
      SupportsIntegrations: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "UpgradeTarget" }),
  ),
);

export type UpgradeTarget = typeof UpgradeTarget.Type;

export const Timezone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TimezoneName: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Timezone" }),
  ),
);

export type Timezone = typeof Timezone.Type;

export const ServerlessV2FeaturesSupport = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        MinCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "ServerlessV2FeaturesSupport" }),
    ),
);

export type ServerlessV2FeaturesSupport =
  typeof ServerlessV2FeaturesSupport.Type;

export const DBCapacityReservationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_2.annotate({ identifier: "DBCapacityReservationName" }),
  ),
);

export type DBCapacityReservationName = typeof DBCapacityReservationName.Type;

export const DBInstanceClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      expected: "a string with at most 30 code points",
    }),
    schemaPattern_13.annotate({ identifier: "DBInstanceClass" }),
  ),
);

export type DBInstanceClass = typeof DBInstanceClass.Type;

export const ScalingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MinCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AutoPause: Schema.optionalKey(Schema.Boolean),
      SecondsUntilAutoPause: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TimeoutAction: Schema.optionalKey(Schema.String),
      SecondsBeforeTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "ScalingConfiguration" }),
  ),
);

export type ScalingConfiguration = typeof ScalingConfiguration.Type;

export const GlobalClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_14.annotate({ identifier: "GlobalClusterIdentifier" }),
  ),
);

export type GlobalClusterIdentifier = typeof GlobalClusterIdentifier.Type;

export const ServerlessV2ScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        MinCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        SecondsUntilAutoPause: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "ServerlessV2ScalingConfiguration" }),
    ),
  );

export type ServerlessV2ScalingConfiguration =
  typeof ServerlessV2ScalingConfiguration.Type;

export const DatabaseInsightsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("standard"),
    Schema.Literal("advanced"),
  ]).annotate({ identifier: "DatabaseInsightsMode" }),
);

export type DatabaseInsightsMode = typeof DatabaseInsightsMode.Type;

export const ClusterScalabilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("standard"),
    Schema.Literal("limitless"),
  ]).annotate({ identifier: "ClusterScalabilityType" }),
);

export type ClusterScalabilityType = typeof ClusterScalabilityType.Type;

export const MasterUserAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("password"),
      Schema.Literal("iam-db-auth"),
    ]).annotate({ identifier: "MasterUserAuthenticationType" }),
);

export type MasterUserAuthenticationType =
  typeof MasterUserAuthenticationType.Type;

export const ProcessorFeature = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ProcessorFeature" }),
  ),
);

export type ProcessorFeature = typeof ProcessorFeature.Type;

export const AdditionalStorageVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeName: Schema.String,
    AllocatedStorage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    IOPS: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxAllocatedStorage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StorageThroughput: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StorageType: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AdditionalStorageVolume" }),
);

export type AdditionalStorageVolume = typeof AdditionalStorageVolume.Type;

export const ReplicaMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("open-read-only"),
    Schema.Literal("mounted"),
  ]).annotate({ identifier: "ReplicaMode" }),
);

export type ReplicaMode = typeof ReplicaMode.Type;

export const DBProxyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_3.annotate({ identifier: "DBProxyName" }),
  ),
);

export type DBProxyName = typeof DBProxyName.Type;

export const EngineFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MYSQL"),
    Schema.Literal("POSTGRESQL"),
    Schema.Literal("SQLSERVER"),
  ]).annotate({ identifier: "EngineFamily" }),
);

export type EngineFamily = typeof EngineFamily.Type;

export const DefaultAuthScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("IAM_AUTH"), Schema.Literal("NONE")]).annotate({
    identifier: "DefaultAuthScheme",
  }),
);

export type DefaultAuthScheme = typeof DefaultAuthScheme.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "Arn",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type Arn = typeof Arn.Type;

export const EndpointNetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IPV4"),
    Schema.Literal("IPV6"),
    Schema.Literal("DUAL"),
  ]).annotate({ identifier: "EndpointNetworkType" }),
);

export type EndpointNetworkType = typeof EndpointNetworkType.Type;

export const TargetConnectionNetworkType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("IPV4"), Schema.Literal("IPV6")]).annotate({
      identifier: "TargetConnectionNetworkType",
    }),
);

export type TargetConnectionNetworkType =
  typeof TargetConnectionNetworkType.Type;

export const DBProxyEndpointName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_3.annotate({ identifier: "DBProxyEndpointName" }),
  ),
);

export type DBProxyEndpointName = typeof DBProxyEndpointName.Type;

export const DBProxyEndpointTargetRole = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("READ_WRITE"),
    Schema.Literal("READ_ONLY"),
  ]).annotate({ identifier: "DBProxyEndpointTargetRole" }),
);

export type DBProxyEndpointTargetRole = typeof DBProxyEndpointTargetRole.Type;

export const DBShardGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_3.annotate({ identifier: "DBShardGroupIdentifier" }),
  ),
);

export type DBShardGroupIdentifier = typeof DBShardGroupIdentifier.Type;

export const SourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_15.annotate({ identifier: "SourceArn" }),
  ),
);

export type SourceArn = typeof SourceArn.Type;

export const IntegrationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_3.annotate({ identifier: "IntegrationName" }),
  ),
);

export type IntegrationName = typeof IntegrationName.Type;

export const EncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "EncryptionContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContextMap = typeof EncryptionContextMap.Type;

export const DataFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(25600).annotate({
      expected: "a string with at most 25600 code points",
    }),
    schemaPattern_16.annotate({ identifier: "DataFilter" }),
  ),
);

export type DataFilter = typeof DataFilter.Type;

export const IntegrationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_10.annotate({ identifier: "IntegrationDescription" }),
  ),
);

export type IntegrationDescription = typeof IntegrationDescription.Type;

export const IntegrationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_17.annotate({ identifier: "IntegrationArn" }),
  ),
);

export type IntegrationArn = typeof IntegrationArn.Type;

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("creating"),
    Schema.Literal("active"),
    Schema.Literal("modifying"),
    Schema.Literal("failed"),
    Schema.Literal("deleting"),
    Schema.Literal("syncing"),
    Schema.Literal("needs_attention"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = typeof IntegrationStatus.Type;

export const IntegrationError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.String,
    ErrorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "IntegrationError" }),
);

export type IntegrationError = typeof IntegrationError.Type;

export const BlueGreenDeploymentIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_14.annotate({
        identifier: "BlueGreenDeploymentIdentifier",
      }),
    ),
);

export type BlueGreenDeploymentIdentifier =
  typeof BlueGreenDeploymentIdentifier.Type;

export const IntegrationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_11.annotate({ identifier: "IntegrationIdentifier" }),
  ),
);

export type IntegrationIdentifier = typeof IntegrationIdentifier.Type;

export const DBProxyTargetGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_3.annotate({ identifier: "DBProxyTargetGroupName" }),
  ),
);

export type DBProxyTargetGroupName = typeof DBProxyTargetGroupName.Type;

export const AccountQuota = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountQuotaName: Schema.optionalKey(Schema.String),
      Used: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Max: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "AccountQuota" }),
  ),
);

export type AccountQuota = typeof AccountQuota.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Values: awsXmlList(Schema.Array(Schema.String), "Value", true),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CertificateIdentifier: Schema.optionalKey(Schema.String),
      CertificateType: Schema.optionalKey(Schema.String),
      Thumbprint: Schema.optionalKey(Schema.String),
      ValidFrom: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ValidTill: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CertificateArn: Schema.optionalKey(Schema.String),
      CustomerOverride: Schema.optionalKey(Schema.Boolean),
      CustomerOverrideValidTill: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "Certificate" }),
  ),
);

export type Certificate = typeof Certificate.Type;

export const DBClusterBacktrack = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      BacktrackIdentifier: Schema.optionalKey(Schema.String),
      BacktrackTo: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      BacktrackedFrom: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      BacktrackRequestCreationTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBClusterBacktrack" }),
  ),
);

export type DBClusterBacktrack = typeof DBClusterBacktrack.Type;

export const DBClusterEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterEndpointIdentifier: Schema.optionalKey(Schema.String),
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      DBClusterEndpointResourceIdentifier: Schema.optionalKey(Schema.String),
      Endpoint: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      EndpointType: Schema.optionalKey(Schema.String),
      CustomEndpointType: Schema.optionalKey(Schema.String),
      StaticMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ExcludedMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      DBClusterEndpointArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBClusterEndpoint" }),
  ),
);

export type DBClusterEndpoint = typeof DBClusterEndpoint.Type;

export const DescribeDBLogFilesDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LogFileName: Schema.optionalKey(Schema.String),
      LastWritten: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Size: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "DescribeDBLogFilesDetails" }),
  ),
);

export type DescribeDBLogFilesDetails = typeof DescribeDBLogFilesDetails.Type;

export const Engine = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "Engine",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type Engine = typeof Engine.Type;

export const MajorEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "MajorEngineVersion",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type MajorEngineVersion = typeof MajorEngineVersion.Type;

export const Marker = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(340).annotate({
      identifier: "Marker",
      expected: "a string with at most 340 code points",
    }),
  ),
);

export type Marker = typeof Marker.Type;

export const EventCategoriesMap = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SourceType: Schema.optionalKey(Schema.String),
      EventCategories: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
      ),
    }).annotate({ identifier: "EventCategoriesMap" }),
  ),
);

export type EventCategoriesMap = typeof EventCategoriesMap.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("db-instance"),
    Schema.Literal("db-parameter-group"),
    Schema.Literal("db-security-group"),
    Schema.Literal("db-snapshot"),
    Schema.Literal("db-cluster"),
    Schema.Literal("db-cluster-snapshot"),
    Schema.Literal("custom-engine-version"),
    Schema.Literal("db-proxy"),
    Schema.Literal("blue-green-deployment"),
    Schema.Literal("db-shard-group"),
    Schema.Literal("zero-etl"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const SourceRegion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RegionName: Schema.optionalKey(Schema.String),
      Endpoint: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      SupportsDBInstanceAutomatedBackupsReplication: Schema.optionalKey(
        Schema.Boolean,
      ),
    }).annotate({ identifier: "SourceRegion" }),
  ),
);

export type SourceRegion = typeof SourceRegion.Type;

export const DBClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_14.annotate({ identifier: "DBClusterIdentifier" }),
  ),
);

export type DBClusterIdentifier = typeof DBClusterIdentifier.Type;

export const AuditPolicyState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("locked"), Schema.Literal("unlocked")]).annotate(
    { identifier: "AuditPolicyState" },
  ),
);

export type AuditPolicyState = typeof AuditPolicyState.Type;

export const ActivityStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("stopped"),
    Schema.Literal("starting"),
    Schema.Literal("started"),
    Schema.Literal("stopping"),
  ]).annotate({ identifier: "ActivityStreamStatus" }),
);

export type ActivityStreamStatus = typeof ActivityStreamStatus.Type;

export const ActivityStreamMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("sync"), Schema.Literal("async")]).annotate({
    identifier: "ActivityStreamMode",
  }),
);

export type ActivityStreamMode = typeof ActivityStreamMode.Type;

export const ActivityStreamPolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("locked"),
    Schema.Literal("unlocked"),
    Schema.Literal("locking-policy"),
    Schema.Literal("unlocking-policy"),
  ]).annotate({ identifier: "ActivityStreamPolicyStatus" }),
);

export type ActivityStreamPolicyStatus = typeof ActivityStreamPolicyStatus.Type;

export const CustomEngineVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("inactive"),
    Schema.Literal("inactive-except-restore"),
  ]).annotate({ identifier: "CustomEngineVersionStatus" }),
);

export type CustomEngineVersionStatus = typeof CustomEngineVersionStatus.Type;

export const EndDateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unlimited"),
    Schema.Literal("limited"),
  ]).annotate({ identifier: "EndDateType" }),
);

export type EndDateType = typeof EndDateType.Type;

export const CloudwatchLogsExportConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        EnableLogTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
        DisableLogTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
      }).annotate({ identifier: "CloudwatchLogsExportConfiguration" }),
    ),
  );

export type CloudwatchLogsExportConfiguration =
  typeof CloudwatchLogsExportConfiguration.Type;

export const AwsBackupRecoveryPointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(43).annotate({
      expected: "a string with at least 43 code points",
    }),
    Schema.isMaxCodePoints(350).annotate({
      expected: "a string with at most 350 code points",
    }),
    schemaPattern_18.annotate({ identifier: "AwsBackupRecoveryPointArn" }),
  ),
);

export type AwsBackupRecoveryPointArn = typeof AwsBackupRecoveryPointArn.Type;

export const AutomationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("full"), Schema.Literal("all-paused")]).annotate(
    { identifier: "AutomationMode" },
  ),
);

export type AutomationMode = typeof AutomationMode.Type;

export const ModifyAdditionalStorageVolume = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VolumeName: Schema.String,
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      IOPS: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxAllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageType: Schema.optionalKey(Schema.String),
      SetForDelete: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "ModifyAdditionalStorageVolume" }),
);

export type ModifyAdditionalStorageVolume =
  typeof ModifyAdditionalStorageVolume.Type;

export const ConnectionPoolConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        MaxConnectionsPercent: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxIdleConnectionsPercent: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        ConnectionBorrowTimeout: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        SessionPinningFilters: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
        InitQuery: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
      }).annotate({ identifier: "ConnectionPoolConfiguration" }),
    ),
);

export type ConnectionPoolConfiguration =
  typeof ConnectionPoolConfiguration.Type;

export const RecommendedActionUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActionId: Schema.String,
    Status: Schema.String,
  }).annotate({ identifier: "RecommendedActionUpdate" }),
);

export type RecommendedActionUpdate = typeof RecommendedActionUpdate.Type;

export const PendingMaintenanceAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Action: Schema.optionalKey(Schema.String),
      AutoAppliedAfterDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ForcedApplyDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      OptInStatus: Schema.optionalKey(Schema.String),
      CurrentApplyDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Description: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PendingMaintenanceAction" }),
  ),
);

export type PendingMaintenanceAction = typeof PendingMaintenanceAction.Type;

export const EC2SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(Schema.String),
      EC2SecurityGroupName: Schema.optionalKey(Schema.String),
      EC2SecurityGroupId: Schema.optionalKey(Schema.String),
      EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "EC2SecurityGroup" }),
  ),
);

export type EC2SecurityGroup = typeof EC2SecurityGroup.Type;

export const IPRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(Schema.String),
      CIDRIP: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "IPRange" }),
  ),
);

export type IPRange = typeof IPRange.Type;

export const AvailableCapacityPerAvailabilityZone =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailableCapacity: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "AvailableCapacityPerAvailabilityZone" }),
    ),
  );

export type AvailableCapacityPerAvailabilityZone =
  typeof AvailableCapacityPerAvailabilityZone.Type;

export const DBCapacityReservationCommitmentInfo =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CommittedCapacityPerAvailabilityZone: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        CommitmentEndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "DBCapacityReservationCommitmentInfo" }),
    ),
  );

export type DBCapacityReservationCommitmentInfo =
  typeof DBCapacityReservationCommitmentInfo.Type;

export const DBCapacityReservationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("expired"),
    Schema.Literal("cancelled"),
    Schema.Literal("pending"),
    Schema.Literal("failed"),
    Schema.Literal("assessing"),
    Schema.Literal("scheduled"),
    Schema.Literal("delayed"),
    Schema.Literal("unsupported"),
  ]).annotate({ identifier: "DBCapacityReservationState" }),
);

export type DBCapacityReservationState = typeof DBCapacityReservationState.Type;

export const StorageEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("none"),
    Schema.Literal("sse-kms"),
    Schema.Literal("sse-rds"),
  ]).annotate({ identifier: "StorageEncryptionType" }),
);

export type StorageEncryptionType = typeof StorageEncryptionType.Type;

export const DBAndClusterArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(39).annotate({
      expected: "a string with at least 39 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_19.annotate({ identifier: "DBAndClusterArn" }),
  ),
);

export type DBAndClusterArn = typeof DBAndClusterArn.Type;

export const BlueGreenDeploymentTask = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "BlueGreenDeploymentTask" }),
  ),
);

export type BlueGreenDeploymentTask = typeof BlueGreenDeploymentTask.Type;

export const DBClusterOptionGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterOptionGroupName: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBClusterOptionGroupStatus" }),
  ),
);

export type DBClusterOptionGroupStatus = typeof DBClusterOptionGroupStatus.Type;

export const UpgradeRolloutOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("first"),
    Schema.Literal("second"),
    Schema.Literal("last"),
  ]).annotate({ identifier: "UpgradeRolloutOrder" }),
);

export type UpgradeRolloutOrder = typeof UpgradeRolloutOrder.Type;

export const DBClusterStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StatusType: Schema.optionalKey(Schema.String),
      Normal: Schema.optionalKey(Schema.Boolean),
      Status: Schema.optionalKey(Schema.String),
      Message: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBClusterStatusInfo" }),
  ),
);

export type DBClusterStatusInfo = typeof DBClusterStatusInfo.Type;

export const DBClusterMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      IsClusterWriter: Schema.optionalKey(Schema.Boolean),
      DBClusterParameterGroupStatus: Schema.optionalKey(Schema.String),
      PromotionTier: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "DBClusterMember" }),
  ),
);

export type DBClusterMember = typeof DBClusterMember.Type;

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VpcSecurityGroupId: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "VpcSecurityGroupMembership" }),
  ),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

export const DBClusterRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RoleArn: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      FeatureName: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBClusterRole" }),
  ),
);

export type DBClusterRole = typeof DBClusterRole.Type;

export const ScalingConfigurationInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MinCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AutoPause: Schema.optionalKey(Schema.Boolean),
      SecondsUntilAutoPause: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TimeoutAction: Schema.optionalKey(Schema.String),
      SecondsBeforeTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "ScalingConfigurationInfo" }),
  ),
);

export type ScalingConfigurationInfo = typeof ScalingConfigurationInfo.Type;

export const DomainMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Domain: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      FQDN: Schema.optionalKey(Schema.String),
      IAMRoleName: Schema.optionalKey(Schema.String),
      OU: Schema.optionalKey(Schema.String),
      AuthSecretArn: Schema.optionalKey(Schema.String),
      DnsIps: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "DomainMembership" }),
  ),
);

export type DomainMembership = typeof DomainMembership.Type;

export const WriteForwardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
    Schema.Literal("enabling"),
    Schema.Literal("disabling"),
    Schema.Literal("unknown"),
  ]).annotate({ identifier: "WriteForwardingStatus" }),
);

export type WriteForwardingStatus = typeof WriteForwardingStatus.Type;

export const ServerlessV2ScalingConfigurationInfo =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        MinCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        SecondsUntilAutoPause: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "ServerlessV2ScalingConfigurationInfo" }),
    ),
  );

export type ServerlessV2ScalingConfigurationInfo =
  typeof ServerlessV2ScalingConfigurationInfo.Type;

export const MasterUserSecret = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SecretArn: Schema.optionalKey(Schema.String),
      SecretStatus: Schema.optionalKey(Schema.String),
      KmsKeyId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "MasterUserSecret" }),
  ),
);

export type MasterUserSecret = typeof MasterUserSecret.Type;

export const LocalWriteForwardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
    Schema.Literal("enabling"),
    Schema.Literal("disabling"),
    Schema.Literal("requested"),
  ]).annotate({ identifier: "LocalWriteForwardingStatus" }),
);

export type LocalWriteForwardingStatus = typeof LocalWriteForwardingStatus.Type;

export const CertificateDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CAIdentifier: Schema.optionalKey(Schema.String),
      ValidTill: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "CertificateDetails" }),
  ),
);

export type CertificateDetails = typeof CertificateDetails.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Address: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      HostedZoneId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const DBSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBSecurityGroupName: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBSecurityGroupMembership" }),
  ),
);

export type DBSecurityGroupMembership = typeof DBSecurityGroupMembership.Type;

export const DBParameterGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBParameterGroupName: Schema.optionalKey(Schema.String),
      ParameterApplyStatus: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBParameterGroupStatus" }),
  ),
);

export type DBParameterGroupStatus = typeof DBParameterGroupStatus.Type;

export const OptionGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OptionGroupName: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "OptionGroupMembership" }),
  ),
);

export type OptionGroupMembership = typeof OptionGroupMembership.Type;

export const DBInstanceStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StatusType: Schema.optionalKey(Schema.String),
      Normal: Schema.optionalKey(Schema.Boolean),
      Status: Schema.optionalKey(Schema.String),
      Message: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBInstanceStatusInfo" }),
  ),
);

export type DBInstanceStatusInfo = typeof DBInstanceStatusInfo.Type;

export const DBInstanceRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RoleArn: Schema.optionalKey(Schema.String),
      FeatureName: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBInstanceRole" }),
  ),
);

export type DBInstanceRole = typeof DBInstanceRole.Type;

export const DBInstanceAutomatedBackupsReplication =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "DBInstanceAutomatedBackupsReplication" }),
    ),
  );

export type DBInstanceAutomatedBackupsReplication =
  typeof DBInstanceAutomatedBackupsReplication.Type;

export const AdditionalStorageVolumeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        VolumeName: Schema.optionalKey(Schema.String),
        StorageVolumeStatus: Schema.optionalKey(Schema.String),
        StorageOperationStatus: Schema.optionalKey(Schema.String),
        StorageOperationPercentProgress: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        AllocatedStorage: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        IOPS: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxAllocatedStorage: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        StorageThroughput: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        StorageType: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "AdditionalStorageVolumeOutput" }),
    ),
);

export type AdditionalStorageVolumeOutput =
  typeof AdditionalStorageVolumeOutput.Type;

export const AuthUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "AuthUserName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type AuthUserName = typeof AuthUserName.Type;

export const AuthScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("SECRETS").annotate({ identifier: "AuthScheme" }),
);

export type AuthScheme = typeof AuthScheme.Type;

export const IAMAuthMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DISABLED"),
    Schema.Literal("REQUIRED"),
    Schema.Literal("ENABLED"),
  ]).annotate({ identifier: "IAMAuthMode" }),
);

export type IAMAuthMode = typeof IAMAuthMode.Type;

export const ClientPasswordAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MYSQL_NATIVE_PASSWORD"),
    Schema.Literal("MYSQL_CACHING_SHA2_PASSWORD"),
    Schema.Literal("POSTGRES_SCRAM_SHA_256"),
    Schema.Literal("POSTGRES_MD5"),
    Schema.Literal("SQL_SERVER_AUTHENTICATION"),
  ]).annotate({ identifier: "ClientPasswordAuthType" }),
);

export type ClientPasswordAuthType = typeof ClientPasswordAuthType.Type;

export const DBProxyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("modifying"),
    Schema.Literal("incompatible-network"),
    Schema.Literal("insufficient-resource-limits"),
    Schema.Literal("creating"),
    Schema.Literal("deleting"),
    Schema.Literal("suspended"),
    Schema.Literal("suspending"),
    Schema.Literal("reactivating"),
  ]).annotate({ identifier: "DBProxyStatus" }),
);

export type DBProxyStatus = typeof DBProxyStatus.Type;

export const DBProxyEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("modifying"),
    Schema.Literal("incompatible-network"),
    Schema.Literal("insufficient-resource-limits"),
    Schema.Literal("creating"),
    Schema.Literal("deleting"),
  ]).annotate({ identifier: "DBProxyEndpointStatus" }),
);

export type DBProxyEndpointStatus = typeof DBProxyEndpointStatus.Type;

export const TenantDatabasePendingModifiedValues =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        MasterUserPassword: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        TenantDBName: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "TenantDatabasePendingModifiedValues" }),
    ),
  );

export type TenantDatabasePendingModifiedValues =
  typeof TenantDatabasePendingModifiedValues.Type;

export const RestoreWindow = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      EarliestTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LatestTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "RestoreWindow" }),
  ),
);

export type RestoreWindow = typeof RestoreWindow.Type;

export const ApplyMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("immediate"),
    Schema.Literal("pending-reboot"),
  ]).annotate({ identifier: "ApplyMethod" }),
);

export type ApplyMethod = typeof ApplyMethod.Type;

export const DBClusterSnapshotAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AttributeName: Schema.optionalKey(Schema.String),
      AttributeValues: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
      ),
    }).annotate({ identifier: "DBClusterSnapshotAttribute" }),
  ),
);

export type DBClusterSnapshotAttribute = typeof DBClusterSnapshotAttribute.Type;

export const ConnectionPoolConfigurationInfo = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        MaxConnectionsPercent: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxIdleConnectionsPercent: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        ConnectionBorrowTimeout: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        SessionPinningFilters: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
        InitQuery: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
      }).annotate({ identifier: "ConnectionPoolConfigurationInfo" }),
    ),
);

export type ConnectionPoolConfigurationInfo =
  typeof ConnectionPoolConfigurationInfo.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RDS_INSTANCE"),
    Schema.Literal("RDS_SERVERLESS_ENDPOINT"),
    Schema.Literal("TRACKED_CLUSTER"),
  ]).annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const TargetRole = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("READ_WRITE"),
    Schema.Literal("READ_ONLY"),
    Schema.Literal("UNKNOWN"),
  ]).annotate({ identifier: "TargetRole" }),
);

export type TargetRole = typeof TargetRole.Type;

export const DocLink = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Text: Schema.optionalKey(Schema.String),
      Url: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DocLink" }),
  ),
);

export type DocLink = typeof DocLink.Type;

export const DBSnapshotAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AttributeName: Schema.optionalKey(Schema.String),
      AttributeValues: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
      ),
    }).annotate({ identifier: "DBSnapshotAttribute" }),
  ),
);

export type DBSnapshotAttribute = typeof DBSnapshotAttribute.Type;

export const OptionVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Version: Schema.optionalKey(Schema.String),
      IsDefault: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "OptionVersion" }),
  ),
);

export type OptionVersion = typeof OptionVersion.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const AvailableProcessorFeature = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      DefaultValue: Schema.optionalKey(Schema.String),
      AllowedValues: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AvailableProcessorFeature" }),
  ),
);

export type AvailableProcessorFeature = typeof AvailableProcessorFeature.Type;

export const AvailableAdditionalStorageVolumesOption =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        SupportsStorageAutoscaling: Schema.optionalKey(Schema.Boolean),
        SupportsStorageThroughput: Schema.optionalKey(Schema.Boolean),
        SupportsIops: Schema.optionalKey(Schema.Boolean),
        StorageType: Schema.optionalKey(Schema.String),
        MinStorageSize: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxStorageSize: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MinIops: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxIops: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MinIopsPerGib: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxIopsPerGib: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MinStorageThroughput: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxStorageThroughput: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "AvailableAdditionalStorageVolumesOption" }),
    ),
  );

export type AvailableAdditionalStorageVolumesOption =
  typeof AvailableAdditionalStorageVolumesOption.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RecurringChargeAmount: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      RecurringChargeFrequency: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "RecurringCharge" }),
  ),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const OptionSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
      DefaultValue: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      ApplyType: Schema.optionalKey(Schema.String),
      DataType: Schema.optionalKey(Schema.String),
      AllowedValues: Schema.optionalKey(Schema.String),
      IsModifiable: Schema.optionalKey(Schema.Boolean),
      IsCollection: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "OptionSetting" }),
  ),
);

export type OptionSetting = typeof OptionSetting.Type;

export const PendingCloudwatchLogsExports = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        LogTypesToEnable: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
        LogTypesToDisable: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
      }).annotate({ identifier: "PendingCloudwatchLogsExports" }),
    ),
);

export type PendingCloudwatchLogsExports =
  typeof PendingCloudwatchLogsExports.Type;

export const LimitlessDatabaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("not-in-use"),
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
    Schema.Literal("enabling"),
    Schema.Literal("disabling"),
    Schema.Literal("modifying-max-capacity"),
    Schema.Literal("error"),
  ]).annotate({ identifier: "LimitlessDatabaseStatus" }),
);

export type LimitlessDatabaseStatus = typeof LimitlessDatabaseStatus.Type;

export const Outpost = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Arn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Outpost" }),
  ),
);

export type Outpost = typeof Outpost.Type;

export const GlobalClusterMemberSynchronizationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("connected"),
      Schema.Literal("pending-resync"),
    ]).annotate({ identifier: "GlobalClusterMemberSynchronizationStatus" }),
  );

export type GlobalClusterMemberSynchronizationStatus =
  typeof GlobalClusterMemberSynchronizationStatus.Type;

export const FailoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("failing-over"),
    Schema.Literal("cancelling"),
  ]).annotate({ identifier: "FailoverStatus" }),
);

export type FailoverStatus = typeof FailoverStatus.Type;

export const LifecycleSupportName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("open-source-rds-standard-support"),
    Schema.Literal("open-source-rds-extended-support"),
  ]).annotate({ identifier: "LifecycleSupportName" }),
);

export type LifecycleSupportName = typeof LifecycleSupportName.Type;

export const TargetState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REGISTERING"),
    Schema.Literal("AVAILABLE"),
    Schema.Literal("UNAVAILABLE"),
    Schema.Literal("UNUSED"),
  ]).annotate({ identifier: "TargetState" }),
);

export type TargetState = typeof TargetState.Type;

export const TargetHealthReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UNREACHABLE"),
    Schema.Literal("CONNECTION_FAILED"),
    Schema.Literal("AUTH_FAILURE"),
    Schema.Literal("PENDING_PROXY_CAPACITY"),
    Schema.Literal("INVALID_REPLICATION_STATE"),
    Schema.Literal("PROMOTED"),
  ]).annotate({ identifier: "TargetHealthReason" }),
);

export type TargetHealthReason = typeof TargetHealthReason.Type;

export const RecommendedActionParameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "RecommendedActionParameter" }),
  ),
);

export type RecommendedActionParameter = typeof RecommendedActionParameter.Type;

export const ContextAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ContextAttribute" }),
  ),
);

export type ContextAttribute = typeof ContextAttribute.Type;

export const MinimumEngineVersionPerAllowedValue =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AllowedValue: Schema.optionalKey(Schema.String),
        MinimumEngineVersion: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "MinimumEngineVersionPerAllowedValue" }),
    ),
  );

export type MinimumEngineVersionPerAllowedValue =
  typeof MinimumEngineVersionPerAllowedValue.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      From: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      To: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Step: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "Range" }),
  ),
);

export type Range = typeof Range.Type;

export const DoubleRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      From: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      To: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "DoubleRange" }),
  ),
);

export type DoubleRange = typeof DoubleRange.Type;

export const ScalarReferenceDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Value: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "ScalarReferenceDetails" }),
  ),
);

export type ScalarReferenceDetails = typeof ScalarReferenceDetails.Type;

export const PerformanceInsightsMetricDimensionGroup =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Dimensions: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
        Group: Schema.optionalKey(Schema.String),
        Limit: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "PerformanceInsightsMetricDimensionGroup" }),
    ),
  );

export type PerformanceInsightsMetricDimensionGroup =
  typeof PerformanceInsightsMetricDimensionGroup.Type;

export const AddRoleToDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBClusterIdentifier: Schema.String,
    RoleArn: IAMRoleArn,
    FeatureName: Schema.optionalKey(Schema.String),
  }),
);

export type AddRoleToDBClusterMessage = typeof AddRoleToDBClusterMessage.Type;

export const RemoveRoleFromDBClusterMessage = AddRoleToDBClusterMessage;

export type RemoveRoleFromDBClusterMessage =
  typeof RemoveRoleFromDBClusterMessage.Type;

export const DBClusterAssociatedRole = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleArn: IAMRoleArn,
    FeatureName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBClusterAssociatedRole" }),
);

export type DBClusterAssociatedRole = typeof DBClusterAssociatedRole.Type;

export const AddSourceIdentifierToSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        EventSubscription: Schema.optionalKey(EventSubscription),
      }),
    ),
  );

export type AddSourceIdentifierToSubscriptionResult =
  typeof AddSourceIdentifierToSubscriptionResult.Type;

export const CreateEventSubscriptionResult =
  AddSourceIdentifierToSubscriptionResult;

export type CreateEventSubscriptionResult =
  typeof CreateEventSubscriptionResult.Type;

export const DeleteEventSubscriptionResult =
  AddSourceIdentifierToSubscriptionResult;

export type DeleteEventSubscriptionResult =
  typeof DeleteEventSubscriptionResult.Type;

export const EventSubscriptionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      EventSubscriptionsList: Schema.optionalKey(
        awsXmlList(Schema.Array(EventSubscription), "EventSubscription", true),
      ),
    }),
  ),
);

export type EventSubscriptionsMessage = typeof EventSubscriptionsMessage.Type;

export const ModifyEventSubscriptionResult =
  AddSourceIdentifierToSubscriptionResult;

export type ModifyEventSubscriptionResult =
  typeof ModifyEventSubscriptionResult.Type;

export const RemoveSourceIdentifierFromSubscriptionResult =
  AddSourceIdentifierToSubscriptionResult;

export type RemoveSourceIdentifierFromSubscriptionResult =
  typeof RemoveSourceIdentifierFromSubscriptionResult.Type;

export const AddTagsToResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceName: Schema.String,
    Tags: awsXmlList(Schema.Array(Tag), "Tag", true),
  }),
);

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessage.Type;

export const CopyDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceDBClusterParameterGroupIdentifier: Schema.String,
      TargetDBClusterParameterGroupIdentifier: Schema.String,
      TargetDBClusterParameterGroupDescription: Schema.String,
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
  );

export type CopyDBClusterParameterGroupMessage =
  typeof CopyDBClusterParameterGroupMessage.Type;

export const CopyDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceDBClusterSnapshotIdentifier: Schema.String,
      TargetDBClusterSnapshotIdentifier: Schema.String,
      KmsKeyId: Schema.optionalKey(Schema.String),
      PreSignedUrl: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      CopyTags: Schema.optionalKey(Schema.Boolean),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
);

export type CopyDBClusterSnapshotMessage =
  typeof CopyDBClusterSnapshotMessage.Type;

export const CopyDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceDBParameterGroupIdentifier: Schema.String,
      TargetDBParameterGroupIdentifier: Schema.String,
      TargetDBParameterGroupDescription: Schema.String,
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
);

export type CopyDBParameterGroupMessage =
  typeof CopyDBParameterGroupMessage.Type;

export const CopyDBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceDBSnapshotIdentifier: Schema.String,
    TargetDBSnapshotIdentifier: Schema.String,
    KmsKeyId: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    CopyTags: Schema.optionalKey(Schema.Boolean),
    PreSignedUrl: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    OptionGroupName: Schema.optionalKey(Schema.String),
    TargetCustomAvailabilityZone: Schema.optionalKey(Schema.String),
    SnapshotTarget: Schema.optionalKey(Schema.String),
    CopyOptionGroup: Schema.optionalKey(Schema.Boolean),
    SnapshotAvailabilityZone: Schema.optionalKey(Schema.String),
  }),
);

export type CopyDBSnapshotMessage = typeof CopyDBSnapshotMessage.Type;

export const CopyOptionGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceOptionGroupIdentifier: Schema.String,
    TargetOptionGroupIdentifier: Schema.String,
    TargetOptionGroupDescription: Schema.String,
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }),
);

export type CopyOptionGroupMessage = typeof CopyOptionGroupMessage.Type;

export const CreateDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBClusterIdentifier: Schema.String,
      DBClusterEndpointIdentifier: Schema.String,
      EndpointType: Schema.String,
      StaticMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ExcludedMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
);

export type CreateDBClusterEndpointMessage =
  typeof CreateDBClusterEndpointMessage.Type;

export const CreateDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterParameterGroupName: Schema.String,
      DBParameterGroupFamily: Schema.String,
      Description: Schema.String,
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
  );

export type CreateDBClusterParameterGroupMessage =
  typeof CreateDBClusterParameterGroupMessage.Type;

export const CreateDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBClusterSnapshotIdentifier: Schema.String,
      DBClusterIdentifier: Schema.String,
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
);

export type CreateDBClusterSnapshotMessage =
  typeof CreateDBClusterSnapshotMessage.Type;

export const CreateDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBParameterGroupName: Schema.String,
      DBParameterGroupFamily: Schema.String,
      Description: Schema.String,
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
);

export type CreateDBParameterGroupMessage =
  typeof CreateDBParameterGroupMessage.Type;

export const CreateDBSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBSecurityGroupName: Schema.String,
      DBSecurityGroupDescription: Schema.String,
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
);

export type CreateDBSecurityGroupMessage =
  typeof CreateDBSecurityGroupMessage.Type;

export const CreateDBShardGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBShardGroupIdentifier: Schema.String,
    DBClusterIdentifier: Schema.String,
    ComputeRedundancy: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxACU: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    MinACU: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }),
);

export type CreateDBShardGroupMessage = typeof CreateDBShardGroupMessage.Type;

export const CreateDBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBSnapshotIdentifier: Schema.String,
    DBInstanceIdentifier: Schema.String,
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }),
);

export type CreateDBSnapshotMessage = typeof CreateDBSnapshotMessage.Type;

export const CreateDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBSubnetGroupName: Schema.String,
    DBSubnetGroupDescription: Schema.String,
    SubnetIds: awsXmlList(
      Schema.Array(Schema.String),
      "SubnetIdentifier",
      true,
    ),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }),
);

export type CreateDBSubnetGroupMessage = typeof CreateDBSubnetGroupMessage.Type;

export const CreateEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SubscriptionName: Schema.String,
      SnsTopicArn: Schema.String,
      SourceType: Schema.optionalKey(Schema.String),
      EventCategories: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
      ),
      SourceIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "SourceId", true),
      ),
      Enabled: Schema.optionalKey(Schema.Boolean),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
);

export type CreateEventSubscriptionMessage =
  typeof CreateEventSubscriptionMessage.Type;

export const CreateOptionGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OptionGroupName: Schema.String,
    EngineName: Schema.String,
    MajorEngineVersion: Schema.String,
    OptionGroupDescription: Schema.String,
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }),
);

export type CreateOptionGroupMessage = typeof CreateOptionGroupMessage.Type;

export const CreateTenantDatabaseMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBInstanceIdentifier: Schema.String,
      TenantDBName: Schema.String,
      MasterUsername: Schema.String,
      MasterUserPassword: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      CharacterSetName: Schema.optionalKey(Schema.String),
      NcharCharacterSetName: Schema.optionalKey(Schema.String),
      ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
      MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
);

export type CreateTenantDatabaseMessage =
  typeof CreateTenantDatabaseMessage.Type;

export const TagListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
  ),
);

export type TagListMessage = typeof TagListMessage.Type;

export const PurchaseReservedDBInstancesOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReservedDBInstancesOfferingId: Schema.String,
      ReservedDBInstanceId: Schema.optionalKey(Schema.String),
      DBInstanceCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
  );

export type PurchaseReservedDBInstancesOfferingMessage =
  typeof PurchaseReservedDBInstancesOfferingMessage.Type;

export const StartDBInstanceAutomatedBackupsReplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceDBInstanceArn: Schema.String,
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      KmsKeyId: Schema.optionalKey(Schema.String),
      PreSignedUrl: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
  );

export type StartDBInstanceAutomatedBackupsReplicationMessage =
  typeof StartDBInstanceAutomatedBackupsReplicationMessage.Type;

export const TagSpecification = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceType: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }).annotate({ identifier: "TagSpecification" }),
  ),
);

export type TagSpecification = typeof TagSpecification.Type;

export const DBSnapshotTenantDatabase = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      DbiResourceId: Schema.optionalKey(Schema.String),
      EngineName: Schema.optionalKey(Schema.String),
      SnapshotType: Schema.optionalKey(Schema.String),
      TenantDatabaseCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TenantDBName: Schema.optionalKey(Schema.String),
      MasterUsername: Schema.optionalKey(Schema.String),
      TenantDatabaseResourceId: Schema.optionalKey(Schema.String),
      CharacterSetName: Schema.optionalKey(Schema.String),
      DBSnapshotTenantDatabaseARN: Schema.optionalKey(Schema.String),
      NcharCharacterSetName: Schema.optionalKey(Schema.String),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }).annotate({ identifier: "DBSnapshotTenantDatabase" }),
  ),
);

export type DBSnapshotTenantDatabase = typeof DBSnapshotTenantDatabase.Type;

export const CancelDBCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBCapacityReservationIdentifier: DBCapacityReservationIdentifier,
    }),
  );

export type CancelDBCapacityReservationRequest =
  typeof CancelDBCapacityReservationRequest.Type;

export const StartDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBInstanceIdentifier: Schema.String,
    DBCapacityReservationIdentifier: Schema.optionalKey(
      DBCapacityReservationIdentifier,
    ),
  }),
);

export type StartDBInstanceMessage = typeof StartDBInstanceMessage.Type;

export const ExportTask1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ExportTaskIdentifier: Schema.optionalKey(Schema.String),
      SourceArn: Schema.optionalKey(Schema.String),
      ExportOnly: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SnapshotTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TaskStartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TaskEndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      S3Bucket: Schema.optionalKey(Schema.String),
      S3Prefix: Schema.optionalKey(Schema.String),
      IamRoleArn: Schema.optionalKey(Schema.String),
      KmsKeyId: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      PercentProgress: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TotalExtractedDataInGB: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      FailureCause: Schema.optionalKey(Schema.String),
      WarningMessage: Schema.optionalKey(Schema.String),
      SourceType: Schema.optionalKey(ExportSourceType),
    }),
  ),
);

export type ExportTask1 = typeof ExportTask1.Type;

export const ExportTask = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ExportTaskIdentifier: Schema.optionalKey(Schema.String),
      SourceArn: Schema.optionalKey(Schema.String),
      ExportOnly: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SnapshotTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TaskStartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TaskEndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      S3Bucket: Schema.optionalKey(Schema.String),
      S3Prefix: Schema.optionalKey(Schema.String),
      IamRoleArn: Schema.optionalKey(Schema.String),
      KmsKeyId: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      PercentProgress: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TotalExtractedDataInGB: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      FailureCause: Schema.optionalKey(Schema.String),
      WarningMessage: Schema.optionalKey(Schema.String),
      SourceType: Schema.optionalKey(ExportSourceType),
    }).annotate({ identifier: "ExportTask" }),
  ),
);

export type ExportTask = typeof ExportTask.Type;

export const CopyDBClusterParameterGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterParameterGroup: Schema.optionalKey(DBClusterParameterGroup),
      }),
    ),
  );

export type CopyDBClusterParameterGroupResult =
  typeof CopyDBClusterParameterGroupResult.Type;

export const CreateDBClusterParameterGroupResult =
  CopyDBClusterParameterGroupResult;

export type CreateDBClusterParameterGroupResult =
  typeof CreateDBClusterParameterGroupResult.Type;

export const DBClusterParameterGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Schema.String),
        DBClusterParameterGroups: Schema.optionalKey(
          awsXmlList(
            Schema.Array(DBClusterParameterGroup),
            "DBClusterParameterGroup",
            true,
          ),
        ),
      }),
    ),
);

export type DBClusterParameterGroupsMessage =
  typeof DBClusterParameterGroupsMessage.Type;

export const CopyDBParameterGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBParameterGroup: Schema.optionalKey(DBParameterGroup),
    }),
  ),
);

export type CopyDBParameterGroupResult = typeof CopyDBParameterGroupResult.Type;

export const CreateDBParameterGroupResult = CopyDBParameterGroupResult;

export type CreateDBParameterGroupResult =
  typeof CreateDBParameterGroupResult.Type;

export const DBParameterGroupsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBParameterGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(DBParameterGroup), "DBParameterGroup", true),
      ),
    }),
  ),
);

export type DBParameterGroupsMessage = typeof DBParameterGroupsMessage.Type;

export const SwitchoverDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SourceMember: Schema.optionalKey(DatabaseArn),
      TargetMember: Schema.optionalKey(DatabaseArn),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "SwitchoverDetail" }),
  ),
);

export type SwitchoverDetail = typeof SwitchoverDetail.Type;

export const DeleteCustomDBEngineVersionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Engine: CustomEngineName,
      EngineVersion: CustomEngineVersion,
    }),
  );

export type DeleteCustomDBEngineVersionMessage =
  typeof DeleteCustomDBEngineVersionMessage.Type;

export const CreateCustomDBEngineVersionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Engine: CustomEngineName,
      EngineVersion: CustomEngineVersion,
      DatabaseInstallationFilesS3BucketName: Schema.optionalKey(BucketName),
      DatabaseInstallationFilesS3Prefix: Schema.optionalKey(String255),
      DatabaseInstallationFiles: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ImageId: Schema.optionalKey(String255),
      KMSKeyId: Schema.optionalKey(KmsKeyIdOrArn),
      SourceCustomDbEngineVersionIdentifier: Schema.optionalKey(String255),
      UseAwsProvidedLatestImage: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Description),
      Manifest: Schema.optionalKey(CustomDBEngineVersionManifest),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
  );

export type CreateCustomDBEngineVersionMessage =
  typeof CreateCustomDBEngineVersionMessage.Type;

export const DBEngineVersion1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Engine: Schema.optionalKey(Schema.String),
      MajorEngineVersion: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      DatabaseInstallationFilesS3BucketName: Schema.optionalKey(Schema.String),
      DatabaseInstallationFilesS3Prefix: Schema.optionalKey(Schema.String),
      DatabaseInstallationFiles: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      CustomDBEngineVersionManifest: Schema.optionalKey(
        CustomDBEngineVersionManifest,
      ),
      DBParameterGroupFamily: Schema.optionalKey(Schema.String),
      DBEngineDescription: Schema.optionalKey(Schema.String),
      DBEngineVersionArn: Schema.optionalKey(Schema.String),
      DBEngineVersionDescription: Schema.optionalKey(Schema.String),
      DefaultCharacterSet: Schema.optionalKey(CharacterSet),
      FailureReason: Schema.optionalKey(Schema.String),
      Image: Schema.optionalKey(CustomDBEngineVersionAMI),
      DBEngineMediaType: Schema.optionalKey(Schema.String),
      KMSKeyId: Schema.optionalKey(Schema.String),
      CreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      SupportedCharacterSets: Schema.optionalKey(
        awsXmlList(Schema.Array(CharacterSet), "CharacterSet", true),
      ),
      SupportedNcharCharacterSets: Schema.optionalKey(
        awsXmlList(Schema.Array(CharacterSet), "CharacterSet", true),
      ),
      ValidUpgradeTarget: Schema.optionalKey(
        awsXmlList(Schema.Array(UpgradeTarget), "UpgradeTarget", true),
      ),
      SupportedTimezones: Schema.optionalKey(
        awsXmlList(Schema.Array(Timezone), "Timezone", true),
      ),
      ExportableLogTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportsLogExportsToCloudwatchLogs: Schema.optionalKey(Schema.Boolean),
      SupportsReadReplica: Schema.optionalKey(Schema.Boolean),
      SupportedEngineModes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportedFeatureNames: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Status: Schema.optionalKey(Schema.String),
      SupportsParallelQuery: Schema.optionalKey(Schema.Boolean),
      SupportsGlobalDatabases: Schema.optionalKey(Schema.Boolean),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      SupportsBabelfish: Schema.optionalKey(Schema.Boolean),
      SupportsLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
      SupportsCertificateRotationWithoutRestart: Schema.optionalKey(
        Schema.Boolean,
      ),
      SupportedCACertificateIdentifiers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportsLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
      SupportsIntegrations: Schema.optionalKey(Schema.Boolean),
      ServerlessV2FeaturesSupport: Schema.optionalKey(
        ServerlessV2FeaturesSupport,
      ),
    }),
  ),
);

export type DBEngineVersion1 = typeof DBEngineVersion1.Type;

export const DBEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Engine: Schema.optionalKey(Schema.String),
      MajorEngineVersion: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      DatabaseInstallationFilesS3BucketName: Schema.optionalKey(Schema.String),
      DatabaseInstallationFilesS3Prefix: Schema.optionalKey(Schema.String),
      DatabaseInstallationFiles: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      CustomDBEngineVersionManifest: Schema.optionalKey(
        CustomDBEngineVersionManifest,
      ),
      DBParameterGroupFamily: Schema.optionalKey(Schema.String),
      DBEngineDescription: Schema.optionalKey(Schema.String),
      DBEngineVersionArn: Schema.optionalKey(Schema.String),
      DBEngineVersionDescription: Schema.optionalKey(Schema.String),
      DefaultCharacterSet: Schema.optionalKey(CharacterSet),
      FailureReason: Schema.optionalKey(Schema.String),
      Image: Schema.optionalKey(CustomDBEngineVersionAMI),
      DBEngineMediaType: Schema.optionalKey(Schema.String),
      KMSKeyId: Schema.optionalKey(Schema.String),
      CreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      SupportedCharacterSets: Schema.optionalKey(
        awsXmlList(Schema.Array(CharacterSet), "CharacterSet", true),
      ),
      SupportedNcharCharacterSets: Schema.optionalKey(
        awsXmlList(Schema.Array(CharacterSet), "CharacterSet", true),
      ),
      ValidUpgradeTarget: Schema.optionalKey(
        awsXmlList(Schema.Array(UpgradeTarget), "UpgradeTarget", true),
      ),
      SupportedTimezones: Schema.optionalKey(
        awsXmlList(Schema.Array(Timezone), "Timezone", true),
      ),
      ExportableLogTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportsLogExportsToCloudwatchLogs: Schema.optionalKey(Schema.Boolean),
      SupportsReadReplica: Schema.optionalKey(Schema.Boolean),
      SupportedEngineModes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportedFeatureNames: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Status: Schema.optionalKey(Schema.String),
      SupportsParallelQuery: Schema.optionalKey(Schema.Boolean),
      SupportsGlobalDatabases: Schema.optionalKey(Schema.Boolean),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      SupportsBabelfish: Schema.optionalKey(Schema.Boolean),
      SupportsLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
      SupportsCertificateRotationWithoutRestart: Schema.optionalKey(
        Schema.Boolean,
      ),
      SupportedCACertificateIdentifiers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportsLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
      SupportsIntegrations: Schema.optionalKey(Schema.Boolean),
      ServerlessV2FeaturesSupport: Schema.optionalKey(
        ServerlessV2FeaturesSupport,
      ),
    }).annotate({ identifier: "DBEngineVersion" }),
  ),
);

export type DBEngineVersion = typeof DBEngineVersion.Type;

export const ServerlessV2PlatformVersionInfo = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ServerlessV2PlatformVersion: Schema.optionalKey(Schema.String),
        ServerlessV2PlatformVersionDescription: Schema.optionalKey(
          Schema.String,
        ),
        Engine: Schema.optionalKey(Schema.String),
        ServerlessV2FeaturesSupport: Schema.optionalKey(
          ServerlessV2FeaturesSupport,
        ),
        Status: Schema.optionalKey(Schema.String),
        IsDefault: Schema.optionalKey(Schema.Boolean),
      }).annotate({ identifier: "ServerlessV2PlatformVersionInfo" }),
    ),
);

export type ServerlessV2PlatformVersionInfo =
  typeof ServerlessV2PlatformVersionInfo.Type;

export const CreateDBCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBCapacityReservationName: DBCapacityReservationName,
      DBInstanceClass: DBInstanceClass,
      Engine: Schema.String,
      CapacityPerAvailabilityZone: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      AvailabilityZones: awsXmlList(
        Schema.Array(Schema.String),
        "AvailabilityZone",
        true,
      ),
      EndDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      StartDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CommitmentDuration: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LicenseModel: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
  );

export type CreateDBCapacityReservationRequest =
  typeof CreateDBCapacityReservationRequest.Type;

export const CreateGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    SourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
    Engine: Schema.optionalKey(Schema.String),
    EngineVersion: Schema.optionalKey(Schema.String),
    EngineLifecycleSupport: Schema.optionalKey(Schema.String),
    DeletionProtection: Schema.optionalKey(Schema.Boolean),
    DatabaseName: Schema.optionalKey(Schema.String),
    StorageEncrypted: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }),
);

export type CreateGlobalClusterMessage = typeof CreateGlobalClusterMessage.Type;

export const DeleteGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
  }),
);

export type DeleteGlobalClusterMessage = typeof DeleteGlobalClusterMessage.Type;

export const ModifyGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    NewGlobalClusterIdentifier: Schema.optionalKey(GlobalClusterIdentifier),
    DeletionProtection: Schema.optionalKey(Schema.Boolean),
    EngineVersion: Schema.optionalKey(Schema.String),
    AllowMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyGlobalClusterMessage = typeof ModifyGlobalClusterMessage.Type;

export const RemoveFromGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      DbClusterIdentifier: Schema.String,
    }),
);

export type RemoveFromGlobalClusterMessage =
  typeof RemoveFromGlobalClusterMessage.Type;

export const RdsCustomClusterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        InterconnectSubnetId: Schema.optionalKey(Schema.String),
        TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
        ReplicaMode: Schema.optionalKey(ReplicaMode),
      }).annotate({ identifier: "RdsCustomClusterConfiguration" }),
    ),
);

export type RdsCustomClusterConfiguration =
  typeof RdsCustomClusterConfiguration.Type;

export const DeleteDBProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBProxyName: DBProxyName,
  }),
);

export type DeleteDBProxyRequest = typeof DeleteDBProxyRequest.Type;

export const DeleteDBProxyEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBProxyEndpointName: DBProxyEndpointName,
    }),
);

export type DeleteDBProxyEndpointRequest =
  typeof DeleteDBProxyEndpointRequest.Type;

export const ModifyDBProxyEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBProxyEndpointName: DBProxyEndpointName,
      NewDBProxyEndpointName: Schema.optionalKey(DBProxyEndpointName),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }),
);

export type ModifyDBProxyEndpointRequest =
  typeof ModifyDBProxyEndpointRequest.Type;

export const CreateDBProxyEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBProxyName: DBProxyName,
      DBProxyEndpointName: DBProxyEndpointName,
      VpcSubnetIds: awsXmlList(Schema.Array(Schema.String), "member", true),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      TargetRole: Schema.optionalKey(DBProxyEndpointTargetRole),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
    }),
);

export type CreateDBProxyEndpointRequest =
  typeof CreateDBProxyEndpointRequest.Type;

export const DBShardGroup1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBShardGroupResourceId: Schema.optionalKey(Schema.String),
      DBShardGroupIdentifier: Schema.optionalKey(DBShardGroupIdentifier),
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      MaxACU: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MinACU: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ComputeRedundancy: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(Schema.String),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      Endpoint: Schema.optionalKey(Schema.String),
      DBShardGroupArn: Schema.optionalKey(Schema.String),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }),
  ),
);

export type DBShardGroup1 = typeof DBShardGroup1.Type;

export const DeleteDBShardGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBShardGroupIdentifier: DBShardGroupIdentifier,
  }),
);

export type DeleteDBShardGroupMessage = typeof DeleteDBShardGroupMessage.Type;

export const ModifyDBShardGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBShardGroupIdentifier: DBShardGroupIdentifier,
    MaxACU: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MinACU: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ComputeRedundancy: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type ModifyDBShardGroupMessage = typeof ModifyDBShardGroupMessage.Type;

export const RebootDBShardGroupMessage = DeleteDBShardGroupMessage;

export type RebootDBShardGroupMessage = typeof RebootDBShardGroupMessage.Type;

export const DBShardGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBShardGroupResourceId: Schema.optionalKey(Schema.String),
      DBShardGroupIdentifier: Schema.optionalKey(DBShardGroupIdentifier),
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      MaxACU: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MinACU: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ComputeRedundancy: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(Schema.String),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      Endpoint: Schema.optionalKey(Schema.String),
      DBShardGroupArn: Schema.optionalKey(Schema.String),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }).annotate({ identifier: "DBShardGroup" }),
  ),
);

export type DBShardGroup = typeof DBShardGroup.Type;

export const CreateIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceArn: SourceArn,
    TargetArn: Arn,
    IntegrationName: IntegrationName,
    KMSKeyId: Schema.optionalKey(Schema.String),
    AdditionalEncryptionContext: Schema.optionalKey(
      awsXmlMap(EncryptionContextMap, "key", "value", false, true),
    ),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    DataFilter: Schema.optionalKey(DataFilter),
    Description: Schema.optionalKey(IntegrationDescription),
  }),
);

export type CreateIntegrationMessage = typeof CreateIntegrationMessage.Type;

export const Integration1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SourceArn: Schema.optionalKey(SourceArn),
      TargetArn: Schema.optionalKey(Arn),
      IntegrationName: Schema.optionalKey(IntegrationName),
      IntegrationArn: Schema.optionalKey(IntegrationArn),
      KMSKeyId: Schema.optionalKey(Schema.String),
      AdditionalEncryptionContext: Schema.optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Status: Schema.optionalKey(IntegrationStatus),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      DataFilter: Schema.optionalKey(DataFilter),
      Description: Schema.optionalKey(IntegrationDescription),
      CreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Errors: Schema.optionalKey(
        awsXmlList(Schema.Array(IntegrationError), "IntegrationError", true),
      ),
    }),
  ),
);

export type Integration1 = typeof Integration1.Type;

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SourceArn: Schema.optionalKey(SourceArn),
      TargetArn: Schema.optionalKey(Arn),
      IntegrationName: Schema.optionalKey(IntegrationName),
      IntegrationArn: Schema.optionalKey(IntegrationArn),
      KMSKeyId: Schema.optionalKey(Schema.String),
      AdditionalEncryptionContext: Schema.optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Status: Schema.optionalKey(IntegrationStatus),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      DataFilter: Schema.optionalKey(DataFilter),
      Description: Schema.optionalKey(IntegrationDescription),
      CreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Errors: Schema.optionalKey(
        awsXmlList(Schema.Array(IntegrationError), "IntegrationError", true),
      ),
    }).annotate({ identifier: "Integration" }),
  ),
);

export type Integration = typeof Integration.Type;

export const DeleteBlueGreenDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BlueGreenDeploymentIdentifier: BlueGreenDeploymentIdentifier,
      DeleteTarget: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteBlueGreenDeploymentRequest =
  typeof DeleteBlueGreenDeploymentRequest.Type;

export const SwitchoverBlueGreenDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BlueGreenDeploymentIdentifier: BlueGreenDeploymentIdentifier,
      SwitchoverTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
        ),
      ),
    }),
  );

export type SwitchoverBlueGreenDeploymentRequest =
  typeof SwitchoverBlueGreenDeploymentRequest.Type;

export const DeleteIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IntegrationIdentifier: IntegrationIdentifier,
  }),
);

export type DeleteIntegrationMessage = typeof DeleteIntegrationMessage.Type;

export const ModifyIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IntegrationIdentifier: IntegrationIdentifier,
    IntegrationName: Schema.optionalKey(IntegrationName),
    DataFilter: Schema.optionalKey(DataFilter),
    Description: Schema.optionalKey(IntegrationDescription),
  }),
);

export type ModifyIntegrationMessage = typeof ModifyIntegrationMessage.Type;

export const DeregisterDBProxyTargetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBProxyName: DBProxyName,
      TargetGroupName: Schema.optionalKey(DBProxyTargetGroupName),
      DBInstanceIdentifiers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      DBClusterIdentifiers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }),
);

export type DeregisterDBProxyTargetsRequest =
  typeof DeregisterDBProxyTargetsRequest.Type;

export const RegisterDBProxyTargetsRequest = DeregisterDBProxyTargetsRequest;

export type RegisterDBProxyTargetsRequest =
  typeof RegisterDBProxyTargetsRequest.Type;

export const AccountAttributesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountQuotas: Schema.optionalKey(
        awsXmlList(Schema.Array(AccountQuota), "AccountQuota", true),
      ),
    }),
  ),
);

export type AccountAttributesMessage = typeof AccountAttributesMessage.Type;

export const DescribeBlueGreenDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        BlueGreenDeploymentIdentifier: Schema.optionalKey(
          BlueGreenDeploymentIdentifier,
        ),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }),
    ),
  );

export type DescribeBlueGreenDeploymentsRequest =
  typeof DescribeBlueGreenDeploymentsRequest.Type;

export const DescribeCertificatesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        CertificateIdentifier: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeCertificatesMessage =
  typeof DescribeCertificatesMessage.Type;

export const DescribeDBCapacityReservationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBCapacityReservationIdentifier: Schema.optionalKey(
          DBCapacityReservationIdentifier,
        ),
        Marker: Schema.optionalKey(Schema.String),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
      }),
    ),
  );

export type DescribeDBCapacityReservationsRequest =
  typeof DescribeDBCapacityReservationsRequest.Type;

export const DescribeDBClusterAutomatedBackupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DbClusterResourceId: Schema.optionalKey(Schema.String),
        DBClusterIdentifier: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBClusterAutomatedBackupsMessage =
  typeof DescribeDBClusterAutomatedBackupsMessage.Type;

export const DescribeDBClusterBacktracksMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterIdentifier: Schema.String,
      BacktrackIdentifier: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDBClusterBacktracksMessage =
  typeof DescribeDBClusterBacktracksMessage.Type;

export const DescribeDBClusterEndpointsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterIdentifier: Schema.optionalKey(Schema.String),
        DBClusterEndpointIdentifier: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBClusterEndpointsMessage =
  typeof DescribeDBClusterEndpointsMessage.Type;

export const DescribeDBClusterParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBClusterParameterGroupsMessage =
  typeof DescribeDBClusterParameterGroupsMessage.Type;

export const DescribeDBClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterParameterGroupName: Schema.String,
      Source: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDBClusterParametersMessage =
  typeof DescribeDBClusterParametersMessage.Type;

export const DescribeDBClusterSnapshotsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterIdentifier: Schema.optionalKey(Schema.String),
        DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
        SnapshotType: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
        IncludeShared: Schema.optionalKey(Schema.Boolean),
        IncludePublic: Schema.optionalKey(Schema.Boolean),
        DbClusterResourceId: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBClusterSnapshotsMessage =
  typeof DescribeDBClusterSnapshotsMessage.Type;

export const DescribeDBClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
      IncludeShared: Schema.optionalKey(Schema.Boolean),
    }),
  ),
);

export type DescribeDBClustersMessage = typeof DescribeDBClustersMessage.Type;

export const DescribeDBEngineVersionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Engine: Schema.optionalKey(Schema.String),
        EngineVersion: Schema.optionalKey(Schema.String),
        DBParameterGroupFamily: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
        DefaultOnly: Schema.optionalKey(Schema.Boolean),
        ListSupportedCharacterSets: Schema.optionalKey(Schema.Boolean),
        ListSupportedTimezones: Schema.optionalKey(Schema.Boolean),
        IncludeAll: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type DescribeDBEngineVersionsMessage =
  typeof DescribeDBEngineVersionsMessage.Type;

export const DescribeDBInstanceAutomatedBackupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DbiResourceId: Schema.optionalKey(Schema.String),
        DBInstanceIdentifier: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
        DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBInstanceAutomatedBackupsMessage =
  typeof DescribeDBInstanceAutomatedBackupsMessage.Type;

export const DescribeDBInstancesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeDBInstancesMessage = typeof DescribeDBInstancesMessage.Type;

export const DescribeDBLogFilesMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBInstanceIdentifier: Schema.String,
    FilenameContains: Schema.optionalKey(Schema.String),
    FileLastWritten: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    FileSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBLogFilesMessage = typeof DescribeDBLogFilesMessage.Type;

export const DescribeDBParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBParameterGroupName: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBParameterGroupsMessage =
  typeof DescribeDBParameterGroupsMessage.Type;

export const DescribeDBParametersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBParameterGroupName: Schema.String,
      Source: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeDBParametersMessage =
  typeof DescribeDBParametersMessage.Type;

export const DescribeDBProxiesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBProxyName: Schema.optionalKey(DBProxyName),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeDBProxiesRequest = typeof DescribeDBProxiesRequest.Type;

export const DescribeDBProxyEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBProxyName: Schema.optionalKey(DBProxyName),
        DBProxyEndpointName: Schema.optionalKey(DBProxyEndpointName),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }),
    ),
);

export type DescribeDBProxyEndpointsRequest =
  typeof DescribeDBProxyEndpointsRequest.Type;

export const DescribeDBProxyTargetGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBProxyName: DBProxyName,
      TargetGroupName: Schema.optionalKey(DBProxyTargetGroupName),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeDBProxyTargetGroupsRequest =
  typeof DescribeDBProxyTargetGroupsRequest.Type;

export const DescribeDBProxyTargetsRequest = DescribeDBProxyTargetGroupsRequest;

export type DescribeDBProxyTargetsRequest =
  typeof DescribeDBProxyTargetsRequest.Type;

export const DescribeDBRecommendationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        LastUpdatedAfter: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LastUpdatedBefore: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Locale: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBRecommendationsMessage =
  typeof DescribeDBRecommendationsMessage.Type;

export const DescribeDBSecurityGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBSecurityGroupName: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeDBSecurityGroupsMessage =
  typeof DescribeDBSecurityGroupsMessage.Type;

export const DescribeDBShardGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBShardGroupIdentifier: Schema.optionalKey(DBShardGroupIdentifier),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }),
    ),
);

export type DescribeDBShardGroupsMessage =
  typeof DescribeDBShardGroupsMessage.Type;

export const DescribeDBSnapshotTenantDatabasesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBInstanceIdentifier: Schema.optionalKey(Schema.String),
        DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
        SnapshotType: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
        DbiResourceId: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBSnapshotTenantDatabasesMessage =
  typeof DescribeDBSnapshotTenantDatabasesMessage.Type;

export const DescribeDBSnapshotsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
      SnapshotType: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
      IncludeShared: Schema.optionalKey(Schema.Boolean),
      IncludePublic: Schema.optionalKey(Schema.Boolean),
      DbiResourceId: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeDBSnapshotsMessage = typeof DescribeDBSnapshotsMessage.Type;

export const DescribeDBSubnetGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBSubnetGroupName: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeDBSubnetGroupsMessage =
  typeof DescribeDBSubnetGroupsMessage.Type;

export const DescribeEngineDefaultClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBParameterGroupFamily: Schema.String,
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeEngineDefaultClusterParametersMessage =
  typeof DescribeEngineDefaultClusterParametersMessage.Type;

export const DescribeEngineDefaultParametersMessage =
  DescribeEngineDefaultClusterParametersMessage;

export type DescribeEngineDefaultParametersMessage =
  typeof DescribeEngineDefaultParametersMessage.Type;

export const DescribeEventCategoriesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        SourceType: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
      }),
    ),
);

export type DescribeEventCategoriesMessage =
  typeof DescribeEventCategoriesMessage.Type;

export const DescribeEventSubscriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        SubscriptionName: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeEventSubscriptionsMessage =
  typeof DescribeEventSubscriptionsMessage.Type;

export const DescribeExportTasksMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ExportTaskIdentifier: Schema.optionalKey(Schema.String),
      SourceArn: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      SourceType: Schema.optionalKey(ExportSourceType),
    }),
  ),
);

export type DescribeExportTasksMessage = typeof DescribeExportTasksMessage.Type;

export const DescribeGlobalClustersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        GlobalClusterIdentifier: Schema.optionalKey(GlobalClusterIdentifier),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeGlobalClustersMessage =
  typeof DescribeGlobalClustersMessage.Type;

export const DescribeOptionGroupOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EngineName: Schema.String,
      MajorEngineVersion: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeOptionGroupOptionsMessage =
  typeof DescribeOptionGroupOptionsMessage.Type;

export const DescribeOptionGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        OptionGroupName: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        EngineName: Schema.optionalKey(Schema.String),
        MajorEngineVersion: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeOptionGroupsMessage =
  typeof DescribeOptionGroupsMessage.Type;

export const DescribeOrderableDBInstanceOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Engine: Schema.String,
      EngineVersion: Schema.optionalKey(Schema.String),
      DBInstanceClass: Schema.optionalKey(Schema.String),
      LicenseModel: Schema.optionalKey(Schema.String),
      AvailabilityZoneGroup: Schema.optionalKey(Schema.String),
      Vpc: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeOrderableDBInstanceOptionsMessage =
  typeof DescribeOrderableDBInstanceOptionsMessage.Type;

export const DescribePendingMaintenanceActionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ResourceIdentifier: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
  );

export type DescribePendingMaintenanceActionsMessage =
  typeof DescribePendingMaintenanceActionsMessage.Type;

export const DescribeReservedDBInstancesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ReservedDBInstanceId: Schema.optionalKey(Schema.String),
        ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
        DBInstanceClass: Schema.optionalKey(Schema.String),
        Duration: Schema.optionalKey(Schema.String),
        ProductDescription: Schema.optionalKey(Schema.String),
        OfferingType: Schema.optionalKey(Schema.String),
        MultiAZ: Schema.optionalKey(Schema.Boolean),
        LeaseId: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeReservedDBInstancesMessage =
  typeof DescribeReservedDBInstancesMessage.Type;

export const DescribeReservedDBInstancesOfferingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
        DBInstanceClass: Schema.optionalKey(Schema.String),
        Duration: Schema.optionalKey(Schema.String),
        ProductDescription: Schema.optionalKey(Schema.String),
        OfferingType: Schema.optionalKey(Schema.String),
        MultiAZ: Schema.optionalKey(Schema.Boolean),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeReservedDBInstancesOfferingsMessage =
  typeof DescribeReservedDBInstancesOfferingsMessage.Type;

export const DescribeServerlessV2PlatformVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ServerlessV2PlatformVersion: Schema.optionalKey(Schema.String),
        Engine: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        DefaultOnly: Schema.optionalKey(Schema.Boolean),
        IncludeAll: Schema.optionalKey(Schema.Boolean),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeServerlessV2PlatformVersionsMessage =
  typeof DescribeServerlessV2PlatformVersionsMessage.Type;

export const DescribeSourceRegionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        RegionName: Schema.optionalKey(Schema.String),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
      }),
    ),
);

export type DescribeSourceRegionsMessage =
  typeof DescribeSourceRegionsMessage.Type;

export const DescribeTenantDatabasesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBInstanceIdentifier: Schema.optionalKey(Schema.String),
        TenantDBName: Schema.optionalKey(Schema.String),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
);

export type DescribeTenantDatabasesMessage =
  typeof DescribeTenantDatabasesMessage.Type;

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceName: Schema.String,
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

export const CertificateMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DefaultCertificateForNewLaunches: Schema.optionalKey(Schema.String),
      Certificates: Schema.optionalKey(
        awsXmlList(Schema.Array(Certificate), "Certificate", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CertificateMessage = typeof CertificateMessage.Type;

export const ModifyCertificatesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Certificate: Schema.optionalKey(Certificate),
    }),
  ),
);

export type ModifyCertificatesResult = typeof ModifyCertificatesResult.Type;

export const DBClusterBacktrackMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBClusterBacktracks: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBClusterBacktrack),
          "DBClusterBacktrack",
          true,
        ),
      ),
    }),
  ),
);

export type DBClusterBacktrackMessage = typeof DBClusterBacktrackMessage.Type;

export const DBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBClusterEndpoints: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBClusterEndpoint),
          "DBClusterEndpointList",
          true,
        ),
      ),
    }),
  ),
);

export type DBClusterEndpointMessage = typeof DBClusterEndpointMessage.Type;

export const DescribeDBLogFilesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DescribeDBLogFiles: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DescribeDBLogFilesDetails),
          "DescribeDBLogFilesDetails",
          true,
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeDBLogFilesResponse = typeof DescribeDBLogFilesResponse.Type;

export const DescribeDBMajorEngineVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Engine: Schema.optionalKey(Engine),
        MajorEngineVersion: Schema.optionalKey(MajorEngineVersion),
        Marker: Schema.optionalKey(Marker),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }),
    ),
  );

export type DescribeDBMajorEngineVersionsRequest =
  typeof DescribeDBMajorEngineVersionsRequest.Type;

export const DescribeIntegrationsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        IntegrationIdentifier: Schema.optionalKey(IntegrationIdentifier),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Marker),
      }),
    ),
);

export type DescribeIntegrationsMessage =
  typeof DescribeIntegrationsMessage.Type;

export const EventCategoriesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      EventCategoriesMapList: Schema.optionalKey(
        awsXmlList(
          Schema.Array(EventCategoriesMap),
          "EventCategoriesMap",
          true,
        ),
      ),
    }),
  ),
);

export type EventCategoriesMessage = typeof EventCategoriesMessage.Type;

export const DescribeEventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SourceIdentifier: Schema.optionalKey(Schema.String),
      SourceType: Schema.optionalKey(SourceType),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Duration: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EventCategories: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
      ),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SourceIdentifier: Schema.optionalKey(Schema.String),
      SourceType: Schema.optionalKey(SourceType),
      Message: Schema.optionalKey(Schema.String),
      EventCategories: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
      ),
      Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
      SourceArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Event" }),
  ),
);

export type Event = typeof Event.Type;

export const SourceRegionMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      SourceRegions: Schema.optionalKey(
        awsXmlList(Schema.Array(SourceRegion), "SourceRegion", true),
      ),
    }),
  ),
);

export type SourceRegionMessage = typeof SourceRegionMessage.Type;

export const FailoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: DBClusterIdentifier,
      AllowDataLoss: Schema.optionalKey(Schema.Boolean),
      Switchover: Schema.optionalKey(Schema.Boolean),
    }),
);

export type FailoverGlobalClusterMessage =
  typeof FailoverGlobalClusterMessage.Type;

export const SwitchoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: DBClusterIdentifier,
    }),
);

export type SwitchoverGlobalClusterMessage =
  typeof SwitchoverGlobalClusterMessage.Type;

export const ModifyActivityStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ResourceArn: Schema.optionalKey(Schema.String),
        AuditPolicyState: Schema.optionalKey(AuditPolicyState),
      }),
    ),
);

export type ModifyActivityStreamRequest =
  typeof ModifyActivityStreamRequest.Type;

export const StopActivityStreamResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KmsKeyId: Schema.optionalKey(Schema.String),
      KinesisStreamName: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(ActivityStreamStatus),
    }),
  ),
);

export type StopActivityStreamResponse = typeof StopActivityStreamResponse.Type;

export const StartActivityStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    Mode: ActivityStreamMode,
    KmsKeyId: Schema.String,
    ApplyImmediately: Schema.optionalKey(Schema.Boolean),
    EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
  }),
);

export type StartActivityStreamRequest = typeof StartActivityStreamRequest.Type;

export const StartActivityStreamResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        KmsKeyId: Schema.optionalKey(Schema.String),
        KinesisStreamName: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(ActivityStreamStatus),
        Mode: Schema.optionalKey(ActivityStreamMode),
        EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
        ApplyImmediately: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type StartActivityStreamResponse =
  typeof StartActivityStreamResponse.Type;

export const ModifyActivityStreamResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        KmsKeyId: Schema.optionalKey(Schema.String),
        KinesisStreamName: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(ActivityStreamStatus),
        Mode: Schema.optionalKey(ActivityStreamMode),
        EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
        PolicyStatus: Schema.optionalKey(ActivityStreamPolicyStatus),
      }),
    ),
);

export type ModifyActivityStreamResponse =
  typeof ModifyActivityStreamResponse.Type;

export const ModifyCustomDBEngineVersionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Engine: CustomEngineName,
      EngineVersion: CustomEngineVersion,
      Description: Schema.optionalKey(Description),
      Status: Schema.optionalKey(CustomEngineVersionStatus),
    }),
  );

export type ModifyCustomDBEngineVersionMessage =
  typeof ModifyCustomDBEngineVersionMessage.Type;

export const ModifyDBCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBCapacityReservationIdentifier: DBCapacityReservationIdentifier,
      CapacityPerAvailabilityZone: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndDateType: Schema.optionalKey(EndDateType),
      EndDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }),
  );

export type ModifyDBCapacityReservationRequest =
  typeof ModifyDBCapacityReservationRequest.Type;

export const ModifyDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBClusterIdentifier: Schema.String,
    NewDBClusterIdentifier: Schema.optionalKey(Schema.String),
    ApplyImmediately: Schema.optionalKey(Schema.Boolean),
    BackupRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
    VpcSecurityGroupIds: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
    ),
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MasterUserPassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    OptionGroupName: Schema.optionalKey(Schema.String),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
    EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
    BacktrackWindow: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CloudwatchLogsExportConfiguration: Schema.optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    EngineVersion: Schema.optionalKey(Schema.String),
    AllowMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
    DBInstanceParameterGroupName: Schema.optionalKey(Schema.String),
    Domain: Schema.optionalKey(Schema.String),
    DomainIAMRoleName: Schema.optionalKey(Schema.String),
    ScalingConfiguration: Schema.optionalKey(ScalingConfiguration),
    DeletionProtection: Schema.optionalKey(Schema.Boolean),
    EnableHttpEndpoint: Schema.optionalKey(Schema.Boolean),
    CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
    EnableGlobalWriteForwarding: Schema.optionalKey(Schema.Boolean),
    DBClusterInstanceClass: Schema.optionalKey(Schema.String),
    AllocatedStorage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StorageType: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
    NetworkType: Schema.optionalKey(Schema.String),
    ServerlessV2ScalingConfiguration: Schema.optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    MonitoringInterval: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MonitoringRoleArn: Schema.optionalKey(Schema.String),
    DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
    EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
    PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
    PerformanceInsightsRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
    RotateMasterUserPassword: Schema.optionalKey(Schema.Boolean),
    EnableLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
    MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
    EngineMode: Schema.optionalKey(Schema.String),
    AllowEngineModeChange: Schema.optionalKey(Schema.Boolean),
    AwsBackupRecoveryPointArn: Schema.optionalKey(AwsBackupRecoveryPointArn),
    EnableLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
    CACertificateIdentifier: Schema.optionalKey(Schema.String),
    MasterUserAuthenticationType: Schema.optionalKey(
      MasterUserAuthenticationType,
    ),
    EngineLifecycleSupport: Schema.optionalKey(Schema.String),
  }),
);

export type ModifyDBClusterMessage = typeof ModifyDBClusterMessage.Type;

export const ModifyDBProxyTargetGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TargetGroupName: DBProxyTargetGroupName,
      DBProxyName: DBProxyName,
      ConnectionPoolConfig: Schema.optionalKey(ConnectionPoolConfiguration),
      NewName: Schema.optionalKey(Schema.String),
    }),
);

export type ModifyDBProxyTargetGroupRequest =
  typeof ModifyDBProxyTargetGroupRequest.Type;

export const ModifyDBRecommendationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RecommendationId: Schema.String,
      Locale: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      RecommendedActionUpdates: Schema.optionalKey(
        awsXmlList(Schema.Array(RecommendedActionUpdate), "member", true),
      ),
    }),
);

export type ModifyDBRecommendationMessage =
  typeof ModifyDBRecommendationMessage.Type;

export const ResourcePendingMaintenanceActions =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ResourceIdentifier: Schema.optionalKey(Schema.String),
        PendingMaintenanceActionDetails: Schema.optionalKey(
          awsXmlList(
            Schema.Array(PendingMaintenanceAction),
            "PendingMaintenanceAction",
            true,
          ),
        ),
      }).annotate({ identifier: "ResourcePendingMaintenanceActions" }),
    ),
  );

export type ResourcePendingMaintenanceActions =
  typeof ResourcePendingMaintenanceActions.Type;

export const DBSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OwnerId: Schema.optionalKey(Schema.String),
      DBSecurityGroupName: Schema.optionalKey(Schema.String),
      DBSecurityGroupDescription: Schema.optionalKey(Schema.String),
      VpcId: Schema.optionalKey(Schema.String),
      EC2SecurityGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(EC2SecurityGroup), "EC2SecurityGroup", true),
      ),
      IPRanges: Schema.optionalKey(
        awsXmlList(Schema.Array(IPRange), "IPRange", true),
      ),
      DBSecurityGroupArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBSecurityGroup" }),
  ),
);

export type DBSecurityGroup = typeof DBSecurityGroup.Type;

export const DBCapacityReservation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBCapacityReservationName: Schema.optionalKey(DBCapacityReservationName),
      DBInstanceClass: Schema.optionalKey(DBInstanceClass),
      Engine: Schema.optionalKey(Schema.String),
      LicenseModel: Schema.optionalKey(Schema.String),
      ReservedCapacityPerAvailabilityZone: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AvailableCapacityPerAvailabilityZoneList: Schema.optionalKey(
        awsXmlList(
          Schema.Array(AvailableCapacityPerAvailabilityZone),
          "AvailableCapacityPerAvailabilityZone",
          true,
        ),
      ),
      EndDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      StartDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CommitmentInfo: Schema.optionalKey(DBCapacityReservationCommitmentInfo),
      State: Schema.optionalKey(DBCapacityReservationState),
      DBCapacityReservationArn: Schema.optionalKey(Schema.String),
      DBCapacityReservationIdentifier: Schema.optionalKey(
        DBCapacityReservationIdentifier,
      ),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }).annotate({ identifier: "DBCapacityReservation" }),
  ),
);

export type DBCapacityReservation = typeof DBCapacityReservation.Type;

export const DBClusterSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AvailabilityZones: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
      ),
      DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      SnapshotCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Engine: Schema.optionalKey(Schema.String),
      EngineMode: Schema.optionalKey(Schema.String),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      VpcId: Schema.optionalKey(Schema.String),
      ClusterCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      MasterUsername: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      LicenseModel: Schema.optionalKey(Schema.String),
      SnapshotType: Schema.optionalKey(Schema.String),
      PercentProgress: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageEncrypted: Schema.optionalKey(Schema.Boolean),
      StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      KmsKeyId: Schema.optionalKey(Schema.String),
      DBClusterSnapshotArn: Schema.optionalKey(Schema.String),
      SourceDBClusterSnapshotArn: Schema.optionalKey(Schema.String),
      IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      StorageType: Schema.optionalKey(Schema.String),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DbClusterResourceId: Schema.optionalKey(Schema.String),
      DBSystemId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DBClusterSnapshot" }),
  ),
);

export type DBClusterSnapshot = typeof DBClusterSnapshot.Type;

export const DBSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      SnapshotCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Engine: Schema.optionalKey(Schema.String),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      VpcId: Schema.optionalKey(Schema.String),
      InstanceCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      MasterUsername: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      LicenseModel: Schema.optionalKey(Schema.String),
      SnapshotType: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionGroupName: Schema.optionalKey(Schema.String),
      PercentProgress: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      SourceRegion: Schema.optionalKey(Schema.String),
      SourceDBSnapshotIdentifier: Schema.optionalKey(Schema.String),
      StorageType: Schema.optionalKey(Schema.String),
      TdeCredentialArn: Schema.optionalKey(Schema.String),
      Encrypted: Schema.optionalKey(Schema.Boolean),
      StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      KmsKeyId: Schema.optionalKey(Schema.String),
      DBSnapshotArn: Schema.optionalKey(Schema.String),
      Timezone: Schema.optionalKey(Schema.String),
      IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
      ProcessorFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      DbiResourceId: Schema.optionalKey(Schema.String),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      SnapshotTarget: Schema.optionalKey(Schema.String),
      OriginalSnapshotCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      SnapshotDatabaseTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      DBSystemId: Schema.optionalKey(Schema.String),
      MultiTenant: Schema.optionalKey(Schema.Boolean),
      DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      AdditionalStorageVolumes: Schema.optionalKey(
        awsXmlList(Schema.Array(AdditionalStorageVolume), "member", true),
      ),
      SnapshotAvailabilityZone: Schema.optionalKey(Schema.String),
      FullSnapshotSizeInBytes: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "DBSnapshot" }),
  ),
);

export type DBSnapshot = typeof DBSnapshot.Type;

export const TargetResourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceArn: DBAndClusterArn,
      TargetKmsKeyId: Schema.optionalKey(KmsKeyIdOrArn),
    }).annotate({ identifier: "TargetResourceConfiguration" }),
);

export type TargetResourceConfiguration =
  typeof TargetResourceConfiguration.Type;

export const UserAuthConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Description: Schema.optionalKey(Description),
      UserName: Schema.optionalKey(AuthUserName),
      AuthScheme: Schema.optionalKey(AuthScheme),
      SecretArn: Schema.optionalKey(Arn),
      IAMAuth: Schema.optionalKey(IAMAuthMode),
      ClientPasswordAuthType: Schema.optionalKey(ClientPasswordAuthType),
    }).annotate({ identifier: "UserAuthConfig" }),
  ),
);

export type UserAuthConfig = typeof UserAuthConfig.Type;

export const UserAuthConfigInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Description: Schema.optionalKey(Schema.String),
      UserName: Schema.optionalKey(Schema.String),
      AuthScheme: Schema.optionalKey(AuthScheme),
      SecretArn: Schema.optionalKey(Schema.String),
      IAMAuth: Schema.optionalKey(IAMAuthMode),
      ClientPasswordAuthType: Schema.optionalKey(ClientPasswordAuthType),
    }).annotate({ identifier: "UserAuthConfigInfo" }),
  ),
);

export type UserAuthConfigInfo = typeof UserAuthConfigInfo.Type;

export const DBProxyEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBProxyEndpointName: Schema.optionalKey(Schema.String),
      DBProxyEndpointArn: Schema.optionalKey(Schema.String),
      DBProxyName: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(DBProxyEndpointStatus),
      VpcId: Schema.optionalKey(Schema.String),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      VpcSubnetIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Endpoint: Schema.optionalKey(Schema.String),
      CreatedDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TargetRole: Schema.optionalKey(DBProxyEndpointTargetRole),
      IsDefault: Schema.optionalKey(Schema.Boolean),
      EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
    }).annotate({ identifier: "DBProxyEndpoint" }),
  ),
);

export type DBProxyEndpoint = typeof DBProxyEndpoint.Type;

export const TenantDatabase = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TenantDatabaseCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      TenantDBName: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      MasterUsername: Schema.optionalKey(Schema.String),
      DbiResourceId: Schema.optionalKey(Schema.String),
      TenantDatabaseResourceId: Schema.optionalKey(Schema.String),
      TenantDatabaseARN: Schema.optionalKey(Schema.String),
      CharacterSetName: Schema.optionalKey(Schema.String),
      NcharCharacterSetName: Schema.optionalKey(Schema.String),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      PendingModifiedValues: Schema.optionalKey(
        TenantDatabasePendingModifiedValues,
      ),
      MasterUserSecret: Schema.optionalKey(MasterUserSecret),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }).annotate({ identifier: "TenantDatabase" }),
  ),
);

export type TenantDatabase = typeof TenantDatabase.Type;

export const DBClusterAutomatedBackup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Engine: Schema.optionalKey(Schema.String),
      VpcId: Schema.optionalKey(Schema.String),
      DBClusterAutomatedBackupsArn: Schema.optionalKey(Schema.String),
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      RestoreWindow: Schema.optionalKey(RestoreWindow),
      MasterUsername: Schema.optionalKey(Schema.String),
      DbClusterResourceId: Schema.optionalKey(Schema.String),
      Region: Schema.optionalKey(Schema.String),
      LicenseModel: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
      ClusterCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      StorageEncrypted: Schema.optionalKey(Schema.Boolean),
      StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EngineVersion: Schema.optionalKey(Schema.String),
      DBClusterArn: Schema.optionalKey(Schema.String),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      EngineMode: Schema.optionalKey(Schema.String),
      AvailabilityZones: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
      ),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      KmsKeyId: Schema.optionalKey(Schema.String),
      StorageType: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AwsBackupRecoveryPointArn: Schema.optionalKey(Schema.String),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }).annotate({ identifier: "DBClusterAutomatedBackup" }),
  ),
);

export type DBClusterAutomatedBackup = typeof DBClusterAutomatedBackup.Type;

export const DBInstanceAutomatedBackup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBInstanceArn: Schema.optionalKey(Schema.String),
      DbiResourceId: Schema.optionalKey(Schema.String),
      Region: Schema.optionalKey(Schema.String),
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      RestoreWindow: Schema.optionalKey(RestoreWindow),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      VpcId: Schema.optionalKey(Schema.String),
      InstanceCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      MasterUsername: Schema.optionalKey(Schema.String),
      Engine: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      LicenseModel: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionGroupName: Schema.optionalKey(Schema.String),
      TdeCredentialArn: Schema.optionalKey(Schema.String),
      Encrypted: Schema.optionalKey(Schema.Boolean),
      StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
      StorageType: Schema.optionalKey(Schema.String),
      KmsKeyId: Schema.optionalKey(Schema.String),
      Timezone: Schema.optionalKey(Schema.String),
      IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
      DBInstanceAutomatedBackupsReplications: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBInstanceAutomatedBackupsReplication),
          "DBInstanceAutomatedBackupsReplication",
          true,
        ),
      ),
      BackupTarget: Schema.optionalKey(Schema.String),
      MultiTenant: Schema.optionalKey(Schema.Boolean),
      AwsBackupRecoveryPointArn: Schema.optionalKey(Schema.String),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      AdditionalStorageVolumes: Schema.optionalKey(
        awsXmlList(Schema.Array(AdditionalStorageVolume), "member", true),
      ),
    }).annotate({ identifier: "DBInstanceAutomatedBackup" }),
  ),
);

export type DBInstanceAutomatedBackup = typeof DBInstanceAutomatedBackup.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ParameterName: Schema.optionalKey(Schema.String),
      ParameterValue: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      Source: Schema.optionalKey(Schema.String),
      ApplyType: Schema.optionalKey(Schema.String),
      DataType: Schema.optionalKey(Schema.String),
      AllowedValues: Schema.optionalKey(Schema.String),
      IsModifiable: Schema.optionalKey(Schema.Boolean),
      MinimumEngineVersion: Schema.optionalKey(Schema.String),
      ApplyMethod: Schema.optionalKey(ApplyMethod),
      SupportedEngineModes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const DBClusterSnapshotAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
        DBClusterSnapshotAttributes: Schema.optionalKey(
          awsXmlList(
            Schema.Array(DBClusterSnapshotAttribute),
            "DBClusterSnapshotAttribute",
            true,
          ),
        ),
      }).annotate({ identifier: "DBClusterSnapshotAttributesResult" }),
    ),
  );

export type DBClusterSnapshotAttributesResult =
  typeof DBClusterSnapshotAttributesResult.Type;

export const DBProxyTargetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBProxyName: Schema.optionalKey(Schema.String),
      TargetGroupName: Schema.optionalKey(Schema.String),
      TargetGroupArn: Schema.optionalKey(Schema.String),
      IsDefault: Schema.optionalKey(Schema.Boolean),
      Status: Schema.optionalKey(Schema.String),
      ConnectionPoolConfig: Schema.optionalKey(ConnectionPoolConfigurationInfo),
      CreatedDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UpdatedDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DBProxyTargetGroup" }),
  ),
);

export type DBProxyTargetGroup = typeof DBProxyTargetGroup.Type;

export const DBSnapshotAttributesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
      DBSnapshotAttributes: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBSnapshotAttribute),
          "DBSnapshotAttribute",
          true,
        ),
      ),
    }).annotate({ identifier: "DBSnapshotAttributesResult" }),
  ),
);

export type DBSnapshotAttributesResult = typeof DBSnapshotAttributesResult.Type;

export const OrderableDBInstanceOption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Engine: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      DBInstanceClass: Schema.optionalKey(Schema.String),
      LicenseModel: Schema.optionalKey(Schema.String),
      AvailabilityZoneGroup: Schema.optionalKey(Schema.String),
      AvailabilityZones: Schema.optionalKey(
        awsXmlList(Schema.Array(AvailabilityZone), "AvailabilityZone", true),
      ),
      MultiAZCapable: Schema.optionalKey(Schema.Boolean),
      ReadReplicaCapable: Schema.optionalKey(Schema.Boolean),
      Vpc: Schema.optionalKey(Schema.Boolean),
      SupportsStorageEncryption: Schema.optionalKey(Schema.Boolean),
      StorageType: Schema.optionalKey(Schema.String),
      SupportsIops: Schema.optionalKey(Schema.Boolean),
      SupportsStorageThroughput: Schema.optionalKey(Schema.Boolean),
      SupportsEnhancedMonitoring: Schema.optionalKey(Schema.Boolean),
      SupportsIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
      SupportsPerformanceInsights: Schema.optionalKey(Schema.Boolean),
      MinStorageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxStorageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MinIopsPerDbInstance: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxIopsPerDbInstance: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MinIopsPerGib: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxIopsPerGib: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MinStorageThroughputPerDbInstance: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxStorageThroughputPerDbInstance: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MinStorageThroughputPerIops: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxStorageThroughputPerIops: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AvailableProcessorFeatures: Schema.optionalKey(
        awsXmlList(
          Schema.Array(AvailableProcessorFeature),
          "AvailableProcessorFeature",
          true,
        ),
      ),
      SupportedEngineModes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportsStorageAutoscaling: Schema.optionalKey(Schema.Boolean),
      SupportsKerberosAuthentication: Schema.optionalKey(Schema.Boolean),
      OutpostCapable: Schema.optionalKey(Schema.Boolean),
      SupportedActivityStreamModes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportsGlobalDatabases: Schema.optionalKey(Schema.Boolean),
      SupportedNetworkTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      SupportsClusters: Schema.optionalKey(Schema.Boolean),
      SupportsDedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      SupportsAdditionalStorageVolumes: Schema.optionalKey(Schema.Boolean),
      SupportsHttpEndpoint: Schema.optionalKey(Schema.Boolean),
      AvailableAdditionalStorageVolumesOptions: Schema.optionalKey(
        awsXmlList(
          Schema.Array(AvailableAdditionalStorageVolumesOption),
          "AvailableAdditionalStorageVolumesOption",
          true,
        ),
      ),
    }).annotate({ identifier: "OrderableDBInstanceOption" }),
  ),
);

export type OrderableDBInstanceOption = typeof OrderableDBInstanceOption.Type;

export const ReservedDBInstance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ReservedDBInstanceId: Schema.optionalKey(Schema.String),
      ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
      DBInstanceClass: Schema.optionalKey(Schema.String),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Duration: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      FixedPrice: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      UsagePrice: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      CurrencyCode: Schema.optionalKey(Schema.String),
      DBInstanceCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ProductDescription: Schema.optionalKey(Schema.String),
      OfferingType: Schema.optionalKey(Schema.String),
      MultiAZ: Schema.optionalKey(Schema.Boolean),
      State: Schema.optionalKey(Schema.String),
      RecurringCharges: Schema.optionalKey(
        awsXmlList(Schema.Array(RecurringCharge), "RecurringCharge", true),
      ),
      ReservedDBInstanceArn: Schema.optionalKey(Schema.String),
      LeaseId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ReservedDBInstance" }),
  ),
);

export type ReservedDBInstance = typeof ReservedDBInstance.Type;

export const ReservedDBInstancesOffering = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
        DBInstanceClass: Schema.optionalKey(Schema.String),
        Duration: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        FixedPrice: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        UsagePrice: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        CurrencyCode: Schema.optionalKey(Schema.String),
        ProductDescription: Schema.optionalKey(Schema.String),
        OfferingType: Schema.optionalKey(Schema.String),
        MultiAZ: Schema.optionalKey(Schema.Boolean),
        RecurringCharges: Schema.optionalKey(
          awsXmlList(Schema.Array(RecurringCharge), "RecurringCharge", true),
        ),
      }).annotate({ identifier: "ReservedDBInstancesOffering" }),
    ),
);

export type ReservedDBInstancesOffering =
  typeof ReservedDBInstancesOffering.Type;

export const OptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OptionName: Schema.String,
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OptionVersion: Schema.optionalKey(Schema.String),
    DBSecurityGroupMemberships: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "DBSecurityGroupName", true),
    ),
    VpcSecurityGroupMemberships: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
    ),
    OptionSettings: Schema.optionalKey(
      awsXmlList(Schema.Array(OptionSetting), "OptionSetting", true),
    ),
  }).annotate({ identifier: "OptionConfiguration" }),
);

export type OptionConfiguration = typeof OptionConfiguration.Type;

export const Option = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OptionName: Schema.optionalKey(Schema.String),
      OptionDescription: Schema.optionalKey(Schema.String),
      Persistent: Schema.optionalKey(Schema.Boolean),
      Permanent: Schema.optionalKey(Schema.Boolean),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionVersion: Schema.optionalKey(Schema.String),
      OptionSettings: Schema.optionalKey(
        awsXmlList(Schema.Array(OptionSetting), "OptionSetting", true),
      ),
      DBSecurityGroupMemberships: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBSecurityGroupMembership),
          "DBSecurityGroup",
          true,
        ),
      ),
      VpcSecurityGroupMemberships: Schema.optionalKey(
        awsXmlList(
          Schema.Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
    }).annotate({ identifier: "Option" }),
  ),
);

export type Option = typeof Option.Type;

export const PendingModifiedValues = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBInstanceClass: Schema.optionalKey(Schema.String),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MasterUserPassword: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MultiAZ: Schema.optionalKey(Schema.Boolean),
      EngineVersion: Schema.optionalKey(Schema.String),
      LicenseModel: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      StorageType: Schema.optionalKey(Schema.String),
      CACertificateIdentifier: Schema.optionalKey(Schema.String),
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      PendingCloudwatchLogsExports: Schema.optionalKey(
        PendingCloudwatchLogsExports,
      ),
      ProcessorFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      AutomationMode: Schema.optionalKey(AutomationMode),
      ResumeFullAutomationModeTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      MultiTenant: Schema.optionalKey(Schema.Boolean),
      IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
      DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      Engine: Schema.optionalKey(Schema.String),
      AdditionalStorageVolumes: Schema.optionalKey(
        awsXmlList(Schema.Array(AdditionalStorageVolume), "member", true),
      ),
      DBCapacityReservationIdentifier: Schema.optionalKey(
        DBCapacityReservationIdentifier,
      ),
    }).annotate({ identifier: "PendingModifiedValues" }),
  ),
);

export type PendingModifiedValues = typeof PendingModifiedValues.Type;

export const LimitlessDatabase = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(LimitlessDatabaseStatus),
      MinRequiredACU: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "LimitlessDatabase" }),
  ),
);

export type LimitlessDatabase = typeof LimitlessDatabase.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SubnetIdentifier: Schema.optionalKey(Schema.String),
      SubnetAvailabilityZone: Schema.optionalKey(AvailabilityZone),
      SubnetOutpost: Schema.optionalKey(Outpost),
      SubnetStatus: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Subnet" }),
  ),
);

export type Subnet = typeof Subnet.Type;

export const GlobalClusterMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBClusterArn: Schema.optionalKey(Schema.String),
      Readers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      IsWriter: Schema.optionalKey(Schema.Boolean),
      GlobalWriteForwardingStatus: Schema.optionalKey(WriteForwardingStatus),
      SynchronizationStatus: Schema.optionalKey(
        GlobalClusterMemberSynchronizationStatus,
      ),
    }).annotate({ identifier: "GlobalClusterMember" }),
  ),
);

export type GlobalClusterMember = typeof GlobalClusterMember.Type;

export const FailoverState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(FailoverStatus),
      FromDbClusterArn: Schema.optionalKey(Schema.String),
      ToDbClusterArn: Schema.optionalKey(Schema.String),
      IsDataLossAllowed: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "FailoverState" }),
  ),
);

export type FailoverState = typeof FailoverState.Type;

export const SupportedEngineLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LifecycleSupportName: LifecycleSupportName,
    LifecycleSupportStartDate: Schema.String.annotate({ format: "date-time" }),
    LifecycleSupportEndDate: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SupportedEngineLifecycle" }),
);

export type SupportedEngineLifecycle = typeof SupportedEngineLifecycle.Type;

export const TargetHealth = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      State: Schema.optionalKey(TargetState),
      Reason: Schema.optionalKey(TargetHealthReason),
      Description: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "TargetHealth" }),
  ),
);

export type TargetHealth = typeof TargetHealth.Type;

export const OptionGroupOptionSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SettingName: Schema.optionalKey(Schema.String),
      SettingDescription: Schema.optionalKey(Schema.String),
      DefaultValue: Schema.optionalKey(Schema.String),
      ApplyType: Schema.optionalKey(Schema.String),
      AllowedValues: Schema.optionalKey(Schema.String),
      IsModifiable: Schema.optionalKey(Schema.Boolean),
      IsRequired: Schema.optionalKey(Schema.Boolean),
      MinimumEngineVersionPerAllowedValue: Schema.optionalKey(
        awsXmlList(
          Schema.Array(MinimumEngineVersionPerAllowedValue),
          "MinimumEngineVersionPerAllowedValue",
          true,
        ),
      ),
    }).annotate({ identifier: "OptionGroupOptionSetting" }),
  ),
);

export type OptionGroupOptionSetting = typeof OptionGroupOptionSetting.Type;

export const ValidStorageOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StorageType: Schema.optionalKey(Schema.String),
      StorageSize: Schema.optionalKey(
        awsXmlList(Schema.Array(Range), "Range", true),
      ),
      ProvisionedIops: Schema.optionalKey(
        awsXmlList(Schema.Array(Range), "Range", true),
      ),
      IopsToStorageRatio: Schema.optionalKey(
        awsXmlList(Schema.Array(DoubleRange), "DoubleRange", true),
      ),
      ProvisionedStorageThroughput: Schema.optionalKey(
        awsXmlList(Schema.Array(Range), "Range", true),
      ),
      StorageThroughputToIopsRatio: Schema.optionalKey(
        awsXmlList(Schema.Array(DoubleRange), "DoubleRange", true),
      ),
      SupportsStorageAutoscaling: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "ValidStorageOptions" }),
  ),
);

export type ValidStorageOptions = typeof ValidStorageOptions.Type;

export const ReferenceDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ScalarReferenceDetails: Schema.optionalKey(ScalarReferenceDetails),
    }).annotate({ identifier: "ReferenceDetails" }),
  ),
);

export type ReferenceDetails = typeof ReferenceDetails.Type;

export const PerformanceInsightsMetricQuery = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        GroupBy: Schema.optionalKey(PerformanceInsightsMetricDimensionGroup),
        Metric: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PerformanceInsightsMetricQuery" }),
    ),
);

export type PerformanceInsightsMetricQuery =
  typeof PerformanceInsightsMetricQuery.Type;

export const CreateDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBName: Schema.optionalKey(Schema.String),
    DBInstanceIdentifier: Schema.String,
    AllocatedStorage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DBInstanceClass: Schema.String,
    Engine: Schema.String,
    MasterUsername: Schema.optionalKey(Schema.String),
    MasterUserPassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    DBSecurityGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "DBSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
    ),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    DBSubnetGroupName: Schema.optionalKey(Schema.String),
    PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
    DBParameterGroupName: Schema.optionalKey(Schema.String),
    BackupRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MultiAZ: Schema.optionalKey(Schema.Boolean),
    EngineVersion: Schema.optionalKey(Schema.String),
    AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
    LicenseModel: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StorageThroughput: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OptionGroupName: Schema.optionalKey(Schema.String),
    CharacterSetName: Schema.optionalKey(Schema.String),
    NcharCharacterSetName: Schema.optionalKey(Schema.String),
    PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    DBClusterIdentifier: Schema.optionalKey(Schema.String),
    StorageType: Schema.optionalKey(Schema.String),
    TdeCredentialArn: Schema.optionalKey(Schema.String),
    TdeCredentialPassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    StorageEncrypted: Schema.optionalKey(Schema.Boolean),
    KmsKeyId: Schema.optionalKey(Schema.String),
    Domain: Schema.optionalKey(Schema.String),
    DomainFqdn: Schema.optionalKey(Schema.String),
    DomainOu: Schema.optionalKey(Schema.String),
    DomainAuthSecretArn: Schema.optionalKey(Schema.String),
    DomainDnsIps: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
    MonitoringInterval: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MonitoringRoleArn: Schema.optionalKey(Schema.String),
    DomainIAMRoleName: Schema.optionalKey(Schema.String),
    PromotionTier: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Timezone: Schema.optionalKey(Schema.String),
    EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
    DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
    EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
    PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
    PerformanceInsightsRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EnableCloudwatchLogsExports: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    ProcessorFeatures: Schema.optionalKey(
      awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
    ),
    DeletionProtection: Schema.optionalKey(Schema.Boolean),
    MaxAllocatedStorage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
    NetworkType: Schema.optionalKey(Schema.String),
    BackupTarget: Schema.optionalKey(Schema.String),
    CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
    DBSystemId: Schema.optionalKey(Schema.String),
    CACertificateIdentifier: Schema.optionalKey(Schema.String),
    ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
    MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
    MultiTenant: Schema.optionalKey(Schema.Boolean),
    DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
    EngineLifecycleSupport: Schema.optionalKey(Schema.String),
    AdditionalStorageVolumes: Schema.optionalKey(
      awsXmlList(Schema.Array(AdditionalStorageVolume), "member", true),
    ),
    TagSpecifications: Schema.optionalKey(
      awsXmlList(Schema.Array(TagSpecification), "item", true),
    ),
    DBCapacityReservationIdentifier: Schema.optionalKey(
      DBCapacityReservationIdentifier,
    ),
    MasterUserAuthenticationType: Schema.optionalKey(
      MasterUserAuthenticationType,
    ),
  }),
);

export type CreateDBInstanceMessage = typeof CreateDBInstanceMessage.Type;

export const CreateDBInstanceReadReplicaMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBInstanceIdentifier: Schema.String,
      SourceDBInstanceIdentifier: Schema.optionalKey(Schema.String),
      DBInstanceClass: Schema.optionalKey(Schema.String),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MultiAZ: Schema.optionalKey(Schema.Boolean),
      AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionGroupName: Schema.optionalKey(Schema.String),
      DBParameterGroupName: Schema.optionalKey(Schema.String),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
      ),
      StorageType: Schema.optionalKey(Schema.String),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      MonitoringInterval: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MonitoringRoleArn: Schema.optionalKey(Schema.String),
      KmsKeyId: Schema.optionalKey(Schema.String),
      PreSignedUrl: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
      DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
      EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
      PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
      PerformanceInsightsRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnableCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ProcessorFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      Domain: Schema.optionalKey(Schema.String),
      DomainIAMRoleName: Schema.optionalKey(Schema.String),
      DomainFqdn: Schema.optionalKey(Schema.String),
      DomainOu: Schema.optionalKey(Schema.String),
      DomainAuthSecretArn: Schema.optionalKey(Schema.String),
      DomainDnsIps: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ReplicaMode: Schema.optionalKey(ReplicaMode),
      EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
      NetworkType: Schema.optionalKey(Schema.String),
      MaxAllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      BackupTarget: Schema.optionalKey(Schema.String),
      CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      SourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
      DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      UpgradeStorageConfig: Schema.optionalKey(Schema.Boolean),
      CACertificateIdentifier: Schema.optionalKey(Schema.String),
      AdditionalStorageVolumes: Schema.optionalKey(
        awsXmlList(Schema.Array(AdditionalStorageVolume), "member", true),
      ),
      TagSpecifications: Schema.optionalKey(
        awsXmlList(Schema.Array(TagSpecification), "item", true),
      ),
      DBCapacityReservationIdentifier: Schema.optionalKey(
        DBCapacityReservationIdentifier,
      ),
    }),
  );

export type CreateDBInstanceReadReplicaMessage =
  typeof CreateDBInstanceReadReplicaMessage.Type;

export const ModifyDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBInstanceIdentifier: Schema.String,
    AllocatedStorage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DBInstanceClass: Schema.optionalKey(Schema.String),
    DBSubnetGroupName: Schema.optionalKey(Schema.String),
    DBSecurityGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "DBSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
    ),
    ApplyImmediately: Schema.optionalKey(Schema.Boolean),
    MasterUserPassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    DBParameterGroupName: Schema.optionalKey(Schema.String),
    BackupRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
    MultiAZ: Schema.optionalKey(Schema.Boolean),
    EngineVersion: Schema.optionalKey(Schema.String),
    AllowMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
    AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
    LicenseModel: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StorageThroughput: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OptionGroupName: Schema.optionalKey(Schema.String),
    NewDBInstanceIdentifier: Schema.optionalKey(Schema.String),
    StorageType: Schema.optionalKey(Schema.String),
    TdeCredentialArn: Schema.optionalKey(Schema.String),
    TdeCredentialPassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    CACertificateIdentifier: Schema.optionalKey(Schema.String),
    Domain: Schema.optionalKey(Schema.String),
    DomainFqdn: Schema.optionalKey(Schema.String),
    DomainOu: Schema.optionalKey(Schema.String),
    DomainAuthSecretArn: Schema.optionalKey(Schema.String),
    DomainDnsIps: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    DisableDomain: Schema.optionalKey(Schema.Boolean),
    CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
    MonitoringInterval: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DBPortNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
    MonitoringRoleArn: Schema.optionalKey(Schema.String),
    DomainIAMRoleName: Schema.optionalKey(Schema.String),
    PromotionTier: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
    DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
    EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
    PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
    PerformanceInsightsRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CloudwatchLogsExportConfiguration: Schema.optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    ProcessorFeatures: Schema.optionalKey(
      awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
    ),
    UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
    DeletionProtection: Schema.optionalKey(Schema.Boolean),
    MaxAllocatedStorage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CertificateRotationRestart: Schema.optionalKey(Schema.Boolean),
    ReplicaMode: Schema.optionalKey(ReplicaMode),
    AutomationMode: Schema.optionalKey(AutomationMode),
    ResumeFullAutomationModeMinutes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
    NetworkType: Schema.optionalKey(Schema.String),
    AwsBackupRecoveryPointArn: Schema.optionalKey(AwsBackupRecoveryPointArn),
    ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
    RotateMasterUserPassword: Schema.optionalKey(Schema.Boolean),
    MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
    MultiTenant: Schema.optionalKey(Schema.Boolean),
    DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
    Engine: Schema.optionalKey(Schema.String),
    AdditionalStorageVolumes: Schema.optionalKey(
      awsXmlList(Schema.Array(ModifyAdditionalStorageVolume), "member", true),
    ),
    DBCapacityReservationIdentifier: Schema.optionalKey(
      DBCapacityReservationIdentifier,
    ),
    TagSpecifications: Schema.optionalKey(
      awsXmlList(Schema.Array(TagSpecification), "item", true),
    ),
    MasterUserAuthenticationType: Schema.optionalKey(
      MasterUserAuthenticationType,
    ),
    EngineLifecycleSupport: Schema.optionalKey(Schema.String),
  }),
);

export type ModifyDBInstanceMessage = typeof ModifyDBInstanceMessage.Type;

export const PromoteReadReplicaMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBInstanceIdentifier: Schema.String,
    BackupRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(
      awsXmlList(Schema.Array(TagSpecification), "item", true),
    ),
  }),
);

export type PromoteReadReplicaMessage = typeof PromoteReadReplicaMessage.Type;

export const RestoreDBClusterFromS3Message = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AvailabilityZones: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
      ),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      CharacterSetName: Schema.optionalKey(Schema.String),
      DatabaseName: Schema.optionalKey(Schema.String),
      DBClusterIdentifier: Schema.String,
      DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
      ),
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      Engine: Schema.String,
      EngineVersion: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MasterUsername: Schema.String,
      MasterUserPassword: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      OptionGroupName: Schema.optionalKey(Schema.String),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      StorageEncrypted: Schema.optionalKey(Schema.Boolean),
      KmsKeyId: Schema.optionalKey(Schema.String),
      EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
      SourceEngine: Schema.String,
      SourceEngineVersion: Schema.String,
      S3BucketName: Schema.String,
      S3Prefix: Schema.optionalKey(Schema.String),
      S3IngestionRoleArn: Schema.String,
      BacktrackWindow: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnableCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      Domain: Schema.optionalKey(Schema.String),
      DomainIAMRoleName: Schema.optionalKey(Schema.String),
      StorageType: Schema.optionalKey(Schema.String),
      NetworkType: Schema.optionalKey(Schema.String),
      ServerlessV2ScalingConfiguration: Schema.optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
      MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(
        awsXmlList(Schema.Array(TagSpecification), "item", true),
      ),
      AssociatedRoles: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBClusterAssociatedRole).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(15).annotate({
              expected: "a value with a length of at most 15",
            }),
          ),
          "DBClusterAssociatedRole",
          true,
        ),
      ),
    }),
);

export type RestoreDBClusterFromS3Message =
  typeof RestoreDBClusterFromS3Message.Type;

export const RestoreDBInstanceFromDBSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBInstanceIdentifier: Schema.String,
      DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
      DBInstanceClass: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      MultiAZ: Schema.optionalKey(Schema.Boolean),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
      LicenseModel: Schema.optionalKey(Schema.String),
      DBName: Schema.optionalKey(Schema.String),
      Engine: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionGroupName: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      StorageType: Schema.optionalKey(Schema.String),
      TdeCredentialArn: Schema.optionalKey(Schema.String),
      TdeCredentialPassword: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
      ),
      Domain: Schema.optionalKey(Schema.String),
      DomainFqdn: Schema.optionalKey(Schema.String),
      DomainOu: Schema.optionalKey(Schema.String),
      DomainAuthSecretArn: Schema.optionalKey(Schema.String),
      DomainDnsIps: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      DomainIAMRoleName: Schema.optionalKey(Schema.String),
      EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
      EnableCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ProcessorFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
      DBParameterGroupName: Schema.optionalKey(Schema.String),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
      NetworkType: Schema.optionalKey(Schema.String),
      BackupTarget: Schema.optionalKey(Schema.String),
      CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      DBCapacityReservationIdentifier: Schema.optionalKey(
        DBCapacityReservationIdentifier,
      ),
      DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      CACertificateIdentifier: Schema.optionalKey(Schema.String),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      AdditionalStorageVolumes: Schema.optionalKey(
        awsXmlList(Schema.Array(AdditionalStorageVolume), "member", true),
      ),
      TagSpecifications: Schema.optionalKey(
        awsXmlList(Schema.Array(TagSpecification), "item", true),
      ),
      ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
      MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
    }),
  );

export type RestoreDBInstanceFromDBSnapshotMessage =
  typeof RestoreDBInstanceFromDBSnapshotMessage.Type;

export const RestoreDBInstanceFromS3Message = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBName: Schema.optionalKey(Schema.String),
      DBInstanceIdentifier: Schema.String,
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBInstanceClass: Schema.String,
      Engine: Schema.String,
      MasterUsername: Schema.optionalKey(Schema.String),
      MasterUserPassword: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      DBSecurityGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "DBSecurityGroupName", true),
      ),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
      ),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
      DBParameterGroupName: Schema.optionalKey(Schema.String),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MultiAZ: Schema.optionalKey(Schema.Boolean),
      EngineVersion: Schema.optionalKey(Schema.String),
      AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
      LicenseModel: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionGroupName: Schema.optionalKey(Schema.String),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      StorageType: Schema.optionalKey(Schema.String),
      StorageEncrypted: Schema.optionalKey(Schema.Boolean),
      KmsKeyId: Schema.optionalKey(Schema.String),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      MonitoringInterval: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MonitoringRoleArn: Schema.optionalKey(Schema.String),
      EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
      SourceEngine: Schema.String,
      SourceEngineVersion: Schema.String,
      S3BucketName: Schema.String,
      S3Prefix: Schema.optionalKey(Schema.String),
      S3IngestionRoleArn: Schema.String,
      DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
      EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
      PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
      PerformanceInsightsRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnableCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ProcessorFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      MaxAllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      NetworkType: Schema.optionalKey(Schema.String),
      ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
      MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
      DBCapacityReservationIdentifier: Schema.optionalKey(
        DBCapacityReservationIdentifier,
      ),
      DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      CACertificateIdentifier: Schema.optionalKey(Schema.String),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      AdditionalStorageVolumes: Schema.optionalKey(
        awsXmlList(Schema.Array(AdditionalStorageVolume), "member", true),
      ),
      TagSpecifications: Schema.optionalKey(
        awsXmlList(Schema.Array(TagSpecification), "item", true),
      ),
    }),
);

export type RestoreDBInstanceFromS3Message =
  typeof RestoreDBInstanceFromS3Message.Type;

export const RestoreDBInstanceToPointInTimeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceDBInstanceIdentifier: Schema.optionalKey(Schema.String),
      TargetDBInstanceIdentifier: Schema.String,
      RestoreTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UseLatestRestorableTime: Schema.optionalKey(Schema.Boolean),
      DBInstanceClass: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      MultiAZ: Schema.optionalKey(Schema.Boolean),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
      LicenseModel: Schema.optionalKey(Schema.String),
      DBName: Schema.optionalKey(Schema.String),
      Engine: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionGroupName: Schema.optionalKey(Schema.String),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      StorageType: Schema.optionalKey(Schema.String),
      TdeCredentialArn: Schema.optionalKey(Schema.String),
      TdeCredentialPassword: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
      ),
      Domain: Schema.optionalKey(Schema.String),
      DomainIAMRoleName: Schema.optionalKey(Schema.String),
      DomainFqdn: Schema.optionalKey(Schema.String),
      DomainOu: Schema.optionalKey(Schema.String),
      DomainAuthSecretArn: Schema.optionalKey(Schema.String),
      DomainDnsIps: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
      EnableCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ProcessorFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
      DBParameterGroupName: Schema.optionalKey(Schema.String),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      SourceDbiResourceId: Schema.optionalKey(Schema.String),
      MaxAllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
      NetworkType: Schema.optionalKey(Schema.String),
      SourceDBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
      BackupTarget: Schema.optionalKey(Schema.String),
      CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      DBCapacityReservationIdentifier: Schema.optionalKey(
        DBCapacityReservationIdentifier,
      ),
      DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      CACertificateIdentifier: Schema.optionalKey(Schema.String),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      AdditionalStorageVolumes: Schema.optionalKey(
        awsXmlList(Schema.Array(AdditionalStorageVolume), "member", true),
      ),
      TagSpecifications: Schema.optionalKey(
        awsXmlList(Schema.Array(TagSpecification), "item", true),
      ),
      ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
      MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
    }),
  );

export type RestoreDBInstanceToPointInTimeMessage =
  typeof RestoreDBInstanceToPointInTimeMessage.Type;

export const DBSnapshotTenantDatabasesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Schema.String),
        DBSnapshotTenantDatabases: Schema.optionalKey(
          awsXmlList(
            Schema.Array(DBSnapshotTenantDatabase),
            "DBSnapshotTenantDatabase",
            true,
          ),
        ),
      }),
    ),
  );

export type DBSnapshotTenantDatabasesMessage =
  typeof DBSnapshotTenantDatabasesMessage.Type;

export const ExportTasksMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      ExportTasks: Schema.optionalKey(
        awsXmlList(Schema.Array(ExportTask), "ExportTask", true),
      ),
    }),
  ),
);

export type ExportTasksMessage = typeof ExportTasksMessage.Type;

export const BlueGreenDeployment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      BlueGreenDeploymentIdentifier: Schema.optionalKey(
        BlueGreenDeploymentIdentifier,
      ),
      BlueGreenDeploymentName: Schema.optionalKey(BlueGreenDeploymentName),
      Source: Schema.optionalKey(DatabaseArn),
      Target: Schema.optionalKey(DatabaseArn),
      SwitchoverDetails: Schema.optionalKey(
        awsXmlList(Schema.Array(SwitchoverDetail), "member", true),
      ),
      Tasks: Schema.optionalKey(
        awsXmlList(Schema.Array(BlueGreenDeploymentTask), "member", true),
      ),
      Status: Schema.optionalKey(Schema.String),
      StatusDetails: Schema.optionalKey(Schema.String),
      CreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      DeleteTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }).annotate({ identifier: "BlueGreenDeployment" }),
  ),
);

export type BlueGreenDeployment = typeof BlueGreenDeployment.Type;

export const DBEngineVersionMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBEngineVersions: Schema.optionalKey(
        awsXmlList(Schema.Array(DBEngineVersion), "DBEngineVersion", true),
      ),
    }),
  ),
);

export type DBEngineVersionMessage = typeof DBEngineVersionMessage.Type;

export const ServerlessV2PlatformVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Schema.String),
        ServerlessV2PlatformVersions: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ServerlessV2PlatformVersionInfo),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type ServerlessV2PlatformVersionsMessage =
  typeof ServerlessV2PlatformVersionsMessage.Type;

export const CreateDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityZones: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
    ),
    BackupRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CharacterSetName: Schema.optionalKey(Schema.String),
    DatabaseName: Schema.optionalKey(Schema.String),
    DBClusterIdentifier: Schema.String,
    DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
    VpcSecurityGroupIds: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
    ),
    DBSubnetGroupName: Schema.optionalKey(Schema.String),
    Engine: Schema.String,
    EngineVersion: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MasterUsername: Schema.optionalKey(Schema.String),
    MasterUserPassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    OptionGroupName: Schema.optionalKey(Schema.String),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
    ReplicationSourceIdentifier: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    StorageEncrypted: Schema.optionalKey(Schema.Boolean),
    KmsKeyId: Schema.optionalKey(Schema.String),
    PreSignedUrl: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
    BacktrackWindow: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EnableCloudwatchLogsExports: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    EngineMode: Schema.optionalKey(Schema.String),
    ScalingConfiguration: Schema.optionalKey(ScalingConfiguration),
    RdsCustomClusterConfiguration: Schema.optionalKey(
      RdsCustomClusterConfiguration,
    ),
    DBClusterInstanceClass: Schema.optionalKey(Schema.String),
    AllocatedStorage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StorageType: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
    AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
    DeletionProtection: Schema.optionalKey(Schema.Boolean),
    GlobalClusterIdentifier: Schema.optionalKey(GlobalClusterIdentifier),
    EnableHttpEndpoint: Schema.optionalKey(Schema.Boolean),
    CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
    Domain: Schema.optionalKey(Schema.String),
    DomainIAMRoleName: Schema.optionalKey(Schema.String),
    EnableGlobalWriteForwarding: Schema.optionalKey(Schema.Boolean),
    NetworkType: Schema.optionalKey(Schema.String),
    ServerlessV2ScalingConfiguration: Schema.optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    MonitoringInterval: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MonitoringRoleArn: Schema.optionalKey(Schema.String),
    DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
    EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
    PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
    PerformanceInsightsRetentionPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EnableLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
    ClusterScalabilityType: Schema.optionalKey(ClusterScalabilityType),
    DBSystemId: Schema.optionalKey(Schema.String),
    ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
    EnableLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
    MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
    CACertificateIdentifier: Schema.optionalKey(Schema.String),
    EngineLifecycleSupport: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(
      awsXmlList(Schema.Array(TagSpecification), "item", true),
    ),
    MasterUserAuthenticationType: Schema.optionalKey(
      MasterUserAuthenticationType,
    ),
    WithExpressConfiguration: Schema.optionalKey(Schema.Boolean),
    AssociatedRoles: Schema.optionalKey(
      awsXmlList(
        Schema.Array(DBClusterAssociatedRole).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(15).annotate({
            expected: "a value with a length of at most 15",
          }),
        ),
        "DBClusterAssociatedRole",
        true,
      ),
    ),
  }),
);

export type CreateDBClusterMessage = typeof CreateDBClusterMessage.Type;

export const RestoreDBClusterFromSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AvailabilityZones: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
      ),
      DBClusterIdentifier: Schema.String,
      SnapshotIdentifier: Schema.String,
      Engine: Schema.String,
      EngineVersion: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      DatabaseName: Schema.optionalKey(Schema.String),
      OptionGroupName: Schema.optionalKey(Schema.String),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      KmsKeyId: Schema.optionalKey(Schema.String),
      EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
      BacktrackWindow: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnableCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      EngineMode: Schema.optionalKey(Schema.String),
      ScalingConfiguration: Schema.optionalKey(ScalingConfiguration),
      DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      Domain: Schema.optionalKey(Schema.String),
      DomainIAMRoleName: Schema.optionalKey(Schema.String),
      DBClusterInstanceClass: Schema.optionalKey(Schema.String),
      StorageType: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      NetworkType: Schema.optionalKey(Schema.String),
      ServerlessV2ScalingConfiguration: Schema.optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      RdsCustomClusterConfiguration: Schema.optionalKey(
        RdsCustomClusterConfiguration,
      ),
      MonitoringInterval: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MonitoringRoleArn: Schema.optionalKey(Schema.String),
      EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
      PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
      PerformanceInsightsRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(
        awsXmlList(Schema.Array(TagSpecification), "item", true),
      ),
      EnableVPCNetworking: Schema.optionalKey(Schema.Boolean),
      EnableInternetAccessGateway: Schema.optionalKey(Schema.Boolean),
      AssociatedRoles: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBClusterAssociatedRole).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(15).annotate({
              expected: "a value with a length of at most 15",
            }),
          ),
          "DBClusterAssociatedRole",
          true,
        ),
      ),
    }),
  );

export type RestoreDBClusterFromSnapshotMessage =
  typeof RestoreDBClusterFromSnapshotMessage.Type;

export const RestoreDBClusterToPointInTimeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterIdentifier: Schema.String,
      RestoreType: Schema.optionalKey(Schema.String),
      SourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
      RestoreToTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UseLatestRestorableTime: Schema.optionalKey(Schema.Boolean),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      OptionGroupName: Schema.optionalKey(Schema.String),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      KmsKeyId: Schema.optionalKey(Schema.String),
      EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
      BacktrackWindow: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnableCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      Domain: Schema.optionalKey(Schema.String),
      DomainIAMRoleName: Schema.optionalKey(Schema.String),
      DBClusterInstanceClass: Schema.optionalKey(Schema.String),
      StorageType: Schema.optionalKey(Schema.String),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      NetworkType: Schema.optionalKey(Schema.String),
      SourceDbClusterResourceId: Schema.optionalKey(Schema.String),
      ServerlessV2ScalingConfiguration: Schema.optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      ScalingConfiguration: Schema.optionalKey(ScalingConfiguration),
      EngineMode: Schema.optionalKey(Schema.String),
      RdsCustomClusterConfiguration: Schema.optionalKey(
        RdsCustomClusterConfiguration,
      ),
      MonitoringInterval: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MonitoringRoleArn: Schema.optionalKey(Schema.String),
      EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
      PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
      PerformanceInsightsRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(
        awsXmlList(Schema.Array(TagSpecification), "item", true),
      ),
      EnableVPCNetworking: Schema.optionalKey(Schema.Boolean),
      EnableInternetAccessGateway: Schema.optionalKey(Schema.Boolean),
      AssociatedRoles: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBClusterAssociatedRole).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(15).annotate({
              expected: "a value with a length of at most 15",
            }),
          ),
          "DBClusterAssociatedRole",
          true,
        ),
      ),
    }),
  );

export type RestoreDBClusterToPointInTimeMessage =
  typeof RestoreDBClusterToPointInTimeMessage.Type;

export const ClusterPendingModifiedValues = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        PendingCloudwatchLogsExports: Schema.optionalKey(
          PendingCloudwatchLogsExports,
        ),
        DBClusterIdentifier: Schema.optionalKey(Schema.String),
        MasterUserPassword: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
        EngineVersion: Schema.optionalKey(Schema.String),
        BackupRetentionPeriod: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        StorageType: Schema.optionalKey(Schema.String),
        AllocatedStorage: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        RdsCustomClusterConfiguration: Schema.optionalKey(
          RdsCustomClusterConfiguration,
        ),
        Iops: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        CertificateDetails: Schema.optionalKey(CertificateDetails),
      }).annotate({ identifier: "ClusterPendingModifiedValues" }),
    ),
);

export type ClusterPendingModifiedValues =
  typeof ClusterPendingModifiedValues.Type;

export const DescribeDBShardGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBShardGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(DBShardGroup), "DBShardGroup", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeDBShardGroupsResponse =
  typeof DescribeDBShardGroupsResponse.Type;

export const DescribeIntegrationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Marker),
        Integrations: Schema.optionalKey(
          awsXmlList(Schema.Array(Integration), "Integration", true),
        ),
      }),
    ),
);

export type DescribeIntegrationsResponse =
  typeof DescribeIntegrationsResponse.Type;

export const EventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      Events: Schema.optionalKey(
        awsXmlList(Schema.Array(Event), "Event", true),
      ),
    }),
  ),
);

export type EventsMessage = typeof EventsMessage.Type;

export const ApplyPendingMaintenanceActionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ResourcePendingMaintenanceActions: Schema.optionalKey(
          ResourcePendingMaintenanceActions,
        ),
      }),
    ),
  );

export type ApplyPendingMaintenanceActionResult =
  typeof ApplyPendingMaintenanceActionResult.Type;

export const PendingMaintenanceActionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        PendingMaintenanceActions: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ResourcePendingMaintenanceActions),
            "ResourcePendingMaintenanceActions",
            true,
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type PendingMaintenanceActionsMessage =
  typeof PendingMaintenanceActionsMessage.Type;

export const AuthorizeDBSecurityGroupIngressResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBSecurityGroup: Schema.optionalKey(DBSecurityGroup),
      }),
    ),
  );

export type AuthorizeDBSecurityGroupIngressResult =
  typeof AuthorizeDBSecurityGroupIngressResult.Type;

export const CreateDBSecurityGroupResult =
  AuthorizeDBSecurityGroupIngressResult;

export type CreateDBSecurityGroupResult =
  typeof CreateDBSecurityGroupResult.Type;

export const DBSecurityGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBSecurityGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(DBSecurityGroup), "DBSecurityGroup", true),
      ),
    }),
  ),
);

export type DBSecurityGroupMessage = typeof DBSecurityGroupMessage.Type;

export const RevokeDBSecurityGroupIngressResult =
  AuthorizeDBSecurityGroupIngressResult;

export type RevokeDBSecurityGroupIngressResult =
  typeof RevokeDBSecurityGroupIngressResult.Type;

export const CancelDBCapacityReservationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBCapacityReservation: Schema.optionalKey(DBCapacityReservation),
      }),
    ),
  );

export type CancelDBCapacityReservationResponse =
  typeof CancelDBCapacityReservationResponse.Type;

export const CreateDBCapacityReservationResponse =
  CancelDBCapacityReservationResponse;

export type CreateDBCapacityReservationResponse =
  typeof CreateDBCapacityReservationResponse.Type;

export const DescribeDBCapacityReservationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBCapacityReservations: Schema.optionalKey(
          awsXmlList(Schema.Array(DBCapacityReservation), "member", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBCapacityReservationsResponse =
  typeof DescribeDBCapacityReservationsResponse.Type;

export const ModifyDBCapacityReservationResponse =
  CancelDBCapacityReservationResponse;

export type ModifyDBCapacityReservationResponse =
  typeof ModifyDBCapacityReservationResponse.Type;

export const CopyDBClusterSnapshotResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterSnapshot: Schema.optionalKey(DBClusterSnapshot),
      }),
    ),
);

export type CopyDBClusterSnapshotResult =
  typeof CopyDBClusterSnapshotResult.Type;

export const CreateDBClusterSnapshotResult = CopyDBClusterSnapshotResult;

export type CreateDBClusterSnapshotResult =
  typeof CreateDBClusterSnapshotResult.Type;

export const DeleteDBClusterSnapshotResult = CopyDBClusterSnapshotResult;

export type DeleteDBClusterSnapshotResult =
  typeof DeleteDBClusterSnapshotResult.Type;

export const DBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBClusterSnapshots: Schema.optionalKey(
        awsXmlList(Schema.Array(DBClusterSnapshot), "DBClusterSnapshot", true),
      ),
    }),
  ),
);

export type DBClusterSnapshotMessage = typeof DBClusterSnapshotMessage.Type;

export const CopyDBSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBSnapshot: Schema.optionalKey(DBSnapshot),
    }),
  ),
);

export type CopyDBSnapshotResult = typeof CopyDBSnapshotResult.Type;

export const CreateDBSnapshotResult = CopyDBSnapshotResult;

export type CreateDBSnapshotResult = typeof CreateDBSnapshotResult.Type;

export const DeleteDBSnapshotResult = CopyDBSnapshotResult;

export type DeleteDBSnapshotResult = typeof DeleteDBSnapshotResult.Type;

export const DBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBSnapshots: Schema.optionalKey(
        awsXmlList(Schema.Array(DBSnapshot), "DBSnapshot", true),
      ),
    }),
  ),
);

export type DBSnapshotMessage = typeof DBSnapshotMessage.Type;

export const ModifyDBSnapshotResult = CopyDBSnapshotResult;

export type ModifyDBSnapshotResult = typeof ModifyDBSnapshotResult.Type;

export const CreateBlueGreenDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BlueGreenDeploymentName: BlueGreenDeploymentName,
      Source: DatabaseArn,
      TargetEngineVersion: Schema.optionalKey(TargetEngineVersion),
      TargetDBParameterGroupName: Schema.optionalKey(
        TargetDBParameterGroupName,
      ),
      TargetDBClusterParameterGroupName: Schema.optionalKey(
        TargetDBClusterParameterGroupName,
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      TargetDBInstanceClass: Schema.optionalKey(TargetDBInstanceClass),
      UpgradeTargetStorageConfig: Schema.optionalKey(Schema.Boolean),
      TargetIops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TargetStorageType: Schema.optionalKey(Schema.String),
      TargetAllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TargetStorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TargetResourceConfigurations: Schema.optionalKey(
        awsXmlList(
          Schema.Array(TargetResourceConfiguration).check(
            Schema.isMaxLength(20).annotate({
              expected: "a value with a length of at most 20",
            }),
          ),
          "TargetResourceConfiguration",
          true,
        ),
      ),
    }),
  );

export type CreateBlueGreenDeploymentRequest =
  typeof CreateBlueGreenDeploymentRequest.Type;

export const CreateDBProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBProxyName: DBProxyName,
    EngineFamily: EngineFamily,
    DefaultAuthScheme: Schema.optionalKey(DefaultAuthScheme),
    Auth: Schema.optionalKey(
      awsXmlList(
        Schema.Array(UserAuthConfig).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
        "member",
        true,
      ),
    ),
    RoleArn: Arn,
    VpcSubnetIds: awsXmlList(Schema.Array(Schema.String), "member", true),
    VpcSecurityGroupIds: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    RequireTLS: Schema.optionalKey(Schema.Boolean),
    IdleClientTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DebugLogging: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
    TargetConnectionNetworkType: Schema.optionalKey(
      TargetConnectionNetworkType,
    ),
  }),
);

export type CreateDBProxyRequest = typeof CreateDBProxyRequest.Type;

export const ModifyDBProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DBProxyName: DBProxyName,
    NewDBProxyName: Schema.optionalKey(DBProxyName),
    DefaultAuthScheme: Schema.optionalKey(DefaultAuthScheme),
    Auth: Schema.optionalKey(
      awsXmlList(
        Schema.Array(UserAuthConfig).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
        "member",
        true,
      ),
    ),
    RequireTLS: Schema.optionalKey(Schema.Boolean),
    IdleClientTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DebugLogging: Schema.optionalKey(Schema.Boolean),
    RoleArn: Schema.optionalKey(Arn),
    SecurityGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }),
);

export type ModifyDBProxyRequest = typeof ModifyDBProxyRequest.Type;

export const DBProxy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBProxyName: Schema.optionalKey(Schema.String),
      DBProxyArn: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(DBProxyStatus),
      EngineFamily: Schema.optionalKey(Schema.String),
      VpcId: Schema.optionalKey(Schema.String),
      VpcSecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      VpcSubnetIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      DefaultAuthScheme: Schema.optionalKey(Schema.String),
      Auth: Schema.optionalKey(
        awsXmlList(Schema.Array(UserAuthConfigInfo), "member", true),
      ),
      RoleArn: Schema.optionalKey(Schema.String),
      Endpoint: Schema.optionalKey(Schema.String),
      RequireTLS: Schema.optionalKey(Schema.Boolean),
      IdleClientTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DebugLogging: Schema.optionalKey(Schema.Boolean),
      CreatedDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UpdatedDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
      TargetConnectionNetworkType: Schema.optionalKey(
        TargetConnectionNetworkType,
      ),
    }).annotate({ identifier: "DBProxy" }),
  ),
);

export type DBProxy = typeof DBProxy.Type;

export const CreateDBProxyEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBProxyEndpoint: Schema.optionalKey(DBProxyEndpoint),
      }),
    ),
);

export type CreateDBProxyEndpointResponse =
  typeof CreateDBProxyEndpointResponse.Type;

export const DeleteDBProxyEndpointResponse = CreateDBProxyEndpointResponse;

export type DeleteDBProxyEndpointResponse =
  typeof DeleteDBProxyEndpointResponse.Type;

export const DescribeDBProxyEndpointsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBProxyEndpoints: Schema.optionalKey(
          awsXmlList(Schema.Array(DBProxyEndpoint), "member", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBProxyEndpointsResponse =
  typeof DescribeDBProxyEndpointsResponse.Type;

export const ModifyDBProxyEndpointResponse = CreateDBProxyEndpointResponse;

export type ModifyDBProxyEndpointResponse =
  typeof ModifyDBProxyEndpointResponse.Type;

export const CreateTenantDatabaseResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TenantDatabase: Schema.optionalKey(TenantDatabase),
    }),
  ),
);

export type CreateTenantDatabaseResult = typeof CreateTenantDatabaseResult.Type;

export const DeleteTenantDatabaseResult = CreateTenantDatabaseResult;

export type DeleteTenantDatabaseResult = typeof DeleteTenantDatabaseResult.Type;

export const TenantDatabasesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      TenantDatabases: Schema.optionalKey(
        awsXmlList(Schema.Array(TenantDatabase), "TenantDatabase", true),
      ),
    }),
  ),
);

export type TenantDatabasesMessage = typeof TenantDatabasesMessage.Type;

export const ModifyTenantDatabaseResult = CreateTenantDatabaseResult;

export type ModifyTenantDatabaseResult = typeof ModifyTenantDatabaseResult.Type;

export const DeleteDBClusterAutomatedBackupResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterAutomatedBackup: Schema.optionalKey(DBClusterAutomatedBackup),
      }),
    ),
  );

export type DeleteDBClusterAutomatedBackupResult =
  typeof DeleteDBClusterAutomatedBackupResult.Type;

export const DBClusterAutomatedBackupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Schema.String),
        DBClusterAutomatedBackups: Schema.optionalKey(
          awsXmlList(
            Schema.Array(DBClusterAutomatedBackup),
            "DBClusterAutomatedBackup",
            true,
          ),
        ),
      }),
    ),
);

export type DBClusterAutomatedBackupMessage =
  typeof DBClusterAutomatedBackupMessage.Type;

export const DeleteDBInstanceAutomatedBackupResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBInstanceAutomatedBackup: Schema.optionalKey(
          DBInstanceAutomatedBackup,
        ),
      }),
    ),
  );

export type DeleteDBInstanceAutomatedBackupResult =
  typeof DeleteDBInstanceAutomatedBackupResult.Type;

export const DBInstanceAutomatedBackupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Schema.String),
        DBInstanceAutomatedBackups: Schema.optionalKey(
          awsXmlList(
            Schema.Array(DBInstanceAutomatedBackup),
            "DBInstanceAutomatedBackup",
            true,
          ),
        ),
      }),
    ),
  );

export type DBInstanceAutomatedBackupMessage =
  typeof DBInstanceAutomatedBackupMessage.Type;

export const StartDBInstanceAutomatedBackupsReplicationResult =
  DeleteDBInstanceAutomatedBackupResult;

export type StartDBInstanceAutomatedBackupsReplicationResult =
  typeof StartDBInstanceAutomatedBackupsReplicationResult.Type;

export const StopDBInstanceAutomatedBackupsReplicationResult =
  DeleteDBInstanceAutomatedBackupResult;

export type StopDBInstanceAutomatedBackupsReplicationResult =
  typeof StopDBInstanceAutomatedBackupsReplicationResult.Type;

export const DBClusterParameterGroupDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Parameters: Schema.optionalKey(
          awsXmlList(Schema.Array(Parameter), "Parameter", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DBClusterParameterGroupDetails =
  typeof DBClusterParameterGroupDetails.Type;

export const DBParameterGroupDetails = DBClusterParameterGroupDetails;

export type DBParameterGroupDetails = typeof DBParameterGroupDetails.Type;

export const ModifyDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterParameterGroupName: Schema.String,
      Parameters: awsXmlList(Schema.Array(Parameter), "Parameter", true),
    }),
  );

export type ModifyDBClusterParameterGroupMessage =
  typeof ModifyDBClusterParameterGroupMessage.Type;

export const ModifyDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBParameterGroupName: Schema.String,
      Parameters: awsXmlList(Schema.Array(Parameter), "Parameter", true),
    }),
);

export type ModifyDBParameterGroupMessage =
  typeof ModifyDBParameterGroupMessage.Type;

export const ResetDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DBClusterParameterGroupName: Schema.String,
      ResetAllParameters: Schema.optionalKey(Schema.Boolean),
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(Parameter), "Parameter", true),
      ),
    }),
  );

export type ResetDBClusterParameterGroupMessage =
  typeof ResetDBClusterParameterGroupMessage.Type;

export const ResetDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DBParameterGroupName: Schema.String,
      ResetAllParameters: Schema.optionalKey(Schema.Boolean),
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(Parameter), "Parameter", true),
      ),
    }),
);

export type ResetDBParameterGroupMessage =
  typeof ResetDBParameterGroupMessage.Type;

export const EngineDefaults = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBParameterGroupFamily: Schema.optionalKey(Schema.String),
      Marker: Schema.optionalKey(Schema.String),
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(Parameter), "Parameter", true),
      ),
    }).annotate({ identifier: "EngineDefaults" }),
  ),
);

export type EngineDefaults = typeof EngineDefaults.Type;

export const DescribeDBClusterSnapshotAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBClusterSnapshotAttributesResult: Schema.optionalKey(
          DBClusterSnapshotAttributesResult,
        ),
      }),
    ),
  );

export type DescribeDBClusterSnapshotAttributesResult =
  typeof DescribeDBClusterSnapshotAttributesResult.Type;

export const ModifyDBClusterSnapshotAttributeResult =
  DescribeDBClusterSnapshotAttributesResult;

export type ModifyDBClusterSnapshotAttributeResult =
  typeof ModifyDBClusterSnapshotAttributeResult.Type;

export const DescribeDBProxyTargetGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        TargetGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(DBProxyTargetGroup), "member", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBProxyTargetGroupsResponse =
  typeof DescribeDBProxyTargetGroupsResponse.Type;

export const ModifyDBProxyTargetGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBProxyTargetGroup: Schema.optionalKey(DBProxyTargetGroup),
      }),
    ),
  );

export type ModifyDBProxyTargetGroupResponse =
  typeof ModifyDBProxyTargetGroupResponse.Type;

export const DescribeDBSnapshotAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBSnapshotAttributesResult: Schema.optionalKey(
          DBSnapshotAttributesResult,
        ),
      }),
    ),
  );

export type DescribeDBSnapshotAttributesResult =
  typeof DescribeDBSnapshotAttributesResult.Type;

export const ModifyDBSnapshotAttributeResult =
  DescribeDBSnapshotAttributesResult;

export type ModifyDBSnapshotAttributeResult =
  typeof ModifyDBSnapshotAttributeResult.Type;

export const OrderableDBInstanceOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        OrderableDBInstanceOptions: Schema.optionalKey(
          awsXmlList(
            Schema.Array(OrderableDBInstanceOption),
            "OrderableDBInstanceOption",
            true,
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type OrderableDBInstanceOptionsMessage =
  typeof OrderableDBInstanceOptionsMessage.Type;

export const ReservedDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      ReservedDBInstances: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ReservedDBInstance),
          "ReservedDBInstance",
          true,
        ),
      ),
    }),
  ),
);

export type ReservedDBInstanceMessage = typeof ReservedDBInstanceMessage.Type;

export const PurchaseReservedDBInstancesOfferingResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ReservedDBInstance: Schema.optionalKey(ReservedDBInstance),
      }),
    ),
  );

export type PurchaseReservedDBInstancesOfferingResult =
  typeof PurchaseReservedDBInstancesOfferingResult.Type;

export const ReservedDBInstancesOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Schema.String),
        ReservedDBInstancesOfferings: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ReservedDBInstancesOffering),
            "ReservedDBInstancesOffering",
            true,
          ),
        ),
      }),
    ),
  );

export type ReservedDBInstancesOfferingMessage =
  typeof ReservedDBInstancesOfferingMessage.Type;

export const ModifyOptionGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OptionGroupName: Schema.String,
    OptionsToInclude: Schema.optionalKey(
      awsXmlList(
        Schema.Array(OptionConfiguration),
        "OptionConfiguration",
        true,
      ),
    ),
    OptionsToRemove: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    ApplyImmediately: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyOptionGroupMessage = typeof ModifyOptionGroupMessage.Type;

export const OptionGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OptionGroupName: Schema.optionalKey(Schema.String),
      OptionGroupDescription: Schema.optionalKey(Schema.String),
      EngineName: Schema.optionalKey(Schema.String),
      MajorEngineVersion: Schema.optionalKey(Schema.String),
      Options: Schema.optionalKey(
        awsXmlList(Schema.Array(Option), "Option", true),
      ),
      AllowsVpcAndNonVpcInstanceMemberships: Schema.optionalKey(Schema.Boolean),
      VpcId: Schema.optionalKey(Schema.String),
      OptionGroupArn: Schema.optionalKey(Schema.String),
      SourceOptionGroup: Schema.optionalKey(Schema.String),
      SourceAccountId: Schema.optionalKey(Schema.String),
      CopyTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "OptionGroup" }),
  ),
);

export type OptionGroup = typeof OptionGroup.Type;

export const DBSubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBSubnetGroupName: Schema.optionalKey(Schema.String),
      DBSubnetGroupDescription: Schema.optionalKey(Schema.String),
      VpcId: Schema.optionalKey(Schema.String),
      SubnetGroupStatus: Schema.optionalKey(Schema.String),
      Subnets: Schema.optionalKey(
        awsXmlList(Schema.Array(Subnet), "Subnet", true),
      ),
      DBSubnetGroupArn: Schema.optionalKey(Schema.String),
      SupportedNetworkTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "DBSubnetGroup" }),
  ),
);

export type DBSubnetGroup = typeof DBSubnetGroup.Type;

export const GlobalCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      GlobalClusterIdentifier: Schema.optionalKey(GlobalClusterIdentifier),
      GlobalClusterResourceId: Schema.optionalKey(Schema.String),
      GlobalClusterArn: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      Engine: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      DatabaseName: Schema.optionalKey(Schema.String),
      StorageEncrypted: Schema.optionalKey(Schema.Boolean),
      StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      GlobalClusterMembers: Schema.optionalKey(
        awsXmlList(
          Schema.Array(GlobalClusterMember),
          "GlobalClusterMember",
          true,
        ),
      ),
      Endpoint: Schema.optionalKey(Schema.String),
      FailoverState: Schema.optionalKey(FailoverState),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    }).annotate({ identifier: "GlobalCluster" }),
  ),
);

export type GlobalCluster = typeof GlobalCluster.Type;

export const DBMajorEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Engine: Schema.optionalKey(Schema.String),
      MajorEngineVersion: Schema.optionalKey(Schema.String),
      SupportedEngineLifecycles: Schema.optionalKey(
        awsXmlList(
          Schema.Array(SupportedEngineLifecycle),
          "SupportedEngineLifecycle",
          true,
        ),
      ),
    }).annotate({ identifier: "DBMajorEngineVersion" }),
  ),
);

export type DBMajorEngineVersion = typeof DBMajorEngineVersion.Type;

export const DBProxyTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetArn: Schema.optionalKey(Schema.String),
      Endpoint: Schema.optionalKey(Schema.String),
      TrackedClusterId: Schema.optionalKey(Schema.String),
      RdsResourceId: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Type: Schema.optionalKey(TargetType),
      Role: Schema.optionalKey(TargetRole),
      TargetHealth: Schema.optionalKey(TargetHealth),
    }).annotate({ identifier: "DBProxyTarget" }),
  ),
);

export type DBProxyTarget = typeof DBProxyTarget.Type;

export const OptionGroupOption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      EngineName: Schema.optionalKey(Schema.String),
      MajorEngineVersion: Schema.optionalKey(Schema.String),
      MinimumRequiredMinorEngineVersion: Schema.optionalKey(Schema.String),
      PortRequired: Schema.optionalKey(Schema.Boolean),
      DefaultPort: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionsDependedOn: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "OptionName", true),
      ),
      OptionsConflictsWith: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "OptionConflictName", true),
      ),
      Persistent: Schema.optionalKey(Schema.Boolean),
      Permanent: Schema.optionalKey(Schema.Boolean),
      RequiresAutoMinorEngineVersionUpgrade: Schema.optionalKey(Schema.Boolean),
      VpcOnly: Schema.optionalKey(Schema.Boolean),
      SupportsOptionVersionDowngrade: Schema.optionalKey(Schema.Boolean),
      OptionGroupOptionSettings: Schema.optionalKey(
        awsXmlList(
          Schema.Array(OptionGroupOptionSetting),
          "OptionGroupOptionSetting",
          true,
        ),
      ),
      OptionGroupOptionVersions: Schema.optionalKey(
        awsXmlList(Schema.Array(OptionVersion), "OptionVersion", true),
      ),
      CopyableCrossAccount: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "OptionGroupOption" }),
  ),
);

export type OptionGroupOption = typeof OptionGroupOption.Type;

export const ValidVolumeOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VolumeName: Schema.optionalKey(Schema.String),
      Storage: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ValidStorageOptions),
          "ValidStorageOptions",
          true,
        ),
      ),
    }).annotate({ identifier: "ValidVolumeOptions" }),
  ),
);

export type ValidVolumeOptions = typeof ValidVolumeOptions.Type;

export const MetricReference = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      ReferenceDetails: Schema.optionalKey(ReferenceDetails),
    }).annotate({ identifier: "MetricReference" }),
  ),
);

export type MetricReference = typeof MetricReference.Type;

export const MetricQuery = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PerformanceInsightsMetricQuery: Schema.optionalKey(
        PerformanceInsightsMetricQuery,
      ),
    }).annotate({ identifier: "MetricQuery" }),
  ),
);

export type MetricQuery = typeof MetricQuery.Type;

export const CreateBlueGreenDeploymentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        BlueGreenDeployment: Schema.optionalKey(BlueGreenDeployment),
      }),
    ),
  );

export type CreateBlueGreenDeploymentResponse =
  typeof CreateBlueGreenDeploymentResponse.Type;

export const DeleteBlueGreenDeploymentResponse =
  CreateBlueGreenDeploymentResponse;

export type DeleteBlueGreenDeploymentResponse =
  typeof DeleteBlueGreenDeploymentResponse.Type;

export const DescribeBlueGreenDeploymentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        BlueGreenDeployments: Schema.optionalKey(
          awsXmlList(Schema.Array(BlueGreenDeployment), "member", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeBlueGreenDeploymentsResponse =
  typeof DescribeBlueGreenDeploymentsResponse.Type;

export const SwitchoverBlueGreenDeploymentResponse =
  CreateBlueGreenDeploymentResponse;

export type SwitchoverBlueGreenDeploymentResponse =
  typeof SwitchoverBlueGreenDeploymentResponse.Type;

export const DBCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AvailabilityZones: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
      ),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      CharacterSetName: Schema.optionalKey(Schema.String),
      DatabaseName: Schema.optionalKey(Schema.String),
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      DBClusterParameterGroup: Schema.optionalKey(Schema.String),
      DBSubnetGroup: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      PercentProgress: Schema.optionalKey(Schema.String),
      EarliestRestorableTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Endpoint: Schema.optionalKey(Schema.String),
      ReaderEndpoint: Schema.optionalKey(Schema.String),
      CustomEndpoints: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      MultiAZ: Schema.optionalKey(Schema.Boolean),
      Engine: Schema.optionalKey(Schema.String),
      EngineVersion: Schema.optionalKey(Schema.String),
      LatestRestorableTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MasterUsername: Schema.optionalKey(Schema.String),
      DBClusterOptionGroupMemberships: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBClusterOptionGroupStatus),
          "DBClusterOptionGroup",
          true,
        ),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
      UpgradeRolloutOrder: Schema.optionalKey(UpgradeRolloutOrder),
      ReplicationSourceIdentifier: Schema.optionalKey(Schema.String),
      ReadReplicaIdentifiers: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "ReadReplicaIdentifier", true),
      ),
      StatusInfos: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBClusterStatusInfo),
          "DBClusterStatusInfo",
          true,
        ),
      ),
      DBClusterMembers: Schema.optionalKey(
        awsXmlList(Schema.Array(DBClusterMember), "DBClusterMember", true),
      ),
      VpcSecurityGroups: Schema.optionalKey(
        awsXmlList(
          Schema.Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
      HostedZoneId: Schema.optionalKey(Schema.String),
      StorageEncrypted: Schema.optionalKey(Schema.Boolean),
      StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
      KmsKeyId: Schema.optionalKey(Schema.String),
      DbClusterResourceId: Schema.optionalKey(Schema.String),
      DBClusterArn: Schema.optionalKey(Schema.String),
      AssociatedRoles: Schema.optionalKey(
        awsXmlList(Schema.Array(DBClusterRole), "DBClusterRole", true),
      ),
      IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
      CloneGroupId: Schema.optionalKey(Schema.String),
      ClusterCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EarliestBacktrackTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      BacktrackWindow: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      BacktrackConsumedChangeRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnabledCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Capacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PendingModifiedValues: Schema.optionalKey(ClusterPendingModifiedValues),
      EngineMode: Schema.optionalKey(Schema.String),
      ScalingConfigurationInfo: Schema.optionalKey(ScalingConfigurationInfo),
      RdsCustomClusterConfiguration: Schema.optionalKey(
        RdsCustomClusterConfiguration,
      ),
      DBClusterInstanceClass: Schema.optionalKey(Schema.String),
      StorageType: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      IOOptimizedNextAllowedModificationTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      HttpEndpointEnabled: Schema.optionalKey(Schema.Boolean),
      ActivityStreamMode: Schema.optionalKey(ActivityStreamMode),
      ActivityStreamStatus: Schema.optionalKey(ActivityStreamStatus),
      ActivityStreamKmsKeyId: Schema.optionalKey(Schema.String),
      ActivityStreamKinesisStreamName: Schema.optionalKey(Schema.String),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      CrossAccountClone: Schema.optionalKey(Schema.Boolean),
      DomainMemberships: Schema.optionalKey(
        awsXmlList(Schema.Array(DomainMembership), "DomainMembership", true),
      ),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      GlobalClusterIdentifier: Schema.optionalKey(GlobalClusterIdentifier),
      GlobalWriteForwardingStatus: Schema.optionalKey(WriteForwardingStatus),
      GlobalWriteForwardingRequested: Schema.optionalKey(Schema.Boolean),
      NetworkType: Schema.optionalKey(Schema.String),
      AutomaticRestartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ServerlessV2ScalingConfiguration: Schema.optionalKey(
        ServerlessV2ScalingConfigurationInfo,
      ),
      ServerlessV2PlatformVersion: Schema.optionalKey(Schema.String),
      MonitoringInterval: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MonitoringRoleArn: Schema.optionalKey(Schema.String),
      DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
      PerformanceInsightsEnabled: Schema.optionalKey(Schema.Boolean),
      PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
      PerformanceInsightsRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBSystemId: Schema.optionalKey(Schema.String),
      MasterUserSecret: Schema.optionalKey(MasterUserSecret),
      LocalWriteForwardingStatus: Schema.optionalKey(
        LocalWriteForwardingStatus,
      ),
      AwsBackupRecoveryPointArn: Schema.optionalKey(Schema.String),
      LimitlessDatabase: Schema.optionalKey(LimitlessDatabase),
      ClusterScalabilityType: Schema.optionalKey(ClusterScalabilityType),
      CertificateDetails: Schema.optionalKey(CertificateDetails),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      VPCNetworkingEnabled: Schema.optionalKey(Schema.Boolean),
      InternetAccessGatewayEnabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "DBCluster" }),
  ),
);

export type DBCluster = typeof DBCluster.Type;

export const CreateDBProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBProxy: Schema.optionalKey(DBProxy),
    }),
  ),
);

export type CreateDBProxyResponse = typeof CreateDBProxyResponse.Type;

export const DeleteDBProxyResponse = CreateDBProxyResponse;

export type DeleteDBProxyResponse = typeof DeleteDBProxyResponse.Type;

export const DescribeDBProxiesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBProxies: Schema.optionalKey(
        awsXmlList(Schema.Array(DBProxy), "member", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeDBProxiesResponse = typeof DescribeDBProxiesResponse.Type;

export const ModifyDBProxyResponse = CreateDBProxyResponse;

export type ModifyDBProxyResponse = typeof ModifyDBProxyResponse.Type;

export const DescribeEngineDefaultClusterParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        EngineDefaults: Schema.optionalKey(EngineDefaults),
      }),
    ),
  );

export type DescribeEngineDefaultClusterParametersResult =
  typeof DescribeEngineDefaultClusterParametersResult.Type;

export const DescribeEngineDefaultParametersResult =
  DescribeEngineDefaultClusterParametersResult;

export type DescribeEngineDefaultParametersResult =
  typeof DescribeEngineDefaultParametersResult.Type;

export const CopyOptionGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OptionGroup: Schema.optionalKey(OptionGroup),
    }),
  ),
);

export type CopyOptionGroupResult = typeof CopyOptionGroupResult.Type;

export const CreateOptionGroupResult = CopyOptionGroupResult;

export type CreateOptionGroupResult = typeof CreateOptionGroupResult.Type;

export const OptionGroups = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OptionGroupsList: Schema.optionalKey(
        awsXmlList(Schema.Array(OptionGroup), "OptionGroup", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type OptionGroups = typeof OptionGroups.Type;

export const ModifyOptionGroupResult = CopyOptionGroupResult;

export type ModifyOptionGroupResult = typeof ModifyOptionGroupResult.Type;

export const CreateDBSubnetGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBSubnetGroup: Schema.optionalKey(DBSubnetGroup),
    }),
  ),
);

export type CreateDBSubnetGroupResult = typeof CreateDBSubnetGroupResult.Type;

export const DBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBSubnetGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(DBSubnetGroup), "DBSubnetGroup", true),
      ),
    }),
  ),
);

export type DBSubnetGroupMessage = typeof DBSubnetGroupMessage.Type;

export const ModifyDBSubnetGroupResult = CreateDBSubnetGroupResult;

export type ModifyDBSubnetGroupResult = typeof ModifyDBSubnetGroupResult.Type;

export const DBInstance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBInstanceIdentifier: Schema.optionalKey(Schema.String),
      DBInstanceClass: Schema.optionalKey(Schema.String),
      Engine: Schema.optionalKey(Schema.String),
      DBInstanceStatus: Schema.optionalKey(Schema.String),
      MasterUsername: Schema.optionalKey(Schema.String),
      DBName: Schema.optionalKey(Schema.String),
      Endpoint: Schema.optionalKey(Endpoint),
      AllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      InstanceCreateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PreferredBackupWindow: Schema.optionalKey(Schema.String),
      BackupRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBSecurityGroups: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBSecurityGroupMembership),
          "DBSecurityGroup",
          true,
        ),
      ),
      VpcSecurityGroups: Schema.optionalKey(
        awsXmlList(
          Schema.Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
      DBParameterGroups: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBParameterGroupStatus),
          "DBParameterGroup",
          true,
        ),
      ),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      DBSubnetGroup: Schema.optionalKey(DBSubnetGroup),
      PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
      UpgradeRolloutOrder: Schema.optionalKey(UpgradeRolloutOrder),
      PendingModifiedValues: Schema.optionalKey(PendingModifiedValues),
      LatestRestorableTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      MultiAZ: Schema.optionalKey(Schema.Boolean),
      EngineVersion: Schema.optionalKey(Schema.String),
      AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
      ReadReplicaSourceDBInstanceIdentifier: Schema.optionalKey(Schema.String),
      ReadReplicaDBInstanceIdentifiers: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Schema.String),
          "ReadReplicaDBInstanceIdentifier",
          true,
        ),
      ),
      ReadReplicaDBClusterIdentifiers: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Schema.String),
          "ReadReplicaDBClusterIdentifier",
          true,
        ),
      ),
      ReplicaMode: Schema.optionalKey(ReplicaMode),
      LicenseModel: Schema.optionalKey(Schema.String),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageThroughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OptionGroupMemberships: Schema.optionalKey(
        awsXmlList(
          Schema.Array(OptionGroupMembership),
          "OptionGroupMembership",
          true,
        ),
      ),
      CharacterSetName: Schema.optionalKey(Schema.String),
      NcharCharacterSetName: Schema.optionalKey(Schema.String),
      SecondaryAvailabilityZone: Schema.optionalKey(Schema.String),
      PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
      StatusInfos: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBInstanceStatusInfo),
          "DBInstanceStatusInfo",
          true,
        ),
      ),
      StorageType: Schema.optionalKey(Schema.String),
      StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
      TdeCredentialArn: Schema.optionalKey(Schema.String),
      DbInstancePort: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBClusterIdentifier: Schema.optionalKey(Schema.String),
      StorageEncrypted: Schema.optionalKey(Schema.Boolean),
      KmsKeyId: Schema.optionalKey(Schema.String),
      DbiResourceId: Schema.optionalKey(Schema.String),
      CACertificateIdentifier: Schema.optionalKey(Schema.String),
      DomainMemberships: Schema.optionalKey(
        awsXmlList(Schema.Array(DomainMembership), "DomainMembership", true),
      ),
      CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
      MonitoringInterval: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnhancedMonitoringResourceArn: Schema.optionalKey(Schema.String),
      MonitoringRoleArn: Schema.optionalKey(Schema.String),
      PromotionTier: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBInstanceArn: Schema.optionalKey(Schema.String),
      Timezone: Schema.optionalKey(Schema.String),
      IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
      DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
      PerformanceInsightsEnabled: Schema.optionalKey(Schema.Boolean),
      PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
      PerformanceInsightsRetentionPeriod: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EnabledCloudwatchLogsExports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ProcessorFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      DeletionProtection: Schema.optionalKey(Schema.Boolean),
      AssociatedRoles: Schema.optionalKey(
        awsXmlList(Schema.Array(DBInstanceRole), "DBInstanceRole", true),
      ),
      ListenerEndpoint: Schema.optionalKey(Endpoint),
      MaxAllocatedStorage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
      AutomationMode: Schema.optionalKey(AutomationMode),
      ResumeFullAutomationModeTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CustomerOwnedIpEnabled: Schema.optionalKey(Schema.Boolean),
      NetworkType: Schema.optionalKey(Schema.String),
      ActivityStreamStatus: Schema.optionalKey(ActivityStreamStatus),
      ActivityStreamKmsKeyId: Schema.optionalKey(Schema.String),
      ActivityStreamKinesisStreamName: Schema.optionalKey(Schema.String),
      ActivityStreamMode: Schema.optionalKey(ActivityStreamMode),
      ActivityStreamEngineNativeAuditFieldsIncluded: Schema.optionalKey(
        Schema.Boolean,
      ),
      AwsBackupRecoveryPointArn: Schema.optionalKey(Schema.String),
      DBInstanceAutomatedBackupsReplications: Schema.optionalKey(
        awsXmlList(
          Schema.Array(DBInstanceAutomatedBackupsReplication),
          "DBInstanceAutomatedBackupsReplication",
          true,
        ),
      ),
      BackupTarget: Schema.optionalKey(Schema.String),
      AutomaticRestartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
      ActivityStreamPolicyStatus: Schema.optionalKey(
        ActivityStreamPolicyStatus,
      ),
      CertificateDetails: Schema.optionalKey(CertificateDetails),
      DBSystemId: Schema.optionalKey(Schema.String),
      MasterUserSecret: Schema.optionalKey(MasterUserSecret),
      ReadReplicaSourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
      PercentProgress: Schema.optionalKey(Schema.String),
      MultiTenant: Schema.optionalKey(Schema.Boolean),
      DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
      IsStorageConfigUpgradeAvailable: Schema.optionalKey(Schema.Boolean),
      EngineLifecycleSupport: Schema.optionalKey(Schema.String),
      AdditionalStorageVolumes: Schema.optionalKey(
        awsXmlList(Schema.Array(AdditionalStorageVolumeOutput), "member", true),
      ),
      StorageVolumeStatus: Schema.optionalKey(Schema.String),
      StorageOperationStatus: Schema.optionalKey(Schema.String),
      StorageOperationPercentProgress: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DBCapacityReservationIdentifier: Schema.optionalKey(
        DBCapacityReservationIdentifier,
      ),
    }).annotate({ identifier: "DBInstance" }),
  ),
);

export type DBInstance = typeof DBInstance.Type;

export const CreateGlobalClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      GlobalCluster: Schema.optionalKey(GlobalCluster),
    }),
  ),
);

export type CreateGlobalClusterResult = typeof CreateGlobalClusterResult.Type;

export const DeleteGlobalClusterResult = CreateGlobalClusterResult;

export type DeleteGlobalClusterResult = typeof DeleteGlobalClusterResult.Type;

export const GlobalClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      GlobalClusters: Schema.optionalKey(
        awsXmlList(Schema.Array(GlobalCluster), "GlobalClusterMember", true),
      ),
    }),
  ),
);

export type GlobalClustersMessage = typeof GlobalClustersMessage.Type;

export const FailoverGlobalClusterResult = CreateGlobalClusterResult;

export type FailoverGlobalClusterResult =
  typeof FailoverGlobalClusterResult.Type;

export const ModifyGlobalClusterResult = CreateGlobalClusterResult;

export type ModifyGlobalClusterResult = typeof ModifyGlobalClusterResult.Type;

export const RemoveFromGlobalClusterResult = CreateGlobalClusterResult;

export type RemoveFromGlobalClusterResult =
  typeof RemoveFromGlobalClusterResult.Type;

export const SwitchoverGlobalClusterResult = CreateGlobalClusterResult;

export type SwitchoverGlobalClusterResult =
  typeof SwitchoverGlobalClusterResult.Type;

export const DescribeDBMajorEngineVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DBMajorEngineVersions: Schema.optionalKey(
          awsXmlList(
            Schema.Array(DBMajorEngineVersion),
            "DBMajorEngineVersion",
            true,
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeDBMajorEngineVersionsResponse =
  typeof DescribeDBMajorEngineVersionsResponse.Type;

export const DescribeDBProxyTargetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Targets: Schema.optionalKey(
          awsXmlList(Schema.Array(DBProxyTarget), "member", true),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeDBProxyTargetsResponse =
  typeof DescribeDBProxyTargetsResponse.Type;

export const RegisterDBProxyTargetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DBProxyTargets: Schema.optionalKey(
          awsXmlList(Schema.Array(DBProxyTarget), "member", true),
        ),
      }),
    ),
);

export type RegisterDBProxyTargetsResponse =
  typeof RegisterDBProxyTargetsResponse.Type;

export const OptionGroupOptionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OptionGroupOptions: Schema.optionalKey(
        awsXmlList(Schema.Array(OptionGroupOption), "OptionGroupOption", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type OptionGroupOptionsMessage = typeof OptionGroupOptionsMessage.Type;

export const ValidAdditionalStorageOptions = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        SupportsAdditionalStorageVolumes: Schema.optionalKey(Schema.Boolean),
        Volumes: Schema.optionalKey(
          awsXmlList(Schema.Array(ValidVolumeOptions), "member", true),
        ),
      }).annotate({ identifier: "ValidAdditionalStorageOptions" }),
    ),
);

export type ValidAdditionalStorageOptions =
  typeof ValidAdditionalStorageOptions.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      References: Schema.optionalKey(
        awsXmlList(Schema.Array(MetricReference), "member", true),
      ),
      StatisticsDetails: Schema.optionalKey(Schema.String),
      MetricQuery: Schema.optionalKey(MetricQuery),
    }).annotate({ identifier: "Metric" }),
  ),
);

export type Metric = typeof Metric.Type;

export const CreateDBClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBCluster: Schema.optionalKey(DBCluster),
    }),
  ),
);

export type CreateDBClusterResult = typeof CreateDBClusterResult.Type;

export const DeleteDBClusterResult = CreateDBClusterResult;

export type DeleteDBClusterResult = typeof DeleteDBClusterResult.Type;

export const DBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBClusters: Schema.optionalKey(
        awsXmlList(Schema.Array(DBCluster), "DBCluster", true),
      ),
    }),
  ),
);

export type DBClusterMessage = typeof DBClusterMessage.Type;

export const FailoverDBClusterResult = CreateDBClusterResult;

export type FailoverDBClusterResult = typeof FailoverDBClusterResult.Type;

export const ModifyDBClusterResult = CreateDBClusterResult;

export type ModifyDBClusterResult = typeof ModifyDBClusterResult.Type;

export const PromoteReadReplicaDBClusterResult = CreateDBClusterResult;

export type PromoteReadReplicaDBClusterResult =
  typeof PromoteReadReplicaDBClusterResult.Type;

export const RebootDBClusterResult = CreateDBClusterResult;

export type RebootDBClusterResult = typeof RebootDBClusterResult.Type;

export const RestoreDBClusterFromS3Result = CreateDBClusterResult;

export type RestoreDBClusterFromS3Result =
  typeof RestoreDBClusterFromS3Result.Type;

export const RestoreDBClusterFromSnapshotResult = CreateDBClusterResult;

export type RestoreDBClusterFromSnapshotResult =
  typeof RestoreDBClusterFromSnapshotResult.Type;

export const RestoreDBClusterToPointInTimeResult = CreateDBClusterResult;

export type RestoreDBClusterToPointInTimeResult =
  typeof RestoreDBClusterToPointInTimeResult.Type;

export const StartDBClusterResult = CreateDBClusterResult;

export type StartDBClusterResult = typeof StartDBClusterResult.Type;

export const StopDBClusterResult = CreateDBClusterResult;

export type StopDBClusterResult = typeof StopDBClusterResult.Type;

export const CreateDBInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBInstance: Schema.optionalKey(DBInstance),
    }),
  ),
);

export type CreateDBInstanceResult = typeof CreateDBInstanceResult.Type;

export const CreateDBInstanceReadReplicaResult = CreateDBInstanceResult;

export type CreateDBInstanceReadReplicaResult =
  typeof CreateDBInstanceReadReplicaResult.Type;

export const DeleteDBInstanceResult = CreateDBInstanceResult;

export type DeleteDBInstanceResult = typeof DeleteDBInstanceResult.Type;

export const DBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      DBInstances: Schema.optionalKey(
        awsXmlList(Schema.Array(DBInstance), "DBInstance", true),
      ),
    }),
  ),
);

export type DBInstanceMessage = typeof DBInstanceMessage.Type;

export const ModifyDBInstanceResult = CreateDBInstanceResult;

export type ModifyDBInstanceResult = typeof ModifyDBInstanceResult.Type;

export const PromoteReadReplicaResult = CreateDBInstanceResult;

export type PromoteReadReplicaResult = typeof PromoteReadReplicaResult.Type;

export const RebootDBInstanceResult = CreateDBInstanceResult;

export type RebootDBInstanceResult = typeof RebootDBInstanceResult.Type;

export const RestoreDBInstanceFromDBSnapshotResult = CreateDBInstanceResult;

export type RestoreDBInstanceFromDBSnapshotResult =
  typeof RestoreDBInstanceFromDBSnapshotResult.Type;

export const RestoreDBInstanceFromS3Result = CreateDBInstanceResult;

export type RestoreDBInstanceFromS3Result =
  typeof RestoreDBInstanceFromS3Result.Type;

export const RestoreDBInstanceToPointInTimeResult = CreateDBInstanceResult;

export type RestoreDBInstanceToPointInTimeResult =
  typeof RestoreDBInstanceToPointInTimeResult.Type;

export const StartDBInstanceResult = CreateDBInstanceResult;

export type StartDBInstanceResult = typeof StartDBInstanceResult.Type;

export const StopDBInstanceResult = CreateDBInstanceResult;

export type StopDBInstanceResult = typeof StopDBInstanceResult.Type;

export const SwitchoverReadReplicaResult = CreateDBInstanceResult;

export type SwitchoverReadReplicaResult =
  typeof SwitchoverReadReplicaResult.Type;

export const ValidDBInstanceModificationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Storage: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ValidStorageOptions),
            "ValidStorageOptions",
            true,
          ),
        ),
        ValidProcessorFeatures: Schema.optionalKey(
          awsXmlList(
            Schema.Array(AvailableProcessorFeature),
            "AvailableProcessorFeature",
            true,
          ),
        ),
        SupportsDedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
        AdditionalStorage: Schema.optionalKey(ValidAdditionalStorageOptions),
      }).annotate({ identifier: "ValidDBInstanceModificationsMessage" }),
    ),
  );

export type ValidDBInstanceModificationsMessage =
  typeof ValidDBInstanceModificationsMessage.Type;

export const PerformanceIssueDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Metrics: Schema.optionalKey(
        awsXmlList(Schema.Array(Metric), "member", true),
      ),
      Analysis: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PerformanceIssueDetails" }),
  ),
);

export type PerformanceIssueDetails = typeof PerformanceIssueDetails.Type;

export const DescribeValidDBInstanceModificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ValidDBInstanceModificationsMessage: Schema.optionalKey(
          ValidDBInstanceModificationsMessage,
        ),
      }),
    ),
  );

export type DescribeValidDBInstanceModificationsResult =
  typeof DescribeValidDBInstanceModificationsResult.Type;

export const IssueDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PerformanceIssueDetails: Schema.optionalKey(PerformanceIssueDetails),
    }).annotate({ identifier: "IssueDetails" }),
  ),
);

export type IssueDetails = typeof IssueDetails.Type;

export const RecommendedAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ActionId: Schema.optionalKey(Schema.String),
      Title: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      Operation: Schema.optionalKey(Schema.String),
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(RecommendedActionParameter), "member", true),
      ),
      ApplyModes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Status: Schema.optionalKey(Schema.String),
      IssueDetails: Schema.optionalKey(IssueDetails),
      ContextAttributes: Schema.optionalKey(
        awsXmlList(Schema.Array(ContextAttribute), "member", true),
      ),
    }).annotate({ identifier: "RecommendedAction" }),
  ),
);

export type RecommendedAction = typeof RecommendedAction.Type;

export const DBRecommendation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RecommendationId: Schema.optionalKey(Schema.String),
      TypeId: Schema.optionalKey(Schema.String),
      Severity: Schema.optionalKey(Schema.String),
      ResourceArn: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      CreatedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UpdatedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Detection: Schema.optionalKey(Schema.String),
      Recommendation: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      Reason: Schema.optionalKey(Schema.String),
      RecommendedActions: Schema.optionalKey(
        awsXmlList(Schema.Array(RecommendedAction), "member", true),
      ),
      Category: Schema.optionalKey(Schema.String),
      Source: Schema.optionalKey(Schema.String),
      TypeDetection: Schema.optionalKey(Schema.String),
      TypeRecommendation: Schema.optionalKey(Schema.String),
      Impact: Schema.optionalKey(Schema.String),
      AdditionalInfo: Schema.optionalKey(Schema.String),
      Links: Schema.optionalKey(
        awsXmlList(Schema.Array(DocLink), "member", true),
      ),
      IssueDetails: Schema.optionalKey(IssueDetails),
    }).annotate({ identifier: "DBRecommendation" }),
  ),
);

export type DBRecommendation = typeof DBRecommendation.Type;

export const DBRecommendationsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBRecommendations: Schema.optionalKey(
        awsXmlList(Schema.Array(DBRecommendation), "member", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DBRecommendationsMessage = typeof DBRecommendationsMessage.Type;

export const DBRecommendationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DBRecommendation: Schema.optionalKey(DBRecommendation),
    }),
  ),
);

export type DBRecommendationMessage = typeof DBRecommendationMessage.Type;
