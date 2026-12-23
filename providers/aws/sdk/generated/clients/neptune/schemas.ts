// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints,
  isMinLength,
  isPattern,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u")),
);

export const AddRoleToDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBClusterIdentifier: Schema_String,
    RoleArn: Schema_String,
    FeatureName: optionalKey(Schema_String),
  }),
);

export type AddRoleToDBClusterMessage = typeof AddRoleToDBClusterMessage.Type;

export const DBClusterNotFoundFault = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      message: optionalKey(Schema_String),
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
    Struct({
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
    Struct({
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
  Struct({
    DBClusterIdentifier: Schema_String,
    SkipFinalSnapshot: optionalKey(Schema_Boolean),
    FinalDBSnapshotIdentifier: optionalKey(Schema_String),
  }),
);

export type DeleteDBClusterMessage = typeof DeleteDBClusterMessage.Type;

export const DeleteDBClusterEndpointMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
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
  }),
);

export type DeleteDBInstanceMessage = typeof DeleteDBInstanceMessage.Type;

export const DBSnapshotAlreadyExistsFault = DBClusterNotFoundFault;

export type DBSnapshotAlreadyExistsFault =
  typeof DBSnapshotAlreadyExistsFault.Type;

export const DeleteDBParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DBParameterGroupName: Schema_String,
    }),
);

export type DeleteDBParameterGroupMessage =
  typeof DeleteDBParameterGroupMessage.Type;

export const DeleteDBSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBSubnetGroupName: Schema_String,
  }),
);

export type DeleteDBSubnetGroupMessage = typeof DeleteDBSubnetGroupMessage.Type;

export const InvalidDBSubnetStateFault = DBClusterNotFoundFault;

export type InvalidDBSubnetStateFault = typeof InvalidDBSubnetStateFault.Type;

export const DeleteEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      DBInstanceIdentifier: Schema_String,
    }),
  );

export type DescribeValidDBInstanceModificationsMessage =
  typeof DescribeValidDBInstanceModificationsMessage.Type;

export const FailoverDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterIdentifier: optionalKey(Schema_String),
      TargetDBInstanceIdentifier: optionalKey(Schema_String),
    }),
  ),
);

export type FailoverDBClusterMessage = typeof FailoverDBClusterMessage.Type;

export const InvalidDBSecurityGroupStateFault = DBClusterNotFoundFault;

export type InvalidDBSecurityGroupStateFault =
  typeof InvalidDBSecurityGroupStateFault.Type;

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

export const ModifyDBClusterEndpointOutput = CreateDBClusterEndpointOutput;

export type ModifyDBClusterEndpointOutput =
  typeof ModifyDBClusterEndpointOutput.Type;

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
      Struct({
        DBParameterGroupName: optionalKey(Schema_String),
      }),
    ),
);

export type DBParameterGroupNameMessage =
  typeof DBParameterGroupNameMessage.Type;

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

export const SubnetAlreadyInUse = DBClusterNotFoundFault;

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

export const PromoteReadReplicaDBClusterMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterIdentifier: Schema_String,
    }),
  );

export type PromoteReadReplicaDBClusterMessage =
  typeof PromoteReadReplicaDBClusterMessage.Type;

export const RebootDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBInstanceIdentifier: Schema_String,
    ForceFailover: optionalKey(Schema_Boolean),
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
    Struct({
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
      KmsKeyId: optionalKey(Schema_String),
      DBClusterSnapshotArn: optionalKey(Schema_String),
      SourceDBClusterSnapshotArn: optionalKey(Schema_String),
      IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
      StorageType: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterSnapshot" }),
  ),
);

export type DBClusterSnapshot = typeof DBClusterSnapshot.Type;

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
      }).annotate({ identifier: "ServerlessV2ScalingConfiguration" }),
    ),
  );

export type ServerlessV2ScalingConfiguration =
  typeof ServerlessV2ScalingConfiguration.Type;

