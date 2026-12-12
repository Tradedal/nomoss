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

export const AddRoleToDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBClusterIdentifier: Schema_String,
    RoleArn: Schema_String,
    FeatureName: Schema_optionalKey(Schema_String),
  }),
);

export type AddRoleToDBClusterMessage = typeof AddRoleToDBClusterMessage.Type;

export const DBClusterNotFoundFault = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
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

export const AddSourceIdentifierToSubscriptionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionName: Schema_String,
      SourceIdentifier: Schema_String,
    }),
  );

export type AddSourceIdentifierToSubscriptionMessage =
  typeof AddSourceIdentifierToSubscriptionMessage.Type;

export const SourceNotFoundFault = DBClusterNotFoundFault;

export type SourceNotFoundFault = typeof SourceNotFoundFault.Type;

export const SubscriptionNotFoundFault = DBClusterNotFoundFault;

export type SubscriptionNotFoundFault = typeof SubscriptionNotFoundFault.Type;

export const DBInstanceNotFoundFault = DBClusterNotFoundFault;

export type DBInstanceNotFoundFault = typeof DBInstanceNotFoundFault.Type;

export const DBSnapshotNotFoundFault = DBClusterNotFoundFault;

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

export const ResourceNotFoundFault = DBClusterNotFoundFault;

export type ResourceNotFoundFault = typeof ResourceNotFoundFault.Type;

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

export const DBClusterAlreadyExistsFault = DBClusterNotFoundFault;

export type DBClusterAlreadyExistsFault =
  typeof DBClusterAlreadyExistsFault.Type;

export const DBClusterParameterGroupNotFoundFault = DBClusterNotFoundFault;

export type DBClusterParameterGroupNotFoundFault =
  typeof DBClusterParameterGroupNotFoundFault.Type;

export const DBClusterQuotaExceededFault = DBClusterNotFoundFault;

export type DBClusterQuotaExceededFault =
  typeof DBClusterQuotaExceededFault.Type;

export const DBSubnetGroupDoesNotCoverEnoughAZs = DBClusterNotFoundFault;

export type DBSubnetGroupDoesNotCoverEnoughAZs =
  typeof DBSubnetGroupDoesNotCoverEnoughAZs.Type;

export const DBSubnetGroupNotFoundFault = DBClusterNotFoundFault;

export type DBSubnetGroupNotFoundFault = typeof DBSubnetGroupNotFoundFault.Type;

export const GlobalClusterNotFoundFault = DBClusterNotFoundFault;

export type GlobalClusterNotFoundFault = typeof GlobalClusterNotFoundFault.Type;

export const InsufficientStorageClusterCapacityFault = DBClusterNotFoundFault;

export type InsufficientStorageClusterCapacityFault =
  typeof InsufficientStorageClusterCapacityFault.Type;

export const InvalidDBInstanceStateFault = DBClusterNotFoundFault;

export type InvalidDBInstanceStateFault =
  typeof InvalidDBInstanceStateFault.Type;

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

export const NetworkTypeNotSupportedFault = DBClusterNotFoundFault;

export type NetworkTypeNotSupportedFault =
  typeof NetworkTypeNotSupportedFault.Type;

export const StorageQuotaExceededFault = DBClusterNotFoundFault;

export type StorageQuotaExceededFault = typeof StorageQuotaExceededFault.Type;

export const CreateDBClusterEndpointOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterEndpointIdentifier: Schema_optionalKey(Schema_String),
        DBClusterIdentifier: Schema_optionalKey(Schema_String),
        DBClusterEndpointResourceIdentifier: Schema_optionalKey(Schema_String),
        Endpoint: Schema_optionalKey(Schema_String),
        Status: Schema_optionalKey(Schema_String),
        EndpointType: Schema_optionalKey(Schema_String),
        CustomEndpointType: Schema_optionalKey(Schema_String),
        StaticMembers: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        ExcludedMembers: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        DBClusterEndpointArn: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type CreateDBClusterEndpointOutput =
  typeof CreateDBClusterEndpointOutput.Type;

export const DBClusterEndpointAlreadyExistsFault = DBClusterNotFoundFault;

export type DBClusterEndpointAlreadyExistsFault =
  typeof DBClusterEndpointAlreadyExistsFault.Type;

export const DBClusterEndpointQuotaExceededFault = DBClusterNotFoundFault;

export type DBClusterEndpointQuotaExceededFault =
  typeof DBClusterEndpointQuotaExceededFault.Type;

export const AuthorizationNotFoundFault = DBClusterNotFoundFault;

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFault.Type;

export const DBInstanceAlreadyExistsFault = DBClusterNotFoundFault;

