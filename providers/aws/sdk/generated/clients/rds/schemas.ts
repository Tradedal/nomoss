// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]*:role\\/.*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[A-Za-z][0-9A-Za-z-:._]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z-_.]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^db\\.[0-9a-z]{2,6}\\.[0-9a-z]{4,9}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-]{1,35}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9_.-]{1,60}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:\\-\\/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^db\\.[0-9a-z]{2,6}\\.[0-9a-z\\.]{4,20}$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:][a-zA-Z0-9:\\-]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*([-][a-zA-Z0-9]+)*$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:(cluster|db):[a-z][a-z0-9]*(-[a-z0-9]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp('^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$', "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^clustergroup-[a-f0-9]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:data-group:)?dg-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^cluster-[A-Z0-9]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:rds(-[a-z]+)?:[a-z0-9-]*:[0-9]*:cluster-auto-backup:.*$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\\-]+:)?[a-z][a-z0-9\\-]{0,255}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:\\-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9:\\-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_-]+|[*])([.]([a-zA-Z0-9_-]+|[*]))*$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:rds(-[a-z]+)?:[a-z0-9-]*:[0-9]{12}:(cluster|db):[a-zA-Z][a-zA-Z0-9-]{0,62}$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^dg-domain-[a-f0-9]{16}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:rds:[a-z0-9\\-]*:[0-9]*:cluster-group-snapshot:[a-zA-Z0-9:\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:data-group:dg-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:rds:[a-z0-9\\-]*:[0-9]*:cluster-group-auto-backup:cgab-[a-f0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:rds:[a-z0-9\\-]*:[0-9]*:cluster-group:clustergroup-[a-f0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2,4}(-[a-z]+)*-\\d+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9_.-]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:kms:[a-z0-9-]*:[0-9]*:key\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._ ]*$", "u")),
);

export const DBClusterGroupMemberQuotaExceededFault =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        message: optionalKey(Schema_String),
      }),
    ),
  );

export type DBClusterGroupMemberQuotaExceededFault =
  typeof DBClusterGroupMemberQuotaExceededFault.Type;

export const DBClusterGroupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterGroupNotFoundFault =
  typeof DBClusterGroupNotFoundFault.Type;

export const DBClusterNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type DBClusterNotFoundFault = typeof DBClusterNotFoundFault.Type;

export const InvalidDBClusterGroupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBClusterGroupStateFault =
  typeof InvalidDBClusterGroupStateFault.Type;

export const InvalidDBClusterStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBClusterStateFault = typeof InvalidDBClusterStateFault.Type;

export const DBClusterRoleAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterRoleAlreadyExistsFault =
  typeof DBClusterRoleAlreadyExistsFault.Type;

export const DBClusterRoleQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterRoleQuotaExceededFault =
  typeof DBClusterRoleQuotaExceededFault.Type;

export const AddRoleToDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    RoleArn: Schema_String,
    FeatureName: Schema_String,
  }),
);

export type AddRoleToDBInstanceMessage = typeof AddRoleToDBInstanceMessage.Type;

export const DBInstanceNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type DBInstanceNotFoundFault = typeof DBInstanceNotFoundFault.Type;

export const DBInstanceRoleAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBInstanceRoleAlreadyExistsFault =
  typeof DBInstanceRoleAlreadyExistsFault.Type;

export const DBInstanceRoleQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBInstanceRoleQuotaExceededFault =
  typeof DBInstanceRoleQuotaExceededFault.Type;

export const InvalidDBInstanceStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBInstanceStateFault =
  typeof InvalidDBInstanceStateFault.Type;

export const AddSourceIdentifierToSubscriptionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubscriptionName: Schema_String,
      SourceIdentifier: Schema_String,
    }),
  );

export type AddSourceIdentifierToSubscriptionMessage =
  typeof AddSourceIdentifierToSubscriptionMessage.Type;

export const SourceNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type SourceNotFoundFault = typeof SourceNotFoundFault.Type;

export const SubscriptionNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type SubscriptionNotFoundFault = typeof SubscriptionNotFoundFault.Type;

export const BlueGreenDeploymentNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type BlueGreenDeploymentNotFoundFault =
  typeof BlueGreenDeploymentNotFoundFault.Type;

export const BranchNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type BranchNotFoundFault = typeof BranchNotFoundFault.Type;

export const DataGroupNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type DataGroupNotFoundFault = typeof DataGroupNotFoundFault.Type;

export const DBCapacityReservationNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBCapacityReservationNotFoundFault =
  typeof DBCapacityReservationNotFoundFault.Type;

export const DBClusterGroupAutomatedBackupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterGroupAutomatedBackupNotFoundFault =
  typeof DBClusterGroupAutomatedBackupNotFoundFault.Type;

export const DBClusterGroupSnapshotNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterGroupSnapshotNotFoundFault =
  typeof DBClusterGroupSnapshotNotFoundFault.Type;

export const DBProxyEndpointNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBProxyEndpointNotFoundFault =
  typeof DBProxyEndpointNotFoundFault.Type;

export const DBProxyNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type DBProxyNotFoundFault = typeof DBProxyNotFoundFault.Type;

export const DBProxyTargetGroupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBProxyTargetGroupNotFoundFault =
  typeof DBProxyTargetGroupNotFoundFault.Type;

export const DBShardGroupNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type DBShardGroupNotFoundFault = typeof DBShardGroupNotFoundFault.Type;

export const DBSnapshotNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type DBSnapshotNotFoundFault = typeof DBSnapshotNotFoundFault.Type;

export const DBSnapshotTenantDatabaseNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSnapshotTenantDatabaseNotFoundFault =
  typeof DBSnapshotTenantDatabaseNotFoundFault.Type;

export const IntegrationNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type IntegrationNotFoundFault = typeof IntegrationNotFoundFault.Type;

export const InvalidDBClusterEndpointStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBClusterEndpointStateFault =
  typeof InvalidDBClusterEndpointStateFault.Type;

export const TenantDatabaseNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type TenantDatabaseNotFoundFault =
  typeof TenantDatabaseNotFoundFault.Type;

export const ApplyPendingMaintenanceActionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceIdentifier: Schema_String,
      ApplyAction: Schema_String,
      OptInType: Schema_String,
    }),
  );

export type ApplyPendingMaintenanceActionMessage =
  typeof ApplyPendingMaintenanceActionMessage.Type;

export const ResourceNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type ResourceNotFoundFault = typeof ResourceNotFoundFault.Type;

export const AuthorizeDBSecurityGroupIngressMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBSecurityGroupName: Schema_String,
      CIDRIP: optionalKey(Schema_String),
      EC2SecurityGroupName: optionalKey(Schema_String),
      EC2SecurityGroupId: optionalKey(Schema_String),
      EC2SecurityGroupOwnerId: optionalKey(Schema_String),
    }),
  );

export type AuthorizeDBSecurityGroupIngressMessage =
  typeof AuthorizeDBSecurityGroupIngressMessage.Type;

export const AuthorizationAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type AuthorizationAlreadyExistsFault =
  typeof AuthorizationAlreadyExistsFault.Type;

export const AuthorizationQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type AuthorizationQuotaExceededFault =
  typeof AuthorizationQuotaExceededFault.Type;

export const DBSecurityGroupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSecurityGroupNotFoundFault =
  typeof DBSecurityGroupNotFoundFault.Type;

export const InvalidDBSecurityGroupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBSecurityGroupStateFault =
  typeof InvalidDBSecurityGroupStateFault.Type;

export const BacktrackDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBClusterIdentifier: Schema_String,
    BacktrackTo: Schema_String.annotate({ format: "date-time" }),
    Force: optionalKey(Schema_Boolean),
    UseEarliestTimeOnPointInTimeUnavailable: optionalKey(Schema_Boolean),
  }),
);

export type BacktrackDBClusterMessage = typeof BacktrackDBClusterMessage.Type;

export const DBClusterBacktrack1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterIdentifier: optionalKey(Schema_String),
      BacktrackIdentifier: optionalKey(Schema_String),
      BacktrackTo: optionalKey(Schema_String.annotate({ format: "date-time" })),
      BacktrackedFrom: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      BacktrackRequestCreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Status: optionalKey(Schema_String),
    }),
  ),
);

export type DBClusterBacktrack1 = typeof DBClusterBacktrack1.Type;

export const InvalidDBCapacityReservationStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBCapacityReservationStateFault =
  typeof InvalidDBCapacityReservationStateFault.Type;

export const CancelExportTaskMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportTaskIdentifier: Schema_String,
  }),
);

export type CancelExportTaskMessage = typeof CancelExportTaskMessage.Type;

export const ExportTaskNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type ExportTaskNotFoundFault = typeof ExportTaskNotFoundFault.Type;

export const InvalidExportTaskStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidExportTaskStateFault =
  typeof InvalidExportTaskStateFault.Type;

export const DBParameterGroupAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBParameterGroupAlreadyExistsFault =
  typeof DBParameterGroupAlreadyExistsFault.Type;

export const DBParameterGroupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBParameterGroupNotFoundFault =
  typeof DBParameterGroupNotFoundFault.Type;

export const DBParameterGroupQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBParameterGroupQuotaExceededFault =
  typeof DBParameterGroupQuotaExceededFault.Type;

export const DBClusterSnapshotAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterSnapshotAlreadyExistsFault =
  typeof DBClusterSnapshotAlreadyExistsFault.Type;

export const DBClusterSnapshotNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterSnapshotNotFoundFault =
  typeof DBClusterSnapshotNotFoundFault.Type;

export const InvalidDBClusterSnapshotStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBClusterSnapshotStateFault =
  typeof InvalidDBClusterSnapshotStateFault.Type;

export const KMSKeyNotAccessibleFault = DBClusterGroupMemberQuotaExceededFault;

export type KMSKeyNotAccessibleFault = typeof KMSKeyNotAccessibleFault.Type;

export const SnapshotQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type SnapshotQuotaExceededFault = typeof SnapshotQuotaExceededFault.Type;

export const CustomAvailabilityZoneNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type CustomAvailabilityZoneNotFoundFault =
  typeof CustomAvailabilityZoneNotFoundFault.Type;

export const DBSnapshotAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSnapshotAlreadyExistsFault =
  typeof DBSnapshotAlreadyExistsFault.Type;

export const InvalidDBSnapshotStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBSnapshotStateFault =
  typeof InvalidDBSnapshotStateFault.Type;

export const OptionGroupAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type OptionGroupAlreadyExistsFault =
  typeof OptionGroupAlreadyExistsFault.Type;

export const OptionGroupNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type OptionGroupNotFoundFault = typeof OptionGroupNotFoundFault.Type;

export const OptionGroupQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type OptionGroupQuotaExceededFault =
  typeof OptionGroupQuotaExceededFault.Type;

export const BlueGreenDeploymentAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type BlueGreenDeploymentAlreadyExistsFault =
  typeof BlueGreenDeploymentAlreadyExistsFault.Type;

export const DBClusterParameterGroupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterParameterGroupNotFoundFault =
  typeof DBClusterParameterGroupNotFoundFault.Type;

export const DBClusterQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterQuotaExceededFault =
  typeof DBClusterQuotaExceededFault.Type;

export const InstanceQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InstanceQuotaExceededFault = typeof InstanceQuotaExceededFault.Type;

export const SourceClusterNotSupportedFault =
  DBClusterGroupMemberQuotaExceededFault;

export type SourceClusterNotSupportedFault =
  typeof SourceClusterNotSupportedFault.Type;

export const SourceDatabaseNotSupportedFault =
  DBClusterGroupMemberQuotaExceededFault;

export type SourceDatabaseNotSupportedFault =
  typeof SourceDatabaseNotSupportedFault.Type;

export const StorageQuotaExceededFault = DBClusterGroupMemberQuotaExceededFault;

export type StorageQuotaExceededFault = typeof StorageQuotaExceededFault.Type;

export const BranchAlreadyExistsFault = DBClusterGroupMemberQuotaExceededFault;

export type BranchAlreadyExistsFault = typeof BranchAlreadyExistsFault.Type;

export const BranchQuotaExceededFault = DBClusterGroupMemberQuotaExceededFault;

export type BranchQuotaExceededFault = typeof BranchQuotaExceededFault.Type;

export const InsufficientCapacityFault = DBClusterGroupMemberQuotaExceededFault;

export type InsufficientCapacityFault = typeof InsufficientCapacityFault.Type;

export const InvalidBranchSourceFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidBranchSourceFault = typeof InvalidBranchSourceFault.Type;

export const InvalidBranchStateFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidBranchStateFault = typeof InvalidBranchStateFault.Type;

export const InvalidVPCNetworkStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidVPCNetworkStateFault =
  typeof InvalidVPCNetworkStateFault.Type;

export const CreateCustomDBEngineVersionFault =
  DBClusterGroupMemberQuotaExceededFault;

export type CreateCustomDBEngineVersionFault =
  typeof CreateCustomDBEngineVersionFault.Type;

export const CustomDBEngineVersionAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type CustomDBEngineVersionAlreadyExistsFault =
  typeof CustomDBEngineVersionAlreadyExistsFault.Type;

export const CustomDBEngineVersionNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type CustomDBEngineVersionNotFoundFault =
  typeof CustomDBEngineVersionNotFoundFault.Type;

export const CustomDBEngineVersionQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type CustomDBEngineVersionQuotaExceededFault =
  typeof CustomDBEngineVersionQuotaExceededFault.Type;

export const Ec2ImagePropertiesNotSupportedFault =
  DBClusterGroupMemberQuotaExceededFault;

export type Ec2ImagePropertiesNotSupportedFault =
  typeof Ec2ImagePropertiesNotSupportedFault.Type;

export const InvalidCustomDBEngineVersionStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidCustomDBEngineVersionStateFault =
  typeof InvalidCustomDBEngineVersionStateFault.Type;

export const DBCapacityReservationAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBCapacityReservationAlreadyExistsFault =
  typeof DBCapacityReservationAlreadyExistsFault.Type;

export const DBCapacityReservationUnsupportedFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBCapacityReservationUnsupportedFault =
  typeof DBCapacityReservationUnsupportedFault.Type;

export const InsufficientDBInstanceCapacityFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InsufficientDBInstanceCapacityFault =
  typeof InsufficientDBInstanceCapacityFault.Type;

export const DBClusterAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterAlreadyExistsFault =
  typeof DBClusterAlreadyExistsFault.Type;

export const DBSubnetGroupDoesNotCoverEnoughAZs =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSubnetGroupDoesNotCoverEnoughAZs =
  typeof DBSubnetGroupDoesNotCoverEnoughAZs.Type;

export const DBSubnetGroupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSubnetGroupNotFoundFault = typeof DBSubnetGroupNotFoundFault.Type;

export const DomainNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type DomainNotFoundFault = typeof DomainNotFoundFault.Type;

export const GlobalClusterNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type GlobalClusterNotFoundFault = typeof GlobalClusterNotFoundFault.Type;

export const InsufficientStorageClusterCapacityFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InsufficientStorageClusterCapacityFault =
  typeof InsufficientStorageClusterCapacityFault.Type;

export const InvalidDBSubnetGroupFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBSubnetGroupFault = typeof InvalidDBSubnetGroupFault.Type;

export const InvalidDBSubnetGroupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBSubnetGroupStateFault =
  typeof InvalidDBSubnetGroupStateFault.Type;

export const InvalidGlobalClusterStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidGlobalClusterStateFault =
  typeof InvalidGlobalClusterStateFault.Type;

export const InvalidSubnet = DBClusterGroupMemberQuotaExceededFault;

export type InvalidSubnet = typeof InvalidSubnet.Type;

export const NetworkTypeNotSupported = DBClusterGroupMemberQuotaExceededFault;

export type NetworkTypeNotSupported = typeof NetworkTypeNotSupported.Type;

export const StorageTypeNotSupportedFault =
  DBClusterGroupMemberQuotaExceededFault;

export type StorageTypeNotSupportedFault =
  typeof StorageTypeNotSupportedFault.Type;

export const VpcEncryptionControlViolationException =
  DBClusterGroupMemberQuotaExceededFault;

export type VpcEncryptionControlViolationException =
  typeof VpcEncryptionControlViolationException.Type;

export const DBClusterEndpoint1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterEndpointIdentifier: optionalKey(Schema_String),
      DBClusterIdentifier: optionalKey(Schema_String),
      DBClusterEndpointResourceIdentifier: optionalKey(Schema_String),
      Endpoint: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      EndpointType: optionalKey(Schema_String),
      CustomEndpointType: optionalKey(Schema_String),
      StaticMembers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ExcludedMembers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterEndpointArn: optionalKey(Schema_String),
    }),
  ),
);

export type DBClusterEndpoint1 = typeof DBClusterEndpoint1.Type;

export const DBClusterEndpointAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterEndpointAlreadyExistsFault =
  typeof DBClusterEndpointAlreadyExistsFault.Type;

export const DBClusterEndpointQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterEndpointQuotaExceededFault =
  typeof DBClusterEndpointQuotaExceededFault.Type;

export const DBClusterGroupAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterGroupAlreadyExistsFault =
  typeof DBClusterGroupAlreadyExistsFault.Type;

export const DBClusterGroupQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterGroupQuotaExceededFault =
  typeof DBClusterGroupQuotaExceededFault.Type;

export const InsufficientAvailableIPsInSubnetFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InsufficientAvailableIPsInSubnetFault =
  typeof InsufficientAvailableIPsInSubnetFault.Type;

export const DBClusterGroupSnapshotAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterGroupSnapshotAlreadyExistsFault =
  typeof DBClusterGroupSnapshotAlreadyExistsFault.Type;

export const DBClusterGroupSnapshotQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterGroupSnapshotQuotaExceededFault =
  typeof DBClusterGroupSnapshotQuotaExceededFault.Type;

export const AuthorizationNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFault.Type;

export const BackupPolicyNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type BackupPolicyNotFoundFault = typeof BackupPolicyNotFoundFault.Type;

export const CertificateNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type CertificateNotFoundFault = typeof CertificateNotFoundFault.Type;

export const DBInstanceAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBInstanceAlreadyExistsFault =
  typeof DBInstanceAlreadyExistsFault.Type;

export const ProvisionedIopsNotAvailableInAZFault =
  DBClusterGroupMemberQuotaExceededFault;

export type ProvisionedIopsNotAvailableInAZFault =
  typeof ProvisionedIopsNotAvailableInAZFault.Type;

export const TenantDatabaseQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type TenantDatabaseQuotaExceededFault =
  typeof TenantDatabaseQuotaExceededFault.Type;

export const DBSubnetGroupNotAllowedFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSubnetGroupNotAllowedFault =
  typeof DBSubnetGroupNotAllowedFault.Type;

export const DBProxyAlreadyExistsFault = DBClusterGroupMemberQuotaExceededFault;

export type DBProxyAlreadyExistsFault = typeof DBProxyAlreadyExistsFault.Type;

export const DBProxyQuotaExceededFault = DBClusterGroupMemberQuotaExceededFault;

export type DBProxyQuotaExceededFault = typeof DBProxyQuotaExceededFault.Type;

export const DBProxyEndpointAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBProxyEndpointAlreadyExistsFault =
  typeof DBProxyEndpointAlreadyExistsFault.Type;

export const DBProxyEndpointQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBProxyEndpointQuotaExceededFault =
  typeof DBProxyEndpointQuotaExceededFault.Type;

export const InvalidDBProxyStateFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBProxyStateFault = typeof InvalidDBProxyStateFault.Type;

export const DBSecurityGroupAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSecurityGroupAlreadyExistsFault =
  typeof DBSecurityGroupAlreadyExistsFault.Type;

export const DBSecurityGroupNotSupportedFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSecurityGroupNotSupportedFault =
  typeof DBSecurityGroupNotSupportedFault.Type;

export const DBSecurityGroupQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSecurityGroupQuotaExceededFault =
  typeof DBSecurityGroupQuotaExceededFault.Type;

export const DBShardGroupAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBShardGroupAlreadyExistsFault =
  typeof DBShardGroupAlreadyExistsFault.Type;

export const MaxDBShardGroupLimitReached =
  DBClusterGroupMemberQuotaExceededFault;

export type MaxDBShardGroupLimitReached =
  typeof MaxDBShardGroupLimitReached.Type;

export const UnsupportedDBEngineVersionFault =
  DBClusterGroupMemberQuotaExceededFault;

export type UnsupportedDBEngineVersionFault =
  typeof UnsupportedDBEngineVersionFault.Type;

export const DBSubnetGroupAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSubnetGroupAlreadyExistsFault =
  typeof DBSubnetGroupAlreadyExistsFault.Type;

export const DBSubnetGroupQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSubnetGroupQuotaExceededFault =
  typeof DBSubnetGroupQuotaExceededFault.Type;

export const DBSubnetQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBSubnetQuotaExceededFault = typeof DBSubnetQuotaExceededFault.Type;

export const DataGroupEndpointAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DataGroupEndpointAlreadyExistsFault =
  typeof DataGroupEndpointAlreadyExistsFault.Type;

export const DataGroupEndpointNameRequiredFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DataGroupEndpointNameRequiredFault =
  typeof DataGroupEndpointNameRequiredFault.Type;

export const DataGroupEndpointQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DataGroupEndpointQuotaExceededFault =
  typeof DataGroupEndpointQuotaExceededFault.Type;

export const DataGroupNameInUseFault = DBClusterGroupMemberQuotaExceededFault;

export type DataGroupNameInUseFault = typeof DataGroupNameInUseFault.Type;

export const DataGroupQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DataGroupQuotaExceededFault =
  typeof DataGroupQuotaExceededFault.Type;

export const EventSubscriptionQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type EventSubscriptionQuotaExceededFault =
  typeof EventSubscriptionQuotaExceededFault.Type;

export const SNSInvalidTopicFault = DBClusterGroupMemberQuotaExceededFault;

export type SNSInvalidTopicFault = typeof SNSInvalidTopicFault.Type;

export const SNSNoAuthorizationFault = DBClusterGroupMemberQuotaExceededFault;

export type SNSNoAuthorizationFault = typeof SNSNoAuthorizationFault.Type;

export const SNSTopicArnNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type SNSTopicArnNotFoundFault = typeof SNSTopicArnNotFoundFault.Type;

export const SubscriptionAlreadyExistFault =
  DBClusterGroupMemberQuotaExceededFault;

export type SubscriptionAlreadyExistFault =
  typeof SubscriptionAlreadyExistFault.Type;

export const SubscriptionCategoryNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type SubscriptionCategoryNotFoundFault =
  typeof SubscriptionCategoryNotFoundFault.Type;

export const GlobalClusterAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type GlobalClusterAlreadyExistsFault =
  typeof GlobalClusterAlreadyExistsFault.Type;

export const GlobalClusterQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type GlobalClusterQuotaExceededFault =
  typeof GlobalClusterQuotaExceededFault.Type;

export const InvalidDBShardGroupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBShardGroupStateFault =
  typeof InvalidDBShardGroupStateFault.Type;

export const IntegrationAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type IntegrationAlreadyExistsFault =
  typeof IntegrationAlreadyExistsFault.Type;

export const IntegrationConflictOperationFault =
  DBClusterGroupMemberQuotaExceededFault;

export type IntegrationConflictOperationFault =
  typeof IntegrationConflictOperationFault.Type;

export const IntegrationQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type IntegrationQuotaExceededFault =
  typeof IntegrationQuotaExceededFault.Type;

export const TenantDatabaseAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type TenantDatabaseAlreadyExistsFault =
  typeof TenantDatabaseAlreadyExistsFault.Type;

export const InvalidBlueGreenDeploymentStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidBlueGreenDeploymentStateFault =
  typeof InvalidBlueGreenDeploymentStateFault.Type;

export const DeleteDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBClusterIdentifier: Schema_String,
    SkipFinalSnapshot: optionalKey(Schema_Boolean),
    FinalDBSnapshotIdentifier: optionalKey(Schema_String),
    DeleteAutomatedBackups: optionalKey(Schema_Boolean),
    DeleteDBInstances: optionalKey(Schema_Boolean),
  }),
);

export type DeleteDBClusterMessage = typeof DeleteDBClusterMessage.Type;

export const DBClusterAutomatedBackupQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterAutomatedBackupQuotaExceededFault =
  typeof DBClusterAutomatedBackupQuotaExceededFault.Type;

export const DeleteDBClusterAutomatedBackupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DbClusterResourceId: Schema_String,
    }),
  );

export type DeleteDBClusterAutomatedBackupMessage =
  typeof DeleteDBClusterAutomatedBackupMessage.Type;

export const DBClusterAutomatedBackupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterAutomatedBackupNotFoundFault =
  typeof DBClusterAutomatedBackupNotFoundFault.Type;

export const InvalidDBClusterAutomatedBackupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBClusterAutomatedBackupStateFault =
  typeof InvalidDBClusterAutomatedBackupStateFault.Type;

export const DeleteDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBClusterEndpointIdentifier: Schema_String,
    }),
);

export type DeleteDBClusterEndpointMessage =
  typeof DeleteDBClusterEndpointMessage.Type;

export const DBClusterEndpointNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterEndpointNotFoundFault =
  typeof DBClusterEndpointNotFoundFault.Type;

export const InvalidDBClusterGroupAutomatedBackupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBClusterGroupAutomatedBackupStateFault =
  typeof InvalidDBClusterGroupAutomatedBackupStateFault.Type;

export const InvalidDBClusterGroupSnapshotStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBClusterGroupSnapshotStateFault =
  typeof InvalidDBClusterGroupSnapshotStateFault.Type;

export const DeleteDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterParameterGroupName: Schema_String,
    }),
  );

export type DeleteDBClusterParameterGroupMessage =
  typeof DeleteDBClusterParameterGroupMessage.Type;

export const InvalidDBParameterGroupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBParameterGroupStateFault =
  typeof InvalidDBParameterGroupStateFault.Type;

export const DeleteDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBClusterSnapshotIdentifier: Schema_String,
    }),
);

export type DeleteDBClusterSnapshotMessage =
  typeof DeleteDBClusterSnapshotMessage.Type;

export const DeleteDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    SkipFinalSnapshot: optionalKey(Schema_Boolean),
    FinalDBSnapshotIdentifier: optionalKey(Schema_String),
    DeleteAutomatedBackups: optionalKey(Schema_Boolean),
  }),
);

export type DeleteDBInstanceMessage = typeof DeleteDBInstanceMessage.Type;

export const DBInstanceAutomatedBackupQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBInstanceAutomatedBackupQuotaExceededFault =
  typeof DBInstanceAutomatedBackupQuotaExceededFault.Type;

export const DeleteDBInstanceAutomatedBackupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DbiResourceId: optionalKey(Schema_String),
        DBInstanceAutomatedBackupsArn: optionalKey(Schema_String),
      }),
    ),
  );

export type DeleteDBInstanceAutomatedBackupMessage =
  typeof DeleteDBInstanceAutomatedBackupMessage.Type;

export const DBInstanceAutomatedBackupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBInstanceAutomatedBackupNotFoundFault =
  typeof DBInstanceAutomatedBackupNotFoundFault.Type;

export const InvalidDBInstanceAutomatedBackupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBInstanceAutomatedBackupStateFault =
  typeof InvalidDBInstanceAutomatedBackupStateFault.Type;

export const DeleteDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBParameterGroupName: Schema_String,
    }),
);

export type DeleteDBParameterGroupMessage =
  typeof DeleteDBParameterGroupMessage.Type;

export const InvalidDBProxyEndpointStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBProxyEndpointStateFault =
  typeof InvalidDBProxyEndpointStateFault.Type;

export const DeleteDBSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBSecurityGroupName: Schema_String,
    }),
);

export type DeleteDBSecurityGroupMessage =
  typeof DeleteDBSecurityGroupMessage.Type;

export const DeleteDBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBSnapshotIdentifier: Schema_String,
  }),
);

export type DeleteDBSnapshotMessage = typeof DeleteDBSnapshotMessage.Type;

export const DeleteDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBSubnetGroupName: Schema_String,
  }),
);

export type DeleteDBSubnetGroupMessage = typeof DeleteDBSubnetGroupMessage.Type;

export const InvalidDBSubnetStateFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBSubnetStateFault = typeof InvalidDBSubnetStateFault.Type;

export const InvalidDataGroupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDataGroupStateFault = typeof InvalidDataGroupStateFault.Type;

export const DeleteEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscriptionName: Schema_String,
    }),
);

export type DeleteEventSubscriptionMessage =
  typeof DeleteEventSubscriptionMessage.Type;

export const InvalidEventSubscriptionStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidEventSubscriptionStateFault =
  typeof InvalidEventSubscriptionStateFault.Type;

export const InvalidIntegrationStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidIntegrationStateFault =
  typeof InvalidIntegrationStateFault.Type;

export const DeleteOptionGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptionGroupName: Schema_String,
  }),
);

export type DeleteOptionGroupMessage = typeof DeleteOptionGroupMessage.Type;

export const InvalidOptionGroupStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidOptionGroupStateFault =
  typeof InvalidOptionGroupStateFault.Type;

export const DeleteTenantDatabaseMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBInstanceIdentifier: Schema_String,
      TenantDBName: Schema_String,
      SkipFinalSnapshot: optionalKey(Schema_Boolean),
      FinalDBSnapshotIdentifier: optionalKey(Schema_String),
    }),
);

export type DeleteTenantDatabaseMessage =
  typeof DeleteTenantDatabaseMessage.Type;

export const DeregisterDBProxyTargetsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
  );

export type DeregisterDBProxyTargetsResponse =
  typeof DeregisterDBProxyTargetsResponse.Type;

export const DBProxyTargetNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBProxyTargetNotFoundFault = typeof DBProxyTargetNotFoundFault.Type;

export const DescribeAccountAttributesMessage =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DescribeAccountAttributesMessage =
  typeof DescribeAccountAttributesMessage.Type;

export const DBClusterBacktrackNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterBacktrackNotFoundFault =
  typeof DBClusterBacktrackNotFoundFault.Type;

export const DescribeDBClusterSnapshotAttributesMessage =
  DeleteDBClusterSnapshotMessage;

export type DescribeDBClusterSnapshotAttributesMessage =
  typeof DescribeDBClusterSnapshotAttributesMessage.Type;

export const DBClusterSnapshotDataGroupNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterSnapshotDataGroupNotFoundFault =
  typeof DBClusterSnapshotDataGroupNotFoundFault.Type;

export const DBInstanceNotReadyFault = DBClusterGroupMemberQuotaExceededFault;

export type DBInstanceNotReadyFault = typeof DBInstanceNotReadyFault.Type;

export const DescribeDBSnapshotAttributesMessage = DeleteDBSnapshotMessage;

