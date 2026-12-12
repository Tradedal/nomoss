// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u")),
);

export const AddSourceIdentifierToSubscriptionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionName: Schema_String,
      SourceIdentifier: Schema_String,
    }),
  );

export type AddSourceIdentifierToSubscriptionMessage =
  typeof AddSourceIdentifierToSubscriptionMessage.Type;

export const SourceNotFoundFault = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type SourceNotFoundFault = typeof SourceNotFoundFault.Type;

export const SubscriptionNotFoundFault = SourceNotFoundFault;

export type SubscriptionNotFoundFault = typeof SubscriptionNotFoundFault.Type;

export const DBClusterNotFoundFault = SourceNotFoundFault;

export type DBClusterNotFoundFault = typeof DBClusterNotFoundFault.Type;

export const DBInstanceNotFoundFault = SourceNotFoundFault;

export type DBInstanceNotFoundFault = typeof DBInstanceNotFoundFault.Type;

export const DBSnapshotNotFoundFault = SourceNotFoundFault;

export type DBSnapshotNotFoundFault = typeof DBSnapshotNotFoundFault.Type;

export const ApplyPendingMaintenanceActionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceIdentifier: Schema_String,
      ApplyAction: Schema_String,
      OptInType: Schema_String,
    }),
  );

export type ApplyPendingMaintenanceActionMessage =
  typeof ApplyPendingMaintenanceActionMessage.Type;

export const InvalidDBClusterStateFault = SourceNotFoundFault;

export type InvalidDBClusterStateFault = typeof InvalidDBClusterStateFault.Type;

export const InvalidDBInstanceStateFault = SourceNotFoundFault;

export type InvalidDBInstanceStateFault =
  typeof InvalidDBInstanceStateFault.Type;

export const ResourceNotFoundFault = SourceNotFoundFault;

export type ResourceNotFoundFault = typeof ResourceNotFoundFault.Type;

export const DBParameterGroupAlreadyExistsFault = SourceNotFoundFault;

export type DBParameterGroupAlreadyExistsFault =
  typeof DBParameterGroupAlreadyExistsFault.Type;

export const DBParameterGroupNotFoundFault = SourceNotFoundFault;

export type DBParameterGroupNotFoundFault =
  typeof DBParameterGroupNotFoundFault.Type;

export const DBParameterGroupQuotaExceededFault = SourceNotFoundFault;

export type DBParameterGroupQuotaExceededFault =
  typeof DBParameterGroupQuotaExceededFault.Type;

export const DBClusterSnapshotAlreadyExistsFault = SourceNotFoundFault;

export type DBClusterSnapshotAlreadyExistsFault =
  typeof DBClusterSnapshotAlreadyExistsFault.Type;

export const DBClusterSnapshotNotFoundFault = SourceNotFoundFault;

export type DBClusterSnapshotNotFoundFault =
  typeof DBClusterSnapshotNotFoundFault.Type;

export const InvalidDBClusterSnapshotStateFault = SourceNotFoundFault;

export type InvalidDBClusterSnapshotStateFault =
  typeof InvalidDBClusterSnapshotStateFault.Type;

export const KMSKeyNotAccessibleFault = SourceNotFoundFault;

export type KMSKeyNotAccessibleFault = typeof KMSKeyNotAccessibleFault.Type;

export const SnapshotQuotaExceededFault = SourceNotFoundFault;

export type SnapshotQuotaExceededFault = typeof SnapshotQuotaExceededFault.Type;

export const DBClusterAlreadyExistsFault = SourceNotFoundFault;

export type DBClusterAlreadyExistsFault =
  typeof DBClusterAlreadyExistsFault.Type;

export const DBClusterParameterGroupNotFoundFault = SourceNotFoundFault;

export type DBClusterParameterGroupNotFoundFault =
  typeof DBClusterParameterGroupNotFoundFault.Type;

export const DBClusterQuotaExceededFault = SourceNotFoundFault;

export type DBClusterQuotaExceededFault =
  typeof DBClusterQuotaExceededFault.Type;

export const DBSubnetGroupDoesNotCoverEnoughAZs = SourceNotFoundFault;

export type DBSubnetGroupDoesNotCoverEnoughAZs =
  typeof DBSubnetGroupDoesNotCoverEnoughAZs.Type;

export const DBSubnetGroupNotFoundFault = SourceNotFoundFault;

export type DBSubnetGroupNotFoundFault = typeof DBSubnetGroupNotFoundFault.Type;

export const GlobalClusterNotFoundFault = SourceNotFoundFault;

export type GlobalClusterNotFoundFault = typeof GlobalClusterNotFoundFault.Type;

export const InsufficientStorageClusterCapacityFault = SourceNotFoundFault;

export type InsufficientStorageClusterCapacityFault =
  typeof InsufficientStorageClusterCapacityFault.Type;

export const InvalidDBSubnetGroupStateFault = SourceNotFoundFault;

export type InvalidDBSubnetGroupStateFault =
  typeof InvalidDBSubnetGroupStateFault.Type;

export const InvalidGlobalClusterStateFault = SourceNotFoundFault;

export type InvalidGlobalClusterStateFault =
  typeof InvalidGlobalClusterStateFault.Type;

export const InvalidSubnet = SourceNotFoundFault;

export type InvalidSubnet = typeof InvalidSubnet.Type;

export const InvalidVPCNetworkStateFault = SourceNotFoundFault;

export type InvalidVPCNetworkStateFault =
  typeof InvalidVPCNetworkStateFault.Type;

export const NetworkTypeNotSupported = SourceNotFoundFault;

export type NetworkTypeNotSupported = typeof NetworkTypeNotSupported.Type;

export const StorageQuotaExceededFault = SourceNotFoundFault;

export type StorageQuotaExceededFault = typeof StorageQuotaExceededFault.Type;

export const AuthorizationNotFoundFault = SourceNotFoundFault;

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFault.Type;

export const DBInstanceAlreadyExistsFault = SourceNotFoundFault;

export type DBInstanceAlreadyExistsFault =
  typeof DBInstanceAlreadyExistsFault.Type;

export const DBSecurityGroupNotFoundFault = SourceNotFoundFault;

export type DBSecurityGroupNotFoundFault =
  typeof DBSecurityGroupNotFoundFault.Type;

export const InstanceQuotaExceededFault = SourceNotFoundFault;

export type InstanceQuotaExceededFault = typeof InstanceQuotaExceededFault.Type;

export const InsufficientDBInstanceCapacityFault = SourceNotFoundFault;