export type DBInstanceAlreadyExistsFault =
  typeof DBInstanceAlreadyExistsFault.Type;

export const DBSecurityGroupNotFoundFault = DBClusterNotFoundFault;

export type DBSecurityGroupNotFoundFault =
  typeof DBSecurityGroupNotFoundFault.Type;

export const DomainNotFoundFault = DBClusterNotFoundFault;

export type DomainNotFoundFault = typeof DomainNotFoundFault.Type;

export const InstanceQuotaExceededFault = DBClusterNotFoundFault;

export type InstanceQuotaExceededFault = typeof InstanceQuotaExceededFault.Type;

export const InsufficientDBInstanceCapacityFault = DBClusterNotFoundFault;

export type InsufficientDBInstanceCapacityFault =
  typeof InsufficientDBInstanceCapacityFault.Type;

export const OptionGroupNotFoundFault = DBClusterNotFoundFault;

export type OptionGroupNotFoundFault = typeof OptionGroupNotFoundFault.Type;

export const ProvisionedIopsNotAvailableInAZFault = DBClusterNotFoundFault;

export type ProvisionedIopsNotAvailableInAZFault =
  typeof ProvisionedIopsNotAvailableInAZFault.Type;

export const StorageTypeNotSupportedFault = DBClusterNotFoundFault;

export type StorageTypeNotSupportedFault =
  typeof StorageTypeNotSupportedFault.Type;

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

export const DeleteDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBClusterIdentifier: Schema_String,
    SkipFinalSnapshot: Schema_optionalKey(Schema_Boolean),
    FinalDBSnapshotIdentifier: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteDBClusterMessage = typeof DeleteDBClusterMessage.Type;

export const DeleteDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBClusterEndpointIdentifier: Schema_String,
    }),
);

export type DeleteDBClusterEndpointMessage =
  typeof DeleteDBClusterEndpointMessage.Type;

export const DeleteDBClusterEndpointOutput = CreateDBClusterEndpointOutput;

export type DeleteDBClusterEndpointOutput =
  typeof DeleteDBClusterEndpointOutput.Type;

export const DBClusterEndpointNotFoundFault = DBClusterNotFoundFault;

export type DBClusterEndpointNotFoundFault =
  typeof DBClusterEndpointNotFoundFault.Type;

export const InvalidDBClusterEndpointStateFault = DBClusterNotFoundFault;

export type InvalidDBClusterEndpointStateFault =
  typeof InvalidDBClusterEndpointStateFault.Type;

export const DeleteDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterParameterGroupName: Schema_String,
    }),
  );

export type DeleteDBClusterParameterGroupMessage =
  typeof DeleteDBClusterParameterGroupMessage.Type;

export const InvalidDBParameterGroupStateFault = DBClusterNotFoundFault;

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
    SkipFinalSnapshot: Schema_optionalKey(Schema_Boolean),
    FinalDBSnapshotIdentifier: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteDBInstanceMessage = typeof DeleteDBInstanceMessage.Type;

export const DBSnapshotAlreadyExistsFault = DBClusterNotFoundFault;

export type DBSnapshotAlreadyExistsFault =
  typeof DBSnapshotAlreadyExistsFault.Type;

export const DeleteDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBParameterGroupName: Schema_String,
    }),
);

export type DeleteDBParameterGroupMessage =
  typeof DeleteDBParameterGroupMessage.Type;

export const DeleteDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBSubnetGroupName: Schema_String,
  }),
);

export type DeleteDBSubnetGroupMessage = typeof DeleteDBSubnetGroupMessage.Type;

export const InvalidDBSubnetStateFault = DBClusterNotFoundFault;

export type InvalidDBSubnetStateFault = typeof InvalidDBSubnetStateFault.Type;

export const DeleteEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: Schema_String,
    }),
);

export type DeleteEventSubscriptionMessage =
  typeof DeleteEventSubscriptionMessage.Type;

export const InvalidEventSubscriptionStateFault = DBClusterNotFoundFault;

export type InvalidEventSubscriptionStateFault =
  typeof InvalidEventSubscriptionStateFault.Type;

export const DescribeDBClusterSnapshotAttributesMessage =
  DeleteDBClusterSnapshotMessage;

export type DescribeDBClusterSnapshotAttributesMessage =
  typeof DescribeDBClusterSnapshotAttributesMessage.Type;

export const DescribeValidDBInstanceModificationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBInstanceIdentifier: Schema_String,
    }),
  );

export type DescribeValidDBInstanceModificationsMessage =
  typeof DescribeValidDBInstanceModificationsMessage.Type;