export type DescribeDBSnapshotAttributesMessage =
  typeof DescribeDBSnapshotAttributesMessage.Type;

export const DataGroupRestoreWindowNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DataGroupRestoreWindowNotFoundFault =
  typeof DataGroupRestoreWindowNotFoundFault.Type;

export const ReservedDBInstanceNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type ReservedDBInstanceNotFoundFault =
  typeof ReservedDBInstanceNotFoundFault.Type;

export const ReservedDBInstancesOfferingNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type ReservedDBInstancesOfferingNotFoundFault =
  typeof ReservedDBInstancesOfferingNotFoundFault.Type;

export const DescribeValidDBInstanceModificationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBInstanceIdentifier: Schema_String,
    }),
  );

export type DescribeValidDBInstanceModificationsMessage =
  typeof DescribeValidDBInstanceModificationsMessage.Type;

export const DisableHttpEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type DisableHttpEndpointRequest = typeof DisableHttpEndpointRequest.Type;

export const DisableHttpEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ResourceArn: optionalKey(Schema_String),
        HttpEndpointEnabled: optionalKey(Schema_Boolean),
      }),
    ),
);

export type DisableHttpEndpointResponse =
  typeof DisableHttpEndpointResponse.Type;

export const InvalidResourceStateFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidResourceStateFault = typeof InvalidResourceStateFault.Type;

export const DownloadDBLogFilePortionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBInstanceIdentifier: Schema_String,
      LogFileName: Schema_String,
      Marker: optionalKey(Schema_String),
      NumberOfLines: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
);

export type DownloadDBLogFilePortionMessage =
  typeof DownloadDBLogFilePortionMessage.Type;

export const DownloadDBLogFilePortionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LogFileData: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        Marker: optionalKey(Schema_String),
        AdditionalDataPending: optionalKey(Schema_Boolean),
      }),
    ),
);

export type DownloadDBLogFilePortionDetails =
  typeof DownloadDBLogFilePortionDetails.Type;

export const DBLogFileNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type DBLogFileNotFoundFault = typeof DBLogFileNotFoundFault.Type;

export const EnableHttpEndpointRequest = DisableHttpEndpointRequest;

export type EnableHttpEndpointRequest = typeof EnableHttpEndpointRequest.Type;

export const EnableHttpEndpointResponse = DisableHttpEndpointResponse;

export type EnableHttpEndpointResponse = typeof EnableHttpEndpointResponse.Type;

export const FailoverDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBClusterIdentifier: Schema_String,
    TargetDBInstanceIdentifier: optionalKey(Schema_String),
  }),
);

export type FailoverDBClusterMessage = typeof FailoverDBClusterMessage.Type;

export const ModifyCertificatesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CertificateIdentifier: optionalKey(Schema_String),
      RemoveCustomerOverride: optionalKey(Schema_Boolean),
    }),
  ),
);

export type ModifyCertificatesMessage = typeof ModifyCertificatesMessage.Type;

export const ModifyCurrentDBClusterCapacityMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterIdentifier: Schema_String,
      Capacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      SecondsBeforeTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      TimeoutAction: optionalKey(Schema_String),
    }),
  );

export type ModifyCurrentDBClusterCapacityMessage =
  typeof ModifyCurrentDBClusterCapacityMessage.Type;

export const DBClusterCapacityInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterIdentifier: optionalKey(Schema_String),
      PendingCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      CurrentCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      SecondsBeforeTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      TimeoutAction: optionalKey(Schema_String),
    }),
  ),
);

export type DBClusterCapacityInfo = typeof DBClusterCapacityInfo.Type;

export const InvalidDBClusterCapacityFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidDBClusterCapacityFault =
  typeof InvalidDBClusterCapacityFault.Type;

export const StorageTypeNotAvailableFault =
  DBClusterGroupMemberQuotaExceededFault;

export type StorageTypeNotAvailableFault =
  typeof StorageTypeNotAvailableFault.Type;

export const ModifyDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBClusterEndpointIdentifier: Schema_String,
      EndpointType: optionalKey(Schema_String),
      StaticMembers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ExcludedMembers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }),
);

export type ModifyDBClusterEndpointMessage =
  typeof ModifyDBClusterEndpointMessage.Type;

export const DBClusterParameterGroupNameMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterParameterGroupName: optionalKey(Schema_String),
      }),
    ),
  );

export type DBClusterParameterGroupNameMessage =
  typeof DBClusterParameterGroupNameMessage.Type;

export const ModifyDBClusterSnapshotAttributeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterSnapshotIdentifier: Schema_String,
      AttributeName: Schema_String,
      ValuesToAdd: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
      ValuesToRemove: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
    }),
  );

export type ModifyDBClusterSnapshotAttributeMessage =
  typeof ModifyDBClusterSnapshotAttributeMessage.Type;

export const SharedSnapshotQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type SharedSnapshotQuotaExceededFault =
  typeof SharedSnapshotQuotaExceededFault.Type;

export const DBUpgradeDependencyFailureFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBUpgradeDependencyFailureFault =
  typeof DBUpgradeDependencyFailureFault.Type;

export const DBParameterGroupNameMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBParameterGroupName: optionalKey(Schema_String),
      }),
    ),
);

export type DBParameterGroupNameMessage =
  typeof DBParameterGroupNameMessage.Type;

export const ModifyDBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBSnapshotIdentifier: Schema_String,
    EngineVersion: optionalKey(Schema_String),
    OptionGroupName: optionalKey(Schema_String),
  }),
);

export type ModifyDBSnapshotMessage = typeof ModifyDBSnapshotMessage.Type;

export const ModifyDBSnapshotAttributeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBSnapshotIdentifier: Schema_String,
      AttributeName: Schema_String,
      ValuesToAdd: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
      ValuesToRemove: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
    }),
  );

export type ModifyDBSnapshotAttributeMessage =
  typeof ModifyDBSnapshotAttributeMessage.Type;

export const ModifyDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBSubnetGroupName: Schema_String,
    DBSubnetGroupDescription: optionalKey(Schema_String),
    SubnetIds: awsXmlList(
      Schema_Array(Schema_String),
      "SubnetIdentifier",
      true,
    ),
  }),
);

export type ModifyDBSubnetGroupMessage = typeof ModifyDBSubnetGroupMessage.Type;

export const SubnetAlreadyInUse = DBClusterGroupMemberQuotaExceededFault;

export type SubnetAlreadyInUse = typeof SubnetAlreadyInUse.Type;

export const ModifyEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscriptionName: Schema_String,
      SnsTopicArn: optionalKey(Schema_String),
      SourceType: optionalKey(Schema_String),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      Enabled: optionalKey(Schema_Boolean),
    }),
);

export type ModifyEventSubscriptionMessage =
  typeof ModifyEventSubscriptionMessage.Type;

export const ModifyTenantDatabaseMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBInstanceIdentifier: Schema_String,
      TenantDBName: Schema_String,
      MasterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      NewTenantDBName: optionalKey(Schema_String),
      ManageMasterUserPassword: optionalKey(Schema_Boolean),
      RotateMasterUserPassword: optionalKey(Schema_Boolean),
      MasterUserSecretKmsKeyId: optionalKey(Schema_String),
    }),
);

export type ModifyTenantDatabaseMessage =
  typeof ModifyTenantDatabaseMessage.Type;

export const PromoteReadReplicaDBClusterMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterIdentifier: Schema_String,
    }),
  );

export type PromoteReadReplicaDBClusterMessage =
  typeof PromoteReadReplicaDBClusterMessage.Type;

export const ReservedDBInstanceAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type ReservedDBInstanceAlreadyExistsFault =
  typeof ReservedDBInstanceAlreadyExistsFault.Type;

export const ReservedDBInstanceQuotaExceededFault =
  DBClusterGroupMemberQuotaExceededFault;

export type ReservedDBInstanceQuotaExceededFault =
  typeof ReservedDBInstanceQuotaExceededFault.Type;

export const RebootDBClusterMessage = PromoteReadReplicaDBClusterMessage;

export type RebootDBClusterMessage = typeof RebootDBClusterMessage.Type;

export const RebootDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    ForceFailover: optionalKey(Schema_Boolean),
  }),
);

export type RebootDBInstanceMessage = typeof RebootDBInstanceMessage.Type;

export const DBProxyTargetAlreadyRegisteredFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBProxyTargetAlreadyRegisteredFault =
  typeof DBProxyTargetAlreadyRegisteredFault.Type;

export const DBClusterRoleNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBClusterRoleNotFoundFault = typeof DBClusterRoleNotFoundFault.Type;

export const RemoveRoleFromDBInstanceMessage = AddRoleToDBInstanceMessage;

export type RemoveRoleFromDBInstanceMessage =
  typeof RemoveRoleFromDBInstanceMessage.Type;

export const DBInstanceRoleNotFoundFault =
  DBClusterGroupMemberQuotaExceededFault;

export type DBInstanceRoleNotFoundFault =
  typeof DBInstanceRoleNotFoundFault.Type;

export const RemoveSourceIdentifierFromSubscriptionMessage =
  AddSourceIdentifierToSubscriptionMessage;

export type RemoveSourceIdentifierFromSubscriptionMessage =
  typeof RemoveSourceIdentifierFromSubscriptionMessage.Type;

export const RemoveTagsFromResourceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceName: Schema_String,
      TagKeys: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
);

export type RemoveTagsFromResourceMessage =
  typeof RemoveTagsFromResourceMessage.Type;

export const InvalidS3BucketFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidS3BucketFault = typeof InvalidS3BucketFault.Type;

export const InsufficientDBClusterCapacityFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InsufficientDBClusterCapacityFault =
  typeof InsufficientDBClusterCapacityFault.Type;

export const InvalidRestoreFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidRestoreFault = typeof InvalidRestoreFault.Type;

export const PointInTimeRestoreNotEnabledFault =
  DBClusterGroupMemberQuotaExceededFault;

export type PointInTimeRestoreNotEnabledFault =
  typeof PointInTimeRestoreNotEnabledFault.Type;

export const RevokeDBSecurityGroupIngressMessage =
  AuthorizeDBSecurityGroupIngressMessage;

export type RevokeDBSecurityGroupIngressMessage =
  typeof RevokeDBSecurityGroupIngressMessage.Type;

export const StartDBClusterMessage = PromoteReadReplicaDBClusterMessage;

export type StartDBClusterMessage = typeof StartDBClusterMessage.Type;

export const StartExportTaskMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportTaskIdentifier: Schema_String,
    SourceArn: Schema_String,
    S3BucketName: Schema_String,
    IamRoleArn: Schema_String,
    KmsKeyId: Schema_String,
    S3Prefix: optionalKey(Schema_String),
    ExportOnly: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
  }),
);

export type StartExportTaskMessage = typeof StartExportTaskMessage.Type;

export const ExportTaskAlreadyExistsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type ExportTaskAlreadyExistsFault =
  typeof ExportTaskAlreadyExistsFault.Type;

export const IamRoleMissingPermissionsFault =
  DBClusterGroupMemberQuotaExceededFault;

export type IamRoleMissingPermissionsFault =
  typeof IamRoleMissingPermissionsFault.Type;

export const IamRoleNotFoundFault = DBClusterGroupMemberQuotaExceededFault;

export type IamRoleNotFoundFault = typeof IamRoleNotFoundFault.Type;

export const InvalidExportOnlyFault = DBClusterGroupMemberQuotaExceededFault;

export type InvalidExportOnlyFault = typeof InvalidExportOnlyFault.Type;

export const InvalidExportSourceStateFault =
  DBClusterGroupMemberQuotaExceededFault;

export type InvalidExportSourceStateFault =
  typeof InvalidExportSourceStateFault.Type;

export const StopActivityStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    ApplyImmediately: optionalKey(Schema_Boolean),
  }),
);

export type StopActivityStreamRequest = typeof StopActivityStreamRequest.Type;

export const StopDBClusterMessage = PromoteReadReplicaDBClusterMessage;

export type StopDBClusterMessage = typeof StopDBClusterMessage.Type;

export const StopDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    DBSnapshotIdentifier: optionalKey(Schema_String),
    DetachFromDBCapacityReservation: optionalKey(Schema_Boolean),
  }),
);

export type StopDBInstanceMessage = typeof StopDBInstanceMessage.Type;

export const StopDBInstanceAutomatedBackupsReplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDBInstanceArn: Schema_String,
    }),
  );

export type StopDBInstanceAutomatedBackupsReplicationMessage =
  typeof StopDBInstanceAutomatedBackupsReplicationMessage.Type;

export const SwitchoverReadReplicaMessage =
  DescribeValidDBInstanceModificationsMessage;

export type SwitchoverReadReplicaMessage =
  typeof SwitchoverReadReplicaMessage.Type;

export const DBClusterGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "DBClusterGroupIdentifier" }),
  ),
);

export type DBClusterGroupIdentifier = typeof DBClusterGroupIdentifier.Type;

export const IAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "IAMRoleArn" }),
  ),
);

export type IAMRoleArn = typeof IAMRoleArn.Type;

export const EventSubscription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CustomerAwsId: optionalKey(Schema_String),
      CustSubscriptionId: optionalKey(Schema_String),
      SnsTopicArn: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      SubscriptionCreationTime: optionalKey(Schema_String),
      SourceType: optionalKey(Schema_String),
      SourceIdsList: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SourceId", true),
      ),
      EventCategoriesList: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      Enabled: optionalKey(Schema_Boolean),
      EventSubscriptionArn: optionalKey(Schema_String),
    }).annotate({ identifier: "EventSubscription" }),
  ),
);

export type EventSubscription = typeof EventSubscription.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const DBCapacityReservationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_3.annotate({
        identifier: "DBCapacityReservationIdentifier",
      }),
    ),
);

export type DBCapacityReservationIdentifier =
  typeof DBCapacityReservationIdentifier.Type;

export const ExportSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SNAPSHOT"), Literal("CLUSTER")]).annotate({
    identifier: "ExportSourceType",
  }),
);

export type ExportSourceType = typeof ExportSourceType.Type;

export const DBClusterParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterParameterGroupName: optionalKey(Schema_String),
      DBParameterGroupFamily: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      DBClusterParameterGroupArn: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterParameterGroup" }),
  ),
);

export type DBClusterParameterGroup = typeof DBClusterParameterGroup.Type;

export const DBParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBParameterGroupName: optionalKey(Schema_String),
      DBParameterGroupFamily: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      DBParameterGroupArn: optionalKey(Schema_String),
    }).annotate({ identifier: "DBParameterGroup" }),
  ),
);

export type DBParameterGroup = typeof DBParameterGroup.Type;

export const BlueGreenDeploymentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(60),
    schemaPattern.annotate({ identifier: "BlueGreenDeploymentName" }),
  ),
);

export type BlueGreenDeploymentName = typeof BlueGreenDeploymentName.Type;

export const DatabaseArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "DatabaseArn" }),
  ),
);

export type DatabaseArn = typeof DatabaseArn.Type;

export const TargetEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "TargetEngineVersion" }),
  ),
);

export type TargetEngineVersion = typeof TargetEngineVersion.Type;

export const TargetDBParameterGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_6.annotate({ identifier: "TargetDBParameterGroupName" }),
  ),
);

export type TargetDBParameterGroupName = typeof TargetDBParameterGroupName.Type;

export const TargetDBClusterParameterGroupName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_6.annotate({
        identifier: "TargetDBClusterParameterGroupName",
      }),
    ),
  );

export type TargetDBClusterParameterGroupName =
  typeof TargetDBClusterParameterGroupName.Type;

export const TargetDBInstanceClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(20),
    schemaPattern_7.annotate({ identifier: "TargetDBInstanceClass" }),
  ),
);

export type TargetDBInstanceClass = typeof TargetDBInstanceClass.Type;

export const BranchName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63).annotate({ identifier: "BranchName" }),
  ),
);

export type BranchName = typeof BranchName.Type;

export const BranchScalingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MaxCapacity: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SecondsUntilAutoPause: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "BranchScalingConfiguration" }),
  ),
);

export type BranchScalingConfiguration = typeof BranchScalingConfiguration.Type;

export const BranchSourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "BranchSourceIdentifier" }),
  ),
);

export type BranchSourceIdentifier = typeof BranchSourceIdentifier.Type;

export const CustomEngineName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(35),
    schemaPattern_8.annotate({ identifier: "CustomEngineName" }),
  ),
);

export type CustomEngineName = typeof CustomEngineName.Type;

export const CustomEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(60),
    schemaPattern_9.annotate({ identifier: "CustomEngineVersion" }),
  ),
);

export type CustomEngineVersion = typeof CustomEngineVersion.Type;

export const BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_10.annotate({ identifier: "BucketName" }),
  ),
);

export type BucketName = typeof BucketName.Type;

export const String255 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "String255" }),
  ),
);

export type String255 = typeof String255.Type;

export const KmsKeyIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_11.annotate({ identifier: "KmsKeyIdOrArn" }),
  ),
);

export type KmsKeyIdOrArn = typeof KmsKeyIdOrArn.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000),
    schemaPattern_10.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const CustomDBEngineVersionManifest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(51000),
      schemaPattern_12.annotate({
        identifier: "CustomDBEngineVersionManifest",
      }),
    ),
);

export type CustomDBEngineVersionManifest =
  typeof CustomDBEngineVersionManifest.Type;

export const CharacterSet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CharacterSetName: optionalKey(Schema_String),
      CharacterSetDescription: optionalKey(Schema_String),
    }).annotate({ identifier: "CharacterSet" }),
  ),
);

export type CharacterSet = typeof CharacterSet.Type;

export const CustomDBEngineVersionAMI = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ImageId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "CustomDBEngineVersionAMI" }),
  ),
);

export type CustomDBEngineVersionAMI = typeof CustomDBEngineVersionAMI.Type;

export const UpgradeTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      AutoUpgrade: optionalKey(Schema_Boolean),
      IsMajorVersionUpgrade: optionalKey(Schema_Boolean),
      SupportedEngineModes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsParallelQuery: optionalKey(Schema_Boolean),
      SupportsGlobalDatabases: optionalKey(Schema_Boolean),
      SupportsBabelfish: optionalKey(Schema_Boolean),
      SupportsLimitlessDatabase: optionalKey(Schema_Boolean),
      SupportsLocalWriteForwarding: optionalKey(Schema_Boolean),
      SupportsIntegrations: optionalKey(Schema_Boolean),
      SupportsDataGroups: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "UpgradeTarget" }),
  ),
);

export type UpgradeTarget = typeof UpgradeTarget.Type;

export const Timezone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TimezoneName: optionalKey(Schema_String),
    }).annotate({ identifier: "Timezone" }),
  ),
);

export type Timezone = typeof Timezone.Type;

export const ServerlessV2FeaturesSupport = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        MinCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaxCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ServerlessV2FeaturesSupport" }),
    ),
);

export type ServerlessV2FeaturesSupport =
  typeof ServerlessV2FeaturesSupport.Type;

export const DBCapacityReservationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "DBCapacityReservationName" }),
  ),
);

export type DBCapacityReservationName = typeof DBCapacityReservationName.Type;

export const DBInstanceClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(30),
    schemaPattern_13.annotate({ identifier: "DBInstanceClass" }),
  ),
);

export type DBInstanceClass = typeof DBInstanceClass.Type;

export const ScalingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MinCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      AutoPause: optionalKey(Schema_Boolean),
      SecondsUntilAutoPause: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TimeoutAction: optionalKey(Schema_String),
      SecondsBeforeTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ScalingConfiguration" }),
  ),
);

export type ScalingConfiguration = typeof ScalingConfiguration.Type;

export const GlobalClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_14.annotate({ identifier: "GlobalClusterIdentifier" }),
  ),
);

export type GlobalClusterIdentifier = typeof GlobalClusterIdentifier.Type;

export const ServerlessV2ScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        MinCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaxCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        SecondsUntilAutoPause: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ServerlessV2ScalingConfiguration" }),
    ),
  );

export type ServerlessV2ScalingConfiguration =
  typeof ServerlessV2ScalingConfiguration.Type;

export const DatabaseInsightsMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("standard"), Literal("advanced")]).annotate({
    identifier: "DatabaseInsightsMode",
  }),
);

export type DatabaseInsightsMode = typeof DatabaseInsightsMode.Type;

export const ClusterScalabilityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("standard"), Literal("limitless")]).annotate({
    identifier: "ClusterScalabilityType",
  }),
);

export type ClusterScalabilityType = typeof ClusterScalabilityType.Type;

export const MasterUserAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("password"), Literal("iam-db-auth")]).annotate({
      identifier: "MasterUserAuthenticationType",
    }),
);

export type MasterUserAuthenticationType =
  typeof MasterUserAuthenticationType.Type;

export const DBClusterGroupSnapshotIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_15.annotate({
        identifier: "DBClusterGroupSnapshotIdentifier",
      }),
    ),
  );

export type DBClusterGroupSnapshotIdentifier =
  typeof DBClusterGroupSnapshotIdentifier.Type;

export const ProcessorFeature = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "ProcessorFeature" }),
  ),
);

export type ProcessorFeature = typeof ProcessorFeature.Type;

export const AdditionalStorageVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeName: Schema_String,
    AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    IOPS: optionalKey(Schema_Number.check(Schema_isFinite())),
    MaxAllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
    StorageType: optionalKey(Schema_String),
  }).annotate({ identifier: "AdditionalStorageVolume" }),
);

export type AdditionalStorageVolume = typeof AdditionalStorageVolume.Type;

export const ReplicaMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("open-read-only"), Literal("mounted")]).annotate({
    identifier: "ReplicaMode",
  }),
);

export type ReplicaMode = typeof ReplicaMode.Type;

export const DBProxyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "DBProxyName" }),
  ),
);

export type DBProxyName = typeof DBProxyName.Type;

export const EngineFamily = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MYSQL"),
    Literal("POSTGRESQL"),
    Literal("SQLSERVER"),
  ]).annotate({ identifier: "EngineFamily" }),
);

export type EngineFamily = typeof EngineFamily.Type;

export const DefaultAuthScheme = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IAM_AUTH"), Literal("NONE")]).annotate({
    identifier: "DefaultAuthScheme",
  }),
);

export type DefaultAuthScheme = typeof DefaultAuthScheme.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const EndpointNetworkType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPV4"), Literal("IPV6"), Literal("DUAL")]).annotate({
    identifier: "EndpointNetworkType",
  }),
);

export type EndpointNetworkType = typeof EndpointNetworkType.Type;

export const TargetConnectionNetworkType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("IPV4"), Literal("IPV6")]).annotate({
      identifier: "TargetConnectionNetworkType",
    }),
);

export type TargetConnectionNetworkType =
  typeof TargetConnectionNetworkType.Type;

export const DBProxyEndpointName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "DBProxyEndpointName" }),
  ),
);

export type DBProxyEndpointName = typeof DBProxyEndpointName.Type;

export const DBProxyEndpointTargetRole = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("READ_WRITE"), Literal("READ_ONLY")]).annotate({
    identifier: "DBProxyEndpointTargetRole",
  }),
);

export type DBProxyEndpointTargetRole = typeof DBProxyEndpointTargetRole.Type;

export const DBShardGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "DBShardGroupIdentifier" }),
  ),
);

export type DBShardGroupIdentifier = typeof DBShardGroupIdentifier.Type;

export const DBClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_14.annotate({ identifier: "DBClusterIdentifier" }),
  ),
);

export type DBClusterIdentifier = typeof DBClusterIdentifier.Type;

export const DataGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_16.annotate({ identifier: "DataGroupName" }),
  ),
);

export type DataGroupName = typeof DataGroupName.Type;

export const EncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EncryptionContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContextMap = typeof EncryptionContextMap.Type;

export const DataGroupEndpointName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_16.annotate({ identifier: "DataGroupEndpointName" }),
  ),
);

export type DataGroupEndpointName = typeof DataGroupEndpointName.Type;

export const SourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_17.annotate({ identifier: "SourceArn" }),
  ),
);

export type SourceArn = typeof SourceArn.Type;

export const IntegrationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "IntegrationName" }),
  ),
);

export type IntegrationName = typeof IntegrationName.Type;

export const DataFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25600),
    schemaPattern_18.annotate({ identifier: "DataFilter" }),
  ),
);

export type DataFilter = typeof DataFilter.Type;

export const IntegrationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000),
    schemaPattern_10.annotate({ identifier: "IntegrationDescription" }),
  ),
);

export type IntegrationDescription = typeof IntegrationDescription.Type;

export const DataRules = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2097152).annotate({ identifier: "DataRules" }),
  ),
);

export type DataRules = typeof DataRules.Type;

export const IntegrationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_19.annotate({ identifier: "IntegrationArn" }),
  ),
);

export type IntegrationArn = typeof IntegrationArn.Type;

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("creating"),
    Literal("active"),
    Literal("modifying"),
    Literal("failed"),
    Literal("deleting"),
    Literal("syncing"),
    Literal("needs_attention"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = typeof IntegrationStatus.Type;

export const IntegrationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: Schema_String,
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "IntegrationError" }),
);

export type IntegrationError = typeof IntegrationError.Type;

export const IntegrationStatistics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationLagMilliseconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TablesReplicating: optionalKey(Schema_Number.check(Schema_isFinite())),
      TablesErrored: optionalKey(Schema_Number.check(Schema_isFinite())),
      TablesDropped: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "IntegrationStatistics" }),
  ),
);

export type IntegrationStatistics = typeof IntegrationStatistics.Type;

export const BlueGreenDeploymentIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_14.annotate({
        identifier: "BlueGreenDeploymentIdentifier",
      }),
    ),
);

export type BlueGreenDeploymentIdentifier =
  typeof BlueGreenDeploymentIdentifier.Type;

export const DBClusterGroupResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_20.annotate({ identifier: "DBClusterGroupResourceId" }),
  ),
);

export type DBClusterGroupResourceId = typeof DBClusterGroupResourceId.Type;

export const DataGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_21.annotate({ identifier: "DataGroupIdentifier" }),
  ),
);

export type DataGroupIdentifier = typeof DataGroupIdentifier.Type;

export const IntegrationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_11.annotate({ identifier: "IntegrationIdentifier" }),
  ),
);

export type IntegrationIdentifier = typeof IntegrationIdentifier.Type;

export const DBProxyTargetGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "DBProxyTargetGroupName" }),
  ),
);

export type DBProxyTargetGroupName = typeof DBProxyTargetGroupName.Type;

export const AccountQuota = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountQuotaName: optionalKey(Schema_String),
      Used: optionalKey(Schema_Number.check(Schema_isFinite())),
      Max: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "AccountQuota" }),
  ),
);

export type AccountQuota = typeof AccountQuota.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Values: awsXmlList(Schema_Array(Schema_String), "Value", true),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Marker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(340).annotate({ identifier: "Marker" }),
  ),
);

export type Marker = typeof Marker.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CertificateIdentifier: optionalKey(Schema_String),
      CertificateType: optionalKey(Schema_String),
      Thumbprint: optionalKey(Schema_String),
      ValidFrom: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ValidTill: optionalKey(Schema_String.annotate({ format: "date-time" })),
      CertificateArn: optionalKey(Schema_String),
      CustomerOverride: optionalKey(Schema_Boolean),
      CustomerOverrideValidTill: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "Certificate" }),
  ),
);

export type Certificate = typeof Certificate.Type;

export const DBClusterBacktrack = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterIdentifier: optionalKey(Schema_String),
      BacktrackIdentifier: optionalKey(Schema_String),
      BacktrackTo: optionalKey(Schema_String.annotate({ format: "date-time" })),
      BacktrackedFrom: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      BacktrackRequestCreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterBacktrack" }),
  ),
);

export type DBClusterBacktrack = typeof DBClusterBacktrack.Type;

export const DBClusterEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterEndpointIdentifier: optionalKey(Schema_String),
      DBClusterIdentifier: optionalKey(Schema_String),
      DBClusterEndpointResourceIdentifier: optionalKey(Schema_String),
      Endpoint: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      EndpointType: optionalKey(Schema_String),
      CustomEndpointType: optionalKey(Schema_String),
      StaticMembers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ExcludedMembers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterEndpointArn: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterEndpoint" }),
  ),
);

export type DBClusterEndpoint = typeof DBClusterEndpoint.Type;

export const DBClusterResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_22.annotate({ identifier: "DBClusterResourceId" }),
  ),
);

export type DBClusterResourceId = typeof DBClusterResourceId.Type;

export const DBClusterGroupMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(340).annotate({ identifier: "DBClusterGroupMarker" }),
  ),
);

export type DBClusterGroupMarker = typeof DBClusterGroupMarker.Type;

export const DBClusterGroupSnapshotType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("manual"),
    Literal("automated"),
    Literal("awsbackup"),
  ]).annotate({ identifier: "DBClusterGroupSnapshotType" }),
);

export type DBClusterGroupSnapshotType = typeof DBClusterGroupSnapshotType.Type;

export const DescribeDBLogFilesDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LogFileName: optionalKey(Schema_String),
      LastWritten: optionalKey(Schema_Number.check(Schema_isFinite())),
      Size: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "DescribeDBLogFilesDetails" }),
  ),
);

export type DescribeDBLogFilesDetails = typeof DescribeDBLogFilesDetails.Type;

export const Engine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "Engine" }),
  ),
);

export type Engine = typeof Engine.Type;

export const MajorEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "MajorEngineVersion" }),
  ),
);

export type MajorEngineVersion = typeof MajorEngineVersion.Type;

export const DBClusterAutomatedBackupsArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_23.annotate({ identifier: "DBClusterAutomatedBackupsArn" }),
    ),
);

export type DBClusterAutomatedBackupsArn =
  typeof DBClusterAutomatedBackupsArn.Type;

export const EventCategoriesMap = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceType: optionalKey(Schema_String),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
    }).annotate({ identifier: "EventCategoriesMap" }),
  ),
);

export type EventCategoriesMap = typeof EventCategoriesMap.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("db-instance"),
    Literal("db-parameter-group"),
    Literal("db-security-group"),
    Literal("db-snapshot"),
    Literal("db-cluster"),
    Literal("db-cluster-snapshot"),
    Literal("custom-engine-version"),
    Literal("db-proxy"),
    Literal("blue-green-deployment"),
    Literal("db-shard-group"),
    Literal("zero-etl"),
    Literal("db-cluster-group"),
    Literal("integration-s3tables"),
    Literal("db-cluster-group-snapshot"),
    Literal("data-group"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const SourceRegion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RegionName: optionalKey(Schema_String),
      Endpoint: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      SupportsDBInstanceAutomatedBackupsReplication:
        optionalKey(Schema_Boolean),
    }).annotate({ identifier: "SourceRegion" }),
  ),
);

export type SourceRegion = typeof SourceRegion.Type;