export type InsufficientDBInstanceCapacityFault =
  typeof InsufficientDBInstanceCapacityFault.Type;

export const StorageTypeNotSupportedFault = SourceNotFoundFault;

export type StorageTypeNotSupportedFault =
  typeof StorageTypeNotSupportedFault.Type;

export const DBSubnetGroupAlreadyExistsFault = SourceNotFoundFault;

export type DBSubnetGroupAlreadyExistsFault =
  typeof DBSubnetGroupAlreadyExistsFault.Type;

export const DBSubnetGroupQuotaExceededFault = SourceNotFoundFault;

export type DBSubnetGroupQuotaExceededFault =
  typeof DBSubnetGroupQuotaExceededFault.Type;

export const DBSubnetQuotaExceededFault = SourceNotFoundFault;

export type DBSubnetQuotaExceededFault = typeof DBSubnetQuotaExceededFault.Type;

export const EventSubscriptionQuotaExceededFault = SourceNotFoundFault;

export type EventSubscriptionQuotaExceededFault =
  typeof EventSubscriptionQuotaExceededFault.Type;

export const SNSInvalidTopicFault = SourceNotFoundFault;

export type SNSInvalidTopicFault = typeof SNSInvalidTopicFault.Type;

export const SNSNoAuthorizationFault = SourceNotFoundFault;

export type SNSNoAuthorizationFault = typeof SNSNoAuthorizationFault.Type;

export const SNSTopicArnNotFoundFault = SourceNotFoundFault;

export type SNSTopicArnNotFoundFault = typeof SNSTopicArnNotFoundFault.Type;

export const SubscriptionAlreadyExistFault = SourceNotFoundFault;

export type SubscriptionAlreadyExistFault =
  typeof SubscriptionAlreadyExistFault.Type;

export const SubscriptionCategoryNotFoundFault = SourceNotFoundFault;

export type SubscriptionCategoryNotFoundFault =
  typeof SubscriptionCategoryNotFoundFault.Type;

export const GlobalClusterAlreadyExistsFault = SourceNotFoundFault;

export type GlobalClusterAlreadyExistsFault =
  typeof GlobalClusterAlreadyExistsFault.Type;

export const GlobalClusterQuotaExceededFault = SourceNotFoundFault;

export type GlobalClusterQuotaExceededFault =
  typeof GlobalClusterQuotaExceededFault.Type;

export const DeleteDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBClusterIdentifier: Schema_String,
    SkipFinalSnapshot: Schema_optionalKey(Schema_Boolean),
    FinalDBSnapshotIdentifier: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteDBClusterMessage = typeof DeleteDBClusterMessage.Type;

export const DeleteDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterParameterGroupName: Schema_String,
    }),
  );

export type DeleteDBClusterParameterGroupMessage =
  typeof DeleteDBClusterParameterGroupMessage.Type;

export const InvalidDBParameterGroupStateFault = SourceNotFoundFault;

export type InvalidDBParameterGroupStateFault =
  typeof InvalidDBParameterGroupStateFault.Type;

export const DeleteDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBClusterSnapshotIdentifier: Schema_String,
    }),
);

export type DeleteDBClusterSnapshotMessage =
  typeof DeleteDBClusterSnapshotMessage.Type;

export const DeleteDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBInstanceIdentifier: Schema_String,
  }),
);

export type DeleteDBInstanceMessage = typeof DeleteDBInstanceMessage.Type;

export const DBSnapshotAlreadyExistsFault = SourceNotFoundFault;

export type DBSnapshotAlreadyExistsFault =
  typeof DBSnapshotAlreadyExistsFault.Type;

export const DeleteDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBSubnetGroupName: Schema_String,
  }),
);

export type DeleteDBSubnetGroupMessage = typeof DeleteDBSubnetGroupMessage.Type;

export const InvalidDBSubnetStateFault = SourceNotFoundFault;

export type InvalidDBSubnetStateFault = typeof InvalidDBSubnetStateFault.Type;

export const DeleteEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: Schema_String,
    }),
);

export type DeleteEventSubscriptionMessage =
  typeof DeleteEventSubscriptionMessage.Type;

export const InvalidEventSubscriptionStateFault = SourceNotFoundFault;

export type InvalidEventSubscriptionStateFault =
  typeof InvalidEventSubscriptionStateFault.Type;

export const CertificateNotFoundFault = SourceNotFoundFault;

export type CertificateNotFoundFault = typeof CertificateNotFoundFault.Type;

export const DescribeDBClusterSnapshotAttributesMessage =
  DeleteDBClusterSnapshotMessage;

export type DescribeDBClusterSnapshotAttributesMessage =
  typeof DescribeDBClusterSnapshotAttributesMessage.Type;

export const FailoverDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBClusterIdentifier: Schema_optionalKey(Schema_String),
      TargetDBInstanceIdentifier: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type FailoverDBClusterMessage = typeof FailoverDBClusterMessage.Type;

export const InvalidDBSecurityGroupStateFault = SourceNotFoundFault;

export type InvalidDBSecurityGroupStateFault =
  typeof InvalidDBSecurityGroupStateFault.Type;

export const DBClusterParameterGroupNameMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterParameterGroupName: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DBClusterParameterGroupNameMessage =
  typeof DBClusterParameterGroupNameMessage.Type;

export const ModifyDBClusterSnapshotAttributeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterSnapshotIdentifier: Schema_String,
      AttributeName: Schema_String,
      ValuesToAdd: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
      ValuesToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
    }),
  );

export type ModifyDBClusterSnapshotAttributeMessage =
  typeof ModifyDBClusterSnapshotAttributeMessage.Type;

export const SharedSnapshotQuotaExceededFault = SourceNotFoundFault;

export type SharedSnapshotQuotaExceededFault =
  typeof SharedSnapshotQuotaExceededFault.Type;

export const ModifyDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBInstanceIdentifier: Schema_String,
    DBInstanceClass: Schema_optionalKey(Schema_String),
    ApplyImmediately: Schema_optionalKey(Schema_Boolean),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    NewDBInstanceIdentifier: Schema_optionalKey(Schema_String),
    CACertificateIdentifier: Schema_optionalKey(Schema_String),
    CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    PromotionTier: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    EnablePerformanceInsights: Schema_optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: Schema_optionalKey(Schema_String),
    CertificateRotationRestart: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ModifyDBInstanceMessage = typeof ModifyDBInstanceMessage.Type;

export const DBUpgradeDependencyFailureFault = SourceNotFoundFault;