export const FailoverDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBClusterIdentifier: Schema_optionalKey(Schema_String),
      TargetDBInstanceIdentifier: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type FailoverDBClusterMessage = typeof FailoverDBClusterMessage.Type;

export const InvalidDBSecurityGroupStateFault = DBClusterNotFoundFault;

export type InvalidDBSecurityGroupStateFault =
  typeof InvalidDBSecurityGroupStateFault.Type;

export const ModifyDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBClusterEndpointIdentifier: Schema_String,
      EndpointType: Schema_optionalKey(Schema_String),
      StaticMembers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ExcludedMembers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }),
);

export type ModifyDBClusterEndpointMessage =
  typeof ModifyDBClusterEndpointMessage.Type;

export const ModifyDBClusterEndpointOutput = CreateDBClusterEndpointOutput;

export type ModifyDBClusterEndpointOutput =
  typeof ModifyDBClusterEndpointOutput.Type;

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

export const SharedSnapshotQuotaExceededFault = DBClusterNotFoundFault;

export type SharedSnapshotQuotaExceededFault =
  typeof SharedSnapshotQuotaExceededFault.Type;

export const CertificateNotFoundFault = DBClusterNotFoundFault;

export type CertificateNotFoundFault = typeof CertificateNotFoundFault.Type;

export const DBUpgradeDependencyFailureFault = DBClusterNotFoundFault;

export type DBUpgradeDependencyFailureFault =
  typeof DBUpgradeDependencyFailureFault.Type;

export const DBParameterGroupNameMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        DBParameterGroupName: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DBParameterGroupNameMessage =
  typeof DBParameterGroupNameMessage.Type;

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

export const SubnetAlreadyInUse = DBClusterNotFoundFault;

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

export const PromoteReadReplicaDBClusterMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterIdentifier: Schema_String,
    }),
  );

export type PromoteReadReplicaDBClusterMessage =
  typeof PromoteReadReplicaDBClusterMessage.Type;

export const RebootDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBInstanceIdentifier: Schema_String,
    ForceFailover: Schema_optionalKey(Schema_Boolean),
  }),
);

export type RebootDBInstanceMessage = typeof RebootDBInstanceMessage.Type;

export const RemoveRoleFromDBClusterMessage = AddRoleToDBClusterMessage;

export type RemoveRoleFromDBClusterMessage =
  typeof RemoveRoleFromDBClusterMessage.Type;

export const DBClusterRoleNotFoundFault = DBClusterNotFoundFault;

export type DBClusterRoleNotFoundFault = typeof DBClusterRoleNotFoundFault.Type;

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

export const InsufficientDBClusterCapacityFault = DBClusterNotFoundFault;

export type InsufficientDBClusterCapacityFault =
  typeof InsufficientDBClusterCapacityFault.Type;

export const InvalidDBSnapshotStateFault = DBClusterNotFoundFault;

export type InvalidDBSnapshotStateFault =
  typeof InvalidDBSnapshotStateFault.Type;

export const InvalidRestoreFault = DBClusterNotFoundFault;

export type InvalidRestoreFault = typeof InvalidRestoreFault.Type;

export const StartDBClusterMessage = PromoteReadReplicaDBClusterMessage;

export type StartDBClusterMessage = typeof StartDBClusterMessage.Type;

export const StopDBClusterMessage = PromoteReadReplicaDBClusterMessage;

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
      AllocatedStorage: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Status: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      VpcId: Schema_optionalKey(Schema_String),
      ClusterCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterUsername: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      LicenseModel: Schema_optionalKey(Schema_String),
      SnapshotType: Schema_optionalKey(Schema_String),
      PercentProgress: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      StorageEncrypted: Schema_optionalKey(Schema_Boolean),
      KmsKeyId: Schema_optionalKey(Schema_String),
      DBClusterSnapshotArn: Schema_optionalKey(Schema_String),
      SourceDBClusterSnapshotArn: Schema_optionalKey(Schema_String),
      IAMDatabaseAuthenticationEnabled: Schema_optionalKey(Schema_Boolean),
      StorageType: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterSnapshot" }),
  ),
);

export type DBClusterSnapshot = typeof DBClusterSnapshot.Type;

export const DBParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBParameterGroupName: Schema_optionalKey(Schema_String),
      DBParameterGroupFamily: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      DBParameterGroupArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBParameterGroup" }),
  ),
);

export type DBParameterGroup = typeof DBParameterGroup.Type;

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

export const GlobalClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "GlobalClusterIdentifier" }),
  ),
);