export const GlobalClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "GlobalClusterIdentifier" }),
  ),
);

export type GlobalClusterIdentifier = typeof GlobalClusterIdentifier.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Values: awsXmlList(Schema_Array(Schema_String), "Value", true),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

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
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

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

export const DBClusterOptionGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterOptionGroupName: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "DBClusterOptionGroupStatus" }),
  ),
);

export type DBClusterOptionGroupStatus = typeof DBClusterOptionGroupStatus.Type;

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

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VpcSecurityGroupId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "VpcSecurityGroupMembership" }),
  ),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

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
      }).annotate({ identifier: "ServerlessV2ScalingConfigurationInfo" }),
    ),
  );

export type ServerlessV2ScalingConfigurationInfo =
  typeof ServerlessV2ScalingConfigurationInfo.Type;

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

export const DomainMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Domain: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      FQDN: optionalKey(Schema_String),
      IAMRoleName: optionalKey(Schema_String),
    }).annotate({ identifier: "DomainMembership" }),
  ),
);

export type DomainMembership = typeof DomainMembership.Type;

export const GlobalClusterMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBClusterArn: optionalKey(Schema_String),
      Readers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      IsWriter: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "GlobalClusterMember" }),
  ),
);

export type GlobalClusterMember = typeof GlobalClusterMember.Type;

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

export const CharacterSet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CharacterSetName: optionalKey(Schema_String),
      CharacterSetDescription: optionalKey(Schema_String),
    }).annotate({ identifier: "CharacterSet" }),
  ),
);

export type CharacterSet = typeof CharacterSet.Type;

export const UpgradeTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      AutoUpgrade: optionalKey(Schema_Boolean),
      IsMajorVersionUpgrade: optionalKey(Schema_Boolean),
      SupportsGlobalDatabases: optionalKey(Schema_Boolean),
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

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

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

export const FailoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("failing-over"),
    Literal("cancelling"),
  ]).annotate({ identifier: "FailoverStatus" }),
);

export type FailoverStatus = typeof FailoverStatus.Type;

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
      PreSignedUrl: optionalKey(Schema_String),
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

export const CreateDBInstanceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBName: optionalKey(Schema_String),
    DBInstanceIdentifier: Schema_String,
    AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
    DBInstanceClass: Schema_String,
    Engine: Schema_String,
    MasterUsername: optionalKey(Schema_String),
    MasterUserPassword: optionalKey(Schema_String),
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
    OptionGroupName: optionalKey(Schema_String),
    CharacterSetName: optionalKey(Schema_String),
    PubliclyAccessible: optionalKey(Schema_Boolean),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    DBClusterIdentifier: Schema_String,
    StorageType: optionalKey(Schema_String),
    TdeCredentialArn: optionalKey(Schema_String),
    TdeCredentialPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    StorageEncrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    Domain: optionalKey(Schema_String),
    CopyTagsToSnapshot: optionalKey(Schema_Boolean),
    MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
    MonitoringRoleArn: optionalKey(Schema_String),
    DomainIAMRoleName: optionalKey(Schema_String),
    PromotionTier: optionalKey(Schema_Number.check(Schema_isFinite())),
    Timezone: optionalKey(Schema_String),
    EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
    EnablePerformanceInsights: optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
    EnableCloudwatchLogsExports: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    DeletionProtection: optionalKey(Schema_Boolean),
  }),
);

export type CreateDBInstanceMessage = typeof CreateDBInstanceMessage.Type;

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

export const TagListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type TagListMessage = typeof TagListMessage.Type;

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
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterParameterGroupName: optionalKey(Schema_String),
      DeletionProtection: optionalKey(Schema_Boolean),
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      ServerlessV2ScalingConfiguration: optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      StorageType: optionalKey(Schema_String),
      NetworkType: optionalKey(Schema_String),
    }),
  );

export type RestoreDBClusterFromSnapshotMessage =
  typeof RestoreDBClusterFromSnapshotMessage.Type;

export const RestoreDBClusterToPointInTimeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DBClusterIdentifier: Schema_String,
      RestoreType: optionalKey(Schema_String),
      SourceDBClusterIdentifier: Schema_String,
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
      EnableCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DBClusterParameterGroupName: optionalKey(Schema_String),
      DeletionProtection: optionalKey(Schema_Boolean),
      ServerlessV2ScalingConfiguration: optionalKey(
        ServerlessV2ScalingConfiguration,
      ),
      StorageType: optionalKey(Schema_String),
      NetworkType: optionalKey(Schema_String),
    }),
  );

export type RestoreDBClusterToPointInTimeMessage =
  typeof RestoreDBClusterToPointInTimeMessage.Type;

export const CreateDBClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZones: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
    ),
    BackupRetentionPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    CharacterSetName: optionalKey(Schema_String),
    CopyTagsToSnapshot: optionalKey(Schema_Boolean),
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
    MasterUserPassword: optionalKey(Schema_String),
    OptionGroupName: optionalKey(Schema_String),
    PreferredBackupWindow: optionalKey(Schema_String),
    PreferredMaintenanceWindow: optionalKey(Schema_String),
    ReplicationSourceIdentifier: optionalKey(Schema_String),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    StorageEncrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    PreSignedUrl: optionalKey(Schema_String),
    EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
    EnableCloudwatchLogsExports: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    DeletionProtection: optionalKey(Schema_Boolean),
    ServerlessV2ScalingConfiguration: optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    GlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
    StorageType: optionalKey(Schema_String),
    NetworkType: optionalKey(Schema_String),
  }),
);

export type CreateDBClusterMessage = typeof CreateDBClusterMessage.Type;

export const CreateGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
    SourceDBClusterIdentifier: optionalKey(Schema_String),
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    DeletionProtection: optionalKey(Schema_Boolean),
    DatabaseName: optionalKey(Schema_String),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    StorageEncrypted: optionalKey(Schema_Boolean),
  }),
);

export type CreateGlobalClusterMessage = typeof CreateGlobalClusterMessage.Type;

export const DeleteGlobalClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalClusterIdentifier: GlobalClusterIdentifier,
  }),
);

export type DeleteGlobalClusterMessage = typeof DeleteGlobalClusterMessage.Type;

export const DescribeGlobalClustersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        GlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeGlobalClustersMessage =
  typeof DescribeGlobalClustersMessage.Type;

export const FailoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: Schema_String,
      AllowDataLoss: optionalKey(Schema_Boolean),
      Switchover: optionalKey(Schema_Boolean),
    }),
);

export type FailoverGlobalClusterMessage =
  typeof FailoverGlobalClusterMessage.Type;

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

export const SwitchoverGlobalClusterMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalClusterIdentifier: GlobalClusterIdentifier,
      TargetDbClusterIdentifier: Schema_String,
    }),
);

export type SwitchoverGlobalClusterMessage =
  typeof SwitchoverGlobalClusterMessage.Type;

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
      }),
    ),
);

export type DescribeDBEngineVersionsMessage =
  typeof DescribeDBEngineVersionsMessage.Type;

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

export const DescribeOrderableDBInstanceOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Engine: Schema_String,
      EngineVersion: optionalKey(Schema_String),
      DBInstanceClass: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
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

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceName: Schema_String,
    Filters: optionalKey(awsXmlList(Schema_Array(Filter), "Filter", true)),
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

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
    MasterUserPassword: optionalKey(Schema_String),
    OptionGroupName: optionalKey(Schema_String),
    PreferredBackupWindow: optionalKey(Schema_String),
    PreferredMaintenanceWindow: optionalKey(Schema_String),
    EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
    CloudwatchLogsExportConfiguration: optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    EngineVersion: optionalKey(Schema_String),
    AllowMajorVersionUpgrade: optionalKey(Schema_Boolean),
    DBInstanceParameterGroupName: optionalKey(Schema_String),
    DeletionProtection: optionalKey(Schema_Boolean),
    CopyTagsToSnapshot: optionalKey(Schema_Boolean),
    ServerlessV2ScalingConfiguration: optionalKey(
      ServerlessV2ScalingConfiguration,
    ),
    StorageType: optionalKey(Schema_String),
    NetworkType: optionalKey(Schema_String),
  }),
);