export type DBUpgradeDependencyFailureFault =
  typeof DBUpgradeDependencyFailureFault.Type;

export const ModifyDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBSubnetGroupName: Schema_String,
    DBSubnetGroupDescription: Schema_optionalKey(Schema_String),
    SubnetIds: awsXmlList(
      Schema_Array(Schema_String),
      "SubnetIdentifier",
      true,
    ),
  }),
);

export type ModifyDBSubnetGroupMessage = typeof ModifyDBSubnetGroupMessage.Type;

export const SubnetAlreadyInUse = SourceNotFoundFault;

export type SubnetAlreadyInUse = typeof SubnetAlreadyInUse.Type;

export const ModifyEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: Schema_String,
      SnsTopicArn: Schema_optionalKey(Schema_String),
      SourceType: Schema_optionalKey(Schema_String),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      Enabled: Schema_optionalKey(Schema_Boolean),
    }),
);

export type ModifyEventSubscriptionMessage =
  typeof ModifyEventSubscriptionMessage.Type;

export const RebootDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBInstanceIdentifier: Schema_String,
    ForceFailover: Schema_optionalKey(Schema_Boolean),
  }),
);

export type RebootDBInstanceMessage = typeof RebootDBInstanceMessage.Type;

export const RemoveSourceIdentifierFromSubscriptionMessage =
  AddSourceIdentifierToSubscriptionMessage;

export type RemoveSourceIdentifierFromSubscriptionMessage =
  typeof RemoveSourceIdentifierFromSubscriptionMessage.Type;

export const RemoveTagsFromResourceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceName: Schema_String,
      TagKeys: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
);

export type RemoveTagsFromResourceMessage =
  typeof RemoveTagsFromResourceMessage.Type;

export const InsufficientDBClusterCapacityFault = SourceNotFoundFault;

export type InsufficientDBClusterCapacityFault =
  typeof InsufficientDBClusterCapacityFault.Type;

export const InvalidDBSnapshotStateFault = SourceNotFoundFault;

export type InvalidDBSnapshotStateFault =
  typeof InvalidDBSnapshotStateFault.Type;

export const InvalidRestoreFault = SourceNotFoundFault;

export type InvalidRestoreFault = typeof InvalidRestoreFault.Type;

export const StartDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBClusterIdentifier: Schema_String,
  }),
);

export type StartDBClusterMessage = typeof StartDBClusterMessage.Type;

export const StopDBClusterMessage = StartDBClusterMessage;

export type StopDBClusterMessage = typeof StopDBClusterMessage.Type;

export const EventSubscription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CustomerAwsId: Schema_optionalKey(Schema_String),
      CustSubscriptionId: Schema_optionalKey(Schema_String),
      SnsTopicArn: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      SubscriptionCreationTime: Schema_optionalKey(Schema_String),
      SourceType: Schema_optionalKey(Schema_String),
      SourceIdsList: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SourceId", true),
      ),
      EventCategoriesList: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      Enabled: Schema_optionalKey(Schema_Boolean),
      EventSubscriptionArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "EventSubscription" }),
  ),
);

export type EventSubscription = typeof EventSubscription.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(Schema_String),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const DBClusterParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBClusterParameterGroupName: Schema_optionalKey(Schema_String),
      DBParameterGroupFamily: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      DBClusterParameterGroupArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterParameterGroup" }),
  ),
);

export type DBClusterParameterGroup = typeof DBClusterParameterGroup.Type;

export const DBClusterSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      DBClusterSnapshotIdentifier: Schema_optionalKey(Schema_String),
      DBClusterIdentifier: Schema_optionalKey(Schema_String),
      SnapshotCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Engine: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      VpcId: Schema_optionalKey(Schema_String),
      ClusterCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterUsername: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      SnapshotType: Schema_optionalKey(Schema_String),
      PercentProgress: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      StorageEncrypted: Schema_optionalKey(Schema_Boolean),
      KmsKeyId: Schema_optionalKey(Schema_String),
      DBClusterSnapshotArn: Schema_optionalKey(Schema_String),
      SourceDBClusterSnapshotArn: Schema_optionalKey(Schema_String),
      StorageType: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterSnapshot" }),
  ),
);

export type DBClusterSnapshot = typeof DBClusterSnapshot.Type;

export const GlobalClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "GlobalClusterIdentifier" }),
  ),
);

export type GlobalClusterIdentifier = typeof GlobalClusterIdentifier.Type;

export const ServerlessV2ScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        MinCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaxCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ServerlessV2ScalingConfiguration" }),
    ),
  );

export type ServerlessV2ScalingConfiguration =
  typeof ServerlessV2ScalingConfiguration.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Values: awsXmlList(Schema_Array(Schema_String), "Value", true),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CertificateIdentifier: Schema_optionalKey(Schema_String),
      CertificateType: Schema_optionalKey(Schema_String),
      Thumbprint: Schema_optionalKey(Schema_String),
      ValidFrom: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ValidTill: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      CertificateArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Certificate" }),
  ),
);

export type Certificate = typeof Certificate.Type;

export const EventCategoriesMap = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SourceType: Schema_optionalKey(Schema_String),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
    }).annotate({ identifier: "EventCategoriesMap" }),
  ),
);

export type EventCategoriesMap = typeof EventCategoriesMap.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("db-instance"),
    Schema_Literal("db-parameter-group"),
    Schema_Literal("db-security-group"),
    Schema_Literal("db-snapshot"),
    Schema_Literal("db-cluster"),
    Schema_Literal("db-cluster-snapshot"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const DBClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "DBClusterIdentifier" }),
  ),
);

export type DBClusterIdentifier = typeof DBClusterIdentifier.Type;

export const CloudwatchLogsExportConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        EnableLogTypes: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        DisableLogTypes: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }).annotate({ identifier: "CloudwatchLogsExportConfiguration" }),
    ),
  );

export type CloudwatchLogsExportConfiguration =
  typeof CloudwatchLogsExportConfiguration.Type;

export const PendingMaintenanceAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Action: Schema_optionalKey(Schema_String),
      AutoAppliedAfterDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ForcedApplyDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      OptInStatus: Schema_optionalKey(Schema_String),
      CurrentApplyDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Description: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PendingMaintenanceAction" }),
  ),
);

export type PendingMaintenanceAction = typeof PendingMaintenanceAction.Type;