export type GlobalClusterIdentifier = typeof GlobalClusterIdentifier.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Values: awsXmlList(Schema_Array(Schema_String), "Value", true),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const DBClusterEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBClusterEndpointIdentifier: Schema_optionalKey(Schema_String),
      DBClusterIdentifier: Schema_optionalKey(Schema_String),
      DBClusterEndpointResourceIdentifier: Schema_optionalKey(Schema_String),
      Endpoint: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      EndpointType: Schema_optionalKey(Schema_String),
      CustomEndpointType: Schema_optionalKey(Schema_String),
      StaticMembers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ExcludedMembers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterEndpointArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterEndpoint" }),
  ),
);

export type DBClusterEndpoint = typeof DBClusterEndpoint.Type;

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

export const DBClusterOptionGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBClusterOptionGroupName: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterOptionGroupStatus" }),
  ),
);

export type DBClusterOptionGroupStatus = typeof DBClusterOptionGroupStatus.Type;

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
      FeatureName: Schema_optionalKey(Schema_String),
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

export const DBSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBSecurityGroupName: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBSecurityGroupMembership" }),
  ),
);

export type DBSecurityGroupMembership = typeof DBSecurityGroupMembership.Type;

export const DBParameterGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBParameterGroupName: Schema_optionalKey(Schema_String),
      ParameterApplyStatus: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBParameterGroupStatus" }),
  ),
);

export type DBParameterGroupStatus = typeof DBParameterGroupStatus.Type;

export const OptionGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      OptionGroupName: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "OptionGroupMembership" }),
  ),
);

export type OptionGroupMembership = typeof OptionGroupMembership.Type;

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

export const DomainMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Domain: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      FQDN: Schema_optionalKey(Schema_String),
      IAMRoleName: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DomainMembership" }),
  ),
);

export type DomainMembership = typeof DomainMembership.Type;

export const GlobalClusterMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBClusterArn: Schema_optionalKey(Schema_String),
      Readers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      IsWriter: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "GlobalClusterMember" }),
  ),
);

export type GlobalClusterMember = typeof GlobalClusterMember.Type;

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

export const CharacterSet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CharacterSetName: Schema_optionalKey(Schema_String),
      CharacterSetDescription: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CharacterSet" }),
  ),
);

export type CharacterSet = typeof CharacterSet.Type;

export const UpgradeTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      AutoUpgrade: Schema_optionalKey(Schema_Boolean),
      IsMajorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      SupportsGlobalDatabases: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "UpgradeTarget" }),
  ),
);

export type UpgradeTarget = typeof UpgradeTarget.Type;

export const Timezone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TimezoneName: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Timezone" }),
  ),
);

export type Timezone = typeof Timezone.Type;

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

export const FailoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("pending"),
    Schema_Literal("failing-over"),
    Schema_Literal("cancelling"),
  ]).annotate({ identifier: "FailoverStatus" }),
);

export type FailoverStatus = typeof FailoverStatus.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      From: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      To: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Step: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Range" }),
  ),
);

export type Range = typeof Range.Type;

export const DoubleRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      From: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      To: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DoubleRange" }),
  ),
);

export type DoubleRange = typeof DoubleRange.Type;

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

export const CopyDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceDBParameterGroupIdentifier: Schema_String,
      TargetDBParameterGroupIdentifier: Schema_String,
      TargetDBParameterGroupDescription: Schema_String,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CopyDBParameterGroupMessage =
  typeof CopyDBParameterGroupMessage.Type;

export const CreateDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBClusterIdentifier: Schema_String,
      DBClusterEndpointIdentifier: Schema_String,
      EndpointType: Schema_String,
      StaticMembers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ExcludedMembers: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateDBClusterEndpointMessage =
  typeof CreateDBClusterEndpointMessage.Type;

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
    DBName: Schema_optionalKey(Schema_String),
    DBInstanceIdentifier: Schema_String,
    AllocatedStorage: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    DBInstanceClass: Schema_String,
    Engine: Schema_String,
    MasterUsername: Schema_optionalKey(Schema_String),
    MasterUserPassword: Schema_optionalKey(Schema_String),
    DBSecurityGroups: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "DBSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    AvailabilityZone: Schema_optionalKey(Schema_String),
    DBSubnetGroupName: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    DBParameterGroupName: Schema_optionalKey(Schema_String),
    BackupRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    PreferredBackupWindow: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    MultiAZ: Schema_optionalKey(Schema_Boolean),
    EngineVersion: Schema_optionalKey(Schema_String),
    AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    LicenseModel: Schema_optionalKey(Schema_String),
    Iops: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    OptionGroupName: Schema_optionalKey(Schema_String),
    CharacterSetName: Schema_optionalKey(Schema_String),
    PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    DBClusterIdentifier: Schema_String,
    StorageType: Schema_optionalKey(Schema_String),
    TdeCredentialArn: Schema_optionalKey(Schema_String),
    TdeCredentialPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    StorageEncrypted: Schema_optionalKey(Schema_Boolean),
    KmsKeyId: Schema_optionalKey(Schema_String),
    Domain: Schema_optionalKey(Schema_String),
    CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    MonitoringInterval: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    MonitoringRoleArn: Schema_optionalKey(Schema_String),
    DomainIAMRoleName: Schema_optionalKey(Schema_String),
    PromotionTier: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    Timezone: Schema_optionalKey(Schema_String),
    EnableIAMDatabaseAuthentication: Schema_optionalKey(Schema_Boolean),
    EnablePerformanceInsights: Schema_optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: Schema_optionalKey(Schema_String),
    EnableCloudwatchLogsExports: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateDBInstanceMessage = typeof CreateDBInstanceMessage.Type;