export type ModifyDBClusterMessage = typeof ModifyDBClusterMessage.Type;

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
    MasterUserPassword: optionalKey(Schema_String),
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
    OptionGroupName: optionalKey(Schema_String),
    NewDBInstanceIdentifier: optionalKey(Schema_String),
    StorageType: optionalKey(Schema_String),
    TdeCredentialArn: optionalKey(Schema_String),
    TdeCredentialPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    CACertificateIdentifier: optionalKey(Schema_String),
    Domain: optionalKey(Schema_String),
    CopyTagsToSnapshot: optionalKey(Schema_Boolean),
    MonitoringInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
    DBPortNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
    PubliclyAccessible: optionalKey(Schema_Boolean),
    MonitoringRoleArn: optionalKey(Schema_String),
    DomainIAMRoleName: optionalKey(Schema_String),
    PromotionTier: optionalKey(Schema_Number.check(Schema_isFinite())),
    EnableIAMDatabaseAuthentication: optionalKey(Schema_Boolean),
    EnablePerformanceInsights: optionalKey(Schema_Boolean),
    PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
    CloudwatchLogsExportConfiguration: optionalKey(
      CloudwatchLogsExportConfiguration,
    ),
    DeletionProtection: optionalKey(Schema_Boolean),
  }),
);

export type ModifyDBInstanceMessage = typeof ModifyDBInstanceMessage.Type;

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

export const DBEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      DBParameterGroupFamily: optionalKey(Schema_String),
      DBEngineDescription: optionalKey(Schema_String),
      DBEngineVersionDescription: optionalKey(Schema_String),
      DefaultCharacterSet: optionalKey(CharacterSet),
      SupportedCharacterSets: optionalKey(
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
      SupportsGlobalDatabases: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DBEngineVersion" }),
  ),
);

export type DBEngineVersion = typeof DBEngineVersion.Type;

export const OrderableDBInstanceOption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      DBInstanceClass: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "AvailabilityZone", true),
      ),
      MultiAZCapable: optionalKey(Schema_Boolean),
      ReadReplicaCapable: optionalKey(Schema_Boolean),
      Vpc: optionalKey(Schema_Boolean),
      SupportsStorageEncryption: optionalKey(Schema_Boolean),
      StorageType: optionalKey(Schema_String),
      SupportsIops: optionalKey(Schema_Boolean),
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
      SupportsGlobalDatabases: optionalKey(Schema_Boolean),
      SupportedNetworkTypes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "OrderableDBInstanceOption" }),
  ),
);

export type OrderableDBInstanceOption = typeof OrderableDBInstanceOption.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SubnetIdentifier: optionalKey(Schema_String),
      SubnetAvailabilityZone: optionalKey(AvailabilityZone),
      SubnetStatus: optionalKey(Schema_String),
    }).annotate({ identifier: "Subnet" }),
  ),
);

export type Subnet = typeof Subnet.Type;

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

export const ClusterPendingModifiedValues = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PendingCloudwatchLogsExports: optionalKey(PendingCloudwatchLogsExports),
        DBClusterIdentifier: optionalKey(Schema_String),
        IAMDatabaseAuthenticationEnabled: optionalKey(Schema_Boolean),
        EngineVersion: optionalKey(Schema_String),
        BackupRetentionPeriod: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        StorageType: optionalKey(Schema_String),
        AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
        Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
        NetworkType: optionalKey(Schema_String),
      }).annotate({ identifier: "ClusterPendingModifiedValues" }),
    ),
);

export type ClusterPendingModifiedValues =
  typeof ClusterPendingModifiedValues.Type;