export const DBClusterMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBInstanceIdentifier: Schema_optionalKey(Schema_String),
      IsClusterWriter: Schema_optionalKey(Schema_Boolean),
      DBClusterParameterGroupStatus: Schema_optionalKey(Schema_String),
      PromotionTier: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "DBClusterMember" }),
  ),
);

export type DBClusterMember = typeof DBClusterMember.Type;

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      VpcSecurityGroupId: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "VpcSecurityGroupMembership" }),
  ),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

export const DBClusterRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      RoleArn: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterRole" }),
  ),
);

export type DBClusterRole = typeof DBClusterRole.Type;

export const ServerlessV2ScalingConfigurationInfo =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        MinCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaxCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ServerlessV2ScalingConfigurationInfo" }),
    ),
  );

export type ServerlessV2ScalingConfigurationInfo =
  typeof ServerlessV2ScalingConfigurationInfo.Type;

export const ClusterMasterUserSecret = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SecretArn: Schema_optionalKey(Schema_String),
      SecretStatus: Schema_optionalKey(Schema_String),
      KmsKeyId: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ClusterMasterUserSecret" }),
  ),
);

export type ClusterMasterUserSecret = typeof ClusterMasterUserSecret.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Address: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      HostedZoneId: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const DBInstanceStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      StatusType: Schema_optionalKey(Schema_String),
      Normal: Schema_optionalKey(Schema_Boolean),
      Status: Schema_optionalKey(Schema_String),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBInstanceStatusInfo" }),
  ),
);

export type DBInstanceStatusInfo = typeof DBInstanceStatusInfo.Type;

export const CertificateDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CAIdentifier: Schema_optionalKey(Schema_String),
      ValidTill: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "CertificateDetails" }),
  ),
);

export type CertificateDetails = typeof CertificateDetails.Type;

export const ApplyMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("immediate"),
    Schema_Literal("pending-reboot"),
  ]).annotate({ identifier: "ApplyMethod" }),
);

export type ApplyMethod = typeof ApplyMethod.Type;

export const DBClusterSnapshotAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AttributeName: Schema_optionalKey(Schema_String),
      AttributeValues: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AttributeValue", true),
      ),
    }).annotate({ identifier: "DBClusterSnapshotAttribute" }),
  ),
);

export type DBClusterSnapshotAttribute = typeof DBClusterSnapshotAttribute.Type;

export const UpgradeTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      AutoUpgrade: Schema_optionalKey(Schema_Boolean),
      IsMajorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "UpgradeTarget" }),
  ),
);

export type UpgradeTarget = typeof UpgradeTarget.Type;

export const ServerlessV2FeaturesSupport = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        MinCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaxCapacity: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ServerlessV2FeaturesSupport" }),
    ),
);

export type ServerlessV2FeaturesSupport =
  typeof ServerlessV2FeaturesSupport.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const PendingCloudwatchLogsExports = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        LogTypesToEnable: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        LogTypesToDisable: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }).annotate({ identifier: "PendingCloudwatchLogsExports" }),
    ),
);

export type PendingCloudwatchLogsExports =
  typeof PendingCloudwatchLogsExports.Type;

export const GlobalClusterMemberSynchronizationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("connected"),
      Schema_Literal("pending-resync"),
    ]).annotate({ identifier: "GlobalClusterMemberSynchronizationStatus" }),
  );

export type GlobalClusterMemberSynchronizationStatus =
  typeof GlobalClusterMemberSynchronizationStatus.Type;

export const FailoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("pending"),
    Schema_Literal("failing-over"),
    Schema_Literal("cancelling"),
  ]).annotate({ identifier: "FailoverStatus" }),
);

export type FailoverStatus = typeof FailoverStatus.Type;

export const AddSourceIdentifierToSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        EventSubscription: Schema_optionalKey(EventSubscription),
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
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      EventSubscriptionsList: Schema_optionalKey(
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
  Schema_Struct({
    ResourceName: Schema_String,
    Tags: awsXmlList(Schema_Array(Tag), "Tag", true),
  }),
);

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessage.Type;

export const CopyDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceDBClusterParameterGroupIdentifier: Schema_String,
      TargetDBClusterParameterGroupIdentifier: Schema_String,
      TargetDBClusterParameterGroupDescription: Schema_String,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CopyDBClusterParameterGroupMessage =
  typeof CopyDBClusterParameterGroupMessage.Type;

export const CopyDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceDBClusterSnapshotIdentifier: Schema_String,
      TargetDBClusterSnapshotIdentifier: Schema_String,
      KmsKeyId: Schema_optionalKey(Schema_String),
      PreSignedUrl: Schema_optionalKey(Schema_String),
      CopyTags: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CopyDBClusterSnapshotMessage =
  typeof CopyDBClusterSnapshotMessage.Type;

export const CreateDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterParameterGroupName: Schema_String,
      DBParameterGroupFamily: Schema_String,
      Description: Schema_String,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateDBClusterParameterGroupMessage =
  typeof CreateDBClusterParameterGroupMessage.Type;

export const CreateDBClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBClusterSnapshotIdentifier: Schema_String,
      DBClusterIdentifier: Schema_String,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateDBClusterSnapshotMessage =
  typeof CreateDBClusterSnapshotMessage.Type;

export const CreateDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBInstanceIdentifier: Schema_String,
    DBInstanceClass: Schema_String,
    Engine: Schema_String,
    AvailabilityZone: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    DBClusterIdentifier: Schema_String,
    CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    PromotionTier: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    EnablePerformanceInsights: Schema_optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: Schema_optionalKey(Schema_String),
    CACertificateIdentifier: Schema_optionalKey(Schema_String),
  }),
);

export type CreateDBInstanceMessage = typeof CreateDBInstanceMessage.Type;

export const CreateDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBSubnetGroupName: Schema_String,
    DBSubnetGroupDescription: Schema_String,
    SubnetIds: awsXmlList(
      Schema_Array(Schema_String),
      "SubnetIdentifier",
      true,
    ),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateDBSubnetGroupMessage = typeof CreateDBSubnetGroupMessage.Type;

export const CreateEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: Schema_String,
      SnsTopicArn: Schema_String,
      SourceType: Schema_optionalKey(Schema_String),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      SourceIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SourceId", true),
      ),
      Enabled: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateEventSubscriptionMessage =
  typeof CreateEventSubscriptionMessage.Type;

export const TagListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TagList: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type TagListMessage = typeof TagListMessage.Type;