export const CreateDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBParameterGroupName: Schema_String,
      DBParameterGroupFamily: Schema_String,
      Description: Schema_String,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateDBParameterGroupMessage =
  typeof CreateDBParameterGroupMessage.Type;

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

export const CopyDBParameterGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DBParameterGroup: Schema_optionalKey(DBParameterGroup),
    }),
  ),
);

export type CopyDBParameterGroupResult = typeof CopyDBParameterGroupResult.Type;

export const CreateDBParameterGroupResult = CopyDBParameterGroupResult;

export type CreateDBParameterGroupResult =
  typeof CreateDBParameterGroupResult.Type;

export const DBParameterGroupsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      DBParameterGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(DBParameterGroup), "DBParameterGroup", true),
      ),
    }),
  ),
);

export type DBParameterGroupsMessage = typeof DBParameterGroupsMessage.Type;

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
      DatabaseName: Schema_optionalKey(Schema_String),
      OptionGroupName: Schema_optionalKey(Schema_String),
      VpcSecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      KmsKeyId: Schema_optionalKey(Schema_String),
      EnableIAMDatabaseAuthentication: Schema_optionalKey(Schema_Boolean),
      EnableCloudwatchLogsExports: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterParameterGroupName: Schema_optionalKey(Schema_String),
      DeletionProtection: Schema_optionalKey(Schema_Boolean),
      CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
      ServerlessV2ScalingConfiguration: Schema_optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      StorageType: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(Schema_String),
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
      OptionGroupName: Schema_optionalKey(Schema_String),
      VpcSecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      KmsKeyId: Schema_optionalKey(Schema_String),
      EnableIAMDatabaseAuthentication: Schema_optionalKey(Schema_Boolean),
      EnableCloudwatchLogsExports: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterParameterGroupName: Schema_optionalKey(Schema_String),
      DeletionProtection: Schema_optionalKey(Schema_Boolean),
      ServerlessV2ScalingConfiguration: Schema_optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      StorageType: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(Schema_String),
    }),
  );

export type RestoreDBClusterToPointInTimeMessage =
  typeof RestoreDBClusterToPointInTimeMessage.Type;

export const CreateDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZones: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
    ),
    BackupRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    CharacterSetName: Schema_optionalKey(Schema_String),
    CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    DatabaseName: Schema_optionalKey(Schema_String),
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
    OptionGroupName: Schema_optionalKey(Schema_String),
    PreferredBackupWindow: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    ReplicationSourceIdentifier: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    StorageEncrypted: Schema_optionalKey(Schema_Boolean),
    KmsKeyId: Schema_optionalKey(Schema_String),
    PreSignedUrl: Schema_optionalKey(Schema_String),
    EnableIAMDatabaseAuthentication: Schema_optionalKey(Schema_Boolean),
    EnableCloudwatchLogsExports: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
    ServerlessV2ScalingConfiguration: Schema_optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    GlobalClusterIdentifier: Schema_optionalKey(GlobalClusterIdentifier),
    StorageType: Schema_optionalKey(Schema_String),
    NetworkType: Schema_optionalKey(Schema_String),
  }),
);

export type CreateDBClusterMessage = typeof CreateDBClusterMessage.Type;

export const CreateGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    SourceDBClusterIdentifier: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
    DatabaseName: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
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

export const DescribeGlobalClustersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        GlobalClusterIdentifier: Schema_optionalKey(GlobalClusterIdentifier),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeGlobalClustersMessage =
  typeof DescribeGlobalClustersMessage.Type;

export const FailoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: Schema_String,
      AllowDataLoss: Schema_optionalKey(Schema_Boolean),
      Switchover: Schema_optionalKey(Schema_Boolean),
    }),
);

export type FailoverGlobalClusterMessage =
  typeof FailoverGlobalClusterMessage.Type;