export const AuditPolicyState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("locked"), Literal("unlocked")]).annotate({
    identifier: "AuditPolicyState",
  }),
);

export type AuditPolicyState = typeof AuditPolicyState.Type;

export const ActivityStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("stopped"),
    Literal("starting"),
    Literal("started"),
    Literal("stopping"),
  ]).annotate({ identifier: "ActivityStreamStatus" }),
);

export type ActivityStreamStatus = typeof ActivityStreamStatus.Type;

export const ActivityStreamMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("sync"), Literal("async")]).annotate({
    identifier: "ActivityStreamMode",
  }),
);

export type ActivityStreamMode = typeof ActivityStreamMode.Type;

export const ActivityStreamPolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("locked"),
    Literal("unlocked"),
    Literal("locking-policy"),
    Literal("unlocking-policy"),
  ]).annotate({ identifier: "ActivityStreamPolicyStatus" }),
);

export type ActivityStreamPolicyStatus = typeof ActivityStreamPolicyStatus.Type;

export const CustomEngineVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("inactive"),
    Literal("inactive-except-restore"),
  ]).annotate({ identifier: "CustomEngineVersionStatus" }),
);

export type CustomEngineVersionStatus = typeof CustomEngineVersionStatus.Type;

export const EndDateType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unlimited"), Literal("limited")]).annotate({
    identifier: "EndDateType",
  }),
);

export type EndDateType = typeof EndDateType.Type;

export const CloudwatchLogsExportConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EnableLogTypes: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        DisableLogTypes: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }).annotate({ identifier: "CloudwatchLogsExportConfiguration" }),
    ),
  );

export type CloudwatchLogsExportConfiguration =
  typeof CloudwatchLogsExportConfiguration.Type;

export const AwsBackupRecoveryPointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(43),
    isMaxCodePoints(350),
    schemaPattern_24.annotate({ identifier: "AwsBackupRecoveryPointArn" }),
  ),
);

export type AwsBackupRecoveryPointArn = typeof AwsBackupRecoveryPointArn.Type;

export const AutomationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("full"), Literal("all-paused")]).annotate({
    identifier: "AutomationMode",
  }),
);

export type AutomationMode = typeof AutomationMode.Type;

export const ModifyAdditionalStorageVolume = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeName: Schema_String,
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      IOPS: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxAllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageType: optionalKey(Schema_String),
      SetForDelete: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ModifyAdditionalStorageVolume" }),
);

export type ModifyAdditionalStorageVolume =
  typeof ModifyAdditionalStorageVolume.Type;

export const ConnectionPoolConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        MaxConnectionsPercent: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaxIdleConnectionsPercent: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        ConnectionBorrowTimeout: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        SessionPinningFilters: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        InitQuery: optionalKey(Schema_String.annotate({ format: "password" })),
      }).annotate({ identifier: "ConnectionPoolConfiguration" }),
    ),
);

export type ConnectionPoolConfiguration =
  typeof ConnectionPoolConfiguration.Type;

export const RecommendedActionUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionId: Schema_String,
    Status: Schema_String,
  }).annotate({ identifier: "RecommendedActionUpdate" }),
);

export type RecommendedActionUpdate = typeof RecommendedActionUpdate.Type;

export const MoveDataGroupOperation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("prepare-move"),
    Literal("execute-move"),
    Literal("cancel-move"),
  ]).annotate({ identifier: "MoveDataGroupOperation" }),
);

export type MoveDataGroupOperation = typeof MoveDataGroupOperation.Type;

export const MaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_25.annotate({ identifier: "MaintenanceWindow" }),
  ),
);

export type MaintenanceWindow = typeof MaintenanceWindow.Type;

export const BackupWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_26.annotate({ identifier: "BackupWindow" }),
  ),
);

export type BackupWindow = typeof BackupWindow.Type;

export const TableIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_27.annotate({ identifier: "TableIdentifier" }),
  ),
);

export type TableIdentifier = typeof TableIdentifier.Type;

export const PendingMaintenanceAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Action: optionalKey(Schema_String),
      AutoAppliedAfterDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ForcedApplyDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      OptInStatus: optionalKey(Schema_String),
      CurrentApplyDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Description: optionalKey(Schema_String),
    }).annotate({ identifier: "PendingMaintenanceAction" }),
  ),
);

export type PendingMaintenanceAction = typeof PendingMaintenanceAction.Type;

export const EC2SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(Schema_String),
      EC2SecurityGroupName: optionalKey(Schema_String),
      EC2SecurityGroupId: optionalKey(Schema_String),
      EC2SecurityGroupOwnerId: optionalKey(Schema_String),
    }).annotate({ identifier: "EC2SecurityGroup" }),
  ),
);

export type EC2SecurityGroup = typeof EC2SecurityGroup.Type;

export const IPRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(Schema_String),
      CIDRIP: optionalKey(Schema_String),
    }).annotate({ identifier: "IPRange" }),
  ),
);

export type IPRange = typeof IPRange.Type;

export const AvailableCapacityPerAvailabilityZone =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        AvailableCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "AvailableCapacityPerAvailabilityZone" }),
    ),
  );

export type AvailableCapacityPerAvailabilityZone =
  typeof AvailableCapacityPerAvailabilityZone.Type;

export const DBCapacityReservationCommitmentInfo =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CommittedCapacityPerAvailabilityZone: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        CommitmentEndDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "DBCapacityReservationCommitmentInfo" }),
    ),
  );

export type DBCapacityReservationCommitmentInfo =
  typeof DBCapacityReservationCommitmentInfo.Type;

export const DBCapacityReservationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("expired"),
    Literal("cancelled"),
    Literal("pending"),
    Literal("failed"),
    Literal("assessing"),
    Literal("scheduled"),
    Literal("delayed"),
    Literal("unsupported"),
  ]).annotate({ identifier: "DBCapacityReservationState" }),
);

export type DBCapacityReservationState = typeof DBCapacityReservationState.Type;

export const StorageEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("none"), Literal("sse-kms"), Literal("sse-rds")]).annotate({
    identifier: "StorageEncryptionType",
  }),
);

export type StorageEncryptionType = typeof StorageEncryptionType.Type;

export const DBAndClusterArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(39),
    isMaxCodePoints(255),
    schemaPattern_28.annotate({ identifier: "DBAndClusterArn" }),
  ),
);

export type DBAndClusterArn = typeof DBAndClusterArn.Type;

export const BlueGreenDeploymentTask = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "BlueGreenDeploymentTask" }),
  ),
);

export type BlueGreenDeploymentTask = typeof BlueGreenDeploymentTask.Type;

export const BranchStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("creating"),
    Literal("available"),
    Literal("deleting"),
    Literal("failed"),
    Literal("insufficient-capacity"),
    Literal("incompatible-network"),
  ]).annotate({ identifier: "BranchStatus" }),
);

export type BranchStatus = typeof BranchStatus.Type;

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VpcSecurityGroupId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "VpcSecurityGroupMembership" }),
  ),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

export const DBClusterOptionGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterOptionGroupName: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterOptionGroupStatus" }),
  ),
);

export type DBClusterOptionGroupStatus = typeof DBClusterOptionGroupStatus.Type;

export const UpgradeRolloutOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("first"), Literal("second"), Literal("last")]).annotate({
    identifier: "UpgradeRolloutOrder",
  }),
);

export type UpgradeRolloutOrder = typeof UpgradeRolloutOrder.Type;

export const DBClusterStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StatusType: optionalKey(Schema_String),
      Normal: optionalKey(Schema_Boolean),
      Status: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterStatusInfo" }),
  ),
);

export type DBClusterStatusInfo = typeof DBClusterStatusInfo.Type;

export const DBClusterMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBInstanceIdentifier: optionalKey(Schema_String),
      IsClusterWriter: optionalKey(Schema_Boolean),
      DBClusterParameterGroupStatus: optionalKey(Schema_String),
      PromotionTier: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "DBClusterMember" }),
  ),
);

export type DBClusterMember = typeof DBClusterMember.Type;

export const DBClusterRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RoleArn: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      FeatureName: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterRole" }),
  ),
);

export type DBClusterRole = typeof DBClusterRole.Type;

export const ScalingConfigurationInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MinCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      AutoPause: optionalKey(Schema_Boolean),
      SecondsUntilAutoPause: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TimeoutAction: optionalKey(Schema_String),
      SecondsBeforeTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ScalingConfigurationInfo" }),
  ),
);

export type ScalingConfigurationInfo = typeof ScalingConfigurationInfo.Type;

export const DomainMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Domain: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      FQDN: optionalKey(Schema_String),
      IAMRoleName: optionalKey(Schema_String),
      OU: optionalKey(Schema_String),
      AuthSecretArn: optionalKey(Schema_String),
      DnsIps: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "DomainMembership" }),
  ),
);

export type DomainMembership = typeof DomainMembership.Type;

export const WriteForwardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enabled"),
    Literal("disabled"),
    Literal("enabling"),
    Literal("disabling"),
    Literal("unknown"),
  ]).annotate({ identifier: "WriteForwardingStatus" }),
);

export type WriteForwardingStatus = typeof WriteForwardingStatus.Type;

export const ServerlessV2ScalingConfigurationInfo =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        MinCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaxCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        SecondsUntilAutoPause: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ServerlessV2ScalingConfigurationInfo" }),
    ),
  );

export type ServerlessV2ScalingConfigurationInfo =
  typeof ServerlessV2ScalingConfigurationInfo.Type;

export const MasterUserSecret = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SecretArn: optionalKey(Schema_String),
      SecretStatus: optionalKey(Schema_String),
      KmsKeyId: optionalKey(Schema_String),
    }).annotate({ identifier: "MasterUserSecret" }),
  ),
);

export type MasterUserSecret = typeof MasterUserSecret.Type;

export const LocalWriteForwardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enabled"),
    Literal("disabled"),
    Literal("enabling"),
    Literal("disabling"),
    Literal("requested"),
  ]).annotate({ identifier: "LocalWriteForwardingStatus" }),
);

export type LocalWriteForwardingStatus = typeof LocalWriteForwardingStatus.Type;

export const CertificateDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CAIdentifier: optionalKey(Schema_String),
      ValidTill: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "CertificateDetails" }),
  ),
);

export type CertificateDetails = typeof CertificateDetails.Type;

export const DataGroupDomainIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(26),
    isMaxCodePoints(26),
    schemaPattern_29.annotate({ identifier: "DataGroupDomainIdentifier" }),
  ),
);

export type DataGroupDomainIdentifier = typeof DataGroupDomainIdentifier.Type;

export const RoutingEndpointConfigurationParameterMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      isPropertyNames(Schema_String).annotate({
        identifier: "RoutingEndpointConfigurationParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type RoutingEndpointConfigurationParameterMap =
  typeof RoutingEndpointConfigurationParameterMap.Type;

export const DBClusterGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("creating"),
    Literal("available"),
    Literal("deleting"),
    Literal("modifying"),
    Literal("incompatible-restore"),
    Literal("upgrading"),
  ]).annotate({ identifier: "DBClusterGroupStatus" }),
);

export type DBClusterGroupStatus = typeof DBClusterGroupStatus.Type;

export const DBClusterGroupPendingModifiedValues =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EngineVersion: optionalKey(Schema_String),
      }).annotate({ identifier: "DBClusterGroupPendingModifiedValues" }),
    ),
  );

export type DBClusterGroupPendingModifiedValues =
  typeof DBClusterGroupPendingModifiedValues.Type;

export const DBClusterGroupMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterArn: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterGroupMember" }),
  ),
);

export type DBClusterGroupMember = typeof DBClusterGroupMember.Type;

export const DBClusterGroupSnapshotArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_30.annotate({ identifier: "DBClusterGroupSnapshotArn" }),
  ),
);

export type DBClusterGroupSnapshotArn = typeof DBClusterGroupSnapshotArn.Type;

export const DBClusterGroupEngine = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("aurora-postgresql"), Literal("aurora-mysql")]).annotate({
    identifier: "DBClusterGroupEngine",
  }),
);

export type DBClusterGroupEngine = typeof DBClusterGroupEngine.Type;

export const DBClusterGroupSnapshotStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("available"),
      Literal("creating"),
      Literal("deleting"),
      Literal("failed"),
    ]).annotate({ identifier: "DBClusterGroupSnapshotStatus" }),
);

export type DBClusterGroupSnapshotStatus =
  typeof DBClusterGroupSnapshotStatus.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Address: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      HostedZoneId: optionalKey(Schema_String),
    }).annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const PrimaryEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Address: optionalKey(Schema_String),
      HostedZoneId: optionalKey(Schema_String),
    }).annotate({ identifier: "PrimaryEndpoint" }),
  ),
);

export type PrimaryEndpoint = typeof PrimaryEndpoint.Type;

export const DBSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBSecurityGroupName: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "DBSecurityGroupMembership" }),
  ),
);

export type DBSecurityGroupMembership = typeof DBSecurityGroupMembership.Type;

export const DBParameterGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBParameterGroupName: optionalKey(Schema_String),
      ParameterApplyStatus: optionalKey(Schema_String),
    }).annotate({ identifier: "DBParameterGroupStatus" }),
  ),
);

export type DBParameterGroupStatus = typeof DBParameterGroupStatus.Type;

export const OptionGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OptionGroupName: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "OptionGroupMembership" }),
  ),
);

export type OptionGroupMembership = typeof OptionGroupMembership.Type;

export const DBInstanceStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StatusType: optionalKey(Schema_String),
      Normal: optionalKey(Schema_Boolean),
      Status: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "DBInstanceStatusInfo" }),
  ),
);

export type DBInstanceStatusInfo = typeof DBInstanceStatusInfo.Type;

export const DBInstanceRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RoleArn: optionalKey(Schema_String),
      FeatureName: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "DBInstanceRole" }),
  ),
);

export type DBInstanceRole = typeof DBInstanceRole.Type;

export const DBInstanceAutomatedBackupsReplication =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBInstanceAutomatedBackupsArn: optionalKey(Schema_String),
      }).annotate({ identifier: "DBInstanceAutomatedBackupsReplication" }),
    ),
  );

export type DBInstanceAutomatedBackupsReplication =
  typeof DBInstanceAutomatedBackupsReplication.Type;

export const AdditionalStorageVolumeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        VolumeName: optionalKey(Schema_String),
        StorageVolumeStatus: optionalKey(Schema_String),
        StorageOperationStatus: optionalKey(Schema_String),
        StorageOperationPercentProgress: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
        IOPS: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxAllocatedStorage: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
        StorageType: optionalKey(Schema_String),
      }).annotate({ identifier: "AdditionalStorageVolumeOutput" }),
    ),
);

export type AdditionalStorageVolumeOutput =
  typeof AdditionalStorageVolumeOutput.Type;

export const AuthUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "AuthUserName" }),
  ),
);

export type AuthUserName = typeof AuthUserName.Type;

export const AuthScheme = /* @__PURE__ */ initializeSchema(() =>
  Literal("SECRETS").annotate({ identifier: "AuthScheme" }),
);

export type AuthScheme = typeof AuthScheme.Type;

export const IAMAuthMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("REQUIRED"),
    Literal("ENABLED"),
  ]).annotate({ identifier: "IAMAuthMode" }),
);

export type IAMAuthMode = typeof IAMAuthMode.Type;

export const ClientPasswordAuthType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MYSQL_NATIVE_PASSWORD"),
    Literal("MYSQL_CACHING_SHA2_PASSWORD"),
    Literal("POSTGRES_SCRAM_SHA_256"),
    Literal("POSTGRES_MD5"),
    Literal("SQL_SERVER_AUTHENTICATION"),
  ]).annotate({ identifier: "ClientPasswordAuthType" }),
);

export type ClientPasswordAuthType = typeof ClientPasswordAuthType.Type;

export const DBProxyStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("modifying"),
    Literal("incompatible-network"),
    Literal("insufficient-resource-limits"),
    Literal("creating"),
    Literal("deleting"),
    Literal("suspended"),
    Literal("suspending"),
    Literal("reactivating"),
  ]).annotate({ identifier: "DBProxyStatus" }),
);

export type DBProxyStatus = typeof DBProxyStatus.Type;

export const DBProxyEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("modifying"),
    Literal("incompatible-network"),
    Literal("insufficient-resource-limits"),
    Literal("creating"),
    Literal("deleting"),
  ]).annotate({ identifier: "DBProxyEndpointStatus" }),
);

export type DBProxyEndpointStatus = typeof DBProxyEndpointStatus.Type;

export const DataGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_31.annotate({ identifier: "DataGroupArn" }),
  ),
);

export type DataGroupArn = typeof DataGroupArn.Type;

export const DataGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("creating"),
    Literal("create-failed"),
    Literal("active"),
    Literal("inaccessible-encryption-credentials"),
    Literal("preparing-for-move"),
    Literal("cancelling-move"),
    Literal("ready-to-move"),
    Literal("move-in-progress"),
    Literal("deleting"),
    Literal("restoring"),
    Literal("modifying"),
  ]).annotate({ identifier: "DataGroupStatus" }),
);

export type DataGroupStatus = typeof DataGroupStatus.Type;

export const TenantDatabasePendingModifiedValues =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        MasterUserPassword: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        TenantDBName: optionalKey(Schema_String),
      }).annotate({ identifier: "TenantDatabasePendingModifiedValues" }),
    ),
  );

export type TenantDatabasePendingModifiedValues =
  typeof TenantDatabasePendingModifiedValues.Type;

export const RestoreWindow = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EarliestTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LatestTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "RestoreWindow" }),
  ),
);

export type RestoreWindow = typeof RestoreWindow.Type;

export const DBClusterGroupAutomatedBackupArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_32.annotate({
        identifier: "DBClusterGroupAutomatedBackupArn",
      }),
    ),
  );

export type DBClusterGroupAutomatedBackupArn =
  typeof DBClusterGroupAutomatedBackupArn.Type;

export const DBClusterGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_33.annotate({ identifier: "DBClusterGroupArn" }),
  ),
);

export type DBClusterGroupArn = typeof DBClusterGroupArn.Type;

export const DBClusterGroupRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_34.annotate({ identifier: "DBClusterGroupRegion" }),
  ),
);

export type DBClusterGroupRegion = typeof DBClusterGroupRegion.Type;

export const DBClusterGroupAutomatedBackupStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("active"),
      Literal("retained"),
      Literal("deleting"),
      Literal("creating"),
    ]).annotate({ identifier: "DBClusterGroupAutomatedBackupStatus" }),
  );

export type DBClusterGroupAutomatedBackupStatus =
  typeof DBClusterGroupAutomatedBackupStatus.Type;

export const EngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_35.annotate({ identifier: "EngineVersion" }),
  ),
);

export type EngineVersion = typeof EngineVersion.Type;

export const MembershipInterval = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Start: optionalKey(Schema_String.annotate({ format: "date-time" })),
      End: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "MembershipInterval" }),
  ),
);

export type MembershipInterval = typeof MembershipInterval.Type;

export const ApplyMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("immediate"), Literal("pending-reboot")]).annotate({
    identifier: "ApplyMethod",
  }),
);

export type ApplyMethod = typeof ApplyMethod.Type;

export const DBClusterSnapshotAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AttributeName: optionalKey(Schema_String),
      AttributeValues: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
    }).annotate({ identifier: "DBClusterSnapshotAttribute" }),
  ),
);

export type DBClusterSnapshotAttribute = typeof DBClusterSnapshotAttribute.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_36.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const ConnectionPoolConfigurationInfo = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        MaxConnectionsPercent: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaxIdleConnectionsPercent: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        ConnectionBorrowTimeout: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        SessionPinningFilters: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        InitQuery: optionalKey(Schema_String.annotate({ format: "password" })),
      }).annotate({ identifier: "ConnectionPoolConfigurationInfo" }),
    ),
);

export type ConnectionPoolConfigurationInfo =
  typeof ConnectionPoolConfigurationInfo.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RDS_INSTANCE"),
    Literal("RDS_SERVERLESS_ENDPOINT"),
    Literal("TRACKED_CLUSTER"),
  ]).annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const TargetRole = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("READ_WRITE"),
    Literal("READ_ONLY"),
    Literal("UNKNOWN"),
  ]).annotate({ identifier: "TargetRole" }),
);

export type TargetRole = typeof TargetRole.Type;

export const DocLink = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Text: optionalKey(Schema_String),
      Url: optionalKey(Schema_String),
    }).annotate({ identifier: "DocLink" }),
  ),
);

export type DocLink = typeof DocLink.Type;

export const DBSnapshotAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AttributeName: optionalKey(Schema_String),
      AttributeValues: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
    }).annotate({ identifier: "DBSnapshotAttribute" }),
  ),
);

export type DBSnapshotAttribute = typeof DBSnapshotAttribute.Type;

export const OptionVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Version: optionalKey(Schema_String),
      IsDefault: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "OptionVersion" }),
  ),
);

export type OptionVersion = typeof OptionVersion.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const AvailableProcessorFeature = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      DefaultValue: optionalKey(Schema_String),
      AllowedValues: optionalKey(Schema_String),
    }).annotate({ identifier: "AvailableProcessorFeature" }),
  ),
);

export type AvailableProcessorFeature = typeof AvailableProcessorFeature.Type;

export const AvailableAdditionalStorageVolumesOption =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        SupportsStorageAutoscaling: optionalKey(Schema_Boolean),
        SupportsStorageThroughput: optionalKey(Schema_Boolean),
        SupportsIops: optionalKey(Schema_Boolean),
        StorageType: optionalKey(Schema_String),
        MinStorageSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxStorageSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        MinIops: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxIops: optionalKey(Schema_Number.check(Schema_isFinite())),
        MinIopsPerGib: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaxIopsPerGib: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MinStorageThroughput: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaxStorageThroughput: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "AvailableAdditionalStorageVolumesOption" }),
    ),
  );

export type AvailableAdditionalStorageVolumesOption =
  typeof AvailableAdditionalStorageVolumesOption.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RecurringChargeAmount: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RecurringChargeFrequency: optionalKey(Schema_String),
    }).annotate({ identifier: "RecurringCharge" }),
  ),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const OptionSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Value: optionalKey(Schema_String.annotate({ format: "password" })),
      DefaultValue: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      ApplyType: optionalKey(Schema_String),
      DataType: optionalKey(Schema_String),
      AllowedValues: optionalKey(Schema_String),
      IsModifiable: optionalKey(Schema_Boolean),
      IsCollection: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "OptionSetting" }),
  ),
);

export type OptionSetting = typeof OptionSetting.Type;

export const SubnetGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_37.annotate({ identifier: "SubnetGroupName" }),
  ),
);

export type SubnetGroupName = typeof SubnetGroupName.Type;

export const PendingCloudwatchLogsExports = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LogTypesToEnable: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        LogTypesToDisable: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }).annotate({ identifier: "PendingCloudwatchLogsExports" }),
    ),
);

export type PendingCloudwatchLogsExports =
  typeof PendingCloudwatchLogsExports.Type;

export const LimitlessDatabaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("not-in-use"),
    Literal("enabled"),
    Literal("disabled"),
    Literal("enabling"),
    Literal("disabling"),
    Literal("modifying-max-capacity"),
    Literal("error"),
  ]).annotate({ identifier: "LimitlessDatabaseStatus" }),
);

export type LimitlessDatabaseStatus = typeof LimitlessDatabaseStatus.Type;

export const RoutingEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("modifying"),
    Literal("incompatible-network"),
    Literal("insufficient-resource-limits"),
    Literal("creating"),
    Literal("deleting"),
  ]).annotate({ identifier: "RoutingEndpointStatus" }),
);

export type RoutingEndpointStatus = typeof RoutingEndpointStatus.Type;

export const Outpost = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(Schema_String),
    }).annotate({ identifier: "Outpost" }),
  ),
);

export type Outpost = typeof Outpost.Type;

export const GlobalClusterMemberSynchronizationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("connected"), Literal("pending-resync")]).annotate({
      identifier: "GlobalClusterMemberSynchronizationStatus",
    }),
  );

export type GlobalClusterMemberSynchronizationStatus =
  typeof GlobalClusterMemberSynchronizationStatus.Type;

export const FailoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("failing-over"),
    Literal("cancelling"),
  ]).annotate({ identifier: "FailoverStatus" }),
);

export type FailoverStatus = typeof FailoverStatus.Type;

export const LifecycleSupportName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("open-source-rds-standard-support"),
    Literal("open-source-rds-extended-support"),
  ]).annotate({ identifier: "LifecycleSupportName" }),
);

export type LifecycleSupportName = typeof LifecycleSupportName.Type;

export const TargetState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REGISTERING"),
    Literal("AVAILABLE"),
    Literal("UNAVAILABLE"),
    Literal("UNUSED"),
  ]).annotate({ identifier: "TargetState" }),
);

export type TargetState = typeof TargetState.Type;

export const TargetHealthReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNREACHABLE"),
    Literal("CONNECTION_FAILED"),
    Literal("AUTH_FAILURE"),
    Literal("PENDING_PROXY_CAPACITY"),
    Literal("INVALID_REPLICATION_STATE"),
    Literal("PROMOTED"),
  ]).annotate({ identifier: "TargetHealthReason" }),
);

export type TargetHealthReason = typeof TargetHealthReason.Type;

export const RecommendedActionParameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "RecommendedActionParameter" }),
  ),
);

export type RecommendedActionParameter = typeof RecommendedActionParameter.Type;

export const ContextAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "ContextAttribute" }),
  ),
);

export type ContextAttribute = typeof ContextAttribute.Type;

export const MinimumEngineVersionPerAllowedValue =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AllowedValue: optionalKey(Schema_String),
        MinimumEngineVersion: optionalKey(Schema_String),
      }).annotate({ identifier: "MinimumEngineVersionPerAllowedValue" }),
    ),
  );

export type MinimumEngineVersionPerAllowedValue =
  typeof MinimumEngineVersionPerAllowedValue.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      From: optionalKey(Schema_Number.check(Schema_isFinite())),
      To: optionalKey(Schema_Number.check(Schema_isFinite())),
      Step: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Range" }),
  ),
);

export type Range = typeof Range.Type;

export const DoubleRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      From: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      To: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DoubleRange" }),
  ),
);

export type DoubleRange = typeof DoubleRange.Type;

export const ScalarReferenceDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Value: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ScalarReferenceDetails" }),
  ),
);

export type ScalarReferenceDetails = typeof ScalarReferenceDetails.Type;

export const PerformanceInsightsMetricDimensionGroup =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Dimensions: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        Group: optionalKey(Schema_String),
        Limit: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "PerformanceInsightsMetricDimensionGroup" }),
    ),
  );

export type PerformanceInsightsMetricDimensionGroup =
  typeof PerformanceInsightsMetricDimensionGroup.Type;

export const AddDBClusterToDBClusterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterGroupIdentifier: DBClusterGroupIdentifier,
      DBClusterIdentifier: Schema_String,
      DBClusterGroupUpgradeWave: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }),
  );

export type AddDBClusterToDBClusterGroupMessage =
  typeof AddDBClusterToDBClusterGroupMessage.Type;

export const DeleteDBClusterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBClusterGroupIdentifier: DBClusterGroupIdentifier,
      DeleteAutomatedBackups: optionalKey(Schema_Boolean),
    }),
);

export type DeleteDBClusterGroupMessage =
  typeof DeleteDBClusterGroupMessage.Type;

export const RemoveDBClusterFromDBClusterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterGroupIdentifier: DBClusterGroupIdentifier,
      DBClusterIdentifier: Schema_String,
    }),
  );

export type RemoveDBClusterFromDBClusterGroupMessage =
  typeof RemoveDBClusterFromDBClusterGroupMessage.Type;

export const AddRoleToDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBClusterIdentifier: Schema_String,
    RoleArn: IAMRoleArn,
    FeatureName: optionalKey(Schema_String),
  }),
);

export type AddRoleToDBClusterMessage = typeof AddRoleToDBClusterMessage.Type;

export const RemoveRoleFromDBClusterMessage = AddRoleToDBClusterMessage;

export type RemoveRoleFromDBClusterMessage =
  typeof RemoveRoleFromDBClusterMessage.Type;

export const DBClusterAssociatedRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: IAMRoleArn,
    FeatureName: optionalKey(Schema_String),
  }).annotate({ identifier: "DBClusterAssociatedRole" }),
);

export type DBClusterAssociatedRole = typeof DBClusterAssociatedRole.Type;