export const CopyDBClusterParameterGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterParameterGroup: Schema_optionalKey(DBClusterParameterGroup),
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
      Schema_Struct({
        Marker: Schema_optionalKey(Schema_String),
        DBClusterParameterGroups: Schema_optionalKey(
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

export const CopyDBClusterSnapshotResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterSnapshot: Schema_optionalKey(DBClusterSnapshot),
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
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      DBClusterSnapshots: Schema_optionalKey(
        awsXmlList(Schema_Array(DBClusterSnapshot), "DBClusterSnapshot", true),
      ),
    }),
  ),
);

export type DBClusterSnapshotMessage = typeof DBClusterSnapshotMessage.Type;

export const CreateGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    SourceDBClusterIdentifier: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
    DatabaseName: Schema_optionalKey(Schema_String),
    StorageEncrypted: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateGlobalClusterMessage = typeof CreateGlobalClusterMessage.Type;

export const DeleteGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
  }),
);

export type DeleteGlobalClusterMessage = typeof DeleteGlobalClusterMessage.Type;

export const ModifyGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    NewGlobalClusterIdentifier: Schema_optionalKey(GlobalClusterIdentifier),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ModifyGlobalClusterMessage = typeof ModifyGlobalClusterMessage.Type;

export const RemoveFromGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      DbClusterIdentifier: Schema_String,
    }),
);

export type RemoveFromGlobalClusterMessage =
  typeof RemoveFromGlobalClusterMessage.Type;

export const CreateDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZones: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
    ),
    BackupRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    DBClusterIdentifier: Schema_String,
    DBClusterParameterGroupName: Schema_optionalKey(Schema_String),
    VpcSecurityGroupIds: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    DBSubnetGroupName: Schema_optionalKey(Schema_String),
    Engine: Schema_String,
    EngineVersion: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    MasterUsername: Schema_optionalKey(Schema_String),
    MasterUserPassword: Schema_optionalKey(Schema_String),
    PreferredBackupWindow: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    StorageEncrypted: Schema_optionalKey(Schema_Boolean),
    KmsKeyId: Schema_optionalKey(Schema_String),
    PreSignedUrl: Schema_optionalKey(Schema_String),
    EnableCloudwatchLogsExports: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
    GlobalClusterIdentifier: Schema_optionalKey(GlobalClusterIdentifier),
    StorageType: Schema_optionalKey(Schema_String),
    ServerlessV2ScalingConfiguration: Schema_optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    ManageMasterUserPassword: Schema_optionalKey(Schema_Boolean),
    MasterUserSecretKmsKeyId: Schema_optionalKey(Schema_String),
    NetworkType: Schema_optionalKey(Schema_String),
    CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateDBClusterMessage = typeof CreateDBClusterMessage.Type;

export const RestoreDBClusterFromSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      DBClusterIdentifier: Schema_String,
      SnapshotIdentifier: Schema_String,
      Engine: Schema_String,
      EngineVersion: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      DBSubnetGroupName: Schema_optionalKey(Schema_String),
      VpcSecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      KmsKeyId: Schema_optionalKey(Schema_String),
      EnableCloudwatchLogsExports: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DeletionProtection: Schema_optionalKey(Schema_Boolean),
      DBClusterParameterGroupName: Schema_optionalKey(Schema_String),
      ServerlessV2ScalingConfiguration: Schema_optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      StorageType: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(Schema_String),
      CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type RestoreDBClusterFromSnapshotMessage =
  typeof RestoreDBClusterFromSnapshotMessage.Type;

export const RestoreDBClusterToPointInTimeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterIdentifier: Schema_String,
      RestoreType: Schema_optionalKey(Schema_String),
      SourceDBClusterIdentifier: Schema_String,
      RestoreToTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      UseLatestRestorableTime: Schema_optionalKey(Schema_Boolean),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      DBSubnetGroupName: Schema_optionalKey(Schema_String),
      VpcSecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      KmsKeyId: Schema_optionalKey(Schema_String),
      EnableCloudwatchLogsExports: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DeletionProtection: Schema_optionalKey(Schema_Boolean),
      ServerlessV2ScalingConfiguration: Schema_optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      StorageType: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(Schema_String),
      CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type RestoreDBClusterToPointInTimeMessage =
  typeof RestoreDBClusterToPointInTimeMessage.Type;

export const DescribeCertificatesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        CertificateIdentifier: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeCertificatesMessage =
  typeof DescribeCertificatesMessage.Type;

export const DescribeDBClusterParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterParameterGroupName: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBClusterParameterGroupsMessage =
  typeof DescribeDBClusterParameterGroupsMessage.Type;

export const DescribeDBClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterParameterGroupName: Schema_String,
      Source: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeDBClusterParametersMessage =
  typeof DescribeDBClusterParametersMessage.Type;

export const DescribeDBClusterSnapshotsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterIdentifier: Schema_optionalKey(Schema_String),
        DBClusterSnapshotIdentifier: Schema_optionalKey(Schema_String),
        SnapshotType: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
        IncludeShared: Schema_optionalKey(Schema_Boolean),
        IncludePublic: Schema_optionalKey(Schema_Boolean),
      }),
    ),
  );

export type DescribeDBClusterSnapshotsMessage =
  typeof DescribeDBClusterSnapshotsMessage.Type;

export const DescribeDBClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBClusterIdentifier: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeDBClustersMessage = typeof DescribeDBClustersMessage.Type;

export const DescribeDBEngineVersionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Engine: Schema_optionalKey(Schema_String),
        EngineVersion: Schema_optionalKey(Schema_String),
        DBParameterGroupFamily: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
        DefaultOnly: Schema_optionalKey(Schema_Boolean),
        ListSupportedCharacterSets: Schema_optionalKey(Schema_Boolean),
        ListSupportedTimezones: Schema_optionalKey(Schema_Boolean),
      }),
    ),
);

export type DescribeDBEngineVersionsMessage =
  typeof DescribeDBEngineVersionsMessage.Type;

export const DescribeDBInstancesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBInstanceIdentifier: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeDBInstancesMessage = typeof DescribeDBInstancesMessage.Type;

export const DescribeDBSubnetGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        DBSubnetGroupName: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeDBSubnetGroupsMessage =
  typeof DescribeDBSubnetGroupsMessage.Type;

export const DescribeEngineDefaultClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBParameterGroupFamily: Schema_String,
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeEngineDefaultClusterParametersMessage =
  typeof DescribeEngineDefaultClusterParametersMessage.Type;

export const DescribeEventCategoriesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        SourceType: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
      }),
    ),
);

export type DescribeEventCategoriesMessage =
  typeof DescribeEventCategoriesMessage.Type;