export const ModifyGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    NewGlobalClusterIdentifier: Schema_optionalKey(GlobalClusterIdentifier),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
    EngineVersion: Schema_optionalKey(Schema_String),
    AllowMajorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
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

export const SwitchoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: Schema_String,
    }),
);

export type SwitchoverGlobalClusterMessage =
  typeof SwitchoverGlobalClusterMessage.Type;

export const DescribeDBClusterEndpointsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DBClusterIdentifier: Schema_optionalKey(Schema_String),
        DBClusterEndpointIdentifier: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBClusterEndpointsMessage =
  typeof DescribeDBClusterEndpointsMessage.Type;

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

export const DescribeDBParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DBParameterGroupName: Schema_optionalKey(Schema_String),
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(Filter), "Filter", true),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeDBParameterGroupsMessage =
  typeof DescribeDBParameterGroupsMessage.Type;

export const DescribeDBParametersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBParameterGroupName: Schema_String,
      Source: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(Filter), "Filter", true),
      ),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeDBParametersMessage =
  typeof DescribeDBParametersMessage.Type;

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

export const DescribeEngineDefaultParametersMessage =
  DescribeEngineDefaultClusterParametersMessage;

export type DescribeEngineDefaultParametersMessage =
  typeof DescribeEngineDefaultParametersMessage.Type;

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

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: Schema_String,
    Filters: Schema_optionalKey(
      awsXmlList(Schema_Array(Filter), "Filter", true),
    ),
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

export const DBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      DBClusterEndpoints: Schema_optionalKey(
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
    OptionGroupName: Schema_optionalKey(Schema_String),
    PreferredBackupWindow: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    EnableIAMDatabaseAuthentication: Schema_optionalKey(Schema_Boolean),
    CloudwatchLogsExportConfiguration: Schema_optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    EngineVersion: Schema_optionalKey(Schema_String),
    AllowMajorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    DBInstanceParameterGroupName: Schema_optionalKey(Schema_String),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
    CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    ServerlessV2ScalingConfiguration: Schema_optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    StorageType: Schema_optionalKey(Schema_String),
    NetworkType: Schema_optionalKey(Schema_String),
  }),
);

export type ModifyDBClusterMessage = typeof ModifyDBClusterMessage.Type;

export const ModifyDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBInstanceIdentifier: Schema_String,
    AllocatedStorage: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    DBInstanceClass: Schema_optionalKey(Schema_String),
    DBSubnetGroupName: Schema_optionalKey(Schema_String),
    DBSecurityGroups: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "DBSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "VpcSecurityGroupId", true),
    ),
    ApplyImmediately: Schema_optionalKey(Schema_Boolean),
    MasterUserPassword: Schema_optionalKey(Schema_String),
    DBParameterGroupName: Schema_optionalKey(Schema_String),
    BackupRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    PreferredBackupWindow: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    MultiAZ: Schema_optionalKey(Schema_Boolean),
    EngineVersion: Schema_optionalKey(Schema_String),
    AllowMajorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    LicenseModel: Schema_optionalKey(Schema_String),
    Iops: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    OptionGroupName: Schema_optionalKey(Schema_String),
    NewDBInstanceIdentifier: Schema_optionalKey(Schema_String),
    StorageType: Schema_optionalKey(Schema_String),
    TdeCredentialArn: Schema_optionalKey(Schema_String),
    TdeCredentialPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    CACertificateIdentifier: Schema_optionalKey(Schema_String),
    Domain: Schema_optionalKey(Schema_String),
    CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
    MonitoringInterval: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    DBPortNumber: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
    MonitoringRoleArn: Schema_optionalKey(Schema_String),
    DomainIAMRoleName: Schema_optionalKey(Schema_String),
    PromotionTier: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    EnableIAMDatabaseAuthentication: Schema_optionalKey(Schema_Boolean),
    EnablePerformanceInsights: Schema_optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: Schema_optionalKey(Schema_String),
    CloudwatchLogsExportConfiguration: Schema_optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    DeletionProtection: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ModifyDBInstanceMessage = typeof ModifyDBInstanceMessage.Type;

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
      DefaultCharacterSet: Schema_optionalKey(CharacterSet),
      SupportedCharacterSets: Schema_optionalKey(
        awsXmlList(Schema_Array(CharacterSet), "CharacterSet", true),
      ),
      ValidUpgradeTarget: Schema_optionalKey(
        awsXmlList(Schema_Array(UpgradeTarget), "UpgradeTarget", true),
      ),
      SupportedTimezones: Schema_optionalKey(
        awsXmlList(Schema_Array(Timezone), "Timezone", true),
      ),
      ExportableLogTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportsLogExportsToCloudwatchLogs: Schema_optionalKey(Schema_Boolean),
      SupportsReadReplica: Schema_optionalKey(Schema_Boolean),
      SupportsGlobalDatabases: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DBEngineVersion" }),
  ),
);