export const AddSourceIdentifierToSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EventSubscription: optionalKey(EventSubscription),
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
    Struct({
      Marker: optionalKey(Schema_String),
      EventSubscriptionsList: optionalKey(
        awsXmlList(Schema_Array(EventSubscription), "EventSubscription", true),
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
  Struct({
    ResourceName: Schema_String,
    Tags: awsXmlList(Schema_Array(Tag), "Tag", true),
  }),
);

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessage.Type;

export const CopyDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDBClusterParameterGroupIdentifier: Schema_String,
      TargetDBClusterParameterGroupIdentifier: Schema_String,
      TargetDBClusterParameterGroupDescription: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CopyDBClusterParameterGroupMessage =
  typeof CopyDBClusterParameterGroupMessage.Type;

export const CopyDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceDBClusterSnapshotIdentifier: Schema_String,
      TargetDBClusterSnapshotIdentifier: Schema_String,
      KmsKeyId: optionalKey(Schema_String),
      PreSignedUrl: optionalKey(Schema_String.annotate({ format: "password" })),
      CopyTags: optionalKey(Schema_Boolean),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CopyDBClusterSnapshotMessage =
  typeof CopyDBClusterSnapshotMessage.Type;

export const CopyDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceDBParameterGroupIdentifier: Schema_String,
      TargetDBParameterGroupIdentifier: Schema_String,
      TargetDBParameterGroupDescription: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CopyDBParameterGroupMessage =
  typeof CopyDBParameterGroupMessage.Type;

export const CopyOptionGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceOptionGroupIdentifier: Schema_String,
    TargetOptionGroupIdentifier: Schema_String,
    TargetOptionGroupDescription: Schema_String,
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CopyOptionGroupMessage = typeof CopyOptionGroupMessage.Type;

export const CreateDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBClusterIdentifier: Schema_String,
      DBClusterEndpointIdentifier: Schema_String,
      EndpointType: Schema_String,
      StaticMembers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ExcludedMembers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateDBClusterEndpointMessage =
  typeof CreateDBClusterEndpointMessage.Type;

export const CreateDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterParameterGroupName: Schema_String,
      DBParameterGroupFamily: Schema_String,
      Description: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateDBClusterParameterGroupMessage =
  typeof CreateDBClusterParameterGroupMessage.Type;

export const CreateDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBClusterSnapshotIdentifier: Schema_String,
      DBClusterIdentifier: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateDBClusterSnapshotMessage =
  typeof CreateDBClusterSnapshotMessage.Type;

export const CreateDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBParameterGroupName: Schema_String,
      DBParameterGroupFamily: Schema_String,
      Description: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateDBParameterGroupMessage =
  typeof CreateDBParameterGroupMessage.Type;

export const CreateDBSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBSecurityGroupName: Schema_String,
      DBSecurityGroupDescription: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateDBSecurityGroupMessage =
  typeof CreateDBSecurityGroupMessage.Type;

export const CreateDBShardGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBShardGroupIdentifier: Schema_String,
    DBClusterIdentifier: Schema_String,
    ComputeRedundancy: optionalKey(Schema_Number.check(Schema_isFinite())),
    MaxACU: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MinACU: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PubliclyAccessible: optionalKey(Schema_Boolean),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateDBShardGroupMessage = typeof CreateDBShardGroupMessage.Type;

export const CreateDBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBSnapshotIdentifier: Schema_String,
    DBInstanceIdentifier: Schema_String,
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateDBSnapshotMessage = typeof CreateDBSnapshotMessage.Type;

export const CreateDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBSubnetGroupName: Schema_String,
    DBSubnetGroupDescription: Schema_String,
    SubnetIds: awsXmlList(
      Schema_Array(Schema_String),
      "SubnetIdentifier",
      true,
    ),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateDBSubnetGroupMessage = typeof CreateDBSubnetGroupMessage.Type;

export const CreateEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscriptionName: Schema_String,
      SnsTopicArn: Schema_String,
      SourceType: optionalKey(Schema_String),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      SourceIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SourceId", true),
      ),
      Enabled: optionalKey(Schema_Boolean),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateEventSubscriptionMessage =
  typeof CreateEventSubscriptionMessage.Type;

export const CreateOptionGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptionGroupName: Schema_String,
    EngineName: Schema_String,
    MajorEngineVersion: Schema_String,
    OptionGroupDescription: Schema_String,
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateOptionGroupMessage = typeof CreateOptionGroupMessage.Type;

export const CreateTenantDatabaseMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBInstanceIdentifier: Schema_String,
      TenantDBName: Schema_String,
      MasterUsername: Schema_String,
      MasterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      CharacterSetName: optionalKey(Schema_String),
      NcharCharacterSetName: optionalKey(Schema_String),
      ManageMasterUserPassword: optionalKey(Schema_Boolean),
      MasterUserSecretKmsKeyId: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateTenantDatabaseMessage =
  typeof CreateTenantDatabaseMessage.Type;

export const TagListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type TagListMessage = typeof TagListMessage.Type;

export const PurchaseReservedDBInstancesOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedDBInstancesOfferingId: Schema_String,
      ReservedDBInstanceId: optionalKey(Schema_String),
      DBInstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type PurchaseReservedDBInstancesOfferingMessage =
  typeof PurchaseReservedDBInstancesOfferingMessage.Type;

export const StartDBInstanceAutomatedBackupsReplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDBInstanceArn: Schema_String,
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      KmsKeyId: optionalKey(Schema_String),
      PreSignedUrl: optionalKey(Schema_String.annotate({ format: "password" })),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type StartDBInstanceAutomatedBackupsReplicationMessage =
  typeof StartDBInstanceAutomatedBackupsReplicationMessage.Type;

export const TagSpecification = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceType: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "TagSpecification" }),
  ),
);

export type TagSpecification = typeof TagSpecification.Type;

export const DBSnapshotTenantDatabase = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBSnapshotIdentifier: optionalKey(Schema_String),
      DBInstanceIdentifier: optionalKey(Schema_String),
      DbiResourceId: optionalKey(Schema_String),
      EngineName: optionalKey(Schema_String),
      SnapshotType: optionalKey(Schema_String),
      TenantDatabaseCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TenantDBName: optionalKey(Schema_String),
      MasterUsername: optionalKey(Schema_String),
      TenantDatabaseResourceId: optionalKey(Schema_String),
      CharacterSetName: optionalKey(Schema_String),
      DBSnapshotTenantDatabaseARN: optionalKey(Schema_String),
      NcharCharacterSetName: optionalKey(Schema_String),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "DBSnapshotTenantDatabase" }),
  ),
);

export type DBSnapshotTenantDatabase = typeof DBSnapshotTenantDatabase.Type;

export const CancelDBCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBCapacityReservationIdentifier: DBCapacityReservationIdentifier,
    }),
  );

export type CancelDBCapacityReservationRequest =
  typeof CancelDBCapacityReservationRequest.Type;

export const StartDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    DBCapacityReservationIdentifier: optionalKey(
      DBCapacityReservationIdentifier,
    ),
  }),
);

export type StartDBInstanceMessage = typeof StartDBInstanceMessage.Type;

export const ExportTask1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ExportTaskIdentifier: optionalKey(Schema_String),
      SourceArn: optionalKey(Schema_String),
      ExportOnly: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SnapshotTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskEndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      S3Bucket: optionalKey(Schema_String),
      S3Prefix: optionalKey(Schema_String),
      IamRoleArn: optionalKey(Schema_String),
      KmsKeyId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      PercentProgress: optionalKey(Schema_Number.check(Schema_isFinite())),
      TotalExtractedDataInGB: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      FailureCause: optionalKey(Schema_String),
      WarningMessage: optionalKey(Schema_String),
      SourceType: optionalKey(ExportSourceType),
    }),
  ),
);

export type ExportTask1 = typeof ExportTask1.Type;

export const ExportTask = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ExportTaskIdentifier: optionalKey(Schema_String),
      SourceArn: optionalKey(Schema_String),
      ExportOnly: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SnapshotTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskEndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      S3Bucket: optionalKey(Schema_String),
      S3Prefix: optionalKey(Schema_String),
      IamRoleArn: optionalKey(Schema_String),
      KmsKeyId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      PercentProgress: optionalKey(Schema_Number.check(Schema_isFinite())),
      TotalExtractedDataInGB: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      FailureCause: optionalKey(Schema_String),
      WarningMessage: optionalKey(Schema_String),
      SourceType: optionalKey(ExportSourceType),
    }).annotate({ identifier: "ExportTask" }),
  ),
);

export type ExportTask = typeof ExportTask.Type;

export const CopyDBClusterParameterGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterParameterGroup: optionalKey(DBClusterParameterGroup),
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
      Struct({
        Marker: optionalKey(Schema_String),
        DBClusterParameterGroups: optionalKey(
          awsXmlList(
            Schema_Array(DBClusterParameterGroup),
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
    Struct({
      DBParameterGroup: optionalKey(DBParameterGroup),
    }),
  ),
);

export type CopyDBParameterGroupResult = typeof CopyDBParameterGroupResult.Type;

export const CreateDBParameterGroupResult = CopyDBParameterGroupResult;

export type CreateDBParameterGroupResult =
  typeof CreateDBParameterGroupResult.Type;

export const DBParameterGroupsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      DBParameterGroups: optionalKey(
        awsXmlList(Schema_Array(DBParameterGroup), "DBParameterGroup", true),
      ),
    }),
  ),
);

export type DBParameterGroupsMessage = typeof DBParameterGroupsMessage.Type;

export const SwitchoverDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceMember: optionalKey(DatabaseArn),
      TargetMember: optionalKey(DatabaseArn),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "SwitchoverDetail" }),
  ),
);

export type SwitchoverDetail = typeof SwitchoverDetail.Type;

export const CreateBranchMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchName: BranchName,
    ScalingConfiguration: optionalKey(BranchScalingConfiguration),
    SourceBranchName: optionalKey(BranchSourceIdentifier),
    SourceDBClusterIdentifier: BranchSourceIdentifier,
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    TtlSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
  }),
);

export type CreateBranchMessage = typeof CreateBranchMessage.Type;

export const DeleteBranchMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchName: BranchSourceIdentifier,
    DBClusterIdentifier: BranchSourceIdentifier,
  }),
);

export type DeleteBranchMessage = typeof DeleteBranchMessage.Type;

export const DeleteCustomDBEngineVersionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Engine: CustomEngineName,
      EngineVersion: CustomEngineVersion,
    }),
  );

export type DeleteCustomDBEngineVersionMessage =
  typeof DeleteCustomDBEngineVersionMessage.Type;

export const CreateCustomDBEngineVersionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Engine: CustomEngineName,
      EngineVersion: CustomEngineVersion,
      DatabaseInstallationFilesS3BucketName: optionalKey(BucketName),
      DatabaseInstallationFilesS3Prefix: optionalKey(String255),
      DatabaseInstallationFiles: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ImageId: optionalKey(String255),
      KMSKeyId: optionalKey(KmsKeyIdOrArn),
      SourceCustomDbEngineVersionIdentifier: optionalKey(String255),
      UseAwsProvidedLatestImage: optionalKey(Schema_Boolean),
      Description: optionalKey(Description),
      Manifest: optionalKey(CustomDBEngineVersionManifest),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateCustomDBEngineVersionMessage =
  typeof CreateCustomDBEngineVersionMessage.Type;

export const DBEngineVersion1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(Schema_String),
      MajorEngineVersion: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      DatabaseInstallationFilesS3BucketName: optionalKey(Schema_String),
      DatabaseInstallationFilesS3Prefix: optionalKey(Schema_String),
      DatabaseInstallationFiles: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      CustomDBEngineVersionManifest: optionalKey(CustomDBEngineVersionManifest),
      DBParameterGroupFamily: optionalKey(Schema_String),
      DBEngineDescription: optionalKey(Schema_String),
      DBEngineVersionArn: optionalKey(Schema_String),
      DBEngineVersionDescription: optionalKey(Schema_String),
      DefaultCharacterSet: optionalKey(CharacterSet),
      FailureReason: optionalKey(Schema_String),
      Image: optionalKey(CustomDBEngineVersionAMI),
      DBEngineMediaType: optionalKey(Schema_String),
      KMSKeyId: optionalKey(Schema_String),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      SupportedCharacterSets: optionalKey(
        awsXmlList(Schema_Array(CharacterSet), "CharacterSet", true),
      ),
      SupportedNcharCharacterSets: optionalKey(
        awsXmlList(Schema_Array(CharacterSet), "CharacterSet", true),
      ),
      ValidUpgradeTarget: optionalKey(
        awsXmlList(Schema_Array(UpgradeTarget), "UpgradeTarget", true),
      ),
      SupportedTimezones: optionalKey(
        awsXmlList(Schema_Array(Timezone), "Timezone", true),
      ),
      ExportableLogTypes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsLogExportsToCloudwatchLogs: optionalKey(Schema_Boolean),
      SupportsReadReplica: optionalKey(Schema_Boolean),
      SupportedEngineModes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportedFeatureNames: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Status: optionalKey(Schema_String),
      SupportsParallelQuery: optionalKey(Schema_Boolean),
      SupportsGlobalDatabases: optionalKey(Schema_Boolean),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SupportsBabelfish: optionalKey(Schema_Boolean),
      SupportsLimitlessDatabase: optionalKey(Schema_Boolean),
      SupportsCertificateRotationWithoutRestart: optionalKey(Schema_Boolean),
      SupportedCACertificateIdentifiers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsLocalWriteForwarding: optionalKey(Schema_Boolean),
      SupportsIntegrations: optionalKey(Schema_Boolean),
      SupportsDataGroups: optionalKey(Schema_Boolean),
      ServerlessV2FeaturesSupport: optionalKey(ServerlessV2FeaturesSupport),
      SupportsDBClusterGroup: optionalKey(Schema_Boolean),
    }),
  ),
);

export type DBEngineVersion1 = typeof DBEngineVersion1.Type;

export const DBEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(Schema_String),
      MajorEngineVersion: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      DatabaseInstallationFilesS3BucketName: optionalKey(Schema_String),
      DatabaseInstallationFilesS3Prefix: optionalKey(Schema_String),
      DatabaseInstallationFiles: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      CustomDBEngineVersionManifest: optionalKey(CustomDBEngineVersionManifest),
      DBParameterGroupFamily: optionalKey(Schema_String),
      DBEngineDescription: optionalKey(Schema_String),
      DBEngineVersionArn: optionalKey(Schema_String),
      DBEngineVersionDescription: optionalKey(Schema_String),
      DefaultCharacterSet: optionalKey(CharacterSet),
      FailureReason: optionalKey(Schema_String),
      Image: optionalKey(CustomDBEngineVersionAMI),
      DBEngineMediaType: optionalKey(Schema_String),
      KMSKeyId: optionalKey(Schema_String),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      SupportedCharacterSets: optionalKey(
        awsXmlList(Schema_Array(CharacterSet), "CharacterSet", true),
      ),
      SupportedNcharCharacterSets: optionalKey(
        awsXmlList(Schema_Array(CharacterSet), "CharacterSet", true),
      ),
      ValidUpgradeTarget: optionalKey(
        awsXmlList(Schema_Array(UpgradeTarget), "UpgradeTarget", true),
      ),
      SupportedTimezones: optionalKey(
        awsXmlList(Schema_Array(Timezone), "Timezone", true),
      ),
      ExportableLogTypes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsLogExportsToCloudwatchLogs: optionalKey(Schema_Boolean),
      SupportsReadReplica: optionalKey(Schema_Boolean),
      SupportedEngineModes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportedFeatureNames: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Status: optionalKey(Schema_String),
      SupportsParallelQuery: optionalKey(Schema_Boolean),
      SupportsGlobalDatabases: optionalKey(Schema_Boolean),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SupportsBabelfish: optionalKey(Schema_Boolean),
      SupportsLimitlessDatabase: optionalKey(Schema_Boolean),
      SupportsCertificateRotationWithoutRestart: optionalKey(Schema_Boolean),
      SupportedCACertificateIdentifiers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsLocalWriteForwarding: optionalKey(Schema_Boolean),
      SupportsIntegrations: optionalKey(Schema_Boolean),
      SupportsDataGroups: optionalKey(Schema_Boolean),
      ServerlessV2FeaturesSupport: optionalKey(ServerlessV2FeaturesSupport),
      SupportsDBClusterGroup: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DBEngineVersion" }),
  ),
);

export type DBEngineVersion = typeof DBEngineVersion.Type;

export const ServerlessV2PlatformVersionInfo = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ServerlessV2PlatformVersion: optionalKey(Schema_String),
        ServerlessV2PlatformVersionDescription: optionalKey(Schema_String),
        Engine: optionalKey(Schema_String),
        ServerlessV2FeaturesSupport: optionalKey(ServerlessV2FeaturesSupport),
        Status: optionalKey(Schema_String),
        IsDefault: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "ServerlessV2PlatformVersionInfo" }),
    ),
);

export type ServerlessV2PlatformVersionInfo =
  typeof ServerlessV2PlatformVersionInfo.Type;

export const CreateDBCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBCapacityReservationName: DBCapacityReservationName,
      DBInstanceClass: DBInstanceClass,
      Engine: Schema_String,
      CapacityPerAvailabilityZone: Schema_Number.check(Schema_isFinite()),
      AvailabilityZones: awsXmlList(
        Schema_Array(Schema_String),
        "AvailabilityZone",
        true,
      ),
      EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      CommitmentDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
      LicenseModel: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateDBCapacityReservationRequest =
  typeof CreateDBCapacityReservationRequest.Type;

export const CreateGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    SourceDBClusterIdentifier: optionalKey(Schema_String),
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    EngineLifecycleSupport: optionalKey(Schema_String),
    DeletionProtection: optionalKey(Schema_Boolean),
    DatabaseName: optionalKey(Schema_String),
    StorageEncrypted: optionalKey(Schema_Boolean),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateGlobalClusterMessage = typeof CreateGlobalClusterMessage.Type;

export const DeleteGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
  }),
);

export type DeleteGlobalClusterMessage = typeof DeleteGlobalClusterMessage.Type;

export const ModifyGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    NewGlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
    DeletionProtection: optionalKey(Schema_Boolean),
    EngineVersion: optionalKey(Schema_String),
    AllowMajorVersionUpgrade: optionalKey(Schema_Boolean),
  }),
);

export type ModifyGlobalClusterMessage = typeof ModifyGlobalClusterMessage.Type;

export const RemoveFromGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      DbClusterIdentifier: Schema_String,
    }),
);

export type RemoveFromGlobalClusterMessage =
  typeof RemoveFromGlobalClusterMessage.Type;

export const CreateDBClusterGroupSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterGroupIdentifier: DBClusterGroupIdentifier,
      DBClusterGroupSnapshotIdentifier: DBClusterGroupSnapshotIdentifier,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateDBClusterGroupSnapshotMessage =
  typeof CreateDBClusterGroupSnapshotMessage.Type;

export const DeleteDBClusterGroupSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterGroupSnapshotIdentifier: DBClusterGroupSnapshotIdentifier,
    }),
  );

export type DeleteDBClusterGroupSnapshotMessage =
  typeof DeleteDBClusterGroupSnapshotMessage.Type;

export const RdsCustomClusterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        InterconnectSubnetId: optionalKey(Schema_String),
        TransitGatewayMulticastDomainId: optionalKey(Schema_String),
        ReplicaMode: optionalKey(ReplicaMode),
      }).annotate({ identifier: "RdsCustomClusterConfiguration" }),
    ),
);

export type RdsCustomClusterConfiguration =
  typeof RdsCustomClusterConfiguration.Type;

export const DeleteDBProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBProxyName: DBProxyName,
  }),
);

export type DeleteDBProxyRequest = typeof DeleteDBProxyRequest.Type;

export const DeleteDBProxyEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBProxyEndpointName: DBProxyEndpointName,
    }),
);

export type DeleteDBProxyEndpointRequest =
  typeof DeleteDBProxyEndpointRequest.Type;

export const ModifyDBProxyEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBProxyEndpointName: DBProxyEndpointName,
      NewDBProxyEndpointName: optionalKey(DBProxyEndpointName),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }),
);

export type ModifyDBProxyEndpointRequest =
  typeof ModifyDBProxyEndpointRequest.Type;

export const CreateDBProxyEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBProxyName: DBProxyName,
      DBProxyEndpointName: DBProxyEndpointName,
      VpcSubnetIds: awsXmlList(Schema_Array(Schema_String), "member", true),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      TargetRole: optionalKey(DBProxyEndpointTargetRole),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      EndpointNetworkType: optionalKey(EndpointNetworkType),
    }),
);

export type CreateDBProxyEndpointRequest =
  typeof CreateDBProxyEndpointRequest.Type;

export const DBShardGroup1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBShardGroupResourceId: optionalKey(Schema_String),
      DBShardGroupIdentifier: optionalKey(DBShardGroupIdentifier),
      DBClusterIdentifier: optionalKey(Schema_String),
      MaxACU: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MinACU: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ComputeRedundancy: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status: optionalKey(Schema_String),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      Endpoint: optionalKey(Schema_String),
      DBShardGroupArn: optionalKey(Schema_String),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type DBShardGroup1 = typeof DBShardGroup1.Type;

export const DeleteDBShardGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBShardGroupIdentifier: DBShardGroupIdentifier,
  }),
);

export type DeleteDBShardGroupMessage = typeof DeleteDBShardGroupMessage.Type;

export const ModifyDBShardGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBShardGroupIdentifier: DBShardGroupIdentifier,
    MaxACU: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MinACU: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ComputeRedundancy: optionalKey(Schema_Number.check(Schema_isFinite())),
  }),
);

export type ModifyDBShardGroupMessage = typeof ModifyDBShardGroupMessage.Type;

export const RebootDBShardGroupMessage = DeleteDBShardGroupMessage;

export type RebootDBShardGroupMessage = typeof RebootDBShardGroupMessage.Type;

export const DBShardGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBShardGroupResourceId: optionalKey(Schema_String),
      DBShardGroupIdentifier: optionalKey(DBShardGroupIdentifier),
      DBClusterIdentifier: optionalKey(Schema_String),
      MaxACU: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MinACU: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ComputeRedundancy: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status: optionalKey(Schema_String),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      Endpoint: optionalKey(Schema_String),
      DBShardGroupArn: optionalKey(Schema_String),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "DBShardGroup" }),
  ),
);

export type DBShardGroup = typeof DBShardGroup.Type;

export const FailoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: DBClusterIdentifier,
      AllowDataLoss: optionalKey(Schema_Boolean),
      Switchover: optionalKey(Schema_Boolean),
    }),
);

export type FailoverGlobalClusterMessage =
  typeof FailoverGlobalClusterMessage.Type;

export const SwitchoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: DBClusterIdentifier,
    }),
);

export type SwitchoverGlobalClusterMessage =
  typeof SwitchoverGlobalClusterMessage.Type;

export const CreateDataGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBClusterIdentifier: DBClusterIdentifier,
    DataGroupName: DataGroupName,
    KmsKeyId: optionalKey(KmsKeyIdOrArn),
    AdditionalEncryptionContext: optionalKey(
      awsXmlMap(EncryptionContextMap, "key", "value", false, true),
    ),
    EnableEndpoint: optionalKey(Schema_Boolean),
    DataGroupEndpointName: optionalKey(DataGroupEndpointName),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateDataGroupMessage = typeof CreateDataGroupMessage.Type;

export const CreateIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: SourceArn,
    TargetArn: Arn,
    IntegrationName: IntegrationName,
    KMSKeyId: optionalKey(Schema_String),
    AdditionalEncryptionContext: optionalKey(
      awsXmlMap(EncryptionContextMap, "key", "value", false, true),
    ),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    DataFilter: optionalKey(DataFilter),
    Description: optionalKey(IntegrationDescription),
    DataRules: optionalKey(DataRules),
  }),
);

export type CreateIntegrationMessage = typeof CreateIntegrationMessage.Type;

export const Integration1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceArn: optionalKey(SourceArn),
      TargetArn: optionalKey(Arn),
      IntegrationName: optionalKey(IntegrationName),
      IntegrationArn: optionalKey(IntegrationArn),
      KMSKeyId: optionalKey(Schema_String),
      AdditionalEncryptionContext: optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Status: optionalKey(IntegrationStatus),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      ErrorMessage: optionalKey(Schema_String),
      IntegrationCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DataFilter: optionalKey(DataFilter),
      Description: optionalKey(IntegrationDescription),
      DataRules: optionalKey(DataRules),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Errors: optionalKey(
        awsXmlList(Schema_Array(IntegrationError), "IntegrationError", true),
      ),
      Statistics: optionalKey(IntegrationStatistics),
    }),
  ),
);

export type Integration1 = typeof Integration1.Type;

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceArn: optionalKey(SourceArn),
      TargetArn: optionalKey(Arn),
      IntegrationName: optionalKey(IntegrationName),
      IntegrationArn: optionalKey(IntegrationArn),
      KMSKeyId: optionalKey(Schema_String),
      AdditionalEncryptionContext: optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Status: optionalKey(IntegrationStatus),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      ErrorMessage: optionalKey(Schema_String),
      IntegrationCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DataFilter: optionalKey(DataFilter),
      Description: optionalKey(IntegrationDescription),
      DataRules: optionalKey(DataRules),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Errors: optionalKey(
        awsXmlList(Schema_Array(IntegrationError), "IntegrationError", true),
      ),
      Statistics: optionalKey(IntegrationStatistics),
    }).annotate({ identifier: "Integration" }),
  ),
);

export type Integration = typeof Integration.Type;

export const DeleteBlueGreenDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BlueGreenDeploymentIdentifier: BlueGreenDeploymentIdentifier,
      DeleteTarget: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteBlueGreenDeploymentRequest =
  typeof DeleteBlueGreenDeploymentRequest.Type;

export const SwitchoverBlueGreenDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BlueGreenDeploymentIdentifier: BlueGreenDeploymentIdentifier,
      SwitchoverTimeout: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
        ),
      ),
    }),
  );

export type SwitchoverBlueGreenDeploymentRequest =
  typeof SwitchoverBlueGreenDeploymentRequest.Type;

export const DeleteDBClusterGroupAutomatedBackupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterGroupResourceId: DBClusterGroupResourceId,
    }),
  );

export type DeleteDBClusterGroupAutomatedBackupMessage =
  typeof DeleteDBClusterGroupAutomatedBackupMessage.Type;

export const DeleteDataGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataGroupIdentifier: DataGroupIdentifier,
  }),
);

export type DeleteDataGroupMessage = typeof DeleteDataGroupMessage.Type;

export const ModifyDataGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataGroupIdentifier: DataGroupIdentifier,
    EnableEndpoint: optionalKey(Schema_Boolean),
    DataGroupEndpointName: optionalKey(DataGroupEndpointName),
  }),
);

export type ModifyDataGroupMessage = typeof ModifyDataGroupMessage.Type;

export const DataGroupRestoreConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataGroupIdentifier: DataGroupIdentifier,
      AdditionalEncryptionContext: optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      KmsKeyId: optionalKey(KmsKeyIdOrArn),
    }).annotate({ identifier: "DataGroupRestoreConfiguration" }),
);

export type DataGroupRestoreConfiguration =
  typeof DataGroupRestoreConfiguration.Type;

export const DeleteIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationIdentifier: IntegrationIdentifier,
  }),
);

export type DeleteIntegrationMessage = typeof DeleteIntegrationMessage.Type;

export const ModifyIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationIdentifier: IntegrationIdentifier,
    IntegrationName: optionalKey(IntegrationName),
    DataFilter: optionalKey(DataFilter),
    Description: optionalKey(IntegrationDescription),
    DataRules: optionalKey(DataRules),
  }),
);

export type ModifyIntegrationMessage = typeof ModifyIntegrationMessage.Type;

export const DeregisterDBProxyTargetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBProxyName: DBProxyName,
      TargetGroupName: optionalKey(DBProxyTargetGroupName),
      DBInstanceIdentifiers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterIdentifiers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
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
    Struct({
      AccountQuotas: optionalKey(
        awsXmlList(Schema_Array(AccountQuota), "AccountQuota", true),
      ),
    }),
  ),
);

export type AccountAttributesMessage = typeof AccountAttributesMessage.Type;

export const DescribeBlueGreenDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        BlueGreenDeploymentIdentifier: optionalKey(
          BlueGreenDeploymentIdentifier,
        ),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        Marker: optionalKey(Schema_String),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            isLessThanOrEqualTo(100).annotate({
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
      Struct({
        CertificateIdentifier: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeCertificatesMessage =
  typeof DescribeCertificatesMessage.Type;

export const DescribeDBCapacityReservationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBCapacityReservationIdentifier: optionalKey(
          DBCapacityReservationIdentifier,
        ),
        Marker: optionalKey(Schema_String),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      }),
    ),
  );

export type DescribeDBCapacityReservationsRequest =
  typeof DescribeDBCapacityReservationsRequest.Type;

export const DescribeDBClusterAutomatedBackupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DbClusterResourceId: optionalKey(Schema_String),
        DBClusterIdentifier: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBClusterAutomatedBackupsMessage =
  typeof DescribeDBClusterAutomatedBackupsMessage.Type;

export const DescribeDBClusterBacktracksMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterIdentifier: Schema_String,
      BacktrackIdentifier: optionalKey(Schema_String),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  );

export type DescribeDBClusterBacktracksMessage =
  typeof DescribeDBClusterBacktracksMessage.Type;

export const DescribeDBClusterEndpointsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterIdentifier: optionalKey(Schema_String),
        DBClusterEndpointIdentifier: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBClusterEndpointsMessage =
  typeof DescribeDBClusterEndpointsMessage.Type;

export const DescribeDBClusterGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeDBClusterGroupsMessage =
  typeof DescribeDBClusterGroupsMessage.Type;

export const DescribeDBClusterParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterParameterGroupName: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBClusterParameterGroupsMessage =
  typeof DescribeDBClusterParameterGroupsMessage.Type;

export const DescribeDBClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterParameterGroupName: Schema_String,
      Source: optionalKey(Schema_String),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  );

export type DescribeDBClusterParametersMessage =
  typeof DescribeDBClusterParametersMessage.Type;

export const DescribeDBClusterSnapshotsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterIdentifier: optionalKey(Schema_String),
        DBClusterSnapshotIdentifier: optionalKey(Schema_String),
        SnapshotType: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        IncludeShared: optionalKey(Schema_Boolean),
        IncludePublic: optionalKey(Schema_Boolean),
        DbClusterResourceId: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBClusterSnapshotsMessage =
  typeof DescribeDBClusterSnapshotsMessage.Type;

export const DescribeDBClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterIdentifier: optionalKey(Schema_String),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
      IncludeShared: optionalKey(Schema_Boolean),
    }),
  ),
);

export type DescribeDBClustersMessage = typeof DescribeDBClustersMessage.Type;

export const DescribeDBEngineVersionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Engine: optionalKey(Schema_String),
        EngineVersion: optionalKey(Schema_String),
        DBParameterGroupFamily: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        DefaultOnly: optionalKey(Schema_Boolean),
        ListSupportedCharacterSets: optionalKey(Schema_Boolean),
        ListSupportedTimezones: optionalKey(Schema_Boolean),
        IncludeAll: optionalKey(Schema_Boolean),
      }),
    ),
);

export type DescribeDBEngineVersionsMessage =
  typeof DescribeDBEngineVersionsMessage.Type;

export const DescribeDBInstanceAutomatedBackupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DbiResourceId: optionalKey(Schema_String),
        DBInstanceIdentifier: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        DBInstanceAutomatedBackupsArn: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBInstanceAutomatedBackupsMessage =
  typeof DescribeDBInstanceAutomatedBackupsMessage.Type;

export const DescribeDBInstancesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBInstanceIdentifier: optionalKey(Schema_String),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeDBInstancesMessage = typeof DescribeDBInstancesMessage.Type;

export const DescribeDBLogFilesMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    FilenameContains: optionalKey(Schema_String),
    FileLastWritten: optionalKey(Schema_Number.check(Schema_isFinite())),
    FileSize: optionalKey(Schema_Number.check(Schema_isFinite())),
    Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
    MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
    Marker: optionalKey(Schema_String),
  }),
);

export type DescribeDBLogFilesMessage = typeof DescribeDBLogFilesMessage.Type;

export const DescribeDBParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBParameterGroupName: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBParameterGroupsMessage =
  typeof DescribeDBParameterGroupsMessage.Type;

export const DescribeDBParametersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBParameterGroupName: Schema_String,
      Source: optionalKey(Schema_String),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
);

export type DescribeDBParametersMessage =
  typeof DescribeDBParametersMessage.Type;