export const DescribeEventSubscriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        SubscriptionName: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeEventSubscriptionsMessage =
  typeof DescribeEventSubscriptionsMessage.Type;

export const DescribeGlobalClustersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        GlobalClusterIdentifier: Schema_optionalKey(GlobalClusterIdentifier),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeGlobalClustersMessage =
  typeof DescribeGlobalClustersMessage.Type;

export const DescribeOrderableDBInstanceOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Engine: Schema_String,
      EngineVersion: Schema_optionalKey(Schema_String),
      DBInstanceClass: Schema_optionalKey(Schema_String),
      LicenseModel: Schema_optionalKey(Schema_String),
      Vpc: Schema_optionalKey(Schema_Boolean),
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeOrderableDBInstanceOptionsMessage =
  typeof DescribeOrderableDBInstanceOptionsMessage.Type;

export const DescribePendingMaintenanceActionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ResourceIdentifier: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        Marker: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
  );

export type DescribePendingMaintenanceActionsMessage =
  typeof DescribePendingMaintenanceActionsMessage.Type;

export const DescribeServerlessV2PlatformVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ServerlessV2PlatformVersion: Schema_optionalKey(Schema_String),
        Engine: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        DefaultOnly: Schema_optionalKey(Schema_Boolean),
        IncludeAll: Schema_optionalKey(Schema_Boolean),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeServerlessV2PlatformVersionsMessage =
  typeof DescribeServerlessV2PlatformVersionsMessage.Type;

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: Schema_String,
    Filters: Schema_optionalKey(
      awsXmlList(Schema_Array(Filter), "Filter", true),
    ),
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

export const CertificateMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Certificates: Schema_optionalKey(
        awsXmlList(Schema_Array(Certificate), "Certificate", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type CertificateMessage = typeof CertificateMessage.Type;

export const EventCategoriesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EventCategoriesMapList: Schema_optionalKey(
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
    Schema_Struct({
      SourceIdentifier: Schema_optionalKey(Schema_String),
      SourceType: Schema_optionalKey(SourceType),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Duration: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SourceIdentifier: Schema_optionalKey(Schema_String),
      SourceType: Schema_optionalKey(SourceType),
      Message: Schema_optionalKey(Schema_String),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "EventCategory", true),
      ),
      Date: Schema_optionalKey(Schema_String.annotate({ format: "date-time" })),
      SourceArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Event" }),
  ),
);

export type Event = typeof Event.Type;

export const FailoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: DBClusterIdentifier,
      AllowDataLoss: Schema_optionalKey(Schema_Boolean),
      Switchover: Schema_optionalKey(Schema_Boolean),
    }),
);

export type FailoverGlobalClusterMessage =
  typeof FailoverGlobalClusterMessage.Type;

export const SwitchoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: DBClusterIdentifier,
    }),
);

export type SwitchoverGlobalClusterMessage =
  typeof SwitchoverGlobalClusterMessage.Type;

export const ModifyDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBClusterIdentifier: Schema_String,
    NewDBClusterIdentifier: Schema_optionalKey(Schema_String),
    ApplyImmediately: Schema_optionalKey(Schema_Boolean),
    BackupRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    DBClusterParameterGroupName: Schema_optionalKey(Schema_String),
    VpcSecurityGroupIds: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    MasterUserPassword: Schema_optionalKey(Schema_String),
    PreferredBackupWindow: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    CloudwatchLogsExportConfiguration: Schema_optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    EngineVersion: Schema_optionalKey(Schema_String),
    AllowMajorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
    StorageType: Schema_optionalKey(Schema_String),
    ServerlessV2ScalingConfiguration: Schema_optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    ManageMasterUserPassword: Schema_optionalKey(Schema_Boolean),
    MasterUserSecretKmsKeyId: Schema_optionalKey(Schema_String),
    RotateMasterUserPassword: Schema_optionalKey(Schema_Boolean),
    NetworkType: Schema_optionalKey(Schema_String),
    CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ModifyDBClusterMessage = typeof ModifyDBClusterMessage.Type;

export const ResourcePendingMaintenanceActions =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ResourceIdentifier: Schema_optionalKey(Schema_String),
        PendingMaintenanceActionDetails: Schema_optionalKey(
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

export const DBCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      BackupRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DBClusterIdentifier: Schema_optionalKey(Schema_String),
      DBClusterParameterGroup: Schema_optionalKey(Schema_String),
      DBSubnetGroup: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      PercentProgress: Schema_optionalKey(Schema_String),
      EarliestRestorableTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Endpoint: Schema_optionalKey(Schema_String),
      ReaderEndpoint: Schema_optionalKey(Schema_String),
      MultiAZ: Schema_optionalKey(Schema_Boolean),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      LatestRestorableTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      MasterUsername: Schema_optionalKey(Schema_String),
      PreferredBackupWindow: Schema_optionalKey(Schema_String),
      PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      ReplicationSourceIdentifier: Schema_optionalKey(Schema_String),
      ReadReplicaIdentifiers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "ReadReplicaIdentifier", true),
      ),
      DBClusterMembers: Schema_optionalKey(
        awsXmlList(Schema_Array(DBClusterMember), "DBClusterMember", true),
      ),
      VpcSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
      HostedZoneId: Schema_optionalKey(Schema_String),
      StorageEncrypted: Schema_optionalKey(Schema_Boolean),
      KmsKeyId: Schema_optionalKey(Schema_String),
      DbClusterResourceId: Schema_optionalKey(Schema_String),
      DBClusterArn: Schema_optionalKey(Schema_String),
      AssociatedRoles: Schema_optionalKey(
        awsXmlList(Schema_Array(DBClusterRole), "DBClusterRole", true),
      ),
      CloneGroupId: Schema_optionalKey(Schema_String),
      ClusterCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EnabledCloudwatchLogsExports: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DeletionProtection: Schema_optionalKey(Schema_Boolean),
      IOOptimizedNextAllowedModificationTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      StorageType: Schema_optionalKey(Schema_String),
      ServerlessV2ScalingConfiguration: Schema_optionalKey(
        ServerlessV2ScalingConfigurationInfo,
      ),
      ServerlessV2PlatformVersion: Schema_optionalKey(Schema_String),
      MasterUserSecret: Schema_optionalKey(ClusterMasterUserSecret),
      NetworkType: Schema_optionalKey(Schema_String),
      CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DBCluster" }),
  ),
);