export type DBEngineVersion = typeof DBEngineVersion.Type;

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
      MultiAZCapable: Schema_optionalKey(Schema_Boolean),
      ReadReplicaCapable: Schema_optionalKey(Schema_Boolean),
      Vpc: Schema_optionalKey(Schema_Boolean),
      SupportsStorageEncryption: Schema_optionalKey(Schema_Boolean),
      StorageType: Schema_optionalKey(Schema_String),
      SupportsIops: Schema_optionalKey(Schema_Boolean),
      SupportsEnhancedMonitoring: Schema_optionalKey(Schema_Boolean),
      SupportsIAMDatabaseAuthentication: Schema_optionalKey(Schema_Boolean),
      SupportsPerformanceInsights: Schema_optionalKey(Schema_Boolean),
      MinStorageSize: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MaxStorageSize: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MinIopsPerDbInstance: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MaxIopsPerDbInstance: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MinIopsPerGib: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MaxIopsPerGib: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SupportsGlobalDatabases: Schema_optionalKey(Schema_Boolean),
      SupportedNetworkTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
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

export const ClusterPendingModifiedValues = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        PendingCloudwatchLogsExports: Schema_optionalKey(
          PendingCloudwatchLogsExports,
        ),
        DBClusterIdentifier: Schema_optionalKey(Schema_String),
        IAMDatabaseAuthenticationEnabled: Schema_optionalKey(Schema_Boolean),
        EngineVersion: Schema_optionalKey(Schema_String),
        BackupRetentionPeriod: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        StorageType: Schema_optionalKey(Schema_String),
        AllocatedStorage: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        Iops: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        NetworkType: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "ClusterPendingModifiedValues" }),
    ),
);

export type ClusterPendingModifiedValues =
  typeof ClusterPendingModifiedValues.Type;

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

export const ValidStorageOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      StorageType: Schema_optionalKey(Schema_String),
      StorageSize: Schema_optionalKey(
        awsXmlList(Schema_Array(Range), "Range", true),
      ),
      ProvisionedIops: Schema_optionalKey(
        awsXmlList(Schema_Array(Range), "Range", true),
      ),
      IopsToStorageRatio: Schema_optionalKey(
        awsXmlList(Schema_Array(DoubleRange), "DoubleRange", true),
      ),
    }).annotate({ identifier: "ValidStorageOptions" }),
  ),
);

export type ValidStorageOptions = typeof ValidStorageOptions.Type;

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

export const DBParameterGroupDetails = DBClusterParameterGroupDetails;

export type DBParameterGroupDetails = typeof DBParameterGroupDetails.Type;

export const ModifyDBClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DBClusterParameterGroupName: Schema_String,
      Parameters: awsXmlList(Schema_Array(Parameter), "Parameter", true),
    }),
  );

export type ModifyDBClusterParameterGroupMessage =
  typeof ModifyDBClusterParameterGroupMessage.Type;

export const ModifyDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBParameterGroupName: Schema_String,
      Parameters: awsXmlList(Schema_Array(Parameter), "Parameter", true),
    }),
);

export type ModifyDBParameterGroupMessage =
  typeof ModifyDBParameterGroupMessage.Type;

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

export const ResetDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DBParameterGroupName: Schema_String,
      ResetAllParameters: Schema_optionalKey(Schema_Boolean),
      Parameters: Schema_optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }),
);

export type ResetDBParameterGroupMessage =
  typeof ResetDBParameterGroupMessage.Type;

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

export const DBCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AllocatedStorage: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      BackupRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      CharacterSetName: Schema_optionalKey(Schema_String),
      DatabaseName: Schema_optionalKey(Schema_String),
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
      DBClusterOptionGroupMemberships: Schema_optionalKey(
        awsXmlList(
          Schema_Array(DBClusterOptionGroupStatus),
          "DBClusterOptionGroup",
          true,
        ),
      ),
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
      IAMDatabaseAuthenticationEnabled: Schema_optionalKey(Schema_Boolean),
      CloneGroupId: Schema_optionalKey(Schema_String),
      ClusterCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
      EnabledCloudwatchLogsExports: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      PendingModifiedValues: Schema_optionalKey(ClusterPendingModifiedValues),
      DeletionProtection: Schema_optionalKey(Schema_Boolean),
      CrossAccountClone: Schema_optionalKey(Schema_Boolean),
      AutomaticRestartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServerlessV2ScalingConfiguration: Schema_optionalKey(
        ServerlessV2ScalingConfigurationInfo,
      ),
      GlobalClusterIdentifier: Schema_optionalKey(GlobalClusterIdentifier),
      IOOptimizedNextAllowedModificationTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      StorageType: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBCluster" }),
  ),
);