export const DescribeDBProxiesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBProxyName: optionalKey(DBProxyName),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      Marker: optionalKey(Schema_String),
      MaxRecords: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          isLessThanOrEqualTo(100).annotate({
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
      Struct({
        DBProxyName: optionalKey(DBProxyName),
        DBProxyEndpointName: optionalKey(DBProxyEndpointName),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        Marker: optionalKey(Schema_String),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            isLessThanOrEqualTo(100).annotate({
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
    Struct({
      DBProxyName: DBProxyName,
      TargetGroupName: optionalKey(DBProxyTargetGroupName),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      Marker: optionalKey(Schema_String),
      MaxRecords: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          isLessThanOrEqualTo(100).annotate({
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
      Struct({
        LastUpdatedAfter: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LastUpdatedBefore: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Locale: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBRecommendationsMessage =
  typeof DescribeDBRecommendationsMessage.Type;

export const DescribeDBSecurityGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBSecurityGroupName: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeDBSecurityGroupsMessage =
  typeof DescribeDBSecurityGroupsMessage.Type;

export const DescribeDBShardGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBShardGroupIdentifier: optionalKey(DBShardGroupIdentifier),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        Marker: optionalKey(Schema_String),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            isLessThanOrEqualTo(100).annotate({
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
      Struct({
        DBInstanceIdentifier: optionalKey(Schema_String),
        DBSnapshotIdentifier: optionalKey(Schema_String),
        SnapshotType: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        DbiResourceId: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBSnapshotTenantDatabasesMessage =
  typeof DescribeDBSnapshotTenantDatabasesMessage.Type;

export const DescribeDBSnapshotsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBInstanceIdentifier: optionalKey(Schema_String),
      DBSnapshotIdentifier: optionalKey(Schema_String),
      SnapshotType: optionalKey(Schema_String),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
      IncludeShared: optionalKey(Schema_Boolean),
      IncludePublic: optionalKey(Schema_Boolean),
      DbiResourceId: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeDBSnapshotsMessage = typeof DescribeDBSnapshotsMessage.Type;

export const DescribeDBSubnetGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBSubnetGroupName: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeDBSubnetGroupsMessage =
  typeof DescribeDBSubnetGroupsMessage.Type;

export const DescribeEngineDefaultClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBParameterGroupFamily: Schema_String,
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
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
      Struct({
        SourceType: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      }),
    ),
);

export type DescribeEventCategoriesMessage =
  typeof DescribeEventCategoriesMessage.Type;

export const DescribeEventSubscriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        SubscriptionName: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeEventSubscriptionsMessage =
  typeof DescribeEventSubscriptionsMessage.Type;

export const DescribeExportTasksMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ExportTaskIdentifier: optionalKey(Schema_String),
      SourceArn: optionalKey(Schema_String),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      Marker: optionalKey(Schema_String),
      MaxRecords: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      SourceType: optionalKey(ExportSourceType),
    }),
  ),
);

export type DescribeExportTasksMessage = typeof DescribeExportTasksMessage.Type;

export const DescribeGlobalClustersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        GlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeGlobalClustersMessage =
  typeof DescribeGlobalClustersMessage.Type;

export const DescribeOptionGroupOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EngineName: Schema_String,
      MajorEngineVersion: optionalKey(Schema_String),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  );

export type DescribeOptionGroupOptionsMessage =
  typeof DescribeOptionGroupOptionsMessage.Type;

export const DescribeOptionGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        OptionGroupName: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        Marker: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        EngineName: optionalKey(Schema_String),
        MajorEngineVersion: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeOptionGroupsMessage =
  typeof DescribeOptionGroupsMessage.Type;

export const DescribeOrderableDBInstanceOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Engine: Schema_String,
      EngineVersion: optionalKey(Schema_String),
      DBInstanceClass: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      AvailabilityZoneGroup: optionalKey(Schema_String),
      Vpc: optionalKey(Schema_Boolean),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  );

export type DescribeOrderableDBInstanceOptionsMessage =
  typeof DescribeOrderableDBInstanceOptionsMessage.Type;

export const DescribePendingMaintenanceActionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ResourceIdentifier: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        Marker: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
  );

export type DescribePendingMaintenanceActionsMessage =
  typeof DescribePendingMaintenanceActionsMessage.Type;

export const DescribeReservedDBInstancesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedDBInstanceId: optionalKey(Schema_String),
        ReservedDBInstancesOfferingId: optionalKey(Schema_String),
        DBInstanceClass: optionalKey(Schema_String),
        Duration: optionalKey(Schema_String),
        ProductDescription: optionalKey(Schema_String),
        OfferingType: optionalKey(Schema_String),
        MultiAZ: optionalKey(Schema_Boolean),
        LeaseId: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeReservedDBInstancesMessage =
  typeof DescribeReservedDBInstancesMessage.Type;

export const DescribeReservedDBInstancesOfferingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedDBInstancesOfferingId: optionalKey(Schema_String),
        DBInstanceClass: optionalKey(Schema_String),
        Duration: optionalKey(Schema_String),
        ProductDescription: optionalKey(Schema_String),
        OfferingType: optionalKey(Schema_String),
        MultiAZ: optionalKey(Schema_Boolean),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeReservedDBInstancesOfferingsMessage =
  typeof DescribeReservedDBInstancesOfferingsMessage.Type;

export const DescribeServerlessV2PlatformVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ServerlessV2PlatformVersion: optionalKey(Schema_String),
        Engine: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        DefaultOnly: optionalKey(Schema_Boolean),
        IncludeAll: optionalKey(Schema_Boolean),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeServerlessV2PlatformVersionsMessage =
  typeof DescribeServerlessV2PlatformVersionsMessage.Type;

export const DescribeSourceRegionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        RegionName: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      }),
    ),
);

export type DescribeSourceRegionsMessage =
  typeof DescribeSourceRegionsMessage.Type;

export const DescribeTenantDatabasesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBInstanceIdentifier: optionalKey(Schema_String),
        TenantDBName: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        Marker: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type DescribeTenantDatabasesMessage =
  typeof DescribeTenantDatabasesMessage.Type;

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceName: Schema_String,
    Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

export const DescribeBranchesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      BranchName: optionalKey(BranchSourceIdentifier),
      DBClusterIdentifier: optionalKey(BranchSourceIdentifier),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      Marker: optionalKey(Marker),
      MaxRecords: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeBranchesMessage = typeof DescribeBranchesMessage.Type;

export const DescribeDBClusterSnapshotDataGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterSnapshotIdentifier: optionalKey(Schema_String),
        DataGroupIdentifier: optionalKey(DataGroupIdentifier),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Marker),
      }),
    ),
  );

export type DescribeDBClusterSnapshotDataGroupsMessage =
  typeof DescribeDBClusterSnapshotDataGroupsMessage.Type;

export const DescribeDataGroupsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataGroupIdentifier: optionalKey(DataGroupIdentifier),
      DBClusterIdentifier: optionalKey(DBClusterIdentifier),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Marker),
    }),
  ),
);

export type DescribeDataGroupsMessage = typeof DescribeDataGroupsMessage.Type;

export const DescribeIntegrationsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        IntegrationIdentifier: optionalKey(IntegrationIdentifier),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Marker),
      }),
    ),
);

export type DescribeIntegrationsMessage =
  typeof DescribeIntegrationsMessage.Type;

export const CertificateMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DefaultCertificateForNewLaunches: optionalKey(Schema_String),
      Certificates: optionalKey(
        awsXmlList(Schema_Array(Certificate), "Certificate", true),
      ),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type CertificateMessage = typeof CertificateMessage.Type;

export const ModifyCertificatesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Certificate: optionalKey(Certificate),
    }),
  ),
);

export type ModifyCertificatesResult = typeof ModifyCertificatesResult.Type;

export const DBClusterBacktrackMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      DBClusterBacktracks: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterBacktrack),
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
    Struct({
      Marker: optionalKey(Schema_String),
      DBClusterEndpoints: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterEndpoint),
          "DBClusterEndpointList",
          true,
        ),
      ),
    }),
  ),
);

export type DBClusterEndpointMessage = typeof DBClusterEndpointMessage.Type;

export const DescribeDBClusterGroupAutomatedBackupMembersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
        DBClusterGroupResourceId: optionalKey(DBClusterGroupResourceId),
        DBClusterResourceId: optionalKey(DBClusterResourceId),
        RestoreToTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        Marker: optionalKey(DBClusterGroupMarker),
      }),
    ),
  );

export type DescribeDBClusterGroupAutomatedBackupMembersMessage =
  typeof DescribeDBClusterGroupAutomatedBackupMembersMessage.Type;

export const DescribeDBClusterGroupAutomatedBackupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
        DBClusterGroupResourceId: optionalKey(DBClusterGroupResourceId),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        Marker: optionalKey(DBClusterGroupMarker),
      }),
    ),
  );

export type DescribeDBClusterGroupAutomatedBackupsMessage =
  typeof DescribeDBClusterGroupAutomatedBackupsMessage.Type;

export const DescribeDBClusterGroupSnapshotsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
        DBClusterGroupSnapshotIdentifier: optionalKey(
          DBClusterGroupSnapshotIdentifier,
        ),
        SnapshotType: optionalKey(DBClusterGroupSnapshotType),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      }),
    ),
  );

export type DescribeDBClusterGroupSnapshotsMessage =
  typeof DescribeDBClusterGroupSnapshotsMessage.Type;

export const DescribeDBLogFilesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DescribeDBLogFiles: optionalKey(
        awsXmlList(
          Schema_Array(DescribeDBLogFilesDetails),
          "DescribeDBLogFilesDetails",
          true,
        ),
      ),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeDBLogFilesResponse = typeof DescribeDBLogFilesResponse.Type;

export const DescribeDBMajorEngineVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Engine: optionalKey(Engine),
        MajorEngineVersion: optionalKey(MajorEngineVersion),
        Marker: optionalKey(Marker),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }),
    ),
  );

export type DescribeDBMajorEngineVersionsRequest =
  typeof DescribeDBMajorEngineVersionsRequest.Type;

export const DescribeDataGroupRestoreWindowsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DataGroupIdentifier: optionalKey(DataGroupIdentifier),
        DBClusterAutomatedBackupsArn: optionalKey(DBClusterAutomatedBackupsArn),
        RestoreToTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Marker),
      }),
    ),
  );

export type DescribeDataGroupRestoreWindowsMessage =
  typeof DescribeDataGroupRestoreWindowsMessage.Type;

export const EventCategoriesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EventCategoriesMapList: optionalKey(
        awsXmlList(
          Schema_Array(EventCategoriesMap),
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
    Struct({
      SourceIdentifier: optionalKey(Schema_String),
      SourceType: optionalKey(SourceType),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceIdentifier: optionalKey(Schema_String),
      SourceType: optionalKey(SourceType),
      Message: optionalKey(Schema_String),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      Date: optionalKey(Schema_String.annotate({ format: "date-time" })),
      SourceArn: optionalKey(Schema_String),
    }).annotate({ identifier: "Event" }),
  ),
);

export type Event = typeof Event.Type;

export const SourceRegionMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      SourceRegions: optionalKey(
        awsXmlList(Schema_Array(SourceRegion), "SourceRegion", true),
      ),
    }),
  ),
);

export type SourceRegionMessage = typeof SourceRegionMessage.Type;

export const ModifyActivityStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ResourceArn: optionalKey(Schema_String),
        AuditPolicyState: optionalKey(AuditPolicyState),
      }),
    ),
);

export type ModifyActivityStreamRequest =
  typeof ModifyActivityStreamRequest.Type;

export const StopActivityStreamResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      KmsKeyId: optionalKey(Schema_String),
      KinesisStreamName: optionalKey(Schema_String),
      Status: optionalKey(ActivityStreamStatus),
    }),
  ),
);

export type StopActivityStreamResponse = typeof StopActivityStreamResponse.Type;

export const StartActivityStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    Mode: ActivityStreamMode,
    KmsKeyId: Schema_String,
    ApplyImmediately: optionalKey(Schema_Boolean),
    EngineNativeAuditFieldsIncluded: optionalKey(Schema_Boolean),
  }),
);

export type StartActivityStreamRequest = typeof StartActivityStreamRequest.Type;

export const StartActivityStreamResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        KmsKeyId: optionalKey(Schema_String),
        KinesisStreamName: optionalKey(Schema_String),
        Status: optionalKey(ActivityStreamStatus),
        Mode: optionalKey(ActivityStreamMode),
        EngineNativeAuditFieldsIncluded: optionalKey(Schema_Boolean),
        ApplyImmediately: optionalKey(Schema_Boolean),
      }),
    ),
);

export type StartActivityStreamResponse =
  typeof StartActivityStreamResponse.Type;

export const ModifyActivityStreamResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        KmsKeyId: optionalKey(Schema_String),
        KinesisStreamName: optionalKey(Schema_String),
        Status: optionalKey(ActivityStreamStatus),
        Mode: optionalKey(ActivityStreamMode),
        EngineNativeAuditFieldsIncluded: optionalKey(Schema_Boolean),
        PolicyStatus: optionalKey(ActivityStreamPolicyStatus),
      }),
    ),
);

export type ModifyActivityStreamResponse =
  typeof ModifyActivityStreamResponse.Type;

export const ModifyCustomDBEngineVersionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Engine: CustomEngineName,
      EngineVersion: CustomEngineVersion,
      Description: optionalKey(Description),
      Status: optionalKey(CustomEngineVersionStatus),
    }),
  );

export type ModifyCustomDBEngineVersionMessage =
  typeof ModifyCustomDBEngineVersionMessage.Type;

export const ModifyDBCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBCapacityReservationIdentifier: DBCapacityReservationIdentifier,
      CapacityPerAvailabilityZone: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EndDateType: optionalKey(EndDateType),
      EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
  );

export type ModifyDBCapacityReservationRequest =
  typeof ModifyDBCapacityReservationRequest.Type;

export const ModifyDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBClusterIdentifier: Schema_String,
    NewDBClusterIdentifier: optionalKey(Schema_String),
    ApplyImmediately: optionalKey(Schema_Boolean),
    BackupRetentionPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    DBClusterParameterGroupName: optionalKey(Schema_String),
    VpcSecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    MasterUserPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    OptionGroupName: optionalKey(Schema_String),
    PreferredBackupWindow: optionalKey(Schema_String),
    PreferredMaintenanceWindow: optionalKey(Schema_String),
    EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
    BacktrackWindow: optionalKey(Schema_Number.check(Schema_isFinite())),
    CloudwatchLogsExportConfiguration: optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    EngineVersion: optionalKey(Schema_String),
    AllowMajorVersionUpgrade: optionalKey(Schema_Boolean),
    DBInstanceParameterGroupName: optionalKey(Schema_String),
    Domain: optionalKey(Schema_String),
    DomainIAMRoleName: optionalKey(Schema_String),
    ScalingConfiguration: optionalKey(ScalingConfiguration),
    DeletionProtection: optionalKey(Schema_Boolean),
    EnableHttpEndpoint: optionalKey(Schema_Boolean),
    CopyTagsToSnapshot: optionalKey(Schema_Boolean),
    EnableGlobalWriteForwarding: optionalKey(Schema_Boolean),
    DBClusterInstanceClass: optionalKey(Schema_String),
    AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    StorageType: optionalKey(Schema_String),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    NetworkType: optionalKey(Schema_String),
    ServerlessV2ScalingConfiguration: optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
    MonitoringRoleArn: optionalKey(Schema_String),
    DatabaseInsightsMode: optionalKey(DatabaseInsightsMode),
    EnablePerformanceInsights: optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
    PerformanceInsightsRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ManageMasterUserPassword: optionalKey(Schema_Boolean),
    RotateMasterUserPassword: optionalKey(Schema_Boolean),
    EnableLocalWriteForwarding: optionalKey(Schema_Boolean),
    MasterUserSecretKmsKeyId: optionalKey(Schema_String),
    EngineMode: optionalKey(Schema_String),
    AllowEngineModeChange: optionalKey(Schema_Boolean),
    AwsBackupRecoveryPointArn: optionalKey(AwsBackupRecoveryPointArn),
    EnableLimitlessDatabase: optionalKey(Schema_Boolean),
    CACertificateIdentifier: optionalKey(Schema_String),
    MasterUserAuthenticationType: optionalKey(MasterUserAuthenticationType),
    EngineLifecycleSupport: optionalKey(Schema_String),
    EnableInternetAccessGateway: optionalKey(Schema_Boolean),
    EnableVPCNetworking: optionalKey(Schema_Boolean),
    DBSubnetGroupName: optionalKey(Schema_String),
    DBClusterGroupUpgradeWave: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  }),
);

export type ModifyDBClusterMessage = typeof ModifyDBClusterMessage.Type;

export const ModifyDBProxyTargetGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetGroupName: DBProxyTargetGroupName,
      DBProxyName: DBProxyName,
      ConnectionPoolConfig: optionalKey(ConnectionPoolConfiguration),
      NewName: optionalKey(Schema_String),
    }),
);

export type ModifyDBProxyTargetGroupRequest =
  typeof ModifyDBProxyTargetGroupRequest.Type;

export const ModifyDBRecommendationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecommendationId: Schema_String,
      Locale: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      RecommendedActionUpdates: optionalKey(
        awsXmlList(Schema_Array(RecommendedActionUpdate), "member", true),
      ),
    }),
);

export type ModifyDBRecommendationMessage =
  typeof ModifyDBRecommendationMessage.Type;

export const MoveDataGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataGroupIdentifier: DataGroupIdentifier,
    MoveOperation: MoveDataGroupOperation,
    TargetDBClusterIdentifier: optionalKey(DBClusterIdentifier),
  }),
);

export type MoveDataGroupMessage = typeof MoveDataGroupMessage.Type;

export const ResyncIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationIdentifier: IntegrationIdentifier,
    Tables: optionalKey(
      awsXmlList(
        Schema_Array(TableIdentifier).check(isMinLength(1), isMaxLength(100)),
        "member",
        true,
      ),
    ),
    FullResync: optionalKey(Schema_Boolean),
  }),
);

export type ResyncIntegrationMessage = typeof ResyncIntegrationMessage.Type;

export const ResourcePendingMaintenanceActions =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ResourceIdentifier: optionalKey(Schema_String),
        PendingMaintenanceActionDetails: optionalKey(
          awsXmlList(
            Schema_Array(PendingMaintenanceAction),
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
    Struct({
      OwnerId: optionalKey(Schema_String),
      DBSecurityGroupName: optionalKey(Schema_String),
      DBSecurityGroupDescription: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      EC2SecurityGroups: optionalKey(
        awsXmlList(Schema_Array(EC2SecurityGroup), "EC2SecurityGroup", true),
      ),
      IPRanges: optionalKey(awsXmlList(Schema_Array(IPRange), "IPRange", true)),
      DBSecurityGroupArn: optionalKey(Schema_String),
    }).annotate({ identifier: "DBSecurityGroup" }),
  ),
);

export type DBSecurityGroup = typeof DBSecurityGroup.Type;

export const DBCapacityReservation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBCapacityReservationName: optionalKey(DBCapacityReservationName),
      DBInstanceClass: optionalKey(DBInstanceClass),
      Engine: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      ReservedCapacityPerAvailabilityZone: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AvailableCapacityPerAvailabilityZoneList: optionalKey(
        awsXmlList(
          Schema_Array(AvailableCapacityPerAvailabilityZone),
          "AvailableCapacityPerAvailabilityZone",
          true,
        ),
      ),
      EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      CommitmentInfo: optionalKey(DBCapacityReservationCommitmentInfo),
      State: optionalKey(DBCapacityReservationState),
      DBCapacityReservationArn: optionalKey(Schema_String),
      DBCapacityReservationIdentifier: optionalKey(
        DBCapacityReservationIdentifier,
      ),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "DBCapacityReservation" }),
  ),
);

export type DBCapacityReservation = typeof DBCapacityReservation.Type;

export const DBClusterSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      DBClusterSnapshotIdentifier: optionalKey(Schema_String),
      DBClusterIdentifier: optionalKey(Schema_String),
      SnapshotCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Engine: optionalKey(Schema_String),
      EngineMode: optionalKey(Schema_String),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      VpcId: optionalKey(Schema_String),
      ClusterCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterUsername: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      SnapshotType: optionalKey(Schema_String),
      PercentProgress: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageEncrypted: optionalKey(Schema_Boolean),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      KmsKeyId: optionalKey(Schema_String),
      DBClusterSnapshotArn: optionalKey(Schema_String),
      SourceDBClusterSnapshotArn: optionalKey(Schema_String),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      StorageType: optionalKey(Schema_String),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      DbClusterResourceId: optionalKey(Schema_String),
      DBSystemId: optionalKey(Schema_String),
      CustomDataGroupPresent: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DBClusterSnapshot" }),
  ),
);

export type DBClusterSnapshot = typeof DBClusterSnapshot.Type;

export const DBSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBSnapshotIdentifier: optionalKey(Schema_String),
      DBInstanceIdentifier: optionalKey(Schema_String),
      SnapshotCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Engine: optionalKey(Schema_String),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZone: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      InstanceCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterUsername: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      SnapshotType: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupName: optionalKey(Schema_String),
      PercentProgress: optionalKey(Schema_Number.check(Schema_isFinite())),
      SourceRegion: optionalKey(Schema_String),
      SourceDBSnapshotIdentifier: optionalKey(Schema_String),
      StorageType: optionalKey(Schema_String),
      TdeCredentialArn: optionalKey(Schema_String),
      Encrypted: optionalKey(Schema_Boolean),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      KmsKeyId: optionalKey(Schema_String),
      DBSnapshotArn: optionalKey(Schema_String),
      Timezone: optionalKey(Schema_String),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      ProcessorFeatures: optionalKey(
        awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      DbiResourceId: optionalKey(Schema_String),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SnapshotTarget: optionalKey(Schema_String),
      OriginalSnapshotCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SnapshotDatabaseTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DBSystemId: optionalKey(Schema_String),
      MultiTenant: optionalKey(Schema_Boolean),
      DedicatedLogVolume: optionalKey(Schema_Boolean),
      AdditionalStorageVolumes: optionalKey(
        awsXmlList(Schema_Array(AdditionalStorageVolume), "member", true),
      ),
      SnapshotAvailabilityZone: optionalKey(Schema_String),
      FullSnapshotSizeInBytes: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DBSnapshot" }),
  ),
);

export type DBSnapshot = typeof DBSnapshot.Type;

export const TargetResourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceArn: DBAndClusterArn,
      TargetKmsKeyId: optionalKey(KmsKeyIdOrArn),
    }).annotate({ identifier: "TargetResourceConfiguration" }),
);

export type TargetResourceConfiguration =
  typeof TargetResourceConfiguration.Type;

export const Branch = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      BranchArn: optionalKey(Schema_String),
      BranchCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      BranchExpiryTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      BranchName: optionalKey(BranchName),
      BranchResourceId: optionalKey(Schema_String),
      DBClusterParameterGroup: optionalKey(Schema_String),
      DBSubnetGroup: optionalKey(Schema_String),
      Endpoint: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      HttpEndpointEnabled: optionalKey(Schema_Boolean),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      InternetAccessGatewayEnabled: optionalKey(Schema_Boolean),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      RootArn: optionalKey(Schema_String),
      ScalingConfiguration: optionalKey(BranchScalingConfiguration),
      SourceArn: optionalKey(Schema_String),
      Status: optionalKey(BranchStatus),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      TtlSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      VpcSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
    }).annotate({ identifier: "Branch" }),
  ),
);

export type Branch = typeof Branch.Type;

export const RoutingEndpointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        VpcSubnetIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "SubnetIdentifier", true),
        ),
        VpcSecurityGroupIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
        ),
        NetworkType: optionalKey(EndpointNetworkType),
        Parameters: optionalKey(
          awsXmlMap(
            RoutingEndpointConfigurationParameterMap,
            "key",
            "value",
            false,
            true,
          ),
        ),
      }).annotate({ identifier: "RoutingEndpointConfiguration" }),
    ),
);

export type RoutingEndpointConfiguration =
  typeof RoutingEndpointConfiguration.Type;

export const UserAuthConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Description: optionalKey(Description),
      UserName: optionalKey(AuthUserName),
      AuthScheme: optionalKey(AuthScheme),
      SecretArn: optionalKey(Arn),
      IAMAuth: optionalKey(IAMAuthMode),
      ClientPasswordAuthType: optionalKey(ClientPasswordAuthType),
    }).annotate({ identifier: "UserAuthConfig" }),
  ),
);

export type UserAuthConfig = typeof UserAuthConfig.Type;

export const UserAuthConfigInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Description: optionalKey(Schema_String),
      UserName: optionalKey(Schema_String),
      AuthScheme: optionalKey(AuthScheme),
      SecretArn: optionalKey(Schema_String),
      IAMAuth: optionalKey(IAMAuthMode),
      ClientPasswordAuthType: optionalKey(ClientPasswordAuthType),
    }).annotate({ identifier: "UserAuthConfigInfo" }),
  ),
);

export type UserAuthConfigInfo = typeof UserAuthConfigInfo.Type;

export const DBProxyEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBProxyEndpointName: optionalKey(Schema_String),
      DBProxyEndpointArn: optionalKey(Schema_String),
      DBProxyName: optionalKey(Schema_String),
      Status: optionalKey(DBProxyEndpointStatus),
      VpcId: optionalKey(Schema_String),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      VpcSubnetIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Endpoint: optionalKey(Schema_String),
      CreatedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TargetRole: optionalKey(DBProxyEndpointTargetRole),
      IsDefault: optionalKey(Schema_Boolean),
      EndpointNetworkType: optionalKey(EndpointNetworkType),
    }).annotate({ identifier: "DBProxyEndpoint" }),
  ),
);

export type DBProxyEndpoint = typeof DBProxyEndpoint.Type;

export const DataGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterIdentifier: optionalKey(DBClusterIdentifier),
      TargetDBClusterIdentifier: optionalKey(DBClusterIdentifier),
      DataGroupName: optionalKey(DataGroupName),
      DataGroupIdentifier: optionalKey(DataGroupIdentifier),
      DataGroupArn: optionalKey(DataGroupArn),
      KmsKeyId: optionalKey(KmsKeyIdOrArn),
      AdditionalEncryptionContext: optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Status: optionalKey(DataGroupStatus),
      Endpoint: optionalKey(Schema_String),
      ReaderEndpoint: optionalKey(Schema_String),
      HostedZoneId: optionalKey(Schema_String),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      DataGroupCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
    }).annotate({ identifier: "DataGroup" }),
  ),
);

export type DataGroup = typeof DataGroup.Type;

export const TenantDatabase = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TenantDatabaseCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DBInstanceIdentifier: optionalKey(Schema_String),
      TenantDBName: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      MasterUsername: optionalKey(Schema_String),
      DbiResourceId: optionalKey(Schema_String),
      TenantDatabaseResourceId: optionalKey(Schema_String),
      TenantDatabaseARN: optionalKey(Schema_String),
      CharacterSetName: optionalKey(Schema_String),
      NcharCharacterSetName: optionalKey(Schema_String),
      DeletionProtection: optionalKey(Schema_Boolean),
      PendingModifiedValues: optionalKey(TenantDatabasePendingModifiedValues),
      MasterUserSecret: optionalKey(MasterUserSecret),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "TenantDatabase" }),
  ),
);

export type TenantDatabase = typeof TenantDatabase.Type;

export const DBClusterAutomatedBackup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      DBClusterAutomatedBackupsArn: optionalKey(Schema_String),
      DBClusterIdentifier: optionalKey(Schema_String),
      RestoreWindow: optionalKey(RestoreWindow),
      MasterUsername: optionalKey(Schema_String),
      DbClusterResourceId: optionalKey(Schema_String),
      Region: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      ClusterCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      StorageEncrypted: optionalKey(Schema_Boolean),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      EngineVersion: optionalKey(Schema_String),
      DBClusterArn: optionalKey(Schema_String),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      EngineMode: optionalKey(Schema_String),
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      KmsKeyId: optionalKey(Schema_String),
      StorageType: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      AwsBackupRecoveryPointArn: optionalKey(Schema_String),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      CustomDataGroupPresent: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DBClusterAutomatedBackup" }),
  ),
);

export type DBClusterAutomatedBackup = typeof DBClusterAutomatedBackup.Type;

export const DBInstanceAutomatedBackup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBInstanceArn: optionalKey(Schema_String),
      DbiResourceId: optionalKey(Schema_String),
      Region: optionalKey(Schema_String),
      DBInstanceIdentifier: optionalKey(Schema_String),
      RestoreWindow: optionalKey(RestoreWindow),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZone: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      InstanceCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterUsername: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupName: optionalKey(Schema_String),
      TdeCredentialArn: optionalKey(Schema_String),
      Encrypted: optionalKey(Schema_Boolean),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      StorageType: optionalKey(Schema_String),
      KmsKeyId: optionalKey(Schema_String),
      Timezone: optionalKey(Schema_String),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      DBInstanceAutomatedBackupsArn: optionalKey(Schema_String),
      DBInstanceAutomatedBackupsReplications: optionalKey(
        awsXmlList(
          Schema_Array(DBInstanceAutomatedBackupsReplication),
          "DBInstanceAutomatedBackupsReplication",
          true,
        ),
      ),
      BackupTarget: optionalKey(Schema_String),
      MultiTenant: optionalKey(Schema_Boolean),
      AwsBackupRecoveryPointArn: optionalKey(Schema_String),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      DedicatedLogVolume: optionalKey(Schema_Boolean),
      AdditionalStorageVolumes: optionalKey(
        awsXmlList(Schema_Array(AdditionalStorageVolume), "member", true),
      ),
    }).annotate({ identifier: "DBInstanceAutomatedBackup" }),
  ),
);

export type DBInstanceAutomatedBackup = typeof DBInstanceAutomatedBackup.Type;

export const DBClusterGroupAutomatedBackup = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Engine: optionalKey(DBClusterGroupEngine),
        DBClusterGroupAutomatedBackupArn: optionalKey(
          DBClusterGroupAutomatedBackupArn,
        ),
        DBClusterGroupArn: optionalKey(DBClusterGroupArn),
        DBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
        DBClusterGroupResourceId: optionalKey(DBClusterGroupResourceId),
        RestoreWindow: optionalKey(RestoreWindow),
        Region: optionalKey(DBClusterGroupRegion),
        Status: optionalKey(DBClusterGroupAutomatedBackupStatus),
        BackupRetentionPeriod: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        PreferredBackupWindow: optionalKey(BackupWindow),
        DBClusterGroupCreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      }).annotate({ identifier: "DBClusterGroupAutomatedBackup" }),
    ),
);

export type DBClusterGroupAutomatedBackup =
  typeof DBClusterGroupAutomatedBackup.Type;

export const DBClusterGroupMemberSnapshot = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBClusterIdentifier: optionalKey(DBClusterIdentifier),
        DBClusterResourceId: optionalKey(DBClusterResourceId),
        KmsKeyId: optionalKey(KmsKeyIdOrArn),
        EngineVersion: optionalKey(EngineVersion),
        StorageEncryptionType: optionalKey(StorageEncryptionType),
      }).annotate({ identifier: "DBClusterGroupMemberSnapshot" }),
    ),
);