export type DBCluster = typeof DBCluster.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ParameterName: Schema_optionalKey(Schema_String),
      ParameterValue: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      Source: Schema_optionalKey(Schema_String),
      ApplyType: Schema_optionalKey(Schema_String),
      DataType: Schema_optionalKey(Schema_String),
      AllowedValues: Schema_optionalKey(Schema_String),
      IsModifiable: Schema_optionalKey(Schema_Boolean),
      MinimumEngineVersion: Schema_optionalKey(Schema_String),
      ApplyMethod: Schema_optionalKey(ApplyMethod),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const DBClusterSnapshotAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterSnapshotIdentifier: Schema_optionalKey(Schema_String),
        DBClusterSnapshotAttributes: Schema_optionalKey(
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

export const DBEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      DBParameterGroupFamily: Schema_optionalKey(Schema_String),
      DBEngineDescription: Schema_optionalKey(Schema_String),
      DBEngineVersionDescription: Schema_optionalKey(Schema_String),
      ValidUpgradeTarget: Schema_optionalKey(
        awsXmlList(Schema_Array(UpgradeTarget), "UpgradeTarget", true),
      ),
      ExportableLogTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsLogExportsToCloudwatchLogs: Schema_optionalKey(Schema_Boolean),
      SupportedCACertificateIdentifiers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsCertificateRotationWithoutRestart:
        Schema_optionalKey(Schema_Boolean),
      ServerlessV2FeaturesSupport: Schema_optionalKey(
        ServerlessV2FeaturesSupport,
      ),
    }).annotate({ identifier: "DBEngineVersion" }),
  ),
);

export type DBEngineVersion = typeof DBEngineVersion.Type;

export const ServerlessV2PlatformVersionInfo = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ServerlessV2PlatformVersion: Schema_optionalKey(Schema_String),
        ServerlessV2PlatformVersionDescription:
          Schema_optionalKey(Schema_String),
        Engine: Schema_optionalKey(Schema_String),
        ServerlessV2FeaturesSupport: Schema_optionalKey(
          ServerlessV2FeaturesSupport,
        ),
        Status: Schema_optionalKey(Schema_String),
        IsDefault: Schema_optionalKey(Schema_Boolean),
      }).annotate({ identifier: "ServerlessV2PlatformVersionInfo" }),
    ),
);

export type ServerlessV2PlatformVersionInfo =
  typeof ServerlessV2PlatformVersionInfo.Type;

export const OrderableDBInstanceOption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      DBInstanceClass: Schema_optionalKey(Schema_String),
      LicenseModel: Schema_optionalKey(Schema_String),
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "AvailabilityZone", true),
      ),
      Vpc: Schema_optionalKey(Schema_Boolean),
      StorageType: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "OrderableDBInstanceOption" }),
  ),
);

export type OrderableDBInstanceOption = typeof OrderableDBInstanceOption.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SubnetIdentifier: Schema_optionalKey(Schema_String),
      SubnetAvailabilityZone: Schema_optionalKey(AvailabilityZone),
      SubnetStatus: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Subnet" }),
  ),
);

export type Subnet = typeof Subnet.Type;

export const PendingModifiedValues = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBInstanceClass: Schema_optionalKey(Schema_String),
      AllocatedStorage: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MasterUserPassword: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      BackupRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MultiAZ: Schema_optionalKey(Schema_Boolean),
      EngineVersion: Schema_optionalKey(Schema_String),
      LicenseModel: Schema_optionalKey(Schema_String),
      Iops: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      DBInstanceIdentifier: Schema_optionalKey(Schema_String),
      StorageType: Schema_optionalKey(Schema_String),
      CACertificateIdentifier: Schema_optionalKey(Schema_String),
      DBSubnetGroupName: Schema_optionalKey(Schema_String),
      PendingCloudwatchLogsExports: Schema_optionalKey(
        PendingCloudwatchLogsExports,
      ),
    }).annotate({ identifier: "PendingModifiedValues" }),
  ),
);

export type PendingModifiedValues = typeof PendingModifiedValues.Type;

export const GlobalClusterMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBClusterArn: Schema_optionalKey(Schema_String),
      Readers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      IsWriter: Schema_optionalKey(Schema_Boolean),
      SynchronizationStatus: Schema_optionalKey(
        GlobalClusterMemberSynchronizationStatus,
      ),
    }).annotate({ identifier: "GlobalClusterMember" }),
  ),
);

export type GlobalClusterMember = typeof GlobalClusterMember.Type;

export const FailoverState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status: Schema_optionalKey(FailoverStatus),
      FromDbClusterArn: Schema_optionalKey(Schema_String),
      ToDbClusterArn: Schema_optionalKey(Schema_String),
      IsDataLossAllowed: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "FailoverState" }),
  ),
);

export type FailoverState = typeof FailoverState.Type;

export const EventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      Events: Schema_optionalKey(
        awsXmlList(Schema_Array(Event), "Event", true),
      ),
    }),
  ),
);

export type EventsMessage = typeof EventsMessage.Type;

export const ApplyPendingMaintenanceActionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ResourcePendingMaintenanceActions: Schema_optionalKey(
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
      Schema_Struct({
        PendingMaintenanceActions: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ResourcePendingMaintenanceActions),
            "ResourcePendingMaintenanceActions",
            true,
          ),
        ),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type PendingMaintenanceActionsMessage =
  typeof PendingMaintenanceActionsMessage.Type;

export const CreateDBClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBCluster: Schema_optionalKey(DBCluster),
    }),
  ),
);

export type CreateDBClusterResult = typeof CreateDBClusterResult.Type;

export const DeleteDBClusterResult = CreateDBClusterResult;

export type DeleteDBClusterResult = typeof DeleteDBClusterResult.Type;

export const DBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      DBClusters: Schema_optionalKey(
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

export const DBClusterParameterGroupDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Parameters: Schema_optionalKey(
          awsXmlList(Schema_Array(Parameter), "Parameter", true),
        ),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DBClusterParameterGroupDetails =
  typeof DBClusterParameterGroupDetails.Type;

export const ModifyDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterParameterGroupName: Schema_String,
      Parameters: awsXmlList(Schema_Array(Parameter), "Parameter", true),
    }),
  );

export type ModifyDBClusterParameterGroupMessage =
  typeof ModifyDBClusterParameterGroupMessage.Type;

export const ResetDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterParameterGroupName: Schema_String,
      ResetAllParameters: Schema_optionalKey(Schema_Boolean),
      Parameters: Schema_optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }),
  );

export type ResetDBClusterParameterGroupMessage =
  typeof ResetDBClusterParameterGroupMessage.Type;