export type DBCluster = typeof DBCluster.Type;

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

export const ValidDBInstanceModificationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Storage: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ValidStorageOptions),
            "ValidStorageOptions",
            true,
          ),
        ),
      }).annotate({ identifier: "ValidDBInstanceModificationsMessage" }),
    ),
  );

export type ValidDBInstanceModificationsMessage =
  typeof ValidDBInstanceModificationsMessage.Type;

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

export const DescribeEngineDefaultParametersResult =
  DescribeEngineDefaultClusterParametersResult;

export type DescribeEngineDefaultParametersResult =
  typeof DescribeEngineDefaultParametersResult.Type;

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
      MasterUsername: Schema_optionalKey(Schema_String),
      DBName: Schema_optionalKey(Schema_String),
      Endpoint: Schema_optionalKey(Endpoint),
      AllocatedStorage: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      InstanceCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PreferredBackupWindow: Schema_optionalKey(Schema_String),
      BackupRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DBSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(DBSecurityGroupMembership),
          "DBSecurityGroup",
          true,
        ),
      ),
      VpcSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroupMembership",
          true,
        ),
      ),
      DBParameterGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(DBParameterGroupStatus),
          "DBParameterGroup",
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
      MultiAZ: Schema_optionalKey(Schema_Boolean),
      EngineVersion: Schema_optionalKey(Schema_String),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      ReadReplicaSourceDBInstanceIdentifier: Schema_optionalKey(Schema_String),
      ReadReplicaDBInstanceIdentifiers: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String),
          "ReadReplicaDBInstanceIdentifier",
          true,
        ),
      ),
      ReadReplicaDBClusterIdentifiers: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String),
          "ReadReplicaDBClusterIdentifier",
          true,
        ),
      ),
      LicenseModel: Schema_optionalKey(Schema_String),
      Iops: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupMemberships: Schema_optionalKey(
        awsXmlList(
          Schema_Array(OptionGroupMembership),
          "OptionGroupMembership",
          true,
        ),
      ),
      CharacterSetName: Schema_optionalKey(Schema_String),
      SecondaryAvailabilityZone: Schema_optionalKey(Schema_String),
      PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
      StatusInfos: Schema_optionalKey(
        awsXmlList(
          Schema_Array(DBInstanceStatusInfo),
          "DBInstanceStatusInfo",
          true,
        ),
      ),
      StorageType: Schema_optionalKey(Schema_String),
      TdeCredentialArn: Schema_optionalKey(Schema_String),
      DbInstancePort: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DBClusterIdentifier: Schema_optionalKey(Schema_String),
      StorageEncrypted: Schema_optionalKey(Schema_Boolean),
      KmsKeyId: Schema_optionalKey(Schema_String),
      DbiResourceId: Schema_optionalKey(Schema_String),
      CACertificateIdentifier: Schema_optionalKey(Schema_String),
      DomainMemberships: Schema_optionalKey(
        awsXmlList(Schema_Array(DomainMembership), "DomainMembership", true),
      ),
      CopyTagsToSnapshot: Schema_optionalKey(Schema_Boolean),
      MonitoringInterval: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EnhancedMonitoringResourceArn: Schema_optionalKey(Schema_String),
      MonitoringRoleArn: Schema_optionalKey(Schema_String),
      PromotionTier: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      DBInstanceArn: Schema_optionalKey(Schema_String),
      Timezone: Schema_optionalKey(Schema_String),
      IAMDatabaseAuthenticationEnabled: Schema_optionalKey(Schema_Boolean),
      PerformanceInsightsEnabled: Schema_optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: Schema_optionalKey(Schema_String),
      EnabledCloudwatchLogsExports: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DeletionProtection: Schema_optionalKey(Schema_Boolean),
      NetworkType: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DBInstance" }),
  ),
);

export type DBInstance = typeof DBInstance.Type;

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

export const PromoteReadReplicaDBClusterResult = CreateDBClusterResult;

export type PromoteReadReplicaDBClusterResult =
  typeof PromoteReadReplicaDBClusterResult.Type;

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

export const DescribeValidDBInstanceModificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ValidDBInstanceModificationsMessage: Schema_optionalKey(
          ValidDBInstanceModificationsMessage,
        ),
      }),
    ),
  );

export type DescribeValidDBInstanceModificationsResult =
  typeof DescribeValidDBInstanceModificationsResult.Type;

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