export const PendingModifiedValues = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBInstanceClass: optionalKey(Schema_String),
      AllocatedStorage: optionalKey(Schema_Number.check(Schema_isFinite())),
      MasterUserPassword: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      BackupRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MultiAZ: optionalKey(Schema_Boolean),
      EngineVersion: optionalKey(Schema_String),
      LicenseModel: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBInstanceIdentifier: optionalKey(Schema_String),
      StorageType: optionalKey(Schema_String),
      CACertificateIdentifier: optionalKey(Schema_String),
      DBSubnetGroupName: optionalKey(Schema_String),
      PendingCloudwatchLogsExports: optionalKey(PendingCloudwatchLogsExports),
    }).annotate({ identifier: "PendingModifiedValues" }),
  ),
);

export type PendingModifiedValues = typeof PendingModifiedValues.Type;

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
    }).annotate({ identifier: "ValidStorageOptions" }),
  ),
);

export type ValidStorageOptions = typeof ValidStorageOptions.Type;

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
      ReplicationSourceIdentifier: optionalKey(Schema_String),
      ReadReplicaIdentifiers: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "ReadReplicaIdentifier", true),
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
      CopyTagsToSnapshot: optionalKey(Schema_Boolean),
      EnabledCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      PendingModifiedValues: optionalKey(ClusterPendingModifiedValues),
      DeletionProtection: optionalKey(Schema_Boolean),
      CrossAccountClone: optionalKey(Schema_Boolean),
      AutomaticRestartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServerlessV2ScalingConfiguration: optionalKey(
        ServerlessV2ScalingConfigurationInfo,
      ),
      ServerlessV2PlatformVersion: optionalKey(Schema_String),
      GlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
      IOOptimizedNextAllowedModificationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      StorageType: optionalKey(Schema_String),
      NetworkType: optionalKey(Schema_String),
    }).annotate({ identifier: "DBCluster" }),
  ),
);

export type DBCluster = typeof DBCluster.Type;

export const GlobalCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      GlobalClusterIdentifier: optionalKey(GlobalClusterIdentifier),
      GlobalClusterResourceId: optionalKey(Schema_String),
      GlobalClusterArn: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      DatabaseName: optionalKey(Schema_String),
      StorageEncrypted: optionalKey(Schema_Boolean),
      DeletionProtection: optionalKey(Schema_Boolean),
      GlobalClusterMembers: optionalKey(
        awsXmlList(
          Schema_Array(GlobalClusterMember),
          "GlobalClusterMember",
          true,
        ),
      ),
      FailoverState: optionalKey(FailoverState),
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "GlobalCluster" }),
  ),
);

export type GlobalCluster = typeof GlobalCluster.Type;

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
      }).annotate({ identifier: "ValidDBInstanceModificationsMessage" }),
    ),
  );

export type ValidDBInstanceModificationsMessage =
  typeof ValidDBInstanceModificationsMessage.Type;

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
      LicenseModel: optionalKey(Schema_String),
      Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
      OptionGroupMemberships: optionalKey(
        awsXmlList(
          Schema_Array(OptionGroupMembership),
          "OptionGroupMembership",
          true,
        ),
      ),
      CharacterSetName: optionalKey(Schema_String),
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
      PerformanceInsightsEnabled: optionalKey(Schema_Boolean),
      PerformanceInsightsKMSKeyId: optionalKey(Schema_String),
      EnabledCloudwatchLogsExports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      DeletionProtection: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(Schema_String),
    }).annotate({ identifier: "DBInstance" }),
  ),
);

export type DBInstance = typeof DBInstance.Type;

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

export const CreateDBInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DBInstance: optionalKey(DBInstance),
    }),
  ),
);

export type CreateDBInstanceResult = typeof CreateDBInstanceResult.Type;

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

export const RebootDBInstanceResult = CreateDBInstanceResult;

export type RebootDBInstanceResult = typeof RebootDBInstanceResult.Type;