export const EngineDefaults = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBParameterGroupFamily: Schema_optionalKey(Schema_String),
      Marker: Schema_optionalKey(Schema_String),
      Parameters: Schema_optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }).annotate({ identifier: "EngineDefaults" }),
  ),
);

export type EngineDefaults = typeof EngineDefaults.Type;

export const DescribeDBClusterSnapshotAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterSnapshotAttributesResult: Schema_optionalKey(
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

export const DBEngineVersionMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      DBEngineVersions: Schema_optionalKey(
        awsXmlList(Schema_Array(DBEngineVersion), "DBEngineVersion", true),
      ),
    }),
  ),
);

export type DBEngineVersionMessage = typeof DBEngineVersionMessage.Type;

export const ServerlessV2PlatformVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(Schema_String),
        ServerlessV2PlatformVersions: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ServerlessV2PlatformVersionInfo),
            "ServerlessV2PlatformVersionInfo",
            true,
          ),
        ),
      }),
    ),
  );

export type ServerlessV2PlatformVersionsMessage =
  typeof ServerlessV2PlatformVersionsMessage.Type;

export const OrderableDBInstanceOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        OrderableDBInstanceOptions: Schema_optionalKey(
          awsXmlList(
            Schema_Array(OrderableDBInstanceOption),
            "OrderableDBInstanceOption",
            true,
          ),
        ),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type OrderableDBInstanceOptionsMessage =
  typeof OrderableDBInstanceOptionsMessage.Type;

export const DBSubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBSubnetGroupName: Schema_optionalKey(Schema_String),
      DBSubnetGroupDescription: Schema_optionalKey(Schema_String),
      VpcId: Schema_optionalKey(Schema_String),
      SubnetGroupStatus: Schema_optionalKey(Schema_String),
      Subnets: Schema_optionalKey(
        awsXmlList(Schema_Array(Subnet), "Subnet", true),
      ),
      DBSubnetGroupArn: Schema_optionalKey(Schema_String),
      SupportedNetworkTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "DBSubnetGroup" }),
  ),
);

export type DBSubnetGroup = typeof DBSubnetGroup.Type;

export const GlobalCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      GlobalClusterIdentifier: Schema_optionalKey(GlobalClusterIdentifier),
      GlobalClusterResourceId: Schema_optionalKey(Schema_String),
      GlobalClusterArn: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      DatabaseName: Schema_optionalKey(Schema_String),
      StorageEncrypted: Schema_optionalKey(Schema_Boolean),
      DeletionProtection: Schema_optionalKey(Schema_Boolean),
      GlobalClusterMembers: Schema_optionalKey(
        awsXmlList(
          Schema_Array(GlobalClusterMember),
          "GlobalClusterMember",
          true,
        ),
      ),
      FailoverState: Schema_optionalKey(FailoverState),
      TagList: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "GlobalCluster" }),
  ),
);

export type GlobalCluster = typeof GlobalCluster.Type;

export const DescribeEngineDefaultClusterParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        EngineDefaults: Schema_optionalKey(EngineDefaults),
      }),
    ),
  );

export type DescribeEngineDefaultClusterParametersResult =
  typeof DescribeEngineDefaultClusterParametersResult.Type;

export const CreateDBSubnetGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBSubnetGroup: Schema_optionalKey(DBSubnetGroup),
    }),
  ),
);

export type CreateDBSubnetGroupResult = typeof CreateDBSubnetGroupResult.Type;

export const DBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      DBSubnetGroups: Schema_optionalKey(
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
    Schema_Struct({
      DBInstanceIdentifier: Schema_optionalKey(Schema_String),
      DBInstanceClass: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      DBInstanceStatus: Schema_optionalKey(Schema_String),
      Endpoint: Schema_optionalKey(Endpoint),
      InstanceCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PreferredBackupWindow: Schema_optionalKey(Schema_String),
      BackupRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      VpcSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
      AvailabilityZone: Schema_optionalKey(Schema_String),
      DBSubnetGroup: Schema_optionalKey(DBSubnetGroup),
      PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      PendingModifiedValues: Schema_optionalKey(PendingModifiedValues),
      LatestRestorableTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EngineVersion: Schema_optionalKey(Schema_String),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
      StatusInfos: Schema_optionalKey(
        awsXmlList(
          Schema_Array(DBInstanceStatusInfo),
          "DBInstanceStatusInfo",
          true,
        ),
      ),
      DBClusterIdentifier: Schema_optionalKey(Schema_String),
      StorageEncrypted: Schema_optionalKey(Schema_Boolean),
      KmsKeyId: Schema_optionalKey(Schema_String),
      DbiResourceId: Schema_optionalKey(Schema_String),
      CACertificateIdentifier: Schema_optionalKey(Schema_String),
      CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
      PromotionTier: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      DBInstanceArn: Schema_optionalKey(Schema_String),
      EnabledCloudwatchLogsExports: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      CertificateDetails: Schema_optionalKey(CertificateDetails),
      PerformanceInsightsEnabled: Schema_optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBInstance" }),
  ),
);

export type DBInstance = typeof DBInstance.Type;

export const CreateGlobalClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      GlobalCluster: Schema_optionalKey(GlobalCluster),
    }),
  ),
);

export type CreateGlobalClusterResult = typeof CreateGlobalClusterResult.Type;

export const DeleteGlobalClusterResult = CreateGlobalClusterResult;

export type DeleteGlobalClusterResult = typeof DeleteGlobalClusterResult.Type;

export const GlobalClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      GlobalClusters: Schema_optionalKey(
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

export const CreateDBInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBInstance: Schema_optionalKey(DBInstance),
    }),
  ),
);

export type CreateDBInstanceResult = typeof CreateDBInstanceResult.Type;

export const DeleteDBInstanceResult = CreateDBInstanceResult;

export type DeleteDBInstanceResult = typeof DeleteDBInstanceResult.Type;

export const DBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      DBInstances: Schema_optionalKey(
        awsXmlList(Schema_Array(DBInstance), "DBInstance", true),
      ),
    }),
  ),
);

export type DBInstanceMessage = typeof DBInstanceMessage.Type;

export const ModifyDBInstanceResult = CreateDBInstanceResult;

export type ModifyDBInstanceResult = typeof ModifyDBInstanceResult.Type;

export const RebootDBInstanceResult = CreateDBInstanceResult;

export type RebootDBInstanceResult = typeof RebootDBInstanceResult.Type;