export type DBClusterGroupMemberSnapshot =
  typeof DBClusterGroupMemberSnapshot.Type;

export const DBClusterGroupAutomatedBackupMember =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterIdentifier: optionalKey(DBClusterIdentifier),
        DBClusterResourceId: optionalKey(DBClusterResourceId),
        KmsKeyId: optionalKey(KmsKeyIdOrArn),
        StorageEncryptionType: optionalKey(StorageEncryptionType),
        EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
        EngineVersion: optionalKey(EngineVersion),
        MembershipInterval: optionalKey(MembershipInterval),
      }).annotate({ identifier: "DBClusterGroupAutomatedBackupMember" }),
    ),
  );

export type DBClusterGroupAutomatedBackupMember =
  typeof DBClusterGroupAutomatedBackupMember.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterName: optionalKey(Schema_String),
      ParameterValue: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      Source: optionalKey(Schema_String),
      ApplyType: optionalKey(Schema_String),
      DataType: optionalKey(Schema_String),
      AllowedValues: optionalKey(Schema_String),
      IsModifiable: optionalKey(Schema_Boolean),
      MinimumEngineVersion: optionalKey(Schema_String),
      ApplyMethod: optionalKey(ApplyMethod),
      SupportedEngineModes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const DBClusterSnapshotAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterSnapshotIdentifier: optionalKey(Schema_String),
        DBClusterSnapshotAttributes: optionalKey(
          awsXmlList(
            Schema_Array(DBClusterSnapshotAttribute),
            "DBClusterSnapshotAttribute",
            true,
          ),
        ),
      }).annotate({ identifier: "DBClusterSnapshotAttributesResult" }),
    ),
  );

export type DBClusterSnapshotAttributesResult =
  typeof DBClusterSnapshotAttributesResult.Type;

export const DBClusterSnapshotDataGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterSnapshotIdentifier: optionalKey(Schema_String),
      DBClusterIdentifier: optionalKey(DBClusterIdentifier),
      DataGroupName: optionalKey(DataGroupName),
      DataGroupIdentifier: optionalKey(DataGroupIdentifier),
      DBClusterSnapshotCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      KmsKeyId: optionalKey(KmsKeyArn),
      AdditionalEncryptionContext: optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
    }).annotate({ identifier: "DBClusterSnapshotDataGroup" }),
  ),
);

export type DBClusterSnapshotDataGroup = typeof DBClusterSnapshotDataGroup.Type;

export const DataGroupRestoreWindow = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataGroupIdentifier: optionalKey(DataGroupIdentifier),
      DBClusterAutomatedBackupsArn: optionalKey(DBClusterAutomatedBackupsArn),
      KmsKeyId: optionalKey(KmsKeyArn),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      AdditionalEncryptionContext: optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      RestoreWindow: optionalKey(RestoreWindow),
    }).annotate({ identifier: "DataGroupRestoreWindow" }),
  ),
);

export type DataGroupRestoreWindow = typeof DataGroupRestoreWindow.Type;

export const DBProxyTargetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBProxyName: optionalKey(Schema_String),
      TargetGroupName: optionalKey(Schema_String),
      TargetGroupArn: optionalKey(Schema_String),
      IsDefault: optionalKey(Schema_Boolean),
      Status: optionalKey(Schema_String),
      ConnectionPoolConfig: optionalKey(ConnectionPoolConfigurationInfo),
      CreatedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      UpdatedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "DBProxyTargetGroup" }),
  ),
);

export type DBProxyTargetGroup = typeof DBProxyTargetGroup.Type;

export const DBSnapshotAttributesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBSnapshotIdentifier: optionalKey(Schema_String),
      DBSnapshotAttributes: optionalKey(
        awsXmlList(
          Schema_Array(DBSnapshotAttribute),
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
    Struct({
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      DBInstanceClass: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      AvailabilityZoneGroup: optionalKey(Schema_String),
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "AvailabilityZone", true),
      ),
      MultiAZCapable: optionalKey(Schema_Boolean),
      ReadReplicaCapable: optionalKey(Schema_Boolean),
      Vpc: optionalKey(Schema_Boolean),
      SupportsStorageEncryption: optionalKey(Schema_Boolean),
      StorageType: optionalKey(Schema_String),
      SupportsIops: optionalKey(Schema_Boolean),
      SupportsStorageThroughput: optionalKey(Schema_Boolean),
      SupportsEnhancedMonitoring: optionalKey(Schema_Boolean),
      SupportsIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
      SupportsPerformanceInsights: optionalKey(Schema_Boolean),
      MinStorageSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxStorageSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      MinIopsPerDbInstance: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxIopsPerDbInstance: optionalKey(Schema_Number.check(Schema_isFinite())),
      MinIopsPerGib: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MaxIopsPerGib: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MinStorageThroughputPerDbInstance: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MaxStorageThroughputPerDbInstance: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MinStorageThroughputPerIops: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MaxStorageThroughputPerIops: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AvailableProcessorFeatures: optionalKey(
        awsXmlList(
          Schema_Array(AvailableProcessorFeature),
          "AvailableProcessorFeature",
          true,
        ),
      ),
      SupportedEngineModes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsStorageAutoscaling: optionalKey(Schema_Boolean),
      SupportsKerberosAuthentication: optionalKey(Schema_Boolean),
      OutpostCapable: optionalKey(Schema_Boolean),
      SupportedActivityStreamModes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsGlobalDatabases: optionalKey(Schema_Boolean),
      SupportedNetworkTypes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsClusters: optionalKey(Schema_Boolean),
      SupportsDedicatedLogVolume: optionalKey(Schema_Boolean),
      SupportsAdditionalStorageVolumes: optionalKey(Schema_Boolean),
      SupportsHttpEndpoint: optionalKey(Schema_Boolean),
      AvailableAdditionalStorageVolumesOptions: optionalKey(
        awsXmlList(
          Schema_Array(AvailableAdditionalStorageVolumesOption),
          "AvailableAdditionalStorageVolumesOption",
          true,
        ),
      ),
      SupportsDBClusterGroup: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "OrderableDBInstanceOption" }),
  ),
);

export type OrderableDBInstanceOption = typeof OrderableDBInstanceOption.Type;

export const ReservedDBInstance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReservedDBInstanceId: optionalKey(Schema_String),
      ReservedDBInstancesOfferingId: optionalKey(Schema_String),
      DBInstanceClass: optionalKey(Schema_String),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CurrencyCode: optionalKey(Schema_String),
      DBInstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ProductDescription: optionalKey(Schema_String),
      OfferingType: optionalKey(Schema_String),
      MultiAZ: optionalKey(Schema_Boolean),
      State: optionalKey(Schema_String),
      RecurringCharges: optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
      ReservedDBInstanceArn: optionalKey(Schema_String),
      LeaseId: optionalKey(Schema_String),
    }).annotate({ identifier: "ReservedDBInstance" }),
  ),
);

export type ReservedDBInstance = typeof ReservedDBInstance.Type;

export const ReservedDBInstancesOffering = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ReservedDBInstancesOfferingId: optionalKey(Schema_String),
        DBInstanceClass: optionalKey(Schema_String),
        Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
        FixedPrice: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        UsagePrice: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        CurrencyCode: optionalKey(Schema_String),
        ProductDescription: optionalKey(Schema_String),
        OfferingType: optionalKey(Schema_String),
        MultiAZ: optionalKey(Schema_Boolean),
        RecurringCharges: optionalKey(
          awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
        ),
      }).annotate({ identifier: "ReservedDBInstancesOffering" }),
    ),
);

export type ReservedDBInstancesOffering =
  typeof ReservedDBInstancesOffering.Type;

export const OptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptionName: Schema_String,
    Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    OptionVersion: optionalKey(Schema_String),
    DBSecurityGroupMemberships: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "DBSecurityGroupName", true),
    ),
    VpcSecurityGroupMemberships: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    OptionSettings: optionalKey(
      awsXmlList(Schema_Array(OptionSetting), "OptionSetting", true),
    ),
  }).annotate({ identifier: "OptionConfiguration" }),
);

export type OptionConfiguration = typeof OptionConfiguration.Type;

export const Option = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OptionName: optionalKey(Schema_String),
      OptionDescription: optionalKey(Schema_String),
      Persistent: optionalKey(Schema_Boolean),
      Permanent: optionalKey(Schema_Boolean),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionVersion: optionalKey(Schema_String),
      OptionSettings: optionalKey(
        awsXmlList(Schema_Array(OptionSetting), "OptionSetting", true),
      ),
      DBSecurityGroupMemberships: optionalKey(
        awsXmlList(
          Schema_Array(DBSecurityGroupMembership),
          "DBSecurityGroup",
          true,
        ),
      ),
      VpcSecurityGroupMemberships: optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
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
    Struct({
      DBInstanceClass: optionalKey(Schema_String),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      MasterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MultiAZ: optionalKey(Schema_Boolean),
      EngineVersion: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBInstanceIdentifier: optionalKey(Schema_String),
      StorageType: optionalKey(Schema_String),
      CACertificateIdentifier: optionalKey(Schema_String),
      DBSubnetGroupName: optionalKey(Schema_String),
      PendingCloudwatchLogsExports: optionalKey(PendingCloudwatchLogsExports),
      ProcessorFeatures: optionalKey(
        awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      AutomationMode: optionalKey(AutomationMode),
      ResumeFullAutomationModeTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MultiTenant: optionalKey(Schema_Boolean),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      DedicatedLogVolume: optionalKey(Schema_Boolean),
      Engine: optionalKey(Schema_String),
      AdditionalStorageVolumes: optionalKey(
        awsXmlList(Schema_Array(AdditionalStorageVolume), "member", true),
      ),
      DBCapacityReservationIdentifier: optionalKey(
        DBCapacityReservationIdentifier,
      ),
    }).annotate({ identifier: "PendingModifiedValues" }),
  ),
);

export type PendingModifiedValues = typeof PendingModifiedValues.Type;

export const LimitlessDatabase = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(LimitlessDatabaseStatus),
      MinRequiredACU: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "LimitlessDatabase" }),
  ),
);

export type LimitlessDatabase = typeof LimitlessDatabase.Type;

export const RoutingEndpointConfigurationInfo =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        VpcSubnetIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "SubnetIdentifier", true),
        ),
        VpcSecurityGroupIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
        ),
        NetworkType: optionalKey(EndpointNetworkType),
        Status: optionalKey(RoutingEndpointStatus),
        Endpoint: optionalKey(Schema_String),
        ReaderEndpoint: optionalKey(Schema_String),
        Port: optionalKey(Schema_Number.check(Schema_isFinite())),
        VpcId: optionalKey(Schema_String),
        Parameters: optionalKey(
          awsXmlMap(
            RoutingEndpointConfigurationParameterMap,
            "key",
            "value",
            false,
            true,
          ),
        ),
      }).annotate({ identifier: "RoutingEndpointConfigurationInfo" }),
    ),
  );

export type RoutingEndpointConfigurationInfo =
  typeof RoutingEndpointConfigurationInfo.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SubnetIdentifier: optionalKey(Schema_String),
      SubnetAvailabilityZone: optionalKey(AvailabilityZone),
      SubnetOutpost: optionalKey(Outpost),
      SubnetStatus: optionalKey(Schema_String),
    }).annotate({ identifier: "Subnet" }),
  ),
);

export type Subnet = typeof Subnet.Type;

export const GlobalClusterMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterArn: optionalKey(Schema_String),
      Readers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      IsWriter: optionalKey(Schema_Boolean),
      GlobalWriteForwardingStatus: optionalKey(WriteForwardingStatus),
      SynchronizationStatus: optionalKey(
        GlobalClusterMemberSynchronizationStatus,
      ),
    }).annotate({ identifier: "GlobalClusterMember" }),
  ),
);

export type GlobalClusterMember = typeof GlobalClusterMember.Type;

export const FailoverState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(FailoverStatus),
      FromDbClusterArn: optionalKey(Schema_String),
      ToDbClusterArn: optionalKey(Schema_String),
      IsDataLossAllowed: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "FailoverState" }),
  ),
);

export type FailoverState = typeof FailoverState.Type;

export const SupportedEngineLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LifecycleSupportName: LifecycleSupportName,
    LifecycleSupportStartDate: Schema_String.annotate({ format: "date-time" }),
    LifecycleSupportEndDate: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SupportedEngineLifecycle" }),
);

export type SupportedEngineLifecycle = typeof SupportedEngineLifecycle.Type;

export const TargetHealth = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      State: optionalKey(TargetState),
      Reason: optionalKey(TargetHealthReason),
      Description: optionalKey(Schema_String),
    }).annotate({ identifier: "TargetHealth" }),
  ),
);

export type TargetHealth = typeof TargetHealth.Type;

export const OptionGroupOptionSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SettingName: optionalKey(Schema_String),
      SettingDescription: optionalKey(Schema_String),
      DefaultValue: optionalKey(Schema_String),
      ApplyType: optionalKey(Schema_String),
      AllowedValues: optionalKey(Schema_String),
      IsModifiable: optionalKey(Schema_Boolean),
      IsRequired: optionalKey(Schema_Boolean),
      MinimumEngineVersionPerAllowedValue: optionalKey(
        awsXmlList(
          Schema_Array(MinimumEngineVersionPerAllowedValue),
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
    Struct({
      StorageType: optionalKey(Schema_String),
      StorageSize: optionalKey(awsXmlList(Schema_Array(Range), "Range", true)),
      ProvisionedIops: optionalKey(
        awsXmlList(Schema_Array(Range), "Range", true),
      ),
      IopsToStorageRatio: optionalKey(
        awsXmlList(Schema_Array(DoubleRange), "DoubleRange", true),
      ),
      ProvisionedStorageThroughput: optionalKey(
        awsXmlList(Schema_Array(Range), "Range", true),
      ),
      StorageThroughputToIopsRatio: optionalKey(
        awsXmlList(Schema_Array(DoubleRange), "DoubleRange", true),
      ),
      SupportsStorageAutoscaling: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ValidStorageOptions" }),
  ),
);

export type ValidStorageOptions = typeof ValidStorageOptions.Type;

export const ReferenceDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ScalarReferenceDetails: optionalKey(ScalarReferenceDetails),
    }).annotate({ identifier: "ReferenceDetails" }),
  ),
);

export type ReferenceDetails = typeof ReferenceDetails.Type;

export const PerformanceInsightsMetricQuery = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        GroupBy: optionalKey(PerformanceInsightsMetricDimensionGroup),
        Metric: optionalKey(Schema_String),
      }).annotate({ identifier: "PerformanceInsightsMetricQuery" }),
    ),
);

export type PerformanceInsightsMetricQuery =
  typeof PerformanceInsightsMetricQuery.Type;

export const CopyDBSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceDBSnapshotIdentifier: Schema_String,
    TargetDBSnapshotIdentifier: Schema_String,
    KmsKeyId: optionalKey(Schema_String),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    CopyTags: optionalKey(Schema_Boolean),
    PreSignedUrl: optionalKey(Schema_String.annotate({ format: "password" })),
    OptionGroupName: optionalKey(Schema_String),
    TargetCustomAvailabilityZone: optionalKey(Schema_String),
    SnapshotTarget: optionalKey(Schema_String),
    CopyOptionGroup: optionalKey(Schema_Boolean),
    SnapshotAvailabilityZone: optionalKey(Schema_String),
    TagSpecifications: optionalKey(
      awsXmlList(Schema_Array(TagSpecification), "item", true),
    ),
  }),
);

export type CopyDBSnapshotMessage = typeof CopyDBSnapshotMessage.Type;

export const CreateDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBName: optionalKey(Schema_String),
    DBInstanceIdentifier: Schema_String,
    AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    DBInstanceClass: Schema_String,
    Engine: Schema_String,
    MasterUsername: optionalKey(Schema_String),
    MasterUserPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    DBSecurityGroups: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "DBSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    AvailabilityZone: optionalKey(Schema_String),
    DBSubnetGroupName: optionalKey(Schema_String),
    PreferredMaintenanceWindow: optionalKey(Schema_String),
    DBParameterGroupName: optionalKey(Schema_String),
    BackupRetentionPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    PreferredBackupWindow: optionalKey(Schema_String),
    Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    MultiAZ: optionalKey(Schema_Boolean),
    EngineVersion: optionalKey(Schema_String),
    AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    LicenseModel: optionalKey(Schema_String),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
    OptionGroupName: optionalKey(Schema_String),
    CharacterSetName: optionalKey(Schema_String),
    NcharCharacterSetName: optionalKey(Schema_String),
    PubliclyAccessible: optionalKey(Schema_Boolean),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    DBClusterIdentifier: optionalKey(Schema_String),
    StorageType: optionalKey(Schema_String),
    TdeCredentialArn: optionalKey(Schema_String),
    TdeCredentialPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    StorageEncrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    Domain: optionalKey(Schema_String),
    DomainFqdn: optionalKey(Schema_String),
    DomainOu: optionalKey(Schema_String),
    DomainAuthSecretArn: optionalKey(Schema_String),
    DomainDnsIps: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    CopyTagsToSnapshot: optionalKey(Schema_Boolean),
    MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
    MonitoringRoleArn: optionalKey(Schema_String),
    DomainIAMRoleName: optionalKey(Schema_String),
    PromotionTier: optionalKey(Schema_Number.check(Schema_isFinite())),
    Timezone: optionalKey(Schema_String),
    EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
    DatabaseInsightsMode: optionalKey(DatabaseInsightsMode),
    EnablePerformanceInsights: optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
    PerformanceInsightsRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    EnableCloudwatchLogsExports: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    ProcessorFeatures: optionalKey(
      awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
    ),
    DeletionProtection: optionalKey(Schema_Boolean),
    MaxAllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    EnableCustomerOwnedIp: optionalKey(Schema_Boolean),
    NetworkType: optionalKey(Schema_String),
    BackupTarget: optionalKey(Schema_String),
    CustomIamInstanceProfile: optionalKey(Schema_String),
    DBSystemId: optionalKey(Schema_String),
    CACertificateIdentifier: optionalKey(Schema_String),
    ManageMasterUserPassword: optionalKey(Schema_Boolean),
    MasterUserSecretKmsKeyId: optionalKey(Schema_String),
    MultiTenant: optionalKey(Schema_Boolean),
    DedicatedLogVolume: optionalKey(Schema_Boolean),
    EngineLifecycleSupport: optionalKey(Schema_String),
    AdditionalStorageVolumes: optionalKey(
      awsXmlList(Schema_Array(AdditionalStorageVolume), "member", true),
    ),
    TagSpecifications: optionalKey(
      awsXmlList(Schema_Array(TagSpecification), "item", true),
    ),
    DBCapacityReservationIdentifier: optionalKey(
      DBCapacityReservationIdentifier,
    ),
    MasterUserAuthenticationType: optionalKey(MasterUserAuthenticationType),
  }),
);

export type CreateDBInstanceMessage = typeof CreateDBInstanceMessage.Type;

export const CreateDBInstanceReadReplicaMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBInstanceIdentifier: Schema_String,
      SourceDBInstanceIdentifier: optionalKey(Schema_String),
      DBInstanceClass: optionalKey(Schema_String),
      AvailabilityZone: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      MultiAZ: optionalKey(Schema_Boolean),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupName: optionalKey(Schema_String),
      DBParameterGroupName: optionalKey(Schema_String),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      DBSubnetGroupName: optionalKey(Schema_String),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      StorageType: optionalKey(Schema_String),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
      MonitoringRoleArn: optionalKey(Schema_String),
      KmsKeyId: optionalKey(Schema_String),
      PreSignedUrl: optionalKey(Schema_String.annotate({ format: "password" })),
      EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
      DatabaseInsightsMode: optionalKey(DatabaseInsightsMode),
      EnablePerformanceInsights: optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
      PerformanceInsightsRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ProcessorFeatures: optionalKey(
        awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      UseDefaultProcessorFeatures: optionalKey(Schema_Boolean),
      DeletionProtection: optionalKey(Schema_Boolean),
      Domain: optionalKey(Schema_String),
      DomainIAMRoleName: optionalKey(Schema_String),
      DomainFqdn: optionalKey(Schema_String),
      DomainOu: optionalKey(Schema_String),
      DomainAuthSecretArn: optionalKey(Schema_String),
      DomainDnsIps: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ReplicaMode: optionalKey(ReplicaMode),
      EnableCustomerOwnedIp: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(Schema_String),
      MaxAllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      BackupTarget: optionalKey(Schema_String),
      CustomIamInstanceProfile: optionalKey(Schema_String),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      SourceDBClusterIdentifier: optionalKey(Schema_String),
      DedicatedLogVolume: optionalKey(Schema_Boolean),
      UpgradeStorageConfig: optionalKey(Schema_Boolean),
      CACertificateIdentifier: optionalKey(Schema_String),
      AdditionalStorageVolumes: optionalKey(
        awsXmlList(Schema_Array(AdditionalStorageVolume), "member", true),
      ),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      DBCapacityReservationIdentifier: optionalKey(
        DBCapacityReservationIdentifier,
      ),
    }),
  );

export type CreateDBInstanceReadReplicaMessage =
  typeof CreateDBInstanceReadReplicaMessage.Type;

export const ModifyDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    DBInstanceClass: optionalKey(Schema_String),
    DBSubnetGroupName: optionalKey(Schema_String),
    DBSecurityGroups: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "DBSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    ApplyImmediately: optionalKey(Schema_Boolean),
    MasterUserPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    DBParameterGroupName: optionalKey(Schema_String),
    BackupRetentionPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    PreferredBackupWindow: optionalKey(Schema_String),
    PreferredMaintenanceWindow: optionalKey(Schema_String),
    MultiAZ: optionalKey(Schema_Boolean),
    EngineVersion: optionalKey(Schema_String),
    AllowMajorVersionUpgrade: optionalKey(Schema_Boolean),
    AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    LicenseModel: optionalKey(Schema_String),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
    OptionGroupName: optionalKey(Schema_String),
    NewDBInstanceIdentifier: optionalKey(Schema_String),
    StorageType: optionalKey(Schema_String),
    TdeCredentialArn: optionalKey(Schema_String),
    TdeCredentialPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    CACertificateIdentifier: optionalKey(Schema_String),
    Domain: optionalKey(Schema_String),
    DomainFqdn: optionalKey(Schema_String),
    DomainOu: optionalKey(Schema_String),
    DomainAuthSecretArn: optionalKey(Schema_String),
    DomainDnsIps: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    DisableDomain: optionalKey(Schema_Boolean),
    CopyTagsToSnapshot: optionalKey(Schema_Boolean),
    MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
    DBPortNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
    PubliclyAccessible: optionalKey(Schema_Boolean),
    MonitoringRoleArn: optionalKey(Schema_String),
    DomainIAMRoleName: optionalKey(Schema_String),
    PromotionTier: optionalKey(Schema_Number.check(Schema_isFinite())),
    EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
    DatabaseInsightsMode: optionalKey(DatabaseInsightsMode),
    EnablePerformanceInsights: optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
    PerformanceInsightsRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    CloudwatchLogsExportConfiguration: optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    ProcessorFeatures: optionalKey(
      awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
    ),
    UseDefaultProcessorFeatures: optionalKey(Schema_Boolean),
    DeletionProtection: optionalKey(Schema_Boolean),
    MaxAllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    CertificateRotationRestart: optionalKey(Schema_Boolean),
    ReplicaMode: optionalKey(ReplicaMode),
    AutomationMode: optionalKey(AutomationMode),
    ResumeFullAutomationModeMinutes: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    EnableCustomerOwnedIp: optionalKey(Schema_Boolean),
    NetworkType: optionalKey(Schema_String),
    AwsBackupRecoveryPointArn: optionalKey(AwsBackupRecoveryPointArn),
    ManageMasterUserPassword: optionalKey(Schema_Boolean),
    RotateMasterUserPassword: optionalKey(Schema_Boolean),
    MasterUserSecretKmsKeyId: optionalKey(Schema_String),
    MultiTenant: optionalKey(Schema_Boolean),
    DedicatedLogVolume: optionalKey(Schema_Boolean),
    Engine: optionalKey(Schema_String),
    AdditionalStorageVolumes: optionalKey(
      awsXmlList(Schema_Array(ModifyAdditionalStorageVolume), "member", true),
    ),
    DBCapacityReservationIdentifier: optionalKey(
      DBCapacityReservationIdentifier,
    ),
    TagSpecifications: optionalKey(
      awsXmlList(Schema_Array(TagSpecification), "item", true),
    ),
    MasterUserAuthenticationType: optionalKey(MasterUserAuthenticationType),
    EngineLifecycleSupport: optionalKey(Schema_String),
  }),
);

export type ModifyDBInstanceMessage = typeof ModifyDBInstanceMessage.Type;

export const PromoteReadReplicaMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    BackupRetentionPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    PreferredBackupWindow: optionalKey(Schema_String),
    TagSpecifications: optionalKey(
      awsXmlList(Schema_Array(TagSpecification), "item", true),
    ),
  }),
);

export type PromoteReadReplicaMessage = typeof PromoteReadReplicaMessage.Type;

export const RestoreDBClusterFromS3Message = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      CharacterSetName: optionalKey(Schema_String),
      DatabaseName: optionalKey(Schema_String),
      DBClusterIdentifier: Schema_String,
      DBClusterParameterGroupName: optionalKey(Schema_String),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      DBSubnetGroupName: optionalKey(Schema_String),
      Engine: Schema_String,
      EngineVersion: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      MasterUsername: Schema_String,
      MasterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      OptionGroupName: optionalKey(Schema_String),
      PreferredBackupWindow: optionalKey(Schema_String),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      StorageEncrypted: optionalKey(Schema_Boolean),
      KmsKeyId: optionalKey(Schema_String),
      EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
      SourceEngine: Schema_String,
      SourceEngineVersion: Schema_String,
      S3BucketName: Schema_String,
      S3Prefix: optionalKey(Schema_String),
      S3IngestionRoleArn: Schema_String,
      BacktrackWindow: optionalKey(Schema_Number.check(Schema_isFinite())),
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DeletionProtection: optionalKey(Schema_Boolean),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      Domain: optionalKey(Schema_String),
      DomainIAMRoleName: optionalKey(Schema_String),
      StorageType: optionalKey(Schema_String),
      NetworkType: optionalKey(Schema_String),
      ServerlessV2ScalingConfiguration: optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      ManageMasterUserPassword: optionalKey(Schema_Boolean),
      MasterUserSecretKmsKeyId: optionalKey(Schema_String),
      EngineLifecycleSupport: optionalKey(Schema_String),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      AssociatedRoles: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterAssociatedRole).check(
            isMinLength(0),
            isMaxLength(15),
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
    Struct({
      DBInstanceIdentifier: Schema_String,
      DBSnapshotIdentifier: optionalKey(Schema_String),
      DBInstanceClass: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZone: optionalKey(Schema_String),
      DBSubnetGroupName: optionalKey(Schema_String),
      MultiAZ: optionalKey(Schema_Boolean),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      LicenseModel: optionalKey(Schema_String),
      DBName: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupName: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      StorageType: optionalKey(Schema_String),
      TdeCredentialArn: optionalKey(Schema_String),
      TdeCredentialPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      Domain: optionalKey(Schema_String),
      DomainFqdn: optionalKey(Schema_String),
      DomainOu: optionalKey(Schema_String),
      DomainAuthSecretArn: optionalKey(Schema_String),
      DomainDnsIps: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      DomainIAMRoleName: optionalKey(Schema_String),
      EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ProcessorFeatures: optionalKey(
        awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      UseDefaultProcessorFeatures: optionalKey(Schema_Boolean),
      DBParameterGroupName: optionalKey(Schema_String),
      DeletionProtection: optionalKey(Schema_Boolean),
      EnableCustomerOwnedIp: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(Schema_String),
      BackupTarget: optionalKey(Schema_String),
      CustomIamInstanceProfile: optionalKey(Schema_String),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBClusterSnapshotIdentifier: optionalKey(Schema_String),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      DBCapacityReservationIdentifier: optionalKey(
        DBCapacityReservationIdentifier,
      ),
      DedicatedLogVolume: optionalKey(Schema_Boolean),
      CACertificateIdentifier: optionalKey(Schema_String),
      EngineLifecycleSupport: optionalKey(Schema_String),
      AdditionalStorageVolumes: optionalKey(
        awsXmlList(Schema_Array(AdditionalStorageVolume), "member", true),
      ),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      KmsKeyId: optionalKey(Schema_String),
      ManageMasterUserPassword: optionalKey(Schema_Boolean),
      MasterUserSecretKmsKeyId: optionalKey(Schema_String),
    }),
  );

export type RestoreDBInstanceFromDBSnapshotMessage =
  typeof RestoreDBInstanceFromDBSnapshotMessage.Type;

export const RestoreDBInstanceFromS3Message = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBName: optionalKey(Schema_String),
      DBInstanceIdentifier: Schema_String,
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBInstanceClass: Schema_String,
      Engine: Schema_String,
      MasterUsername: optionalKey(Schema_String),
      MasterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      DBSecurityGroups: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "DBSecurityGroupName", true),
      ),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      AvailabilityZone: optionalKey(Schema_String),
      DBSubnetGroupName: optionalKey(Schema_String),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      DBParameterGroupName: optionalKey(Schema_String),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      MultiAZ: optionalKey(Schema_Boolean),
      EngineVersion: optionalKey(Schema_String),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      LicenseModel: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupName: optionalKey(Schema_String),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      StorageType: optionalKey(Schema_String),
      StorageEncrypted: optionalKey(Schema_Boolean),
      KmsKeyId: optionalKey(Schema_String),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
      MonitoringRoleArn: optionalKey(Schema_String),
      EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
      SourceEngine: Schema_String,
      SourceEngineVersion: Schema_String,
      S3BucketName: Schema_String,
      S3Prefix: optionalKey(Schema_String),
      S3IngestionRoleArn: Schema_String,
      DatabaseInsightsMode: optionalKey(DatabaseInsightsMode),
      EnablePerformanceInsights: optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
      PerformanceInsightsRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ProcessorFeatures: optionalKey(
        awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      UseDefaultProcessorFeatures: optionalKey(Schema_Boolean),
      DeletionProtection: optionalKey(Schema_Boolean),
      MaxAllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      NetworkType: optionalKey(Schema_String),
      ManageMasterUserPassword: optionalKey(Schema_Boolean),
      MasterUserSecretKmsKeyId: optionalKey(Schema_String),
      DBCapacityReservationIdentifier: optionalKey(
        DBCapacityReservationIdentifier,
      ),
      DedicatedLogVolume: optionalKey(Schema_Boolean),
      CACertificateIdentifier: optionalKey(Schema_String),
      EngineLifecycleSupport: optionalKey(Schema_String),
      AdditionalStorageVolumes: optionalKey(
        awsXmlList(Schema_Array(AdditionalStorageVolume), "member", true),
      ),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
    }),
);

export type RestoreDBInstanceFromS3Message =
  typeof RestoreDBInstanceFromS3Message.Type;

export const RestoreDBInstanceToPointInTimeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDBInstanceIdentifier: optionalKey(Schema_String),
      TargetDBInstanceIdentifier: Schema_String,
      RestoreTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      UseLatestRestorableTime: optionalKey(Schema_Boolean),
      DBInstanceClass: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZone: optionalKey(Schema_String),
      DBSubnetGroupName: optionalKey(Schema_String),
      MultiAZ: optionalKey(Schema_Boolean),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      LicenseModel: optionalKey(Schema_String),
      DBName: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupName: optionalKey(Schema_String),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      StorageType: optionalKey(Schema_String),
      TdeCredentialArn: optionalKey(Schema_String),
      TdeCredentialPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      Domain: optionalKey(Schema_String),
      DomainIAMRoleName: optionalKey(Schema_String),
      DomainFqdn: optionalKey(Schema_String),
      DomainOu: optionalKey(Schema_String),
      DomainAuthSecretArn: optionalKey(Schema_String),
      DomainDnsIps: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ProcessorFeatures: optionalKey(
        awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      UseDefaultProcessorFeatures: optionalKey(Schema_Boolean),
      DBParameterGroupName: optionalKey(Schema_String),
      DeletionProtection: optionalKey(Schema_Boolean),
      SourceDbiResourceId: optionalKey(Schema_String),
      MaxAllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      EnableCustomerOwnedIp: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(Schema_String),
      SourceDBInstanceAutomatedBackupsArn: optionalKey(Schema_String),
      BackupTarget: optionalKey(Schema_String),
      CustomIamInstanceProfile: optionalKey(Schema_String),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      DBCapacityReservationIdentifier: optionalKey(
        DBCapacityReservationIdentifier,
      ),
      DedicatedLogVolume: optionalKey(Schema_Boolean),
      CACertificateIdentifier: optionalKey(Schema_String),
      EngineLifecycleSupport: optionalKey(Schema_String),
      AdditionalStorageVolumes: optionalKey(
        awsXmlList(Schema_Array(AdditionalStorageVolume), "member", true),
      ),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      KmsKeyId: optionalKey(Schema_String),
      ManageMasterUserPassword: optionalKey(Schema_Boolean),
      MasterUserSecretKmsKeyId: optionalKey(Schema_String),
    }),
  );

export type RestoreDBInstanceToPointInTimeMessage =
  typeof RestoreDBInstanceToPointInTimeMessage.Type;

export const MemberClusterProvisioningConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CopyTagsToSnapshot: optionalKey(Schema_Boolean),
        DBSubnetGroupName: optionalKey(SubnetGroupName),
        DeletionProtection: optionalKey(Schema_Boolean),
        EngineLifecycleSupport: optionalKey(Schema_String),
        KmsKeyId: optionalKey(KmsKeyIdOrArn),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
        TagSpecifications: optionalKey(
          awsXmlList(Schema_Array(TagSpecification), "item", true),
        ),
      }).annotate({ identifier: "MemberClusterProvisioningConfiguration" }),
    ),
  );

export type MemberClusterProvisioningConfiguration =
  typeof MemberClusterProvisioningConfiguration.Type;

export const DBSnapshotTenantDatabasesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(Schema_String),
        DBSnapshotTenantDatabases: optionalKey(
          awsXmlList(
            Schema_Array(DBSnapshotTenantDatabase),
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
    Struct({
      Marker: optionalKey(Schema_String),
      ExportTasks: optionalKey(
        awsXmlList(Schema_Array(ExportTask), "ExportTask", true),
      ),
    }),
  ),
);

export type ExportTasksMessage = typeof ExportTasksMessage.Type;

export const BlueGreenDeployment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      BlueGreenDeploymentIdentifier: optionalKey(BlueGreenDeploymentIdentifier),
      BlueGreenDeploymentName: optionalKey(BlueGreenDeploymentName),
      Source: optionalKey(DatabaseArn),
      Target: optionalKey(DatabaseArn),
      SwitchoverDetails: optionalKey(
        awsXmlList(Schema_Array(SwitchoverDetail), "member", true),
      ),
      Tasks: optionalKey(
        awsXmlList(Schema_Array(BlueGreenDeploymentTask), "member", true),
      ),
      Status: optionalKey(Schema_String),
      StatusDetails: optionalKey(Schema_String),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      DeleteTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "BlueGreenDeployment" }),
  ),
);

export type BlueGreenDeployment = typeof BlueGreenDeployment.Type;

export const DBEngineVersionMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      DBEngineVersions: optionalKey(
        awsXmlList(Schema_Array(DBEngineVersion), "DBEngineVersion", true),
      ),
    }),
  ),
);

export type DBEngineVersionMessage = typeof DBEngineVersionMessage.Type;

export const ServerlessV2PlatformVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(Schema_String),
        ServerlessV2PlatformVersions: optionalKey(
          awsXmlList(
            Schema_Array(ServerlessV2PlatformVersionInfo),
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
  Struct({
    AvailabilityZones: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
    ),
    BackupRetentionPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    CharacterSetName: optionalKey(Schema_String),
    DatabaseName: optionalKey(Schema_String),
    DBClusterIdentifier: Schema_String,
    DBClusterParameterGroupName: optionalKey(Schema_String),
    VpcSecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    DBSubnetGroupName: optionalKey(Schema_String),
    Engine: Schema_String,
    EngineVersion: optionalKey(Schema_String),
    Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    MasterUsername: optionalKey(Schema_String),
    MasterUserPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    OptionGroupName: optionalKey(Schema_String),
    PreferredBackupWindow: optionalKey(Schema_String),
    PreferredMaintenanceWindow: optionalKey(Schema_String),
    ReplicationSourceIdentifier: optionalKey(Schema_String),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    StorageEncrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    PreSignedUrl: optionalKey(Schema_String.annotate({ format: "password" })),
    EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
    BacktrackWindow: optionalKey(Schema_Number.check(Schema_isFinite())),
    EnableCloudwatchLogsExports: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    EngineMode: optionalKey(Schema_String),
    ScalingConfiguration: optionalKey(ScalingConfiguration),
    RdsCustomClusterConfiguration: optionalKey(RdsCustomClusterConfiguration),
    DBClusterInstanceClass: optionalKey(Schema_String),
    AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    StorageType: optionalKey(Schema_String),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    PubliclyAccessible: optionalKey(Schema_Boolean),
    AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    DeletionProtection: optionalKey(Schema_Boolean),
    GlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
    EnableHttpEndpoint: optionalKey(Schema_Boolean),
    CopyTagsToSnapshot: optionalKey(Schema_Boolean),
    Domain: optionalKey(Schema_String),
    DomainIAMRoleName: optionalKey(Schema_String),
    EnableGlobalWriteForwarding: optionalKey(Schema_Boolean),
    NetworkType: optionalKey(Schema_String),
    ServerlessV2ScalingConfiguration: optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
    MonitoringRoleArn: optionalKey(Schema_String),
    DatabaseInsightsMode: optionalKey(DatabaseInsightsMode),
    EnablePerformanceInsights: optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
    PerformanceInsightsRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    EnableLimitlessDatabase: optionalKey(Schema_Boolean),
    ClusterScalabilityType: optionalKey(ClusterScalabilityType),
    DBSystemId: optionalKey(Schema_String),
    ManageMasterUserPassword: optionalKey(Schema_Boolean),
    EnableLocalWriteForwarding: optionalKey(Schema_Boolean),
    MasterUserSecretKmsKeyId: optionalKey(Schema_String),
    CACertificateIdentifier: optionalKey(Schema_String),
    EngineLifecycleSupport: optionalKey(Schema_String),
    TagSpecifications: optionalKey(
      awsXmlList(Schema_Array(TagSpecification), "item", true),
    ),
    MasterUserAuthenticationType: optionalKey(MasterUserAuthenticationType),
    EnableVPCNetworking: optionalKey(Schema_Boolean),
    WithExpressConfiguration: optionalKey(Schema_Boolean),
    EnableInternetAccessGateway: optionalKey(Schema_Boolean),
    AssociatedRoles: optionalKey(
      awsXmlList(
        Schema_Array(DBClusterAssociatedRole).check(
          isMinLength(0),
          isMaxLength(15),
        ),
        "DBClusterAssociatedRole",
        true,
      ),
    ),
  }),
);

export type CreateDBClusterMessage = typeof CreateDBClusterMessage.Type;

export const ClusterPendingModifiedValues = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PendingCloudwatchLogsExports: optionalKey(PendingCloudwatchLogsExports),
        DBClusterIdentifier: optionalKey(Schema_String),
        MasterUserPassword: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
        EngineVersion: optionalKey(Schema_String),
        BackupRetentionPeriod: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        StorageType: optionalKey(Schema_String),
        AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
        RdsCustomClusterConfiguration: optionalKey(
          RdsCustomClusterConfiguration,
        ),
        Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
        CertificateDetails: optionalKey(CertificateDetails),
        VPCNetworkingEnabled: optionalKey(Schema_Boolean),
        InternetAccessGatewayEnabled: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "ClusterPendingModifiedValues" }),
    ),
);

export type ClusterPendingModifiedValues =
  typeof ClusterPendingModifiedValues.Type;

export const DescribeDBShardGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBShardGroups: optionalKey(
          awsXmlList(Schema_Array(DBShardGroup), "DBShardGroup", true),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeDBShardGroupsResponse =
  typeof DescribeDBShardGroupsResponse.Type;

export const DescribeIntegrationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(Marker),
        Integrations: optionalKey(
          awsXmlList(Schema_Array(Integration), "Integration", true),
        ),
      }),
    ),
);

export type DescribeIntegrationsResponse =
  typeof DescribeIntegrationsResponse.Type;

export const RestoreDBClusterFromSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      DBClusterIdentifier: Schema_String,
      SnapshotIdentifier: Schema_String,
      Engine: Schema_String,
      EngineVersion: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBSubnetGroupName: optionalKey(Schema_String),
      DatabaseName: optionalKey(Schema_String),
      OptionGroupName: optionalKey(Schema_String),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      KmsKeyId: optionalKey(Schema_String),
      EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
      BacktrackWindow: optionalKey(Schema_Number.check(Schema_isFinite())),
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      EngineMode: optionalKey(Schema_String),
      ScalingConfiguration: optionalKey(ScalingConfiguration),
      DBClusterParameterGroupName: optionalKey(Schema_String),
      DeletionProtection: optionalKey(Schema_Boolean),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      Domain: optionalKey(Schema_String),
      DomainIAMRoleName: optionalKey(Schema_String),
      DBClusterInstanceClass: optionalKey(Schema_String),
      StorageType: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(Schema_String),
      ServerlessV2ScalingConfiguration: optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      RdsCustomClusterConfiguration: optionalKey(RdsCustomClusterConfiguration),
      MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
      MonitoringRoleArn: optionalKey(Schema_String),
      EnablePerformanceInsights: optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
      PerformanceInsightsRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      EngineLifecycleSupport: optionalKey(Schema_String),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      EnableVPCNetworking: optionalKey(Schema_Boolean),
      EnableInternetAccessGateway: optionalKey(Schema_Boolean),
      AssociatedRoles: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterAssociatedRole).check(
            isMinLength(0),
            isMaxLength(15),
          ),
          "DBClusterAssociatedRole",
          true,
        ),
      ),
      DataGroupRestoreConfigurations: optionalKey(
        awsXmlList(
          Schema_Array(DataGroupRestoreConfiguration).check(isMaxLength(100)),
          "DataGroupRestoreConfiguration",
          true,
        ),
      ),
    }),
  );

export type RestoreDBClusterFromSnapshotMessage =
  typeof RestoreDBClusterFromSnapshotMessage.Type;

export const RestoreDBClusterToPointInTimeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterIdentifier: Schema_String,
      RestoreType: optionalKey(Schema_String),
      SourceDBClusterIdentifier: optionalKey(Schema_String),
      RestoreToTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      UseLatestRestorableTime: optionalKey(Schema_Boolean),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBSubnetGroupName: optionalKey(Schema_String),
      OptionGroupName: optionalKey(Schema_String),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      KmsKeyId: optionalKey(Schema_String),
      EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
      BacktrackWindow: optionalKey(Schema_Number.check(Schema_isFinite())),
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterParameterGroupName: optionalKey(Schema_String),
      DeletionProtection: optionalKey(Schema_Boolean),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      Domain: optionalKey(Schema_String),
      DomainIAMRoleName: optionalKey(Schema_String),
      DBClusterInstanceClass: optionalKey(Schema_String),
      StorageType: optionalKey(Schema_String),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      NetworkType: optionalKey(Schema_String),
      SourceDbClusterResourceId: optionalKey(Schema_String),
      ServerlessV2ScalingConfiguration: optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      ScalingConfiguration: optionalKey(ScalingConfiguration),
      EngineMode: optionalKey(Schema_String),
      RdsCustomClusterConfiguration: optionalKey(RdsCustomClusterConfiguration),
      MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
      MonitoringRoleArn: optionalKey(Schema_String),
      EnablePerformanceInsights: optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
      PerformanceInsightsRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      EngineLifecycleSupport: optionalKey(Schema_String),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      EnableVPCNetworking: optionalKey(Schema_Boolean),
      EnableInternetAccessGateway: optionalKey(Schema_Boolean),
      AssociatedRoles: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterAssociatedRole).check(
            isMinLength(0),
            isMaxLength(15),
          ),
          "DBClusterAssociatedRole",
          true,
        ),
      ),
      DataGroupRestoreConfigurations: optionalKey(
        awsXmlList(
          Schema_Array(DataGroupRestoreConfiguration).check(isMaxLength(100)),
          "DataGroupRestoreConfiguration",
          true,
        ),
      ),
    }),
  );

export type RestoreDBClusterToPointInTimeMessage =
  typeof RestoreDBClusterToPointInTimeMessage.Type;

export const EventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      Events: optionalKey(awsXmlList(Schema_Array(Event), "Event", true)),
    }),
  ),
);

export type EventsMessage = typeof EventsMessage.Type;

export const ApplyPendingMaintenanceActionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ResourcePendingMaintenanceActions: optionalKey(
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
      Struct({
        PendingMaintenanceActions: optionalKey(
          awsXmlList(
            Schema_Array(ResourcePendingMaintenanceActions),
            "ResourcePendingMaintenanceActions",
            true,
          ),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type PendingMaintenanceActionsMessage =
  typeof PendingMaintenanceActionsMessage.Type;

export const AuthorizeDBSecurityGroupIngressResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBSecurityGroup: optionalKey(DBSecurityGroup),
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
    Struct({
      Marker: optionalKey(Schema_String),
      DBSecurityGroups: optionalKey(
        awsXmlList(Schema_Array(DBSecurityGroup), "DBSecurityGroup", true),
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
      Struct({
        DBCapacityReservation: optionalKey(DBCapacityReservation),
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
      Struct({
        DBCapacityReservations: optionalKey(
          awsXmlList(Schema_Array(DBCapacityReservation), "member", true),
        ),
        Marker: optionalKey(Schema_String),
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
      Struct({
        DBClusterSnapshot: optionalKey(DBClusterSnapshot),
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
    Struct({
      Marker: optionalKey(Schema_String),
      DBClusterSnapshots: optionalKey(
        awsXmlList(Schema_Array(DBClusterSnapshot), "DBClusterSnapshot", true),
      ),
    }),
  ),
);

export type DBClusterSnapshotMessage = typeof DBClusterSnapshotMessage.Type;

export const CopyDBSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBSnapshot: optionalKey(DBSnapshot),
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
    Struct({
      Marker: optionalKey(Schema_String),
      DBSnapshots: optionalKey(
        awsXmlList(Schema_Array(DBSnapshot), "DBSnapshot", true),
      ),
    }),
  ),
);

export type DBSnapshotMessage = typeof DBSnapshotMessage.Type;

export const ModifyDBSnapshotResult = CopyDBSnapshotResult;

export type ModifyDBSnapshotResult = typeof ModifyDBSnapshotResult.Type;

export const CreateBlueGreenDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BlueGreenDeploymentName: BlueGreenDeploymentName,
      Source: DatabaseArn,
      TargetEngineVersion: optionalKey(TargetEngineVersion),
      TargetDBParameterGroupName: optionalKey(TargetDBParameterGroupName),
      TargetDBClusterParameterGroupName: optionalKey(
        TargetDBClusterParameterGroupName,
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      TargetDBInstanceClass: optionalKey(TargetDBInstanceClass),
      UpgradeTargetStorageConfig: optionalKey(Schema_Boolean),
      TargetIops: optionalKey(Schema_Number.check(Schema_isFinite())),
      TargetStorageType: optionalKey(Schema_String),
      TargetAllocatedStorage: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TargetStorageThroughput: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TargetResourceConfigurations: optionalKey(
        awsXmlList(
          Schema_Array(TargetResourceConfiguration).check(isMaxLength(20)),
          "TargetResourceConfiguration",
          true,
        ),
      ),
    }),
  );

export type CreateBlueGreenDeploymentRequest =
  typeof CreateBlueGreenDeploymentRequest.Type;

export const CreateBranchResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Branch: optionalKey(Branch),
    }),
  ),
);

export type CreateBranchResult = typeof CreateBranchResult.Type;

export const DeleteBranchResult = CreateBranchResult;

export type DeleteBranchResult = typeof DeleteBranchResult.Type;

export const DescribeBranchesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Branches: optionalKey(awsXmlList(Schema_Array(Branch), "Branch", true)),
      Marker: optionalKey(Marker),
    }),
  ),
);

export type DescribeBranchesResponse = typeof DescribeBranchesResponse.Type;

export const CreateDBClusterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBClusterGroupIdentifier: DBClusterGroupIdentifier,
      Engine: Schema_String,
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      PreferredBackupWindow: optionalKey(Schema_String),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DeletionProtection: optionalKey(Schema_Boolean),
      EnableRouting: optionalKey(Schema_Boolean),
      RoutingEndpointConfiguration: optionalKey(RoutingEndpointConfiguration),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      AdminUsername: optionalKey(Schema_String),
      AdminUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
    }),
);

export type CreateDBClusterGroupMessage =
  typeof CreateDBClusterGroupMessage.Type;

export const ModifyDBClusterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBClusterGroupIdentifier: DBClusterGroupIdentifier,
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      PreferredBackupWindow: optionalKey(Schema_String),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      DeletionProtection: optionalKey(Schema_Boolean),
      EnableRouting: optionalKey(Schema_Boolean),
      RoutingEndpointConfiguration: optionalKey(RoutingEndpointConfiguration),
      EngineVersion: optionalKey(Schema_String),
      ApplyImmediately: optionalKey(Schema_Boolean),
      AdminUsername: optionalKey(Schema_String),
      AdminUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
    }),
);

export type ModifyDBClusterGroupMessage =
  typeof ModifyDBClusterGroupMessage.Type;

export const CreateDBProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBProxyName: DBProxyName,
    EngineFamily: EngineFamily,
    DefaultAuthScheme: optionalKey(DefaultAuthScheme),
    Auth: optionalKey(
      awsXmlList(
        Schema_Array(UserAuthConfig).check(isMinLength(0), isMaxLength(200)),
        "member",
        true,
      ),
    ),
    RoleArn: Arn,
    VpcSubnetIds: awsXmlList(Schema_Array(Schema_String), "member", true),
    VpcSecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    RequireTLS: optionalKey(Schema_Boolean),
    IdleClientTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
    DebugLogging: optionalKey(Schema_Boolean),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    EndpointNetworkType: optionalKey(EndpointNetworkType),
    TargetConnectionNetworkType: optionalKey(TargetConnectionNetworkType),
  }),
);

export type CreateDBProxyRequest = typeof CreateDBProxyRequest.Type;

export const ModifyDBProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBProxyName: DBProxyName,
    NewDBProxyName: optionalKey(DBProxyName),
    DefaultAuthScheme: optionalKey(DefaultAuthScheme),
    Auth: optionalKey(
      awsXmlList(
        Schema_Array(UserAuthConfig).check(isMinLength(0), isMaxLength(200)),
        "member",
        true,
      ),
    ),
    RequireTLS: optionalKey(Schema_Boolean),
    IdleClientTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
    DebugLogging: optionalKey(Schema_Boolean),
    RoleArn: optionalKey(Arn),
    SecurityGroups: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
  }),
);

export type ModifyDBProxyRequest = typeof ModifyDBProxyRequest.Type;

export const DBProxy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBProxyName: optionalKey(Schema_String),
      DBProxyArn: optionalKey(Schema_String),
      Status: optionalKey(DBProxyStatus),
      EngineFamily: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      VpcSubnetIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DefaultAuthScheme: optionalKey(Schema_String),
      Auth: optionalKey(
        awsXmlList(Schema_Array(UserAuthConfigInfo), "member", true),
      ),
      RoleArn: optionalKey(Schema_String),
      Endpoint: optionalKey(Schema_String),
      RequireTLS: optionalKey(Schema_Boolean),
      IdleClientTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      DebugLogging: optionalKey(Schema_Boolean),
      CreatedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      UpdatedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndpointNetworkType: optionalKey(EndpointNetworkType),
      TargetConnectionNetworkType: optionalKey(TargetConnectionNetworkType),
    }).annotate({ identifier: "DBProxy" }),
  ),
);

export type DBProxy = typeof DBProxy.Type;

export const CreateDBProxyEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBProxyEndpoint: optionalKey(DBProxyEndpoint),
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
      Struct({
        DBProxyEndpoints: optionalKey(
          awsXmlList(Schema_Array(DBProxyEndpoint), "member", true),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBProxyEndpointsResponse =
  typeof DescribeDBProxyEndpointsResponse.Type;

export const ModifyDBProxyEndpointResponse = CreateDBProxyEndpointResponse;

export type ModifyDBProxyEndpointResponse =
  typeof ModifyDBProxyEndpointResponse.Type;

export const CreateDataGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataGroup: optionalKey(DataGroup),
    }),
  ),
);

export type CreateDataGroupResult = typeof CreateDataGroupResult.Type;

export const DeleteDataGroupResult = CreateDataGroupResult;

export type DeleteDataGroupResult = typeof DeleteDataGroupResult.Type;

export const DescribeDataGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataGroups: optionalKey(
        awsXmlList(Schema_Array(DataGroup), "DataGroup", true),
      ),
      Marker: optionalKey(Marker),
    }),
  ),
);

export type DescribeDataGroupsResponse = typeof DescribeDataGroupsResponse.Type;

export const ModifyDataGroupResult = CreateDataGroupResult;

export type ModifyDataGroupResult = typeof ModifyDataGroupResult.Type;

export const MoveDataGroupResult = CreateDataGroupResult;

export type MoveDataGroupResult = typeof MoveDataGroupResult.Type;

export const CreateTenantDatabaseResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TenantDatabase: optionalKey(TenantDatabase),
    }),
  ),
);

export type CreateTenantDatabaseResult = typeof CreateTenantDatabaseResult.Type;

export const DeleteTenantDatabaseResult = CreateTenantDatabaseResult;

export type DeleteTenantDatabaseResult = typeof DeleteTenantDatabaseResult.Type;

export const TenantDatabasesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      TenantDatabases: optionalKey(
        awsXmlList(Schema_Array(TenantDatabase), "TenantDatabase", true),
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
      Struct({
        DBClusterAutomatedBackup: optionalKey(DBClusterAutomatedBackup),
      }),
    ),
  );

export type DeleteDBClusterAutomatedBackupResult =
  typeof DeleteDBClusterAutomatedBackupResult.Type;

export const DBClusterAutomatedBackupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(Schema_String),
        DBClusterAutomatedBackups: optionalKey(
          awsXmlList(
            Schema_Array(DBClusterAutomatedBackup),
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
      Struct({
        DBInstanceAutomatedBackup: optionalKey(DBInstanceAutomatedBackup),
      }),
    ),
  );

export type DeleteDBInstanceAutomatedBackupResult =
  typeof DeleteDBInstanceAutomatedBackupResult.Type;

export const DBInstanceAutomatedBackupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(Schema_String),
        DBInstanceAutomatedBackups: optionalKey(
          awsXmlList(
            Schema_Array(DBInstanceAutomatedBackup),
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

export const DeleteDBClusterGroupAutomatedBackupResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterGroupAutomatedBackup: optionalKey(
          DBClusterGroupAutomatedBackup,
        ),
      }),
    ),
  );

export type DeleteDBClusterGroupAutomatedBackupResult =
  typeof DeleteDBClusterGroupAutomatedBackupResult.Type;

export const DescribeDBClusterGroupAutomatedBackupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterGroupAutomatedBackups: optionalKey(
          awsXmlList(
            Schema_Array(DBClusterGroupAutomatedBackup),
            "DBClusterGroupAutomatedBackup",
            true,
          ),
        ),
        Marker: optionalKey(DBClusterGroupMarker),
      }),
    ),
  );

export type DescribeDBClusterGroupAutomatedBackupsResponse =
  typeof DescribeDBClusterGroupAutomatedBackupsResponse.Type;

export const DBClusterGroupSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterGroupSnapshotIdentifier: optionalKey(
        DBClusterGroupSnapshotIdentifier,
      ),
      DBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
      DBClusterGroupResourceId: optionalKey(DBClusterGroupResourceId),
      DBClusterGroupSnapshotArn: optionalKey(DBClusterGroupSnapshotArn),
      SnapshotType: optionalKey(DBClusterGroupSnapshotType),
      SnapshotCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Engine: optionalKey(DBClusterGroupEngine),
      Status: optionalKey(DBClusterGroupSnapshotStatus),
      SnapshotDatabaseTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DBClusterGroupMemberSnapshots: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterGroupMemberSnapshot),
          "DBClusterGroupMemberSnapshot",
          true,
        ),
      ),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredBackupWindow: optionalKey(BackupWindow),
      AdminUsername: optionalKey(Schema_String),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "DBClusterGroupSnapshot" }),
  ),
);

export type DBClusterGroupSnapshot = typeof DBClusterGroupSnapshot.Type;

export const DescribeDBClusterGroupAutomatedBackupMembersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterGroupAutomatedBackupMembers: optionalKey(
          awsXmlList(
            Schema_Array(DBClusterGroupAutomatedBackupMember),
            "DBClusterGroupAutomatedBackupMember",
            true,
          ),
        ),
        Marker: optionalKey(DBClusterGroupMarker),
      }),
    ),
  );

export type DescribeDBClusterGroupAutomatedBackupMembersResponse =
  typeof DescribeDBClusterGroupAutomatedBackupMembersResponse.Type;

export const DBClusterParameterGroupDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Parameters: optionalKey(
          awsXmlList(Schema_Array(Parameter), "Parameter", true),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DBClusterParameterGroupDetails =
  typeof DBClusterParameterGroupDetails.Type;

export const DBParameterGroupDetails = DBClusterParameterGroupDetails;

export type DBParameterGroupDetails = typeof DBParameterGroupDetails.Type;

export const ModifyDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterParameterGroupName: Schema_String,
      Parameters: awsXmlList(Schema_Array(Parameter), "Parameter", true),
    }),
  );

export type ModifyDBClusterParameterGroupMessage =
  typeof ModifyDBClusterParameterGroupMessage.Type;

export const ModifyDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBParameterGroupName: Schema_String,
      Parameters: awsXmlList(Schema_Array(Parameter), "Parameter", true),
    }),
);

export type ModifyDBParameterGroupMessage =
  typeof ModifyDBParameterGroupMessage.Type;

export const ResetDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterParameterGroupName: Schema_String,
      ResetAllParameters: optionalKey(Schema_Boolean),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }),
  );

export type ResetDBClusterParameterGroupMessage =
  typeof ResetDBClusterParameterGroupMessage.Type;

export const ResetDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBParameterGroupName: Schema_String,
      ResetAllParameters: optionalKey(Schema_Boolean),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }),
);

export type ResetDBParameterGroupMessage =
  typeof ResetDBParameterGroupMessage.Type;

export const EngineDefaults = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBParameterGroupFamily: optionalKey(Schema_String),
      Marker: optionalKey(Schema_String),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }).annotate({ identifier: "EngineDefaults" }),
  ),
);

export type EngineDefaults = typeof EngineDefaults.Type;

export const DescribeDBClusterSnapshotAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterSnapshotAttributesResult: optionalKey(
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

export const DescribeDBClusterSnapshotDataGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterSnapshotDataGroups: optionalKey(
          awsXmlList(
            Schema_Array(DBClusterSnapshotDataGroup),
            "DBClusterSnapshotDataGroup",
            true,
          ),
        ),
        Marker: optionalKey(Marker),
      }),
    ),
  );

export type DescribeDBClusterSnapshotDataGroupsResponse =
  typeof DescribeDBClusterSnapshotDataGroupsResponse.Type;

export const DescribeDataGroupRestoreWindowsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DataGroupRestoreWindows: optionalKey(
          awsXmlList(
            Schema_Array(DataGroupRestoreWindow),
            "DataGroupRestoreWindow",
            true,
          ),
        ),
        Marker: optionalKey(Marker),
      }),
    ),
  );

export type DescribeDataGroupRestoreWindowsResponse =
  typeof DescribeDataGroupRestoreWindowsResponse.Type;

export const DescribeDBProxyTargetGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        TargetGroups: optionalKey(
          awsXmlList(Schema_Array(DBProxyTargetGroup), "member", true),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBProxyTargetGroupsResponse =
  typeof DescribeDBProxyTargetGroupsResponse.Type;

export const ModifyDBProxyTargetGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBProxyTargetGroup: optionalKey(DBProxyTargetGroup),
      }),
    ),
  );

export type ModifyDBProxyTargetGroupResponse =
  typeof ModifyDBProxyTargetGroupResponse.Type;

export const DescribeDBSnapshotAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBSnapshotAttributesResult: optionalKey(DBSnapshotAttributesResult),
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
      Struct({
        OrderableDBInstanceOptions: optionalKey(
          awsXmlList(
            Schema_Array(OrderableDBInstanceOption),
            "OrderableDBInstanceOption",
            true,
          ),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type OrderableDBInstanceOptionsMessage =
  typeof OrderableDBInstanceOptionsMessage.Type;

export const ReservedDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      ReservedDBInstances: optionalKey(
        awsXmlList(
          Schema_Array(ReservedDBInstance),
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
      Struct({
        ReservedDBInstance: optionalKey(ReservedDBInstance),
      }),
    ),
  );

export type PurchaseReservedDBInstancesOfferingResult =
  typeof PurchaseReservedDBInstancesOfferingResult.Type;

export const ReservedDBInstancesOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(Schema_String),
        ReservedDBInstancesOfferings: optionalKey(
          awsXmlList(
            Schema_Array(ReservedDBInstancesOffering),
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
  Struct({
    OptionGroupName: Schema_String,
    OptionsToInclude: optionalKey(
      awsXmlList(
        Schema_Array(OptionConfiguration),
        "OptionConfiguration",
        true,
      ),
    ),
    OptionsToRemove: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    ApplyImmediately: optionalKey(Schema_Boolean),
  }),
);

export type ModifyOptionGroupMessage = typeof ModifyOptionGroupMessage.Type;

export const OptionGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OptionGroupName: optionalKey(Schema_String),
      OptionGroupDescription: optionalKey(Schema_String),
      EngineName: optionalKey(Schema_String),
      MajorEngineVersion: optionalKey(Schema_String),
      Options: optionalKey(awsXmlList(Schema_Array(Option), "Option", true)),
      AllowsVpcAndNonVpcInstanceMemberships: optionalKey(Schema_Boolean),
      VpcId: optionalKey(Schema_String),
      OptionGroupArn: optionalKey(Schema_String),
      SourceOptionGroup: optionalKey(Schema_String),
      SourceAccountId: optionalKey(Schema_String),
      CopyTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SourceRegion: optionalKey(Schema_String),
    }).annotate({ identifier: "OptionGroup" }),
  ),
);

export type OptionGroup = typeof OptionGroup.Type;

export const DBClusterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
      DBClusterGroupResourceId: optionalKey(Schema_String),
      DBClusterGroupArn: optionalKey(Schema_String),
      Status: optionalKey(DBClusterGroupStatus),
      Engine: optionalKey(Schema_String),
      MinEngineVersion: optionalKey(Schema_String),
      MaxEngineVersion: optionalKey(Schema_String),
      PendingModifiedValues: optionalKey(DBClusterGroupPendingModifiedValues),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      PreferredBackupWindow: optionalKey(Schema_String),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EarliestRestorableTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LatestRestorableTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DBClusterGroupCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeletionProtection: optionalKey(Schema_Boolean),
      RoutingEnabled: optionalKey(Schema_Boolean),
      RoutingEndpointConfigurationInfo: optionalKey(
        RoutingEndpointConfigurationInfo,
      ),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      DBClusterGroupMembers: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterGroupMember),
          "DBClusterGroupMember",
          true,
        ),
      ),
      AdminUsername: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterGroup" }),
  ),
);

export type DBClusterGroup = typeof DBClusterGroup.Type;

export const DBSubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBSubnetGroupName: optionalKey(Schema_String),
      DBSubnetGroupDescription: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      SubnetGroupStatus: optionalKey(Schema_String),
      Subnets: optionalKey(awsXmlList(Schema_Array(Subnet), "Subnet", true)),
      DBSubnetGroupArn: optionalKey(Schema_String),
      SupportedNetworkTypes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "DBSubnetGroup" }),
  ),
);

export type DBSubnetGroup = typeof DBSubnetGroup.Type;

export const GlobalCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      GlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
      GlobalClusterResourceId: optionalKey(Schema_String),
      GlobalClusterArn: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      EngineLifecycleSupport: optionalKey(Schema_String),
      DatabaseName: optionalKey(Schema_String),
      StorageEncrypted: optionalKey(Schema_Boolean),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      DeletionProtection: optionalKey(Schema_Boolean),
      GlobalClusterMembers: optionalKey(
        awsXmlList(
          Schema_Array(GlobalClusterMember),
          "GlobalClusterMember",
          true,
        ),
      ),
      Endpoint: optionalKey(Schema_String),
      FailoverState: optionalKey(FailoverState),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "GlobalCluster" }),
  ),
);

export type GlobalCluster = typeof GlobalCluster.Type;

export const DBMajorEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(Schema_String),
      MajorEngineVersion: optionalKey(Schema_String),
      SupportedEngineLifecycles: optionalKey(
        awsXmlList(
          Schema_Array(SupportedEngineLifecycle),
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
    Struct({
      TargetArn: optionalKey(Schema_String),
      Endpoint: optionalKey(Schema_String),
      TrackedClusterId: optionalKey(Schema_String),
      RdsResourceId: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      Type: optionalKey(TargetType),
      Role: optionalKey(TargetRole),
      TargetHealth: optionalKey(TargetHealth),
    }).annotate({ identifier: "DBProxyTarget" }),
  ),
);

export type DBProxyTarget = typeof DBProxyTarget.Type;

export const OptionGroupOption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      EngineName: optionalKey(Schema_String),
      MajorEngineVersion: optionalKey(Schema_String),
      MinimumRequiredMinorEngineVersion: optionalKey(Schema_String),
      PortRequired: optionalKey(Schema_Boolean),
      DefaultPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionsDependedOn: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "OptionName", true),
      ),
      OptionsConflictsWith: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "OptionConflictName", true),
      ),
      Persistent: optionalKey(Schema_Boolean),
      Permanent: optionalKey(Schema_Boolean),
      RequiresAutoMinorEngineVersionUpgrade: optionalKey(Schema_Boolean),
      VpcOnly: optionalKey(Schema_Boolean),
      SupportsOptionVersionDowngrade: optionalKey(Schema_Boolean),
      OptionGroupOptionSettings: optionalKey(
        awsXmlList(
          Schema_Array(OptionGroupOptionSetting),
          "OptionGroupOptionSetting",
          true,
        ),
      ),
      OptionGroupOptionVersions: optionalKey(
        awsXmlList(Schema_Array(OptionVersion), "OptionVersion", true),
      ),
      CopyableCrossAccount: optionalKey(Schema_Boolean),
      CopyableCrossRegion: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "OptionGroupOption" }),
  ),
);

export type OptionGroupOption = typeof OptionGroupOption.Type;

export const ValidVolumeOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VolumeName: optionalKey(Schema_String),
      Storage: optionalKey(
        awsXmlList(
          Schema_Array(ValidStorageOptions),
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
    Struct({
      Name: optionalKey(Schema_String),
      ReferenceDetails: optionalKey(ReferenceDetails),
    }).annotate({ identifier: "MetricReference" }),
  ),
);

export type MetricReference = typeof MetricReference.Type;

export const MetricQuery = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PerformanceInsightsMetricQuery: optionalKey(
        PerformanceInsightsMetricQuery,
      ),
    }).annotate({ identifier: "MetricQuery" }),
  ),
);

export type MetricQuery = typeof MetricQuery.Type;

export const MemberClusterOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceDBClusterResourceId: DBClusterResourceId,
    DBClusterIdentifier: optionalKey(DBClusterIdentifier),
    ProvisioningConfiguration: optionalKey(
      MemberClusterProvisioningConfiguration,
    ),
  }).annotate({ identifier: "MemberClusterOverride" }),
);

export type MemberClusterOverride = typeof MemberClusterOverride.Type;

export const CreateBlueGreenDeploymentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        BlueGreenDeployment: optionalKey(BlueGreenDeployment),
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
      Struct({
        BlueGreenDeployments: optionalKey(
          awsXmlList(Schema_Array(BlueGreenDeployment), "member", true),
        ),
        Marker: optionalKey(Schema_String),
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
    Struct({
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      CharacterSetName: optionalKey(Schema_String),
      DatabaseName: optionalKey(Schema_String),
      DBClusterIdentifier: optionalKey(Schema_String),
      DBClusterParameterGroup: optionalKey(Schema_String),
      DBSubnetGroup: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      PercentProgress: optionalKey(Schema_String),
      EarliestRestorableTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Endpoint: optionalKey(Schema_String),
      ReaderEndpoint: optionalKey(Schema_String),
      CustomEndpoints: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      MultiAZ: optionalKey(Schema_Boolean),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      LatestRestorableTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      MasterUsername: optionalKey(Schema_String),
      DBClusterOptionGroupMemberships: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterOptionGroupStatus),
          "DBClusterOptionGroup",
          true,
        ),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      UpgradeRolloutOrder: optionalKey(UpgradeRolloutOrder),
      ReplicationSourceIdentifier: optionalKey(Schema_String),
      ReadReplicaIdentifiers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "ReadReplicaIdentifier", true),
      ),
      StatusInfos: optionalKey(
        awsXmlList(
          Schema_Array(DBClusterStatusInfo),
          "DBClusterStatusInfo",
          true,
        ),
      ),
      DBClusterMembers: optionalKey(
        awsXmlList(Schema_Array(DBClusterMember), "DBClusterMember", true),
      ),
      VpcSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
      HostedZoneId: optionalKey(Schema_String),
      StorageEncrypted: optionalKey(Schema_Boolean),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      KmsKeyId: optionalKey(Schema_String),
      DbClusterResourceId: optionalKey(Schema_String),
      DBClusterArn: optionalKey(Schema_String),
      AssociatedRoles: optionalKey(
        awsXmlList(Schema_Array(DBClusterRole), "DBClusterRole", true),
      ),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      CloneGroupId: optionalKey(Schema_String),
      ClusterCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EarliestBacktrackTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      BacktrackWindow: optionalKey(Schema_Number.check(Schema_isFinite())),
      BacktrackConsumedChangeRecords: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EnabledCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Capacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      PendingModifiedValues: optionalKey(ClusterPendingModifiedValues),
      EngineMode: optionalKey(Schema_String),
      ScalingConfigurationInfo: optionalKey(ScalingConfigurationInfo),
      RdsCustomClusterConfiguration: optionalKey(RdsCustomClusterConfiguration),
      DBClusterInstanceClass: optionalKey(Schema_String),
      StorageType: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      IOOptimizedNextAllowedModificationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      DeletionProtection: optionalKey(Schema_Boolean),
      HttpEndpointEnabled: optionalKey(Schema_Boolean),
      ActivityStreamMode: optionalKey(ActivityStreamMode),
      ActivityStreamStatus: optionalKey(ActivityStreamStatus),
      ActivityStreamKmsKeyId: optionalKey(Schema_String),
      ActivityStreamKinesisStreamName: optionalKey(Schema_String),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      CrossAccountClone: optionalKey(Schema_Boolean),
      DomainMemberships: optionalKey(
        awsXmlList(Schema_Array(DomainMembership), "DomainMembership", true),
      ),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      GlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
      GlobalWriteForwardingStatus: optionalKey(WriteForwardingStatus),
      GlobalWriteForwardingRequested: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(Schema_String),
      AutomaticRestartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServerlessV2ScalingConfiguration: optionalKey(
        ServerlessV2ScalingConfigurationInfo,
      ),
      ServerlessV2PlatformVersion: optionalKey(Schema_String),
      MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
      MonitoringRoleArn: optionalKey(Schema_String),
      DatabaseInsightsMode: optionalKey(DatabaseInsightsMode),
      PerformanceInsightsEnabled: optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
      PerformanceInsightsRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DBSystemId: optionalKey(Schema_String),
      MasterUserSecret: optionalKey(MasterUserSecret),
      LocalWriteForwardingStatus: optionalKey(LocalWriteForwardingStatus),
      AwsBackupRecoveryPointArn: optionalKey(Schema_String),
      LimitlessDatabase: optionalKey(LimitlessDatabase),
      ClusterScalabilityType: optionalKey(ClusterScalabilityType),
      CertificateDetails: optionalKey(CertificateDetails),
      EngineLifecycleSupport: optionalKey(Schema_String),
      VPCNetworkingEnabled: optionalKey(Schema_Boolean),
      InternetAccessGatewayEnabled: optionalKey(Schema_Boolean),
      DBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
      DBClusterGroupUpgradeWave: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      CustomDataGroupPresent: optionalKey(Schema_Boolean),
      DataGroupDomainIdentifier: optionalKey(DataGroupDomainIdentifier),
    }).annotate({ identifier: "DBCluster" }),
  ),
);

export type DBCluster = typeof DBCluster.Type;

export const CreateDBProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBProxy: optionalKey(DBProxy),
    }),
  ),
);

export type CreateDBProxyResponse = typeof CreateDBProxyResponse.Type;

export const DeleteDBProxyResponse = CreateDBProxyResponse;

export type DeleteDBProxyResponse = typeof DeleteDBProxyResponse.Type;

export const DescribeDBProxiesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBProxies: optionalKey(awsXmlList(Schema_Array(DBProxy), "member", true)),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeDBProxiesResponse = typeof DescribeDBProxiesResponse.Type;

export const ModifyDBProxyResponse = CreateDBProxyResponse;

export type ModifyDBProxyResponse = typeof ModifyDBProxyResponse.Type;

export const CreateDBClusterGroupSnapshotResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterGroupSnapshot: optionalKey(DBClusterGroupSnapshot),
      }),
    ),
  );

export type CreateDBClusterGroupSnapshotResult =
  typeof CreateDBClusterGroupSnapshotResult.Type;

export const DeleteDBClusterGroupSnapshotResult =
  CreateDBClusterGroupSnapshotResult;

export type DeleteDBClusterGroupSnapshotResult =
  typeof DeleteDBClusterGroupSnapshotResult.Type;

export const DescribeDBClusterGroupSnapshotsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DBClusterGroupSnapshots: optionalKey(
          awsXmlList(
            Schema_Array(DBClusterGroupSnapshot),
            "DBClusterGroupSnapshot",
            true,
          ),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBClusterGroupSnapshotsResponse =
  typeof DescribeDBClusterGroupSnapshotsResponse.Type;

export const DescribeEngineDefaultClusterParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EngineDefaults: optionalKey(EngineDefaults),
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
    Struct({
      OptionGroup: optionalKey(OptionGroup),
    }),
  ),
);

export type CopyOptionGroupResult = typeof CopyOptionGroupResult.Type;

export const CreateOptionGroupResult = CopyOptionGroupResult;

export type CreateOptionGroupResult = typeof CreateOptionGroupResult.Type;

export const OptionGroups = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OptionGroupsList: optionalKey(
        awsXmlList(Schema_Array(OptionGroup), "OptionGroup", true),
      ),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type OptionGroups = typeof OptionGroups.Type;

export const ModifyOptionGroupResult = CopyOptionGroupResult;

export type ModifyOptionGroupResult = typeof ModifyOptionGroupResult.Type;

export const CreateDBClusterGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterGroup: optionalKey(DBClusterGroup),
    }),
  ),
);

export type CreateDBClusterGroupResult = typeof CreateDBClusterGroupResult.Type;

export const DeleteDBClusterGroupResult = CreateDBClusterGroupResult;

export type DeleteDBClusterGroupResult = typeof DeleteDBClusterGroupResult.Type;

export const DescribeDBClusterGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBClusterGroups: optionalKey(
          awsXmlList(Schema_Array(DBClusterGroup), "DBClusterGroup", true),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeDBClusterGroupsResponse =
  typeof DescribeDBClusterGroupsResponse.Type;

export const ModifyDBClusterGroupResult = CreateDBClusterGroupResult;

export type ModifyDBClusterGroupResult = typeof ModifyDBClusterGroupResult.Type;

export const RestoreDBClusterGroupFromSnapshotResult =
  CreateDBClusterGroupResult;

export type RestoreDBClusterGroupFromSnapshotResult =
  typeof RestoreDBClusterGroupFromSnapshotResult.Type;

export const RestoreDBClusterGroupToPointInTimeResult =
  CreateDBClusterGroupResult;

export type RestoreDBClusterGroupToPointInTimeResult =
  typeof RestoreDBClusterGroupToPointInTimeResult.Type;

export const CreateDBSubnetGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBSubnetGroup: optionalKey(DBSubnetGroup),
    }),
  ),
);

export type CreateDBSubnetGroupResult = typeof CreateDBSubnetGroupResult.Type;

export const DBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      DBSubnetGroups: optionalKey(
        awsXmlList(Schema_Array(DBSubnetGroup), "DBSubnetGroup", true),
      ),
    }),
  ),
);

export type DBSubnetGroupMessage = typeof DBSubnetGroupMessage.Type;

export const ModifyDBSubnetGroupResult = CreateDBSubnetGroupResult;

export type ModifyDBSubnetGroupResult = typeof ModifyDBSubnetGroupResult.Type;

export const DBInstance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBInstanceIdentifier: optionalKey(Schema_String),
      DBInstanceClass: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      DBInstanceStatus: optionalKey(Schema_String),
      MasterUsername: optionalKey(Schema_String),
      DBName: optionalKey(Schema_String),
      Endpoint: optionalKey(Endpoint),
      PrimaryEndpoint: optionalKey(PrimaryEndpoint),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      InstanceCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PreferredBackupWindow: optionalKey(Schema_String),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DBSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(DBSecurityGroupMembership),
          "DBSecurityGroup",
          true,
        ),
      ),
      VpcSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
      DBParameterGroups: optionalKey(
        awsXmlList(
          Schema_Array(DBParameterGroupStatus),
          "DBParameterGroup",
          true,
        ),
      ),
      AvailabilityZone: optionalKey(Schema_String),
      DBSubnetGroup: optionalKey(DBSubnetGroup),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      UpgradeRolloutOrder: optionalKey(UpgradeRolloutOrder),
      PendingModifiedValues: optionalKey(PendingModifiedValues),
      LatestRestorableTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MultiAZ: optionalKey(Schema_Boolean),
      EngineVersion: optionalKey(Schema_String),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      ReadReplicaSourceDBInstanceIdentifier: optionalKey(Schema_String),
      ReadReplicaDBInstanceIdentifiers: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String),
          "ReadReplicaDBInstanceIdentifier",
          true,
        ),
      ),
      ReadReplicaDBClusterIdentifiers: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String),
          "ReadReplicaDBClusterIdentifier",
          true,
        ),
      ),
      ReplicaMode: optionalKey(ReplicaMode),
      LicenseModel: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupMemberships: optionalKey(
        awsXmlList(
          Schema_Array(OptionGroupMembership),
          "OptionGroupMembership",
          true,
        ),
      ),
      CharacterSetName: optionalKey(Schema_String),
      NcharCharacterSetName: optionalKey(Schema_String),
      SecondaryAvailabilityZone: optionalKey(Schema_String),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      StatusInfos: optionalKey(
        awsXmlList(
          Schema_Array(DBInstanceStatusInfo),
          "DBInstanceStatusInfo",
          true,
        ),
      ),
      StorageType: optionalKey(Schema_String),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      TdeCredentialArn: optionalKey(Schema_String),
      DbInstancePort: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBClusterIdentifier: optionalKey(Schema_String),
      StorageEncrypted: optionalKey(Schema_Boolean),
      KmsKeyId: optionalKey(Schema_String),
      DbiResourceId: optionalKey(Schema_String),
      CACertificateIdentifier: optionalKey(Schema_String),
      DomainMemberships: optionalKey(
        awsXmlList(Schema_Array(DomainMembership), "DomainMembership", true),
      ),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
      EnhancedMonitoringResourceArn: optionalKey(Schema_String),
      MonitoringRoleArn: optionalKey(Schema_String),
      PromotionTier: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBInstanceArn: optionalKey(Schema_String),
      Timezone: optionalKey(Schema_String),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      DatabaseInsightsMode: optionalKey(DatabaseInsightsMode),
      PerformanceInsightsEnabled: optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
      PerformanceInsightsRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EnabledCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ProcessorFeatures: optionalKey(
        awsXmlList(Schema_Array(ProcessorFeature), "ProcessorFeature", true),
      ),
      DeletionProtection: optionalKey(Schema_Boolean),
      AssociatedRoles: optionalKey(
        awsXmlList(Schema_Array(DBInstanceRole), "DBInstanceRole", true),
      ),
      ListenerEndpoint: optionalKey(Endpoint),
      MaxAllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      AutomationMode: optionalKey(AutomationMode),
      ResumeFullAutomationModeTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      CustomerOwnedIpEnabled: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(Schema_String),
      ActivityStreamStatus: optionalKey(ActivityStreamStatus),
      ActivityStreamKmsKeyId: optionalKey(Schema_String),
      ActivityStreamKinesisStreamName: optionalKey(Schema_String),
      ActivityStreamMode: optionalKey(ActivityStreamMode),
      ActivityStreamEngineNativeAuditFieldsIncluded:
        optionalKey(Schema_Boolean),
      AwsBackupRecoveryPointArn: optionalKey(Schema_String),
      DBInstanceAutomatedBackupsReplications: optionalKey(
        awsXmlList(
          Schema_Array(DBInstanceAutomatedBackupsReplication),
          "DBInstanceAutomatedBackupsReplication",
          true,
        ),
      ),
      BackupTarget: optionalKey(Schema_String),
      AutomaticRestartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      CustomIamInstanceProfile: optionalKey(Schema_String),
      ActivityStreamPolicyStatus: optionalKey(ActivityStreamPolicyStatus),
      CertificateDetails: optionalKey(CertificateDetails),
      DBSystemId: optionalKey(Schema_String),
      MasterUserSecret: optionalKey(MasterUserSecret),
      ReadReplicaSourceDBClusterIdentifier: optionalKey(Schema_String),
      PercentProgress: optionalKey(Schema_String),
      MultiTenant: optionalKey(Schema_Boolean),
      DedicatedLogVolume: optionalKey(Schema_Boolean),
      IsStorageConfigUpgradeAvailable: optionalKey(Schema_Boolean),
      EngineLifecycleSupport: optionalKey(Schema_String),
      AdditionalStorageVolumes: optionalKey(
        awsXmlList(Schema_Array(AdditionalStorageVolumeOutput), "member", true),
      ),
      StorageVolumeStatus: optionalKey(Schema_String),
      StorageOperationStatus: optionalKey(Schema_String),
      StorageOperationPercentProgress: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DBCapacityReservationIdentifier: optionalKey(
        DBCapacityReservationIdentifier,
      ),
      VPCNetworkingEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DBInstance" }),
  ),
);

export type DBInstance = typeof DBInstance.Type;

export const CreateGlobalClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      GlobalCluster: optionalKey(GlobalCluster),
    }),
  ),
);

export type CreateGlobalClusterResult = typeof CreateGlobalClusterResult.Type;

export const DeleteGlobalClusterResult = CreateGlobalClusterResult;

export type DeleteGlobalClusterResult = typeof DeleteGlobalClusterResult.Type;

export const GlobalClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      GlobalClusters: optionalKey(
        awsXmlList(Schema_Array(GlobalCluster), "GlobalClusterMember", true),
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
      Struct({
        DBMajorEngineVersions: optionalKey(
          awsXmlList(
            Schema_Array(DBMajorEngineVersion),
            "DBMajorEngineVersion",
            true,
          ),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBMajorEngineVersionsResponse =
  typeof DescribeDBMajorEngineVersionsResponse.Type;

export const DescribeDBProxyTargetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Targets: optionalKey(
          awsXmlList(Schema_Array(DBProxyTarget), "member", true),
        ),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeDBProxyTargetsResponse =
  typeof DescribeDBProxyTargetsResponse.Type;

export const RegisterDBProxyTargetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DBProxyTargets: optionalKey(
          awsXmlList(Schema_Array(DBProxyTarget), "member", true),
        ),
      }),
    ),
);

export type RegisterDBProxyTargetsResponse =
  typeof RegisterDBProxyTargetsResponse.Type;

export const OptionGroupOptionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OptionGroupOptions: optionalKey(
        awsXmlList(Schema_Array(OptionGroupOption), "OptionGroupOption", true),
      ),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type OptionGroupOptionsMessage = typeof OptionGroupOptionsMessage.Type;

export const ValidAdditionalStorageOptions = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        SupportsAdditionalStorageVolumes: optionalKey(Schema_Boolean),
        Volumes: optionalKey(
          awsXmlList(Schema_Array(ValidVolumeOptions), "member", true),
        ),
      }).annotate({ identifier: "ValidAdditionalStorageOptions" }),
    ),
);

export type ValidAdditionalStorageOptions =
  typeof ValidAdditionalStorageOptions.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      References: optionalKey(
        awsXmlList(Schema_Array(MetricReference), "member", true),
      ),
      StatisticsDetails: optionalKey(Schema_String),
      MetricQuery: optionalKey(MetricQuery),
    }).annotate({ identifier: "Metric" }),
  ),
);

export type Metric = typeof Metric.Type;

export const RestoreDBClusterGroupFromSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterGroupIdentifier: DBClusterGroupIdentifier,
      MemberClusterProvisioningConfiguration: optionalKey(
        MemberClusterProvisioningConfiguration,
      ),
      MemberClusterOverrides: optionalKey(
        awsXmlList(
          Schema_Array(MemberClusterOverride),
          "MemberClusterOverride",
          true,
        ),
      ),
      PreferredMaintenanceWindow: optionalKey(MaintenanceWindow),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      PreferredBackupWindow: optionalKey(BackupWindow),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DeletionProtection: optionalKey(Schema_Boolean),
      EnableRouting: optionalKey(Schema_Boolean),
      RoutingEndpointConfiguration: optionalKey(RoutingEndpointConfiguration),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      AdminUsername: optionalKey(Schema_String),
      AdminUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      DBClusterGroupSnapshotIdentifier: DBClusterGroupSnapshotIdentifier,
    }),
  );

export type RestoreDBClusterGroupFromSnapshotMessage =
  typeof RestoreDBClusterGroupFromSnapshotMessage.Type;

export const RestoreDBClusterGroupToPointInTimeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterGroupIdentifier: DBClusterGroupIdentifier,
      MemberClusterProvisioningConfiguration: optionalKey(
        MemberClusterProvisioningConfiguration,
      ),
      MemberClusterOverrides: optionalKey(
        awsXmlList(
          Schema_Array(MemberClusterOverride),
          "MemberClusterOverride",
          true,
        ),
      ),
      PreferredMaintenanceWindow: optionalKey(MaintenanceWindow),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      PreferredBackupWindow: optionalKey(BackupWindow),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DeletionProtection: optionalKey(Schema_Boolean),
      EnableRouting: optionalKey(Schema_Boolean),
      RoutingEndpointConfiguration: optionalKey(RoutingEndpointConfiguration),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      TagSpecifications: optionalKey(
        awsXmlList(Schema_Array(TagSpecification), "item", true),
      ),
      AdminUsername: optionalKey(Schema_String),
      AdminUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      SourceDBClusterGroupIdentifier: optionalKey(DBClusterGroupIdentifier),
      SourceDBClusterGroupResourceId: optionalKey(DBClusterGroupResourceId),
      RestoreToTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      UseLatestRestorableTime: optionalKey(Schema_Boolean),
    }),
  );

export type RestoreDBClusterGroupToPointInTimeMessage =
  typeof RestoreDBClusterGroupToPointInTimeMessage.Type;

export const CreateDBClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBCluster: optionalKey(DBCluster),
    }),
  ),
);

export type CreateDBClusterResult = typeof CreateDBClusterResult.Type;

export const DeleteDBClusterResult = CreateDBClusterResult;

export type DeleteDBClusterResult = typeof DeleteDBClusterResult.Type;

export const DBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      DBClusters: optionalKey(
        awsXmlList(Schema_Array(DBCluster), "DBCluster", true),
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
    Struct({
      DBInstance: optionalKey(DBInstance),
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
    Struct({
      Marker: optionalKey(Schema_String),
      DBInstances: optionalKey(
        awsXmlList(Schema_Array(DBInstance), "DBInstance", true),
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
      Struct({
        Storage: optionalKey(
          awsXmlList(
            Schema_Array(ValidStorageOptions),
            "ValidStorageOptions",
            true,
          ),
        ),
        ValidProcessorFeatures: optionalKey(
          awsXmlList(
            Schema_Array(AvailableProcessorFeature),
            "AvailableProcessorFeature",
            true,
          ),
        ),
        SupportsDedicatedLogVolume: optionalKey(Schema_Boolean),
        AdditionalStorage: optionalKey(ValidAdditionalStorageOptions),
      }).annotate({ identifier: "ValidDBInstanceModificationsMessage" }),
    ),
  );

export type ValidDBInstanceModificationsMessage =
  typeof ValidDBInstanceModificationsMessage.Type;

export const PerformanceIssueDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Metrics: optionalKey(awsXmlList(Schema_Array(Metric), "member", true)),
      Analysis: optionalKey(Schema_String),
    }).annotate({ identifier: "PerformanceIssueDetails" }),
  ),
);

export type PerformanceIssueDetails = typeof PerformanceIssueDetails.Type;

export const DescribeValidDBInstanceModificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ValidDBInstanceModificationsMessage: optionalKey(
          ValidDBInstanceModificationsMessage,
        ),
      }),
    ),
  );

export type DescribeValidDBInstanceModificationsResult =
  typeof DescribeValidDBInstanceModificationsResult.Type;

export const IssueDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PerformanceIssueDetails: optionalKey(PerformanceIssueDetails),
    }).annotate({ identifier: "IssueDetails" }),
  ),
);

export type IssueDetails = typeof IssueDetails.Type;

export const RecommendedAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ActionId: optionalKey(Schema_String),
      Title: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      Operation: optionalKey(Schema_String),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(RecommendedActionParameter), "member", true),
      ),
      ApplyModes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Status: optionalKey(Schema_String),
      IssueDetails: optionalKey(IssueDetails),
      ContextAttributes: optionalKey(
        awsXmlList(Schema_Array(ContextAttribute), "member", true),
      ),
    }).annotate({ identifier: "RecommendedAction" }),
  ),
);

export type RecommendedAction = typeof RecommendedAction.Type;

export const DBRecommendation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RecommendationId: optionalKey(Schema_String),
      TypeId: optionalKey(Schema_String),
      Severity: optionalKey(Schema_String),
      ResourceArn: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      CreatedTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      UpdatedTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Detection: optionalKey(Schema_String),
      Recommendation: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      Reason: optionalKey(Schema_String),
      RecommendedActions: optionalKey(
        awsXmlList(Schema_Array(RecommendedAction), "member", true),
      ),
      Category: optionalKey(Schema_String),
      Source: optionalKey(Schema_String),
      TypeDetection: optionalKey(Schema_String),
      TypeRecommendation: optionalKey(Schema_String),
      Impact: optionalKey(Schema_String),
      AdditionalInfo: optionalKey(Schema_String),
      Links: optionalKey(awsXmlList(Schema_Array(DocLink), "member", true)),
      IssueDetails: optionalKey(IssueDetails),
    }).annotate({ identifier: "DBRecommendation" }),
  ),
);

export type DBRecommendation = typeof DBRecommendation.Type;

export const DBRecommendationsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBRecommendations: optionalKey(
        awsXmlList(Schema_Array(DBRecommendation), "member", true),
      ),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DBRecommendationsMessage = typeof DBRecommendationsMessage.Type;

export const DBRecommendationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBRecommendation: optionalKey(DBRecommendation),
    }),
  ),
);

export type DBRecommendationMessage = typeof DBRecommendationMessage.Type;
