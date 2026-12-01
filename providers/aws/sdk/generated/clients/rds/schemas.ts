// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type EventSubscription = {
  readonly CustomerAwsId?: string;
  readonly CustSubscriptionId?: string;
  readonly SnsTopicArn?: string;
  readonly Status?: string;
  readonly SubscriptionCreationTime?: string;
  readonly SourceType?: string;
  readonly SourceIdsList?: globalThis.ReadonlyArray<string>;
  readonly EventCategoriesList?: globalThis.ReadonlyArray<string>;
  readonly Enabled?: boolean;
  readonly EventSubscriptionArn?: string;
};

export const EventSubscription = awsXmlStruct(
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
);

export type Tag = { readonly Key?: string; readonly Value?: string };

export const Tag = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Tag" }),
);

export type PendingMaintenanceAction = {
  readonly Action?: string;
  readonly AutoAppliedAfterDate?: string;
  readonly ForcedApplyDate?: string;
  readonly OptInStatus?: string;
  readonly CurrentApplyDate?: string;
  readonly Description?: string;
};

export const PendingMaintenanceAction = awsXmlStruct(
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
);

export type ResourcePendingMaintenanceActions = {
  readonly ResourceIdentifier?: string;
  readonly PendingMaintenanceActionDetails?: globalThis.ReadonlyArray<PendingMaintenanceAction>;
};

export const ResourcePendingMaintenanceActions = awsXmlStruct(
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
);

export type EC2SecurityGroup = {
  readonly Status?: string;
  readonly EC2SecurityGroupName?: string;
  readonly EC2SecurityGroupId?: string;
  readonly EC2SecurityGroupOwnerId?: string;
};

export const EC2SecurityGroup = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(Schema.String),
    EC2SecurityGroupName: Schema.optionalKey(Schema.String),
    EC2SecurityGroupId: Schema.optionalKey(Schema.String),
    EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "EC2SecurityGroup" }),
);

export type IPRange = { readonly Status?: string; readonly CIDRIP?: string };

export const IPRange = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(Schema.String),
    CIDRIP: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "IPRange" }),
);

export type DBSecurityGroup = {
  readonly OwnerId?: string;
  readonly DBSecurityGroupName?: string;
  readonly DBSecurityGroupDescription?: string;
  readonly VpcId?: string;
  readonly EC2SecurityGroups?: globalThis.ReadonlyArray<EC2SecurityGroup>;
  readonly IPRanges?: globalThis.ReadonlyArray<IPRange>;
  readonly DBSecurityGroupArn?: string;
};

export const DBSecurityGroup = awsXmlStruct(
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
);

export type AvailableCapacityPerAvailabilityZone = {
  readonly AvailabilityZone?: string;
  readonly AvailableCapacity?: number;
};

export const AvailableCapacityPerAvailabilityZone = awsXmlStruct(
  Schema.Struct({
    AvailabilityZone: Schema.optionalKey(Schema.String),
    AvailableCapacity: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "AvailableCapacityPerAvailabilityZone" }),
);

export type DBCapacityReservationCommitmentInfo = {
  readonly CommittedCapacityPerAvailabilityZone?: number;
  readonly CommitmentEndDate?: string;
};

export const DBCapacityReservationCommitmentInfo = awsXmlStruct(
  Schema.Struct({
    CommittedCapacityPerAvailabilityZone: Schema.optionalKey(Schema.Finite),
    CommitmentEndDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "DBCapacityReservationCommitmentInfo" }),
);

export type DBCapacityReservationState =
  | "active"
  | "expired"
  | "cancelled"
  | "pending"
  | "failed"
  | "assessing"
  | "scheduled"
  | "delayed"
  | "unsupported";

export const DBCapacityReservationState = Schema.Literals([
  "active",
  "expired",
  "cancelled",
  "pending",
  "failed",
  "assessing",
  "scheduled",
  "delayed",
  "unsupported",
]).annotate({ identifier: "DBCapacityReservationState" });

export type DBCapacityReservation = {
  readonly DBCapacityReservationName?: string;
  readonly DBInstanceClass?: string;
  readonly Engine?: string;
  readonly LicenseModel?: string;
  readonly ReservedCapacityPerAvailabilityZone?: number;
  readonly AvailableCapacityPerAvailabilityZoneList?: globalThis.ReadonlyArray<AvailableCapacityPerAvailabilityZone>;
  readonly EndDate?: string;
  readonly CreateDate?: string;
  readonly StartDate?: string;
  readonly CommitmentInfo?: DBCapacityReservationCommitmentInfo;
  readonly State?: DBCapacityReservationState;
  readonly DBCapacityReservationArn?: string;
  readonly DBCapacityReservationIdentifier?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const DBCapacityReservation = awsXmlStruct(
  Schema.Struct({
    DBCapacityReservationName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
          }),
        ),
    ),
    DBInstanceClass: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^db\\.[0-9a-z]{2,6}\\.[0-9a-z\\.]{4,20}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^db\\.[0-9a-z]{2,6}\\.[0-9a-z\\.]{4,20}$",
          }),
        ),
    ),
    Engine: Schema.optionalKey(Schema.String),
    LicenseModel: Schema.optionalKey(Schema.String),
    ReservedCapacityPerAvailabilityZone: Schema.optionalKey(Schema.Finite),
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
          }),
        ),
    ),
    TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }).annotate({ identifier: "DBCapacityReservation" }),
);

export type ExportSourceType = "SNAPSHOT" | "CLUSTER";

export const ExportSourceType = Schema.Literals([
  "SNAPSHOT",
  "CLUSTER",
]).annotate({ identifier: "ExportSourceType" });

export type DBClusterParameterGroup = {
  readonly DBClusterParameterGroupName?: string;
  readonly DBParameterGroupFamily?: string;
  readonly Description?: string;
  readonly DBClusterParameterGroupArn?: string;
};

export const DBClusterParameterGroup = awsXmlStruct(
  Schema.Struct({
    DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
    DBParameterGroupFamily: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    DBClusterParameterGroupArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBClusterParameterGroup" }),
);

export type StorageEncryptionType = "none" | "sse-kms" | "sse-rds";

export const StorageEncryptionType = Schema.Literals([
  "none",
  "sse-kms",
  "sse-rds",
]).annotate({ identifier: "StorageEncryptionType" });

export type DBClusterSnapshot = {
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly DBClusterSnapshotIdentifier?: string;
  readonly DBClusterIdentifier?: string;
  readonly SnapshotCreateTime?: string;
  readonly Engine?: string;
  readonly EngineMode?: string;
  readonly AllocatedStorage?: number;
  readonly Status?: string;
  readonly Port?: number;
  readonly VpcId?: string;
  readonly ClusterCreateTime?: string;
  readonly MasterUsername?: string;
  readonly EngineVersion?: string;
  readonly LicenseModel?: string;
  readonly SnapshotType?: string;
  readonly PercentProgress?: number;
  readonly StorageEncrypted?: boolean;
  readonly StorageEncryptionType?: StorageEncryptionType;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly KmsKeyId?: string;
  readonly DBClusterSnapshotArn?: string;
  readonly SourceDBClusterSnapshotArn?: string;
  readonly IAMDatabaseAuthenticationEnabled?: boolean;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
  readonly StorageType?: string;
  readonly StorageThroughput?: number;
  readonly DbClusterResourceId?: string;
  readonly DBSystemId?: string;
};

export const DBClusterSnapshot = awsXmlStruct(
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
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    Status: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(Schema.Finite),
    VpcId: Schema.optionalKey(Schema.String),
    ClusterCreateTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    MasterUsername: Schema.optionalKey(Schema.String),
    EngineVersion: Schema.optionalKey(Schema.String),
    LicenseModel: Schema.optionalKey(Schema.String),
    SnapshotType: Schema.optionalKey(Schema.String),
    PercentProgress: Schema.optionalKey(Schema.Finite),
    StorageEncrypted: Schema.optionalKey(Schema.Boolean),
    StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
    BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    KmsKeyId: Schema.optionalKey(Schema.String),
    DBClusterSnapshotArn: Schema.optionalKey(Schema.String),
    SourceDBClusterSnapshotArn: Schema.optionalKey(Schema.String),
    IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
    TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    StorageType: Schema.optionalKey(Schema.String),
    StorageThroughput: Schema.optionalKey(Schema.Finite),
    DbClusterResourceId: Schema.optionalKey(Schema.String),
    DBSystemId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBClusterSnapshot" }),
);

export type DBParameterGroup = {
  readonly DBParameterGroupName?: string;
  readonly DBParameterGroupFamily?: string;
  readonly Description?: string;
  readonly DBParameterGroupArn?: string;
};

export const DBParameterGroup = awsXmlStruct(
  Schema.Struct({
    DBParameterGroupName: Schema.optionalKey(Schema.String),
    DBParameterGroupFamily: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    DBParameterGroupArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBParameterGroup" }),
);

export type ProcessorFeature = {
  readonly Name?: string;
  readonly Value?: string;
};

export const ProcessorFeature = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ProcessorFeature" }),
);

export type AdditionalStorageVolume = {
  readonly VolumeName: string;
  readonly AllocatedStorage?: number;
  readonly IOPS?: number;
  readonly MaxAllocatedStorage?: number;
  readonly StorageThroughput?: number;
  readonly StorageType?: string;
};

export const AdditionalStorageVolume = Schema.Struct({
  VolumeName: Schema.String,
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
  IOPS: Schema.optionalKey(Schema.Finite),
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
  StorageType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AdditionalStorageVolume" });

export type DBSnapshot = {
  readonly DBSnapshotIdentifier?: string;
  readonly DBInstanceIdentifier?: string;
  readonly SnapshotCreateTime?: string;
  readonly Engine?: string;
  readonly AllocatedStorage?: number;
  readonly Status?: string;
  readonly Port?: number;
  readonly AvailabilityZone?: string;
  readonly VpcId?: string;
  readonly InstanceCreateTime?: string;
  readonly MasterUsername?: string;
  readonly EngineVersion?: string;
  readonly LicenseModel?: string;
  readonly SnapshotType?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupName?: string;
  readonly PercentProgress?: number;
  readonly SourceRegion?: string;
  readonly SourceDBSnapshotIdentifier?: string;
  readonly StorageType?: string;
  readonly TdeCredentialArn?: string;
  readonly Encrypted?: boolean;
  readonly StorageEncryptionType?: StorageEncryptionType;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly KmsKeyId?: string;
  readonly DBSnapshotArn?: string;
  readonly Timezone?: string;
  readonly IAMDatabaseAuthenticationEnabled?: boolean;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly DbiResourceId?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
  readonly SnapshotTarget?: string;
  readonly OriginalSnapshotCreateTime?: string;
  readonly SnapshotDatabaseTime?: string;
  readonly DBSystemId?: string;
  readonly MultiTenant?: boolean;
  readonly DedicatedLogVolume?: boolean;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolume>;
  readonly SnapshotAvailabilityZone?: string;
  readonly FullSnapshotSizeInBytes?: number;
};

export const DBSnapshot = awsXmlStruct(
  Schema.Struct({
    DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    SnapshotCreateTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Engine: Schema.optionalKey(Schema.String),
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    Status: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(Schema.Finite),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    VpcId: Schema.optionalKey(Schema.String),
    InstanceCreateTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    MasterUsername: Schema.optionalKey(Schema.String),
    EngineVersion: Schema.optionalKey(Schema.String),
    LicenseModel: Schema.optionalKey(Schema.String),
    SnapshotType: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(Schema.Finite),
    StorageThroughput: Schema.optionalKey(Schema.Finite),
    OptionGroupName: Schema.optionalKey(Schema.String),
    PercentProgress: Schema.optionalKey(Schema.Finite),
    SourceRegion: Schema.optionalKey(Schema.String),
    SourceDBSnapshotIdentifier: Schema.optionalKey(Schema.String),
    StorageType: Schema.optionalKey(Schema.String),
    TdeCredentialArn: Schema.optionalKey(Schema.String),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
    BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
    FullSnapshotSizeInBytes: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "DBSnapshot" }),
);

export type OptionSetting = {
  readonly Name?: string;
  readonly Value?: string;
  readonly DefaultValue?: string;
  readonly Description?: string;
  readonly ApplyType?: string;
  readonly DataType?: string;
  readonly AllowedValues?: string;
  readonly IsModifiable?: boolean;
  readonly IsCollection?: boolean;
};

export const OptionSetting = awsXmlStruct(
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
);

export type DBSecurityGroupMembership = {
  readonly DBSecurityGroupName?: string;
  readonly Status?: string;
};

export const DBSecurityGroupMembership = awsXmlStruct(
  Schema.Struct({
    DBSecurityGroupName: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBSecurityGroupMembership" }),
);

export type VpcSecurityGroupMembership = {
  readonly VpcSecurityGroupId?: string;
  readonly Status?: string;
};

export const VpcSecurityGroupMembership = awsXmlStruct(
  Schema.Struct({
    VpcSecurityGroupId: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "VpcSecurityGroupMembership" }),
);

export type Option = {
  readonly OptionName?: string;
  readonly OptionDescription?: string;
  readonly Persistent?: boolean;
  readonly Permanent?: boolean;
  readonly Port?: number;
  readonly OptionVersion?: string;
  readonly OptionSettings?: globalThis.ReadonlyArray<OptionSetting>;
  readonly DBSecurityGroupMemberships?: globalThis.ReadonlyArray<DBSecurityGroupMembership>;
  readonly VpcSecurityGroupMemberships?: globalThis.ReadonlyArray<VpcSecurityGroupMembership>;
};

export const Option = awsXmlStruct(
  Schema.Struct({
    OptionName: Schema.optionalKey(Schema.String),
    OptionDescription: Schema.optionalKey(Schema.String),
    Persistent: Schema.optionalKey(Schema.Boolean),
    Permanent: Schema.optionalKey(Schema.Boolean),
    Port: Schema.optionalKey(Schema.Finite),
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
);

export type OptionGroup = {
  readonly OptionGroupName?: string;
  readonly OptionGroupDescription?: string;
  readonly EngineName?: string;
  readonly MajorEngineVersion?: string;
  readonly Options?: globalThis.ReadonlyArray<Option>;
  readonly AllowsVpcAndNonVpcInstanceMemberships?: boolean;
  readonly VpcId?: string;
  readonly OptionGroupArn?: string;
  readonly SourceOptionGroup?: string;
  readonly SourceAccountId?: string;
  readonly CopyTimestamp?: string;
};

export const OptionGroup = awsXmlStruct(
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
);

export type TargetResourceConfiguration = {
  readonly SourceArn: string;
  readonly TargetKmsKeyId?: string;
};

export const TargetResourceConfiguration = Schema.Struct({
  SourceArn: Schema.String.check(
    Schema.isMinCodePoints(39).annotate({
      expected: "a string with at least 39 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:rds(-[a-z]+)?:[a-z0-9-]*:[0-9]{12}:(cluster|db):[a-zA-Z][a-zA-Z0-9-]{0,62}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:rds(-[a-z]+)?:[a-z0-9-]*:[0-9]{12}:(cluster|db):[a-zA-Z][a-zA-Z0-9-]{0,62}$",
      }),
    ),
  TargetKmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_:\\-\\/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_:\\-\\/]+$",
        }),
      ),
  ),
}).annotate({ identifier: "TargetResourceConfiguration" });

export type SwitchoverDetail = {
  readonly SourceMember?: string;
  readonly TargetMember?: string;
  readonly Status?: string;
};

export const SwitchoverDetail = awsXmlStruct(
  Schema.Struct({
    SourceMember: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^arn:[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
    TargetMember: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^arn:[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SwitchoverDetail" }),
);

export type BlueGreenDeploymentTask = {
  readonly Name?: string;
  readonly Status?: string;
};

export const BlueGreenDeploymentTask = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "BlueGreenDeploymentTask" }),
);

export type BlueGreenDeployment = {
  readonly BlueGreenDeploymentIdentifier?: string;
  readonly BlueGreenDeploymentName?: string;
  readonly Source?: string;
  readonly Target?: string;
  readonly SwitchoverDetails?: globalThis.ReadonlyArray<SwitchoverDetail>;
  readonly Tasks?: globalThis.ReadonlyArray<BlueGreenDeploymentTask>;
  readonly Status?: string;
  readonly StatusDetails?: string;
  readonly CreateTime?: string;
  readonly DeleteTime?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const BlueGreenDeployment = awsXmlStruct(
  Schema.Struct({
    BlueGreenDeploymentIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
    BlueGreenDeploymentName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
    Source: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^arn:[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
    Target: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^arn:[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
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
);

export type CharacterSet = {
  readonly CharacterSetName?: string;
  readonly CharacterSetDescription?: string;
};

export const CharacterSet = awsXmlStruct(
  Schema.Struct({
    CharacterSetName: Schema.optionalKey(Schema.String),
    CharacterSetDescription: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CharacterSet" }),
);

export type CustomDBEngineVersionAMI = {
  readonly ImageId?: string;
  readonly Status?: string;
};

export const CustomDBEngineVersionAMI = awsXmlStruct(
  Schema.Struct({
    ImageId: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CustomDBEngineVersionAMI" }),
);

export type UpgradeTarget = {
  readonly Engine?: string;
  readonly EngineVersion?: string;
  readonly Description?: string;
  readonly AutoUpgrade?: boolean;
  readonly IsMajorVersionUpgrade?: boolean;
  readonly SupportedEngineModes?: globalThis.ReadonlyArray<string>;
  readonly SupportsParallelQuery?: boolean;
  readonly SupportsGlobalDatabases?: boolean;
  readonly SupportsBabelfish?: boolean;
  readonly SupportsLimitlessDatabase?: boolean;
  readonly SupportsLocalWriteForwarding?: boolean;
  readonly SupportsIntegrations?: boolean;
};

export const UpgradeTarget = awsXmlStruct(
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
);

export type Timezone = { readonly TimezoneName?: string };

export const Timezone = awsXmlStruct(
  Schema.Struct({ TimezoneName: Schema.optionalKey(Schema.String) }).annotate({
    identifier: "Timezone",
  }),
);

export type ServerlessV2FeaturesSupport = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
};

export const ServerlessV2FeaturesSupport = awsXmlStruct(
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
);

export type ScalingConfiguration = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
  readonly AutoPause?: boolean;
  readonly SecondsUntilAutoPause?: number;
  readonly TimeoutAction?: string;
  readonly SecondsBeforeTimeout?: number;
};

export const ScalingConfiguration = awsXmlStruct(
  Schema.Struct({
    MinCapacity: Schema.optionalKey(Schema.Finite),
    MaxCapacity: Schema.optionalKey(Schema.Finite),
    AutoPause: Schema.optionalKey(Schema.Boolean),
    SecondsUntilAutoPause: Schema.optionalKey(Schema.Finite),
    TimeoutAction: Schema.optionalKey(Schema.String),
    SecondsBeforeTimeout: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "ScalingConfiguration" }),
);

export type ReplicaMode = "open-read-only" | "mounted";

export const ReplicaMode = Schema.Literals([
  "open-read-only",
  "mounted",
]).annotate({ identifier: "ReplicaMode" });

export type RdsCustomClusterConfiguration = {
  readonly InterconnectSubnetId?: string;
  readonly TransitGatewayMulticastDomainId?: string;
  readonly ReplicaMode?: ReplicaMode;
};

export const RdsCustomClusterConfiguration = awsXmlStruct(
  Schema.Struct({
    InterconnectSubnetId: Schema.optionalKey(Schema.String),
    TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
    ReplicaMode: Schema.optionalKey(ReplicaMode),
  }).annotate({ identifier: "RdsCustomClusterConfiguration" }),
);

export type ServerlessV2ScalingConfiguration = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
  readonly SecondsUntilAutoPause?: number;
};

export const ServerlessV2ScalingConfiguration = awsXmlStruct(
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
    SecondsUntilAutoPause: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "ServerlessV2ScalingConfiguration" }),
);

export type DatabaseInsightsMode = "standard" | "advanced";

export const DatabaseInsightsMode = Schema.Literals([
  "standard",
  "advanced",
]).annotate({ identifier: "DatabaseInsightsMode" });

export type ClusterScalabilityType = "standard" | "limitless";

export const ClusterScalabilityType = Schema.Literals([
  "standard",
  "limitless",
]).annotate({ identifier: "ClusterScalabilityType" });

export type TagSpecification = {
  readonly ResourceType?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const TagSpecification = awsXmlStruct(
  Schema.Struct({
    ResourceType: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }).annotate({ identifier: "TagSpecification" }),
);

export type MasterUserAuthenticationType = "password" | "iam-db-auth";

export const MasterUserAuthenticationType = Schema.Literals([
  "password",
  "iam-db-auth",
]).annotate({ identifier: "MasterUserAuthenticationType" });

export type DBClusterAssociatedRole = {
  readonly RoleArn: string;
  readonly FeatureName?: string;
};

export const DBClusterAssociatedRole = Schema.Struct({
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]*:role\\/.*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:iam::[0-9]*:role\\/.*$",
      }),
    ),
  FeatureName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBClusterAssociatedRole" });

export type DBClusterOptionGroupStatus = {
  readonly DBClusterOptionGroupName?: string;
  readonly Status?: string;
};

export const DBClusterOptionGroupStatus = awsXmlStruct(
  Schema.Struct({
    DBClusterOptionGroupName: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBClusterOptionGroupStatus" }),
);

export type UpgradeRolloutOrder = "first" | "second" | "last";

export const UpgradeRolloutOrder = Schema.Literals([
  "first",
  "second",
  "last",
]).annotate({ identifier: "UpgradeRolloutOrder" });

export type DBClusterStatusInfo = {
  readonly StatusType?: string;
  readonly Normal?: boolean;
  readonly Status?: string;
  readonly Message?: string;
};

export const DBClusterStatusInfo = awsXmlStruct(
  Schema.Struct({
    StatusType: Schema.optionalKey(Schema.String),
    Normal: Schema.optionalKey(Schema.Boolean),
    Status: Schema.optionalKey(Schema.String),
    Message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBClusterStatusInfo" }),
);

export type DBClusterMember = {
  readonly DBInstanceIdentifier?: string;
  readonly IsClusterWriter?: boolean;
  readonly DBClusterParameterGroupStatus?: string;
  readonly PromotionTier?: number;
};

export const DBClusterMember = awsXmlStruct(
  Schema.Struct({
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    IsClusterWriter: Schema.optionalKey(Schema.Boolean),
    DBClusterParameterGroupStatus: Schema.optionalKey(Schema.String),
    PromotionTier: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "DBClusterMember" }),
);

export type DBClusterRole = {
  readonly RoleArn?: string;
  readonly Status?: string;
  readonly FeatureName?: string;
};

export const DBClusterRole = awsXmlStruct(
  Schema.Struct({
    RoleArn: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
    FeatureName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBClusterRole" }),
);

export type PendingCloudwatchLogsExports = {
  readonly LogTypesToEnable?: globalThis.ReadonlyArray<string>;
  readonly LogTypesToDisable?: globalThis.ReadonlyArray<string>;
};

export const PendingCloudwatchLogsExports = awsXmlStruct(
  Schema.Struct({
    LogTypesToEnable: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    LogTypesToDisable: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "PendingCloudwatchLogsExports" }),
);

export type CertificateDetails = {
  readonly CAIdentifier?: string;
  readonly ValidTill?: string;
};

export const CertificateDetails = awsXmlStruct(
  Schema.Struct({
    CAIdentifier: Schema.optionalKey(Schema.String),
    ValidTill: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "CertificateDetails" }),
);

export type ClusterPendingModifiedValues = {
  readonly PendingCloudwatchLogsExports?: PendingCloudwatchLogsExports;
  readonly DBClusterIdentifier?: string;
  readonly MasterUserPassword?: string;
  readonly IAMDatabaseAuthenticationEnabled?: boolean;
  readonly EngineVersion?: string;
  readonly BackupRetentionPeriod?: number;
  readonly StorageType?: string;
  readonly AllocatedStorage?: number;
  readonly RdsCustomClusterConfiguration?: RdsCustomClusterConfiguration;
  readonly Iops?: number;
  readonly CertificateDetails?: CertificateDetails;
};

export const ClusterPendingModifiedValues = awsXmlStruct(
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
    BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
    StorageType: Schema.optionalKey(Schema.String),
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    RdsCustomClusterConfiguration: Schema.optionalKey(
      RdsCustomClusterConfiguration,
    ),
    Iops: Schema.optionalKey(Schema.Finite),
    CertificateDetails: Schema.optionalKey(CertificateDetails),
  }).annotate({ identifier: "ClusterPendingModifiedValues" }),
);

export type ScalingConfigurationInfo = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
  readonly AutoPause?: boolean;
  readonly SecondsUntilAutoPause?: number;
  readonly TimeoutAction?: string;
  readonly SecondsBeforeTimeout?: number;
};

export const ScalingConfigurationInfo = awsXmlStruct(
  Schema.Struct({
    MinCapacity: Schema.optionalKey(Schema.Finite),
    MaxCapacity: Schema.optionalKey(Schema.Finite),
    AutoPause: Schema.optionalKey(Schema.Boolean),
    SecondsUntilAutoPause: Schema.optionalKey(Schema.Finite),
    TimeoutAction: Schema.optionalKey(Schema.String),
    SecondsBeforeTimeout: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "ScalingConfigurationInfo" }),
);

export type ActivityStreamMode = "sync" | "async";

export const ActivityStreamMode = Schema.Literals(["sync", "async"]).annotate({
  identifier: "ActivityStreamMode",
});

export type ActivityStreamStatus =
  | "stopped"
  | "starting"
  | "started"
  | "stopping";

export const ActivityStreamStatus = Schema.Literals([
  "stopped",
  "starting",
  "started",
  "stopping",
]).annotate({ identifier: "ActivityStreamStatus" });

export type DomainMembership = {
  readonly Domain?: string;
  readonly Status?: string;
  readonly FQDN?: string;
  readonly IAMRoleName?: string;
  readonly OU?: string;
  readonly AuthSecretArn?: string;
  readonly DnsIps?: globalThis.ReadonlyArray<string>;
};

export const DomainMembership = awsXmlStruct(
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
);

export type WriteForwardingStatus =
  | "enabled"
  | "disabled"
  | "enabling"
  | "disabling"
  | "unknown";

export const WriteForwardingStatus = Schema.Literals([
  "enabled",
  "disabled",
  "enabling",
  "disabling",
  "unknown",
]).annotate({ identifier: "WriteForwardingStatus" });

export type ServerlessV2ScalingConfigurationInfo = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
  readonly SecondsUntilAutoPause?: number;
};

export const ServerlessV2ScalingConfigurationInfo = awsXmlStruct(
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
    SecondsUntilAutoPause: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "ServerlessV2ScalingConfigurationInfo" }),
);

export type MasterUserSecret = {
  readonly SecretArn?: string;
  readonly SecretStatus?: string;
  readonly KmsKeyId?: string;
};

export const MasterUserSecret = awsXmlStruct(
  Schema.Struct({
    SecretArn: Schema.optionalKey(Schema.String),
    SecretStatus: Schema.optionalKey(Schema.String),
    KmsKeyId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MasterUserSecret" }),
);

export type LocalWriteForwardingStatus =
  | "enabled"
  | "disabled"
  | "enabling"
  | "disabling"
  | "requested";

export const LocalWriteForwardingStatus = Schema.Literals([
  "enabled",
  "disabled",
  "enabling",
  "disabling",
  "requested",
]).annotate({ identifier: "LocalWriteForwardingStatus" });

export type LimitlessDatabaseStatus =
  | "active"
  | "not-in-use"
  | "enabled"
  | "disabled"
  | "enabling"
  | "disabling"
  | "modifying-max-capacity"
  | "error";

export const LimitlessDatabaseStatus = Schema.Literals([
  "active",
  "not-in-use",
  "enabled",
  "disabled",
  "enabling",
  "disabling",
  "modifying-max-capacity",
  "error",
]).annotate({ identifier: "LimitlessDatabaseStatus" });

export type LimitlessDatabase = {
  readonly Status?: LimitlessDatabaseStatus;
  readonly MinRequiredACU?: number;
};

export const LimitlessDatabase = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(LimitlessDatabaseStatus),
    MinRequiredACU: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "LimitlessDatabase" }),
);

export type DBCluster = {
  readonly AllocatedStorage?: number;
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly BackupRetentionPeriod?: number;
  readonly CharacterSetName?: string;
  readonly DatabaseName?: string;
  readonly DBClusterIdentifier?: string;
  readonly DBClusterParameterGroup?: string;
  readonly DBSubnetGroup?: string;
  readonly Status?: string;
  readonly PercentProgress?: string;
  readonly EarliestRestorableTime?: string;
  readonly Endpoint?: string;
  readonly ReaderEndpoint?: string;
  readonly CustomEndpoints?: globalThis.ReadonlyArray<string>;
  readonly MultiAZ?: boolean;
  readonly Engine?: string;
  readonly EngineVersion?: string;
  readonly LatestRestorableTime?: string;
  readonly Port?: number;
  readonly MasterUsername?: string;
  readonly DBClusterOptionGroupMemberships?: globalThis.ReadonlyArray<DBClusterOptionGroupStatus>;
  readonly PreferredBackupWindow?: string;
  readonly PreferredMaintenanceWindow?: string;
  readonly UpgradeRolloutOrder?: UpgradeRolloutOrder;
  readonly ReplicationSourceIdentifier?: string;
  readonly ReadReplicaIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly StatusInfos?: globalThis.ReadonlyArray<DBClusterStatusInfo>;
  readonly DBClusterMembers?: globalThis.ReadonlyArray<DBClusterMember>;
  readonly VpcSecurityGroups?: globalThis.ReadonlyArray<VpcSecurityGroupMembership>;
  readonly HostedZoneId?: string;
  readonly StorageEncrypted?: boolean;
  readonly StorageEncryptionType?: StorageEncryptionType;
  readonly KmsKeyId?: string;
  readonly DbClusterResourceId?: string;
  readonly DBClusterArn?: string;
  readonly AssociatedRoles?: globalThis.ReadonlyArray<DBClusterRole>;
  readonly IAMDatabaseAuthenticationEnabled?: boolean;
  readonly CloneGroupId?: string;
  readonly ClusterCreateTime?: string;
  readonly EarliestBacktrackTime?: string;
  readonly BacktrackWindow?: number;
  readonly BacktrackConsumedChangeRecords?: number;
  readonly EnabledCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly Capacity?: number;
  readonly PendingModifiedValues?: ClusterPendingModifiedValues;
  readonly EngineMode?: string;
  readonly ScalingConfigurationInfo?: ScalingConfigurationInfo;
  readonly RdsCustomClusterConfiguration?: RdsCustomClusterConfiguration;
  readonly DBClusterInstanceClass?: string;
  readonly StorageType?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly IOOptimizedNextAllowedModificationTime?: string;
  readonly PubliclyAccessible?: boolean;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly DeletionProtection?: boolean;
  readonly HttpEndpointEnabled?: boolean;
  readonly ActivityStreamMode?: ActivityStreamMode;
  readonly ActivityStreamStatus?: ActivityStreamStatus;
  readonly ActivityStreamKmsKeyId?: string;
  readonly ActivityStreamKinesisStreamName?: string;
  readonly CopyTagsToSnapshot?: boolean;
  readonly CrossAccountClone?: boolean;
  readonly DomainMemberships?: globalThis.ReadonlyArray<DomainMembership>;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
  readonly GlobalClusterIdentifier?: string;
  readonly GlobalWriteForwardingStatus?: WriteForwardingStatus;
  readonly GlobalWriteForwardingRequested?: boolean;
  readonly NetworkType?: string;
  readonly AutomaticRestartTime?: string;
  readonly ServerlessV2ScalingConfiguration?: ServerlessV2ScalingConfigurationInfo;
  readonly ServerlessV2PlatformVersion?: string;
  readonly MonitoringInterval?: number;
  readonly MonitoringRoleArn?: string;
  readonly DatabaseInsightsMode?: DatabaseInsightsMode;
  readonly PerformanceInsightsEnabled?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly DBSystemId?: string;
  readonly MasterUserSecret?: MasterUserSecret;
  readonly LocalWriteForwardingStatus?: LocalWriteForwardingStatus;
  readonly AwsBackupRecoveryPointArn?: string;
  readonly LimitlessDatabase?: LimitlessDatabase;
  readonly ClusterScalabilityType?: ClusterScalabilityType;
  readonly CertificateDetails?: CertificateDetails;
  readonly EngineLifecycleSupport?: string;
  readonly VPCNetworkingEnabled?: boolean;
  readonly InternetAccessGatewayEnabled?: boolean;
};

export const DBCluster = awsXmlStruct(
  Schema.Struct({
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    AvailabilityZones: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
    ),
    BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
    Port: Schema.optionalKey(Schema.Finite),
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
    BacktrackWindow: Schema.optionalKey(Schema.Finite),
    BacktrackConsumedChangeRecords: Schema.optionalKey(Schema.Finite),
    EnabledCloudwatchLogsExports: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Capacity: Schema.optionalKey(Schema.Finite),
    PendingModifiedValues: Schema.optionalKey(ClusterPendingModifiedValues),
    EngineMode: Schema.optionalKey(Schema.String),
    ScalingConfigurationInfo: Schema.optionalKey(ScalingConfigurationInfo),
    RdsCustomClusterConfiguration: Schema.optionalKey(
      RdsCustomClusterConfiguration,
    ),
    DBClusterInstanceClass: Schema.optionalKey(Schema.String),
    StorageType: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(Schema.Finite),
    StorageThroughput: Schema.optionalKey(Schema.Finite),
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
    GlobalClusterIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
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
    MonitoringInterval: Schema.optionalKey(Schema.Finite),
    MonitoringRoleArn: Schema.optionalKey(Schema.String),
    DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
    PerformanceInsightsEnabled: Schema.optionalKey(Schema.Boolean),
    PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
    PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
    DBSystemId: Schema.optionalKey(Schema.String),
    MasterUserSecret: Schema.optionalKey(MasterUserSecret),
    LocalWriteForwardingStatus: Schema.optionalKey(LocalWriteForwardingStatus),
    AwsBackupRecoveryPointArn: Schema.optionalKey(Schema.String),
    LimitlessDatabase: Schema.optionalKey(LimitlessDatabase),
    ClusterScalabilityType: Schema.optionalKey(ClusterScalabilityType),
    CertificateDetails: Schema.optionalKey(CertificateDetails),
    EngineLifecycleSupport: Schema.optionalKey(Schema.String),
    VPCNetworkingEnabled: Schema.optionalKey(Schema.Boolean),
    InternetAccessGatewayEnabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "DBCluster" }),
);

export type Endpoint = {
  readonly Address?: string;
  readonly Port?: number;
  readonly HostedZoneId?: string;
};

export const Endpoint = awsXmlStruct(
  Schema.Struct({
    Address: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(Schema.Finite),
    HostedZoneId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Endpoint" }),
);

export type DBParameterGroupStatus = {
  readonly DBParameterGroupName?: string;
  readonly ParameterApplyStatus?: string;
};

export const DBParameterGroupStatus = awsXmlStruct(
  Schema.Struct({
    DBParameterGroupName: Schema.optionalKey(Schema.String),
    ParameterApplyStatus: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBParameterGroupStatus" }),
);

export type AvailabilityZone = { readonly Name?: string };

export const AvailabilityZone = awsXmlStruct(
  Schema.Struct({ Name: Schema.optionalKey(Schema.String) }).annotate({
    identifier: "AvailabilityZone",
  }),
);

export type Outpost = { readonly Arn?: string };

export const Outpost = awsXmlStruct(
  Schema.Struct({ Arn: Schema.optionalKey(Schema.String) }).annotate({
    identifier: "Outpost",
  }),
);

export type Subnet = {
  readonly SubnetIdentifier?: string;
  readonly SubnetAvailabilityZone?: AvailabilityZone;
  readonly SubnetOutpost?: Outpost;
  readonly SubnetStatus?: string;
};

export const Subnet = awsXmlStruct(
  Schema.Struct({
    SubnetIdentifier: Schema.optionalKey(Schema.String),
    SubnetAvailabilityZone: Schema.optionalKey(AvailabilityZone),
    SubnetOutpost: Schema.optionalKey(Outpost),
    SubnetStatus: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Subnet" }),
);

export type DBSubnetGroup = {
  readonly DBSubnetGroupName?: string;
  readonly DBSubnetGroupDescription?: string;
  readonly VpcId?: string;
  readonly SubnetGroupStatus?: string;
  readonly Subnets?: globalThis.ReadonlyArray<Subnet>;
  readonly DBSubnetGroupArn?: string;
  readonly SupportedNetworkTypes?: globalThis.ReadonlyArray<string>;
};

export const DBSubnetGroup = awsXmlStruct(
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
);

export type AutomationMode = "full" | "all-paused";

export const AutomationMode = Schema.Literals(["full", "all-paused"]).annotate({
  identifier: "AutomationMode",
});

export type PendingModifiedValues = {
  readonly DBInstanceClass?: string;
  readonly AllocatedStorage?: number;
  readonly MasterUserPassword?: string;
  readonly Port?: number;
  readonly BackupRetentionPeriod?: number;
  readonly MultiAZ?: boolean;
  readonly EngineVersion?: string;
  readonly LicenseModel?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly DBInstanceIdentifier?: string;
  readonly StorageType?: string;
  readonly CACertificateIdentifier?: string;
  readonly DBSubnetGroupName?: string;
  readonly PendingCloudwatchLogsExports?: PendingCloudwatchLogsExports;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly AutomationMode?: AutomationMode;
  readonly ResumeFullAutomationModeTime?: string;
  readonly MultiTenant?: boolean;
  readonly IAMDatabaseAuthenticationEnabled?: boolean;
  readonly DedicatedLogVolume?: boolean;
  readonly Engine?: string;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolume>;
  readonly DBCapacityReservationIdentifier?: string;
};

export const PendingModifiedValues = awsXmlStruct(
  Schema.Struct({
    DBInstanceClass: Schema.optionalKey(Schema.String),
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    MasterUserPassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    Port: Schema.optionalKey(Schema.Finite),
    BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
    MultiAZ: Schema.optionalKey(Schema.Boolean),
    EngineVersion: Schema.optionalKey(Schema.String),
    LicenseModel: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(Schema.Finite),
    StorageThroughput: Schema.optionalKey(Schema.Finite),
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
          }),
        ),
    ),
  }).annotate({ identifier: "PendingModifiedValues" }),
);

export type OptionGroupMembership = {
  readonly OptionGroupName?: string;
  readonly Status?: string;
};

export const OptionGroupMembership = awsXmlStruct(
  Schema.Struct({
    OptionGroupName: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OptionGroupMembership" }),
);

export type DBInstanceStatusInfo = {
  readonly StatusType?: string;
  readonly Normal?: boolean;
  readonly Status?: string;
  readonly Message?: string;
};

export const DBInstanceStatusInfo = awsXmlStruct(
  Schema.Struct({
    StatusType: Schema.optionalKey(Schema.String),
    Normal: Schema.optionalKey(Schema.Boolean),
    Status: Schema.optionalKey(Schema.String),
    Message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBInstanceStatusInfo" }),
);

export type DBInstanceRole = {
  readonly RoleArn?: string;
  readonly FeatureName?: string;
  readonly Status?: string;
};

export const DBInstanceRole = awsXmlStruct(
  Schema.Struct({
    RoleArn: Schema.optionalKey(Schema.String),
    FeatureName: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBInstanceRole" }),
);

export type DBInstanceAutomatedBackupsReplication = {
  readonly DBInstanceAutomatedBackupsArn?: string;
};

export const DBInstanceAutomatedBackupsReplication = awsXmlStruct(
  Schema.Struct({
    DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DBInstanceAutomatedBackupsReplication" }),
);

export type ActivityStreamPolicyStatus =
  | "locked"
  | "unlocked"
  | "locking-policy"
  | "unlocking-policy";

export const ActivityStreamPolicyStatus = Schema.Literals([
  "locked",
  "unlocked",
  "locking-policy",
  "unlocking-policy",
]).annotate({ identifier: "ActivityStreamPolicyStatus" });

export type AdditionalStorageVolumeOutput = {
  readonly VolumeName?: string;
  readonly StorageVolumeStatus?: string;
  readonly StorageOperationStatus?: string;
  readonly StorageOperationPercentProgress?: number;
  readonly AllocatedStorage?: number;
  readonly IOPS?: number;
  readonly MaxAllocatedStorage?: number;
  readonly StorageThroughput?: number;
  readonly StorageType?: string;
};

export const AdditionalStorageVolumeOutput = awsXmlStruct(
  Schema.Struct({
    VolumeName: Schema.optionalKey(Schema.String),
    StorageVolumeStatus: Schema.optionalKey(Schema.String),
    StorageOperationStatus: Schema.optionalKey(Schema.String),
    StorageOperationPercentProgress: Schema.optionalKey(Schema.Finite),
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    IOPS: Schema.optionalKey(Schema.Finite),
    MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
    StorageThroughput: Schema.optionalKey(Schema.Finite),
    StorageType: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AdditionalStorageVolumeOutput" }),
);

export type DBInstance = {
  readonly DBInstanceIdentifier?: string;
  readonly DBInstanceClass?: string;
  readonly Engine?: string;
  readonly DBInstanceStatus?: string;
  readonly MasterUsername?: string;
  readonly DBName?: string;
  readonly Endpoint?: Endpoint;
  readonly AllocatedStorage?: number;
  readonly InstanceCreateTime?: string;
  readonly PreferredBackupWindow?: string;
  readonly BackupRetentionPeriod?: number;
  readonly DBSecurityGroups?: globalThis.ReadonlyArray<DBSecurityGroupMembership>;
  readonly VpcSecurityGroups?: globalThis.ReadonlyArray<VpcSecurityGroupMembership>;
  readonly DBParameterGroups?: globalThis.ReadonlyArray<DBParameterGroupStatus>;
  readonly AvailabilityZone?: string;
  readonly DBSubnetGroup?: DBSubnetGroup;
  readonly PreferredMaintenanceWindow?: string;
  readonly UpgradeRolloutOrder?: UpgradeRolloutOrder;
  readonly PendingModifiedValues?: PendingModifiedValues;
  readonly LatestRestorableTime?: string;
  readonly MultiAZ?: boolean;
  readonly EngineVersion?: string;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly ReadReplicaSourceDBInstanceIdentifier?: string;
  readonly ReadReplicaDBInstanceIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly ReadReplicaDBClusterIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly ReplicaMode?: ReplicaMode;
  readonly LicenseModel?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupMemberships?: globalThis.ReadonlyArray<OptionGroupMembership>;
  readonly CharacterSetName?: string;
  readonly NcharCharacterSetName?: string;
  readonly SecondaryAvailabilityZone?: string;
  readonly PubliclyAccessible?: boolean;
  readonly StatusInfos?: globalThis.ReadonlyArray<DBInstanceStatusInfo>;
  readonly StorageType?: string;
  readonly StorageEncryptionType?: StorageEncryptionType;
  readonly TdeCredentialArn?: string;
  readonly DbInstancePort?: number;
  readonly DBClusterIdentifier?: string;
  readonly StorageEncrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly DbiResourceId?: string;
  readonly CACertificateIdentifier?: string;
  readonly DomainMemberships?: globalThis.ReadonlyArray<DomainMembership>;
  readonly CopyTagsToSnapshot?: boolean;
  readonly MonitoringInterval?: number;
  readonly EnhancedMonitoringResourceArn?: string;
  readonly MonitoringRoleArn?: string;
  readonly PromotionTier?: number;
  readonly DBInstanceArn?: string;
  readonly Timezone?: string;
  readonly IAMDatabaseAuthenticationEnabled?: boolean;
  readonly DatabaseInsightsMode?: DatabaseInsightsMode;
  readonly PerformanceInsightsEnabled?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly EnabledCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly DeletionProtection?: boolean;
  readonly AssociatedRoles?: globalThis.ReadonlyArray<DBInstanceRole>;
  readonly ListenerEndpoint?: Endpoint;
  readonly MaxAllocatedStorage?: number;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
  readonly AutomationMode?: AutomationMode;
  readonly ResumeFullAutomationModeTime?: string;
  readonly CustomerOwnedIpEnabled?: boolean;
  readonly NetworkType?: string;
  readonly ActivityStreamStatus?: ActivityStreamStatus;
  readonly ActivityStreamKmsKeyId?: string;
  readonly ActivityStreamKinesisStreamName?: string;
  readonly ActivityStreamMode?: ActivityStreamMode;
  readonly ActivityStreamEngineNativeAuditFieldsIncluded?: boolean;
  readonly AwsBackupRecoveryPointArn?: string;
  readonly DBInstanceAutomatedBackupsReplications?: globalThis.ReadonlyArray<DBInstanceAutomatedBackupsReplication>;
  readonly BackupTarget?: string;
  readonly AutomaticRestartTime?: string;
  readonly CustomIamInstanceProfile?: string;
  readonly ActivityStreamPolicyStatus?: ActivityStreamPolicyStatus;
  readonly CertificateDetails?: CertificateDetails;
  readonly DBSystemId?: string;
  readonly MasterUserSecret?: MasterUserSecret;
  readonly ReadReplicaSourceDBClusterIdentifier?: string;
  readonly PercentProgress?: string;
  readonly MultiTenant?: boolean;
  readonly DedicatedLogVolume?: boolean;
  readonly IsStorageConfigUpgradeAvailable?: boolean;
  readonly EngineLifecycleSupport?: string;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolumeOutput>;
  readonly StorageVolumeStatus?: string;
  readonly StorageOperationStatus?: string;
  readonly StorageOperationPercentProgress?: number;
  readonly DBCapacityReservationIdentifier?: string;
};

export const DBInstance = awsXmlStruct(
  Schema.Struct({
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    DBInstanceClass: Schema.optionalKey(Schema.String),
    Engine: Schema.optionalKey(Schema.String),
    DBInstanceStatus: Schema.optionalKey(Schema.String),
    MasterUsername: Schema.optionalKey(Schema.String),
    DBName: Schema.optionalKey(Schema.String),
    Endpoint: Schema.optionalKey(Endpoint),
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    InstanceCreateTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
    Iops: Schema.optionalKey(Schema.Finite),
    StorageThroughput: Schema.optionalKey(Schema.Finite),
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
    DbInstancePort: Schema.optionalKey(Schema.Finite),
    DBClusterIdentifier: Schema.optionalKey(Schema.String),
    StorageEncrypted: Schema.optionalKey(Schema.Boolean),
    KmsKeyId: Schema.optionalKey(Schema.String),
    DbiResourceId: Schema.optionalKey(Schema.String),
    CACertificateIdentifier: Schema.optionalKey(Schema.String),
    DomainMemberships: Schema.optionalKey(
      awsXmlList(Schema.Array(DomainMembership), "DomainMembership", true),
    ),
    CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
    MonitoringInterval: Schema.optionalKey(Schema.Finite),
    EnhancedMonitoringResourceArn: Schema.optionalKey(Schema.String),
    MonitoringRoleArn: Schema.optionalKey(Schema.String),
    PromotionTier: Schema.optionalKey(Schema.Finite),
    DBInstanceArn: Schema.optionalKey(Schema.String),
    Timezone: Schema.optionalKey(Schema.String),
    IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
    DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
    PerformanceInsightsEnabled: Schema.optionalKey(Schema.Boolean),
    PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
    PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
    MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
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
    ActivityStreamPolicyStatus: Schema.optionalKey(ActivityStreamPolicyStatus),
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
    StorageOperationPercentProgress: Schema.optionalKey(Schema.Finite),
    DBCapacityReservationIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
          }),
        ),
    ),
  }).annotate({ identifier: "DBInstance" }),
);

export type EngineFamily = "MYSQL" | "POSTGRESQL" | "SQLSERVER";

export const EngineFamily = Schema.Literals([
  "MYSQL",
  "POSTGRESQL",
  "SQLSERVER",
]).annotate({ identifier: "EngineFamily" });

export type DefaultAuthScheme = "IAM_AUTH" | "NONE";

export const DefaultAuthScheme = Schema.Literals(["IAM_AUTH", "NONE"]).annotate(
  { identifier: "DefaultAuthScheme" },
);

export type AuthScheme = "SECRETS";

export const AuthScheme = Schema.Literal("SECRETS").annotate({
  identifier: "AuthScheme",
});

export type IAMAuthMode = "DISABLED" | "REQUIRED" | "ENABLED";

export const IAMAuthMode = Schema.Literals([
  "DISABLED",
  "REQUIRED",
  "ENABLED",
]).annotate({ identifier: "IAMAuthMode" });

export type ClientPasswordAuthType =
  | "MYSQL_NATIVE_PASSWORD"
  | "MYSQL_CACHING_SHA2_PASSWORD"
  | "POSTGRES_SCRAM_SHA_256"
  | "POSTGRES_MD5"
  | "SQL_SERVER_AUTHENTICATION";

export const ClientPasswordAuthType = Schema.Literals([
  "MYSQL_NATIVE_PASSWORD",
  "MYSQL_CACHING_SHA2_PASSWORD",
  "POSTGRES_SCRAM_SHA_256",
  "POSTGRES_MD5",
  "SQL_SERVER_AUTHENTICATION",
]).annotate({ identifier: "ClientPasswordAuthType" });

export type UserAuthConfig = {
  readonly Description?: string;
  readonly UserName?: string;
  readonly AuthScheme?: AuthScheme;
  readonly SecretArn?: string;
  readonly IAMAuth?: IAMAuthMode;
  readonly ClientPasswordAuthType?: ClientPasswordAuthType;
};

export const UserAuthConfig = awsXmlStruct(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    ),
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    AuthScheme: Schema.optionalKey(AuthScheme),
    SecretArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    IAMAuth: Schema.optionalKey(IAMAuthMode),
    ClientPasswordAuthType: Schema.optionalKey(ClientPasswordAuthType),
  }).annotate({ identifier: "UserAuthConfig" }),
);

export type EndpointNetworkType = "IPV4" | "IPV6" | "DUAL";

export const EndpointNetworkType = Schema.Literals([
  "IPV4",
  "IPV6",
  "DUAL",
]).annotate({ identifier: "EndpointNetworkType" });

export type TargetConnectionNetworkType = "IPV4" | "IPV6";

export const TargetConnectionNetworkType = Schema.Literals([
  "IPV4",
  "IPV6",
]).annotate({ identifier: "TargetConnectionNetworkType" });

export type DBProxyStatus =
  | "available"
  | "modifying"
  | "incompatible-network"
  | "insufficient-resource-limits"
  | "creating"
  | "deleting"
  | "suspended"
  | "suspending"
  | "reactivating";

export const DBProxyStatus = Schema.Literals([
  "available",
  "modifying",
  "incompatible-network",
  "insufficient-resource-limits",
  "creating",
  "deleting",
  "suspended",
  "suspending",
  "reactivating",
]).annotate({ identifier: "DBProxyStatus" });

export type UserAuthConfigInfo = {
  readonly Description?: string;
  readonly UserName?: string;
  readonly AuthScheme?: AuthScheme;
  readonly SecretArn?: string;
  readonly IAMAuth?: IAMAuthMode;
  readonly ClientPasswordAuthType?: ClientPasswordAuthType;
};

export const UserAuthConfigInfo = awsXmlStruct(
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    UserName: Schema.optionalKey(Schema.String),
    AuthScheme: Schema.optionalKey(AuthScheme),
    SecretArn: Schema.optionalKey(Schema.String),
    IAMAuth: Schema.optionalKey(IAMAuthMode),
    ClientPasswordAuthType: Schema.optionalKey(ClientPasswordAuthType),
  }).annotate({ identifier: "UserAuthConfigInfo" }),
);

export type DBProxy = {
  readonly DBProxyName?: string;
  readonly DBProxyArn?: string;
  readonly Status?: DBProxyStatus;
  readonly EngineFamily?: string;
  readonly VpcId?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly VpcSubnetIds?: globalThis.ReadonlyArray<string>;
  readonly DefaultAuthScheme?: string;
  readonly Auth?: globalThis.ReadonlyArray<UserAuthConfigInfo>;
  readonly RoleArn?: string;
  readonly Endpoint?: string;
  readonly RequireTLS?: boolean;
  readonly IdleClientTimeout?: number;
  readonly DebugLogging?: boolean;
  readonly CreatedDate?: string;
  readonly UpdatedDate?: string;
  readonly EndpointNetworkType?: EndpointNetworkType;
  readonly TargetConnectionNetworkType?: TargetConnectionNetworkType;
};

export const DBProxy = awsXmlStruct(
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
    IdleClientTimeout: Schema.optionalKey(Schema.Finite),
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
);

export type DBProxyEndpointTargetRole = "READ_WRITE" | "READ_ONLY";

export const DBProxyEndpointTargetRole = Schema.Literals([
  "READ_WRITE",
  "READ_ONLY",
]).annotate({ identifier: "DBProxyEndpointTargetRole" });

export type DBProxyEndpointStatus =
  | "available"
  | "modifying"
  | "incompatible-network"
  | "insufficient-resource-limits"
  | "creating"
  | "deleting";

export const DBProxyEndpointStatus = Schema.Literals([
  "available",
  "modifying",
  "incompatible-network",
  "insufficient-resource-limits",
  "creating",
  "deleting",
]).annotate({ identifier: "DBProxyEndpointStatus" });

export type DBProxyEndpoint = {
  readonly DBProxyEndpointName?: string;
  readonly DBProxyEndpointArn?: string;
  readonly DBProxyName?: string;
  readonly Status?: DBProxyEndpointStatus;
  readonly VpcId?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly VpcSubnetIds?: globalThis.ReadonlyArray<string>;
  readonly Endpoint?: string;
  readonly CreatedDate?: string;
  readonly TargetRole?: DBProxyEndpointTargetRole;
  readonly IsDefault?: boolean;
  readonly EndpointNetworkType?: EndpointNetworkType;
};

export const DBProxyEndpoint = awsXmlStruct(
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
);

export type GlobalClusterMemberSynchronizationStatus =
  | "connected"
  | "pending-resync";

export const GlobalClusterMemberSynchronizationStatus = Schema.Literals([
  "connected",
  "pending-resync",
]).annotate({ identifier: "GlobalClusterMemberSynchronizationStatus" });

export type GlobalClusterMember = {
  readonly DBClusterArn?: string;
  readonly Readers?: globalThis.ReadonlyArray<string>;
  readonly IsWriter?: boolean;
  readonly GlobalWriteForwardingStatus?: WriteForwardingStatus;
  readonly SynchronizationStatus?: GlobalClusterMemberSynchronizationStatus;
};

export const GlobalClusterMember = awsXmlStruct(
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
);

export type FailoverStatus = "pending" | "failing-over" | "cancelling";

export const FailoverStatus = Schema.Literals([
  "pending",
  "failing-over",
  "cancelling",
]).annotate({ identifier: "FailoverStatus" });

export type FailoverState = {
  readonly Status?: FailoverStatus;
  readonly FromDbClusterArn?: string;
  readonly ToDbClusterArn?: string;
  readonly IsDataLossAllowed?: boolean;
};

export const FailoverState = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(FailoverStatus),
    FromDbClusterArn: Schema.optionalKey(Schema.String),
    ToDbClusterArn: Schema.optionalKey(Schema.String),
    IsDataLossAllowed: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "FailoverState" }),
);

export type GlobalCluster = {
  readonly GlobalClusterIdentifier?: string;
  readonly GlobalClusterResourceId?: string;
  readonly GlobalClusterArn?: string;
  readonly Status?: string;
  readonly Engine?: string;
  readonly EngineVersion?: string;
  readonly EngineLifecycleSupport?: string;
  readonly DatabaseName?: string;
  readonly StorageEncrypted?: boolean;
  readonly StorageEncryptionType?: StorageEncryptionType;
  readonly DeletionProtection?: boolean;
  readonly GlobalClusterMembers?: globalThis.ReadonlyArray<GlobalClusterMember>;
  readonly Endpoint?: string;
  readonly FailoverState?: FailoverState;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const GlobalCluster = awsXmlStruct(
  Schema.Struct({
    GlobalClusterIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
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
);

export type EncryptionContextMap = { readonly [x: string]: string };

export const EncryptionContextMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "EncryptionContextMap",
  }),
);

export type IntegrationStatus =
  | "creating"
  | "active"
  | "modifying"
  | "failed"
  | "deleting"
  | "syncing"
  | "needs_attention";

export const IntegrationStatus = Schema.Literals([
  "creating",
  "active",
  "modifying",
  "failed",
  "deleting",
  "syncing",
  "needs_attention",
]).annotate({ identifier: "IntegrationStatus" });

export type IntegrationError = {
  readonly ErrorCode: string;
  readonly ErrorMessage?: string;
};

export const IntegrationError = Schema.Struct({
  ErrorCode: Schema.String,
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IntegrationError" });

export type TenantDatabasePendingModifiedValues = {
  readonly MasterUserPassword?: string;
  readonly TenantDBName?: string;
};

export const TenantDatabasePendingModifiedValues = awsXmlStruct(
  Schema.Struct({
    MasterUserPassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    TenantDBName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TenantDatabasePendingModifiedValues" }),
);

export type TenantDatabase = {
  readonly TenantDatabaseCreateTime?: string;
  readonly DBInstanceIdentifier?: string;
  readonly TenantDBName?: string;
  readonly Status?: string;
  readonly MasterUsername?: string;
  readonly DbiResourceId?: string;
  readonly TenantDatabaseResourceId?: string;
  readonly TenantDatabaseARN?: string;
  readonly CharacterSetName?: string;
  readonly NcharCharacterSetName?: string;
  readonly DeletionProtection?: boolean;
  readonly PendingModifiedValues?: TenantDatabasePendingModifiedValues;
  readonly MasterUserSecret?: MasterUserSecret;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const TenantDatabase = awsXmlStruct(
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
);

export type RestoreWindow = {
  readonly EarliestTime?: string;
  readonly LatestTime?: string;
};

export const RestoreWindow = awsXmlStruct(
  Schema.Struct({
    EarliestTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LatestTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "RestoreWindow" }),
);

export type DBClusterAutomatedBackup = {
  readonly Engine?: string;
  readonly VpcId?: string;
  readonly DBClusterAutomatedBackupsArn?: string;
  readonly DBClusterIdentifier?: string;
  readonly RestoreWindow?: RestoreWindow;
  readonly MasterUsername?: string;
  readonly DbClusterResourceId?: string;
  readonly Region?: string;
  readonly LicenseModel?: string;
  readonly Status?: string;
  readonly IAMDatabaseAuthenticationEnabled?: boolean;
  readonly ClusterCreateTime?: string;
  readonly StorageEncrypted?: boolean;
  readonly StorageEncryptionType?: StorageEncryptionType;
  readonly AllocatedStorage?: number;
  readonly EngineVersion?: string;
  readonly DBClusterArn?: string;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly EngineMode?: string;
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly Port?: number;
  readonly KmsKeyId?: string;
  readonly StorageType?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly AwsBackupRecoveryPointArn?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const DBClusterAutomatedBackup = awsXmlStruct(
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
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    EngineVersion: Schema.optionalKey(Schema.String),
    DBClusterArn: Schema.optionalKey(Schema.String),
    BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    EngineMode: Schema.optionalKey(Schema.String),
    AvailabilityZones: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
    ),
    Port: Schema.optionalKey(Schema.Finite),
    KmsKeyId: Schema.optionalKey(Schema.String),
    StorageType: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(Schema.Finite),
    StorageThroughput: Schema.optionalKey(Schema.Finite),
    AwsBackupRecoveryPointArn: Schema.optionalKey(Schema.String),
    TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }).annotate({ identifier: "DBClusterAutomatedBackup" }),
);

export type DBInstanceAutomatedBackup = {
  readonly DBInstanceArn?: string;
  readonly DbiResourceId?: string;
  readonly Region?: string;
  readonly DBInstanceIdentifier?: string;
  readonly RestoreWindow?: RestoreWindow;
  readonly AllocatedStorage?: number;
  readonly Status?: string;
  readonly Port?: number;
  readonly AvailabilityZone?: string;
  readonly VpcId?: string;
  readonly InstanceCreateTime?: string;
  readonly MasterUsername?: string;
  readonly Engine?: string;
  readonly EngineVersion?: string;
  readonly LicenseModel?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupName?: string;
  readonly TdeCredentialArn?: string;
  readonly Encrypted?: boolean;
  readonly StorageEncryptionType?: StorageEncryptionType;
  readonly StorageType?: string;
  readonly KmsKeyId?: string;
  readonly Timezone?: string;
  readonly IAMDatabaseAuthenticationEnabled?: boolean;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly DBInstanceAutomatedBackupsArn?: string;
  readonly DBInstanceAutomatedBackupsReplications?: globalThis.ReadonlyArray<DBInstanceAutomatedBackupsReplication>;
  readonly BackupTarget?: string;
  readonly MultiTenant?: boolean;
  readonly AwsBackupRecoveryPointArn?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
  readonly DedicatedLogVolume?: boolean;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolume>;
};

export const DBInstanceAutomatedBackup = awsXmlStruct(
  Schema.Struct({
    DBInstanceArn: Schema.optionalKey(Schema.String),
    DbiResourceId: Schema.optionalKey(Schema.String),
    Region: Schema.optionalKey(Schema.String),
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    RestoreWindow: Schema.optionalKey(RestoreWindow),
    AllocatedStorage: Schema.optionalKey(Schema.Finite),
    Status: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(Schema.Finite),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    VpcId: Schema.optionalKey(Schema.String),
    InstanceCreateTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    MasterUsername: Schema.optionalKey(Schema.String),
    Engine: Schema.optionalKey(Schema.String),
    EngineVersion: Schema.optionalKey(Schema.String),
    LicenseModel: Schema.optionalKey(Schema.String),
    Iops: Schema.optionalKey(Schema.Finite),
    StorageThroughput: Schema.optionalKey(Schema.Finite),
    OptionGroupName: Schema.optionalKey(Schema.String),
    TdeCredentialArn: Schema.optionalKey(Schema.String),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
    StorageType: Schema.optionalKey(Schema.String),
    KmsKeyId: Schema.optionalKey(Schema.String),
    Timezone: Schema.optionalKey(Schema.String),
    IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
    BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
);

export type AccountQuota = {
  readonly AccountQuotaName?: string;
  readonly Used?: number;
  readonly Max?: number;
};

export const AccountQuota = awsXmlStruct(
  Schema.Struct({
    AccountQuotaName: Schema.optionalKey(Schema.String),
    Used: Schema.optionalKey(Schema.Finite),
    Max: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "AccountQuota" }),
);

export type Filter = {
  readonly Name: string;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const Filter = Schema.Struct({
  Name: Schema.String,
  Values: awsXmlList(Schema.Array(Schema.String), "Value", true),
}).annotate({ identifier: "Filter" });

export type Certificate = {
  readonly CertificateIdentifier?: string;
  readonly CertificateType?: string;
  readonly Thumbprint?: string;
  readonly ValidFrom?: string;
  readonly ValidTill?: string;
  readonly CertificateArn?: string;
  readonly CustomerOverride?: boolean;
  readonly CustomerOverrideValidTill?: string;
};

export const Certificate = awsXmlStruct(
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
);

export type DBClusterBacktrack = {
  readonly DBClusterIdentifier?: string;
  readonly BacktrackIdentifier?: string;
  readonly BacktrackTo?: string;
  readonly BacktrackedFrom?: string;
  readonly BacktrackRequestCreationTime?: string;
  readonly Status?: string;
};

export const DBClusterBacktrack = awsXmlStruct(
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
);

export type DBClusterEndpoint = {
  readonly DBClusterEndpointIdentifier?: string;
  readonly DBClusterIdentifier?: string;
  readonly DBClusterEndpointResourceIdentifier?: string;
  readonly Endpoint?: string;
  readonly Status?: string;
  readonly EndpointType?: string;
  readonly CustomEndpointType?: string;
  readonly StaticMembers?: globalThis.ReadonlyArray<string>;
  readonly ExcludedMembers?: globalThis.ReadonlyArray<string>;
  readonly DBClusterEndpointArn?: string;
};

export const DBClusterEndpoint = awsXmlStruct(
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
);

export type ApplyMethod = "immediate" | "pending-reboot";

export const ApplyMethod = Schema.Literals([
  "immediate",
  "pending-reboot",
]).annotate({ identifier: "ApplyMethod" });

export type Parameter = {
  readonly ParameterName?: string;
  readonly ParameterValue?: string;
  readonly Description?: string;
  readonly Source?: string;
  readonly ApplyType?: string;
  readonly DataType?: string;
  readonly AllowedValues?: string;
  readonly IsModifiable?: boolean;
  readonly MinimumEngineVersion?: string;
  readonly ApplyMethod?: ApplyMethod;
  readonly SupportedEngineModes?: globalThis.ReadonlyArray<string>;
};

export const Parameter = awsXmlStruct(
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
);

export type DBClusterSnapshotAttribute = {
  readonly AttributeName?: string;
  readonly AttributeValues?: globalThis.ReadonlyArray<string>;
};

export const DBClusterSnapshotAttribute = awsXmlStruct(
  Schema.Struct({
    AttributeName: Schema.optionalKey(Schema.String),
    AttributeValues: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
    ),
  }).annotate({ identifier: "DBClusterSnapshotAttribute" }),
);

export type DBClusterSnapshotAttributesResult = {
  readonly DBClusterSnapshotIdentifier?: string;
  readonly DBClusterSnapshotAttributes?: globalThis.ReadonlyArray<DBClusterSnapshotAttribute>;
};

export const DBClusterSnapshotAttributesResult = awsXmlStruct(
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
);

export type DBEngineVersion = {
  readonly Engine?: string;
  readonly MajorEngineVersion?: string;
  readonly EngineVersion?: string;
  readonly DatabaseInstallationFilesS3BucketName?: string;
  readonly DatabaseInstallationFilesS3Prefix?: string;
  readonly DatabaseInstallationFiles?: globalThis.ReadonlyArray<string>;
  readonly CustomDBEngineVersionManifest?: string;
  readonly DBParameterGroupFamily?: string;
  readonly DBEngineDescription?: string;
  readonly DBEngineVersionArn?: string;
  readonly DBEngineVersionDescription?: string;
  readonly DefaultCharacterSet?: CharacterSet;
  readonly FailureReason?: string;
  readonly Image?: CustomDBEngineVersionAMI;
  readonly DBEngineMediaType?: string;
  readonly KMSKeyId?: string;
  readonly CreateTime?: string;
  readonly SupportedCharacterSets?: globalThis.ReadonlyArray<CharacterSet>;
  readonly SupportedNcharCharacterSets?: globalThis.ReadonlyArray<CharacterSet>;
  readonly ValidUpgradeTarget?: globalThis.ReadonlyArray<UpgradeTarget>;
  readonly SupportedTimezones?: globalThis.ReadonlyArray<Timezone>;
  readonly ExportableLogTypes?: globalThis.ReadonlyArray<string>;
  readonly SupportsLogExportsToCloudwatchLogs?: boolean;
  readonly SupportsReadReplica?: boolean;
  readonly SupportedEngineModes?: globalThis.ReadonlyArray<string>;
  readonly SupportedFeatureNames?: globalThis.ReadonlyArray<string>;
  readonly Status?: string;
  readonly SupportsParallelQuery?: boolean;
  readonly SupportsGlobalDatabases?: boolean;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
  readonly SupportsBabelfish?: boolean;
  readonly SupportsLimitlessDatabase?: boolean;
  readonly SupportsCertificateRotationWithoutRestart?: boolean;
  readonly SupportedCACertificateIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly SupportsLocalWriteForwarding?: boolean;
  readonly SupportsIntegrations?: boolean;
  readonly ServerlessV2FeaturesSupport?: ServerlessV2FeaturesSupport;
};

export const DBEngineVersion = awsXmlStruct(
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(51000).annotate({
            expected: "a string with at most 51000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]*$",
          }),
        ),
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
);

export type DescribeDBLogFilesDetails = {
  readonly LogFileName?: string;
  readonly LastWritten?: number;
  readonly Size?: number;
};

export const DescribeDBLogFilesDetails = awsXmlStruct(
  Schema.Struct({
    LogFileName: Schema.optionalKey(Schema.String),
    LastWritten: Schema.optionalKey(Schema.Finite),
    Size: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "DescribeDBLogFilesDetails" }),
);

export type LifecycleSupportName =
  | "open-source-rds-standard-support"
  | "open-source-rds-extended-support";

export const LifecycleSupportName = Schema.Literals([
  "open-source-rds-standard-support",
  "open-source-rds-extended-support",
]).annotate({ identifier: "LifecycleSupportName" });

export type SupportedEngineLifecycle = {
  readonly LifecycleSupportName: LifecycleSupportName;
  readonly LifecycleSupportStartDate: string;
  readonly LifecycleSupportEndDate: string;
};

export const SupportedEngineLifecycle = Schema.Struct({
  LifecycleSupportName: LifecycleSupportName,
  LifecycleSupportStartDate: Schema.String.annotate({ format: "date-time" }),
  LifecycleSupportEndDate: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "SupportedEngineLifecycle" });

export type DBMajorEngineVersion = {
  readonly Engine?: string;
  readonly MajorEngineVersion?: string;
  readonly SupportedEngineLifecycles?: globalThis.ReadonlyArray<SupportedEngineLifecycle>;
};

export const DBMajorEngineVersion = awsXmlStruct(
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
);

export type ConnectionPoolConfigurationInfo = {
  readonly MaxConnectionsPercent?: number;
  readonly MaxIdleConnectionsPercent?: number;
  readonly ConnectionBorrowTimeout?: number;
  readonly SessionPinningFilters?: globalThis.ReadonlyArray<string>;
  readonly InitQuery?: string;
};

export const ConnectionPoolConfigurationInfo = awsXmlStruct(
  Schema.Struct({
    MaxConnectionsPercent: Schema.optionalKey(Schema.Finite),
    MaxIdleConnectionsPercent: Schema.optionalKey(Schema.Finite),
    ConnectionBorrowTimeout: Schema.optionalKey(Schema.Finite),
    SessionPinningFilters: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    InitQuery: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "ConnectionPoolConfigurationInfo" }),
);

export type DBProxyTargetGroup = {
  readonly DBProxyName?: string;
  readonly TargetGroupName?: string;
  readonly TargetGroupArn?: string;
  readonly IsDefault?: boolean;
  readonly Status?: string;
  readonly ConnectionPoolConfig?: ConnectionPoolConfigurationInfo;
  readonly CreatedDate?: string;
  readonly UpdatedDate?: string;
};

export const DBProxyTargetGroup = awsXmlStruct(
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
);

export type TargetType =
  | "RDS_INSTANCE"
  | "RDS_SERVERLESS_ENDPOINT"
  | "TRACKED_CLUSTER";

export const TargetType = Schema.Literals([
  "RDS_INSTANCE",
  "RDS_SERVERLESS_ENDPOINT",
  "TRACKED_CLUSTER",
]).annotate({ identifier: "TargetType" });

export type TargetRole = "READ_WRITE" | "READ_ONLY" | "UNKNOWN";

export const TargetRole = Schema.Literals([
  "READ_WRITE",
  "READ_ONLY",
  "UNKNOWN",
]).annotate({ identifier: "TargetRole" });

export type TargetState =
  | "REGISTERING"
  | "AVAILABLE"
  | "UNAVAILABLE"
  | "UNUSED";

export const TargetState = Schema.Literals([
  "REGISTERING",
  "AVAILABLE",
  "UNAVAILABLE",
  "UNUSED",
]).annotate({ identifier: "TargetState" });

export type TargetHealthReason =
  | "UNREACHABLE"
  | "CONNECTION_FAILED"
  | "AUTH_FAILURE"
  | "PENDING_PROXY_CAPACITY"
  | "INVALID_REPLICATION_STATE"
  | "PROMOTED";

export const TargetHealthReason = Schema.Literals([
  "UNREACHABLE",
  "CONNECTION_FAILED",
  "AUTH_FAILURE",
  "PENDING_PROXY_CAPACITY",
  "INVALID_REPLICATION_STATE",
  "PROMOTED",
]).annotate({ identifier: "TargetHealthReason" });

export type TargetHealth = {
  readonly State?: TargetState;
  readonly Reason?: TargetHealthReason;
  readonly Description?: string;
};

export const TargetHealth = awsXmlStruct(
  Schema.Struct({
    State: Schema.optionalKey(TargetState),
    Reason: Schema.optionalKey(TargetHealthReason),
    Description: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TargetHealth" }),
);

export type DBProxyTarget = {
  readonly TargetArn?: string;
  readonly Endpoint?: string;
  readonly TrackedClusterId?: string;
  readonly RdsResourceId?: string;
  readonly Port?: number;
  readonly Type?: TargetType;
  readonly Role?: TargetRole;
  readonly TargetHealth?: TargetHealth;
};

export const DBProxyTarget = awsXmlStruct(
  Schema.Struct({
    TargetArn: Schema.optionalKey(Schema.String),
    Endpoint: Schema.optionalKey(Schema.String),
    TrackedClusterId: Schema.optionalKey(Schema.String),
    RdsResourceId: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(Schema.Finite),
    Type: Schema.optionalKey(TargetType),
    Role: Schema.optionalKey(TargetRole),
    TargetHealth: Schema.optionalKey(TargetHealth),
  }).annotate({ identifier: "DBProxyTarget" }),
);

export type RecommendedActionParameter = {
  readonly Key?: string;
  readonly Value?: string;
};

export const RecommendedActionParameter = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RecommendedActionParameter" }),
);

export type ScalarReferenceDetails = { readonly Value?: number };

export const ScalarReferenceDetails = awsXmlStruct(
  Schema.Struct({
    Value: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ScalarReferenceDetails" }),
);

export type ReferenceDetails = {
  readonly ScalarReferenceDetails?: ScalarReferenceDetails;
};

export const ReferenceDetails = awsXmlStruct(
  Schema.Struct({
    ScalarReferenceDetails: Schema.optionalKey(ScalarReferenceDetails),
  }).annotate({ identifier: "ReferenceDetails" }),
);

export type MetricReference = {
  readonly Name?: string;
  readonly ReferenceDetails?: ReferenceDetails;
};

export const MetricReference = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    ReferenceDetails: Schema.optionalKey(ReferenceDetails),
  }).annotate({ identifier: "MetricReference" }),
);

export type PerformanceInsightsMetricDimensionGroup = {
  readonly Dimensions?: globalThis.ReadonlyArray<string>;
  readonly Group?: string;
  readonly Limit?: number;
};

export const PerformanceInsightsMetricDimensionGroup = awsXmlStruct(
  Schema.Struct({
    Dimensions: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Group: Schema.optionalKey(Schema.String),
    Limit: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "PerformanceInsightsMetricDimensionGroup" }),
);

export type PerformanceInsightsMetricQuery = {
  readonly GroupBy?: PerformanceInsightsMetricDimensionGroup;
  readonly Metric?: string;
};

export const PerformanceInsightsMetricQuery = awsXmlStruct(
  Schema.Struct({
    GroupBy: Schema.optionalKey(PerformanceInsightsMetricDimensionGroup),
    Metric: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PerformanceInsightsMetricQuery" }),
);

export type MetricQuery = {
  readonly PerformanceInsightsMetricQuery?: PerformanceInsightsMetricQuery;
};

export const MetricQuery = awsXmlStruct(
  Schema.Struct({
    PerformanceInsightsMetricQuery: Schema.optionalKey(
      PerformanceInsightsMetricQuery,
    ),
  }).annotate({ identifier: "MetricQuery" }),
);

export type Metric = {
  readonly Name?: string;
  readonly References?: globalThis.ReadonlyArray<MetricReference>;
  readonly StatisticsDetails?: string;
  readonly MetricQuery?: MetricQuery;
};

export const Metric = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    References: Schema.optionalKey(
      awsXmlList(Schema.Array(MetricReference), "member", true),
    ),
    StatisticsDetails: Schema.optionalKey(Schema.String),
    MetricQuery: Schema.optionalKey(MetricQuery),
  }).annotate({ identifier: "Metric" }),
);

export type PerformanceIssueDetails = {
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly Metrics?: globalThis.ReadonlyArray<Metric>;
  readonly Analysis?: string;
};

export const PerformanceIssueDetails = awsXmlStruct(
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
);

export type IssueDetails = {
  readonly PerformanceIssueDetails?: PerformanceIssueDetails;
};

export const IssueDetails = awsXmlStruct(
  Schema.Struct({
    PerformanceIssueDetails: Schema.optionalKey(PerformanceIssueDetails),
  }).annotate({ identifier: "IssueDetails" }),
);

export type ContextAttribute = {
  readonly Key?: string;
  readonly Value?: string;
};

export const ContextAttribute = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ContextAttribute" }),
);

export type RecommendedAction = {
  readonly ActionId?: string;
  readonly Title?: string;
  readonly Description?: string;
  readonly Operation?: string;
  readonly Parameters?: globalThis.ReadonlyArray<RecommendedActionParameter>;
  readonly ApplyModes?: globalThis.ReadonlyArray<string>;
  readonly Status?: string;
  readonly IssueDetails?: IssueDetails;
  readonly ContextAttributes?: globalThis.ReadonlyArray<ContextAttribute>;
};

export const RecommendedAction = awsXmlStruct(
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
);

export type DocLink = { readonly Text?: string; readonly Url?: string };

export const DocLink = awsXmlStruct(
  Schema.Struct({
    Text: Schema.optionalKey(Schema.String),
    Url: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DocLink" }),
);

export type DBRecommendation = {
  readonly RecommendationId?: string;
  readonly TypeId?: string;
  readonly Severity?: string;
  readonly ResourceArn?: string;
  readonly Status?: string;
  readonly CreatedTime?: string;
  readonly UpdatedTime?: string;
  readonly Detection?: string;
  readonly Recommendation?: string;
  readonly Description?: string;
  readonly Reason?: string;
  readonly RecommendedActions?: globalThis.ReadonlyArray<RecommendedAction>;
  readonly Category?: string;
  readonly Source?: string;
  readonly TypeDetection?: string;
  readonly TypeRecommendation?: string;
  readonly Impact?: string;
  readonly AdditionalInfo?: string;
  readonly Links?: globalThis.ReadonlyArray<DocLink>;
  readonly IssueDetails?: IssueDetails;
};

export const DBRecommendation = awsXmlStruct(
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
);

export type DBShardGroup = {
  readonly DBShardGroupResourceId?: string;
  readonly DBShardGroupIdentifier?: string;
  readonly DBClusterIdentifier?: string;
  readonly MaxACU?: number;
  readonly MinACU?: number;
  readonly ComputeRedundancy?: number;
  readonly Status?: string;
  readonly PubliclyAccessible?: boolean;
  readonly Endpoint?: string;
  readonly DBShardGroupArn?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const DBShardGroup = awsXmlStruct(
  Schema.Struct({
    DBShardGroupResourceId: Schema.optionalKey(Schema.String),
    DBShardGroupIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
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
    ComputeRedundancy: Schema.optionalKey(Schema.Finite),
    Status: Schema.optionalKey(Schema.String),
    PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
    Endpoint: Schema.optionalKey(Schema.String),
    DBShardGroupArn: Schema.optionalKey(Schema.String),
    TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }).annotate({ identifier: "DBShardGroup" }),
);

export type DBSnapshotAttribute = {
  readonly AttributeName?: string;
  readonly AttributeValues?: globalThis.ReadonlyArray<string>;
};

export const DBSnapshotAttribute = awsXmlStruct(
  Schema.Struct({
    AttributeName: Schema.optionalKey(Schema.String),
    AttributeValues: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
    ),
  }).annotate({ identifier: "DBSnapshotAttribute" }),
);

export type DBSnapshotAttributesResult = {
  readonly DBSnapshotIdentifier?: string;
  readonly DBSnapshotAttributes?: globalThis.ReadonlyArray<DBSnapshotAttribute>;
};

export const DBSnapshotAttributesResult = awsXmlStruct(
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
);

export type DBSnapshotTenantDatabase = {
  readonly DBSnapshotIdentifier?: string;
  readonly DBInstanceIdentifier?: string;
  readonly DbiResourceId?: string;
  readonly EngineName?: string;
  readonly SnapshotType?: string;
  readonly TenantDatabaseCreateTime?: string;
  readonly TenantDBName?: string;
  readonly MasterUsername?: string;
  readonly TenantDatabaseResourceId?: string;
  readonly CharacterSetName?: string;
  readonly DBSnapshotTenantDatabaseARN?: string;
  readonly NcharCharacterSetName?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const DBSnapshotTenantDatabase = awsXmlStruct(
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
);

export type EngineDefaults = {
  readonly DBParameterGroupFamily?: string;
  readonly Marker?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
};

export const EngineDefaults = awsXmlStruct(
  Schema.Struct({
    DBParameterGroupFamily: Schema.optionalKey(Schema.String),
    Marker: Schema.optionalKey(Schema.String),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "Parameter", true),
    ),
  }).annotate({ identifier: "EngineDefaults" }),
);

export type EventCategoriesMap = {
  readonly SourceType?: string;
  readonly EventCategories?: globalThis.ReadonlyArray<string>;
};

export const EventCategoriesMap = awsXmlStruct(
  Schema.Struct({
    SourceType: Schema.optionalKey(Schema.String),
    EventCategories: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
    ),
  }).annotate({ identifier: "EventCategoriesMap" }),
);

export type SourceType =
  | "db-instance"
  | "db-parameter-group"
  | "db-security-group"
  | "db-snapshot"
  | "db-cluster"
  | "db-cluster-snapshot"
  | "custom-engine-version"
  | "db-proxy"
  | "blue-green-deployment"
  | "db-shard-group"
  | "zero-etl";

export const SourceType = Schema.Literals([
  "db-instance",
  "db-parameter-group",
  "db-security-group",
  "db-snapshot",
  "db-cluster",
  "db-cluster-snapshot",
  "custom-engine-version",
  "db-proxy",
  "blue-green-deployment",
  "db-shard-group",
  "zero-etl",
]).annotate({ identifier: "SourceType" });

export type Event = {
  readonly SourceIdentifier?: string;
  readonly SourceType?: SourceType;
  readonly Message?: string;
  readonly EventCategories?: globalThis.ReadonlyArray<string>;
  readonly Date?: string;
  readonly SourceArn?: string;
};

export const Event = awsXmlStruct(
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
);

export type ExportTask = {
  readonly ExportTaskIdentifier?: string;
  readonly SourceArn?: string;
  readonly ExportOnly?: globalThis.ReadonlyArray<string>;
  readonly SnapshotTime?: string;
  readonly TaskStartTime?: string;
  readonly TaskEndTime?: string;
  readonly S3Bucket?: string;
  readonly S3Prefix?: string;
  readonly IamRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly Status?: string;
  readonly PercentProgress?: number;
  readonly TotalExtractedDataInGB?: number;
  readonly FailureCause?: string;
  readonly WarningMessage?: string;
  readonly SourceType?: ExportSourceType;
};

export const ExportTask = awsXmlStruct(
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
    PercentProgress: Schema.optionalKey(Schema.Finite),
    TotalExtractedDataInGB: Schema.optionalKey(Schema.Finite),
    FailureCause: Schema.optionalKey(Schema.String),
    WarningMessage: Schema.optionalKey(Schema.String),
    SourceType: Schema.optionalKey(ExportSourceType),
  }).annotate({ identifier: "ExportTask" }),
);

export type Integration = {
  readonly SourceArn?: string;
  readonly TargetArn?: string;
  readonly IntegrationName?: string;
  readonly IntegrationArn?: string;
  readonly KMSKeyId?: string;
  readonly AdditionalEncryptionContext?: EncryptionContextMap;
  readonly Status?: IntegrationStatus;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly DataFilter?: string;
  readonly Description?: string;
  readonly CreateTime?: string;
  readonly Errors?: globalThis.ReadonlyArray<IntegrationError>;
};

export const Integration = awsXmlStruct(
  Schema.Struct({
    SourceArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:(cluster|db):[a-z][a-z0-9]*(-[a-z0-9]+)*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:(cluster|db):[a-z][a-z0-9]*(-[a-z0-9]+)*$",
          }),
        ),
    ),
    TargetArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    IntegrationName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
    IntegrationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          }),
        ),
    ),
    KMSKeyId: Schema.optionalKey(Schema.String),
    AdditionalEncryptionContext: Schema.optionalKey(
      awsXmlMap(EncryptionContextMap, "key", "value", false, true),
    ),
    Status: Schema.optionalKey(IntegrationStatus),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    DataFilter: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(25600).annotate({
            expected: "a string with at most 25600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp('^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$', "u"),
          ).annotate({
            expected:
              'a string matching the RegExp ^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$',
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    ),
    CreateTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Errors: Schema.optionalKey(
      awsXmlList(Schema.Array(IntegrationError), "IntegrationError", true),
    ),
  }).annotate({ identifier: "Integration" }),
);

export type MinimumEngineVersionPerAllowedValue = {
  readonly AllowedValue?: string;
  readonly MinimumEngineVersion?: string;
};

export const MinimumEngineVersionPerAllowedValue = awsXmlStruct(
  Schema.Struct({
    AllowedValue: Schema.optionalKey(Schema.String),
    MinimumEngineVersion: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MinimumEngineVersionPerAllowedValue" }),
);

export type OptionGroupOptionSetting = {
  readonly SettingName?: string;
  readonly SettingDescription?: string;
  readonly DefaultValue?: string;
  readonly ApplyType?: string;
  readonly AllowedValues?: string;
  readonly IsModifiable?: boolean;
  readonly IsRequired?: boolean;
  readonly MinimumEngineVersionPerAllowedValue?: globalThis.ReadonlyArray<MinimumEngineVersionPerAllowedValue>;
};

export const OptionGroupOptionSetting = awsXmlStruct(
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
);

export type OptionVersion = {
  readonly Version?: string;
  readonly IsDefault?: boolean;
};

export const OptionVersion = awsXmlStruct(
  Schema.Struct({
    Version: Schema.optionalKey(Schema.String),
    IsDefault: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "OptionVersion" }),
);

export type OptionGroupOption = {
  readonly Name?: string;
  readonly Description?: string;
  readonly EngineName?: string;
  readonly MajorEngineVersion?: string;
  readonly MinimumRequiredMinorEngineVersion?: string;
  readonly PortRequired?: boolean;
  readonly DefaultPort?: number;
  readonly OptionsDependedOn?: globalThis.ReadonlyArray<string>;
  readonly OptionsConflictsWith?: globalThis.ReadonlyArray<string>;
  readonly Persistent?: boolean;
  readonly Permanent?: boolean;
  readonly RequiresAutoMinorEngineVersionUpgrade?: boolean;
  readonly VpcOnly?: boolean;
  readonly SupportsOptionVersionDowngrade?: boolean;
  readonly OptionGroupOptionSettings?: globalThis.ReadonlyArray<OptionGroupOptionSetting>;
  readonly OptionGroupOptionVersions?: globalThis.ReadonlyArray<OptionVersion>;
  readonly CopyableCrossAccount?: boolean;
};

export const OptionGroupOption = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    EngineName: Schema.optionalKey(Schema.String),
    MajorEngineVersion: Schema.optionalKey(Schema.String),
    MinimumRequiredMinorEngineVersion: Schema.optionalKey(Schema.String),
    PortRequired: Schema.optionalKey(Schema.Boolean),
    DefaultPort: Schema.optionalKey(Schema.Finite),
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
);

export type AvailableProcessorFeature = {
  readonly Name?: string;
  readonly DefaultValue?: string;
  readonly AllowedValues?: string;
};

export const AvailableProcessorFeature = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    DefaultValue: Schema.optionalKey(Schema.String),
    AllowedValues: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AvailableProcessorFeature" }),
);

export type AvailableAdditionalStorageVolumesOption = {
  readonly SupportsStorageAutoscaling?: boolean;
  readonly SupportsStorageThroughput?: boolean;
  readonly SupportsIops?: boolean;
  readonly StorageType?: string;
  readonly MinStorageSize?: number;
  readonly MaxStorageSize?: number;
  readonly MinIops?: number;
  readonly MaxIops?: number;
  readonly MinIopsPerGib?: number;
  readonly MaxIopsPerGib?: number;
  readonly MinStorageThroughput?: number;
  readonly MaxStorageThroughput?: number;
};

export const AvailableAdditionalStorageVolumesOption = awsXmlStruct(
  Schema.Struct({
    SupportsStorageAutoscaling: Schema.optionalKey(Schema.Boolean),
    SupportsStorageThroughput: Schema.optionalKey(Schema.Boolean),
    SupportsIops: Schema.optionalKey(Schema.Boolean),
    StorageType: Schema.optionalKey(Schema.String),
    MinStorageSize: Schema.optionalKey(Schema.Finite),
    MaxStorageSize: Schema.optionalKey(Schema.Finite),
    MinIops: Schema.optionalKey(Schema.Finite),
    MaxIops: Schema.optionalKey(Schema.Finite),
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
    MinStorageThroughput: Schema.optionalKey(Schema.Finite),
    MaxStorageThroughput: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "AvailableAdditionalStorageVolumesOption" }),
);

export type OrderableDBInstanceOption = {
  readonly Engine?: string;
  readonly EngineVersion?: string;
  readonly DBInstanceClass?: string;
  readonly LicenseModel?: string;
  readonly AvailabilityZoneGroup?: string;
  readonly AvailabilityZones?: globalThis.ReadonlyArray<AvailabilityZone>;
  readonly MultiAZCapable?: boolean;
  readonly ReadReplicaCapable?: boolean;
  readonly Vpc?: boolean;
  readonly SupportsStorageEncryption?: boolean;
  readonly StorageType?: string;
  readonly SupportsIops?: boolean;
  readonly SupportsStorageThroughput?: boolean;
  readonly SupportsEnhancedMonitoring?: boolean;
  readonly SupportsIAMDatabaseAuthentication?: boolean;
  readonly SupportsPerformanceInsights?: boolean;
  readonly MinStorageSize?: number;
  readonly MaxStorageSize?: number;
  readonly MinIopsPerDbInstance?: number;
  readonly MaxIopsPerDbInstance?: number;
  readonly MinIopsPerGib?: number;
  readonly MaxIopsPerGib?: number;
  readonly MinStorageThroughputPerDbInstance?: number;
  readonly MaxStorageThroughputPerDbInstance?: number;
  readonly MinStorageThroughputPerIops?: number;
  readonly MaxStorageThroughputPerIops?: number;
  readonly AvailableProcessorFeatures?: globalThis.ReadonlyArray<AvailableProcessorFeature>;
  readonly SupportedEngineModes?: globalThis.ReadonlyArray<string>;
  readonly SupportsStorageAutoscaling?: boolean;
  readonly SupportsKerberosAuthentication?: boolean;
  readonly OutpostCapable?: boolean;
  readonly SupportedActivityStreamModes?: globalThis.ReadonlyArray<string>;
  readonly SupportsGlobalDatabases?: boolean;
  readonly SupportedNetworkTypes?: globalThis.ReadonlyArray<string>;
  readonly SupportsClusters?: boolean;
  readonly SupportsDedicatedLogVolume?: boolean;
  readonly SupportsAdditionalStorageVolumes?: boolean;
  readonly SupportsHttpEndpoint?: boolean;
  readonly AvailableAdditionalStorageVolumesOptions?: globalThis.ReadonlyArray<AvailableAdditionalStorageVolumesOption>;
};

export const OrderableDBInstanceOption = awsXmlStruct(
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
    MinStorageSize: Schema.optionalKey(Schema.Finite),
    MaxStorageSize: Schema.optionalKey(Schema.Finite),
    MinIopsPerDbInstance: Schema.optionalKey(Schema.Finite),
    MaxIopsPerDbInstance: Schema.optionalKey(Schema.Finite),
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
    MinStorageThroughputPerDbInstance: Schema.optionalKey(Schema.Finite),
    MaxStorageThroughputPerDbInstance: Schema.optionalKey(Schema.Finite),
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
);

export type RecurringCharge = {
  readonly RecurringChargeAmount?: number;
  readonly RecurringChargeFrequency?: string;
};

export const RecurringCharge = awsXmlStruct(
  Schema.Struct({
    RecurringChargeAmount: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RecurringChargeFrequency: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RecurringCharge" }),
);

export type ReservedDBInstance = {
  readonly ReservedDBInstanceId?: string;
  readonly ReservedDBInstancesOfferingId?: string;
  readonly DBInstanceClass?: string;
  readonly StartTime?: string;
  readonly Duration?: number;
  readonly FixedPrice?: number;
  readonly UsagePrice?: number;
  readonly CurrencyCode?: string;
  readonly DBInstanceCount?: number;
  readonly ProductDescription?: string;
  readonly OfferingType?: string;
  readonly MultiAZ?: boolean;
  readonly State?: string;
  readonly RecurringCharges?: globalThis.ReadonlyArray<RecurringCharge>;
  readonly ReservedDBInstanceArn?: string;
  readonly LeaseId?: string;
};

export const ReservedDBInstance = awsXmlStruct(
  Schema.Struct({
    ReservedDBInstanceId: Schema.optionalKey(Schema.String),
    ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
    DBInstanceClass: Schema.optionalKey(Schema.String),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Duration: Schema.optionalKey(Schema.Finite),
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
    DBInstanceCount: Schema.optionalKey(Schema.Finite),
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
);

export type ReservedDBInstancesOffering = {
  readonly ReservedDBInstancesOfferingId?: string;
  readonly DBInstanceClass?: string;
  readonly Duration?: number;
  readonly FixedPrice?: number;
  readonly UsagePrice?: number;
  readonly CurrencyCode?: string;
  readonly ProductDescription?: string;
  readonly OfferingType?: string;
  readonly MultiAZ?: boolean;
  readonly RecurringCharges?: globalThis.ReadonlyArray<RecurringCharge>;
};

export const ReservedDBInstancesOffering = awsXmlStruct(
  Schema.Struct({
    ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
    DBInstanceClass: Schema.optionalKey(Schema.String),
    Duration: Schema.optionalKey(Schema.Finite),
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
);

export type ServerlessV2PlatformVersionInfo = {
  readonly ServerlessV2PlatformVersion?: string;
  readonly ServerlessV2PlatformVersionDescription?: string;
  readonly Engine?: string;
  readonly ServerlessV2FeaturesSupport?: ServerlessV2FeaturesSupport;
  readonly Status?: string;
  readonly IsDefault?: boolean;
};

export const ServerlessV2PlatformVersionInfo = awsXmlStruct(
  Schema.Struct({
    ServerlessV2PlatformVersion: Schema.optionalKey(Schema.String),
    ServerlessV2PlatformVersionDescription: Schema.optionalKey(Schema.String),
    Engine: Schema.optionalKey(Schema.String),
    ServerlessV2FeaturesSupport: Schema.optionalKey(
      ServerlessV2FeaturesSupport,
    ),
    Status: Schema.optionalKey(Schema.String),
    IsDefault: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "ServerlessV2PlatformVersionInfo" }),
);

export type SourceRegion = {
  readonly RegionName?: string;
  readonly Endpoint?: string;
  readonly Status?: string;
  readonly SupportsDBInstanceAutomatedBackupsReplication?: boolean;
};

export const SourceRegion = awsXmlStruct(
  Schema.Struct({
    RegionName: Schema.optionalKey(Schema.String),
    Endpoint: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
    SupportsDBInstanceAutomatedBackupsReplication: Schema.optionalKey(
      Schema.Boolean,
    ),
  }).annotate({ identifier: "SourceRegion" }),
);

export type Range = {
  readonly From?: number;
  readonly To?: number;
  readonly Step?: number;
};

export const Range = awsXmlStruct(
  Schema.Struct({
    From: Schema.optionalKey(Schema.Finite),
    To: Schema.optionalKey(Schema.Finite),
    Step: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "Range" }),
);

export type DoubleRange = { readonly From?: number; readonly To?: number };

export const DoubleRange = awsXmlStruct(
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
);

export type ValidStorageOptions = {
  readonly StorageType?: string;
  readonly StorageSize?: globalThis.ReadonlyArray<Range>;
  readonly ProvisionedIops?: globalThis.ReadonlyArray<Range>;
  readonly IopsToStorageRatio?: globalThis.ReadonlyArray<DoubleRange>;
  readonly ProvisionedStorageThroughput?: globalThis.ReadonlyArray<Range>;
  readonly StorageThroughputToIopsRatio?: globalThis.ReadonlyArray<DoubleRange>;
  readonly SupportsStorageAutoscaling?: boolean;
};

export const ValidStorageOptions = awsXmlStruct(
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
);

export type ValidVolumeOptions = {
  readonly VolumeName?: string;
  readonly Storage?: globalThis.ReadonlyArray<ValidStorageOptions>;
};

export const ValidVolumeOptions = awsXmlStruct(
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
);

export type ValidAdditionalStorageOptions = {
  readonly SupportsAdditionalStorageVolumes?: boolean;
  readonly Volumes?: globalThis.ReadonlyArray<ValidVolumeOptions>;
};

export const ValidAdditionalStorageOptions = awsXmlStruct(
  Schema.Struct({
    SupportsAdditionalStorageVolumes: Schema.optionalKey(Schema.Boolean),
    Volumes: Schema.optionalKey(
      awsXmlList(Schema.Array(ValidVolumeOptions), "member", true),
    ),
  }).annotate({ identifier: "ValidAdditionalStorageOptions" }),
);

export type ValidDBInstanceModificationsMessage = {
  readonly Storage?: globalThis.ReadonlyArray<ValidStorageOptions>;
  readonly ValidProcessorFeatures?: globalThis.ReadonlyArray<AvailableProcessorFeature>;
  readonly SupportsDedicatedLogVolume?: boolean;
  readonly AdditionalStorage?: ValidAdditionalStorageOptions;
};

export const ValidDBInstanceModificationsMessage = awsXmlStruct(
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
);

export type AuditPolicyState = "locked" | "unlocked";

export const AuditPolicyState = Schema.Literals([
  "locked",
  "unlocked",
]).annotate({ identifier: "AuditPolicyState" });

export type CustomEngineVersionStatus =
  | "available"
  | "inactive"
  | "inactive-except-restore";

export const CustomEngineVersionStatus = Schema.Literals([
  "available",
  "inactive",
  "inactive-except-restore",
]).annotate({ identifier: "CustomEngineVersionStatus" });

export type EndDateType = "unlimited" | "limited";

export const EndDateType = Schema.Literals(["unlimited", "limited"]).annotate({
  identifier: "EndDateType",
});

export type CloudwatchLogsExportConfiguration = {
  readonly EnableLogTypes?: globalThis.ReadonlyArray<string>;
  readonly DisableLogTypes?: globalThis.ReadonlyArray<string>;
};

export const CloudwatchLogsExportConfiguration = awsXmlStruct(
  Schema.Struct({
    EnableLogTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    DisableLogTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "CloudwatchLogsExportConfiguration" }),
);

export type ModifyAdditionalStorageVolume = {
  readonly VolumeName: string;
  readonly AllocatedStorage?: number;
  readonly IOPS?: number;
  readonly MaxAllocatedStorage?: number;
  readonly StorageThroughput?: number;
  readonly StorageType?: string;
  readonly SetForDelete?: boolean;
};

export const ModifyAdditionalStorageVolume = Schema.Struct({
  VolumeName: Schema.String,
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
  IOPS: Schema.optionalKey(Schema.Finite),
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
  StorageType: Schema.optionalKey(Schema.String),
  SetForDelete: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ModifyAdditionalStorageVolume" });

export type ConnectionPoolConfiguration = {
  readonly MaxConnectionsPercent?: number;
  readonly MaxIdleConnectionsPercent?: number;
  readonly ConnectionBorrowTimeout?: number;
  readonly SessionPinningFilters?: globalThis.ReadonlyArray<string>;
  readonly InitQuery?: string;
};

export const ConnectionPoolConfiguration = awsXmlStruct(
  Schema.Struct({
    MaxConnectionsPercent: Schema.optionalKey(Schema.Finite),
    MaxIdleConnectionsPercent: Schema.optionalKey(Schema.Finite),
    ConnectionBorrowTimeout: Schema.optionalKey(Schema.Finite),
    SessionPinningFilters: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    InitQuery: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "ConnectionPoolConfiguration" }),
);

export type RecommendedActionUpdate = {
  readonly ActionId: string;
  readonly Status: string;
};

export const RecommendedActionUpdate = Schema.Struct({
  ActionId: Schema.String,
  Status: Schema.String,
}).annotate({ identifier: "RecommendedActionUpdate" });

export type OptionConfiguration = {
  readonly OptionName: string;
  readonly Port?: number;
  readonly OptionVersion?: string;
  readonly DBSecurityGroupMemberships?: globalThis.ReadonlyArray<string>;
  readonly VpcSecurityGroupMemberships?: globalThis.ReadonlyArray<string>;
  readonly OptionSettings?: globalThis.ReadonlyArray<OptionSetting>;
};

export const OptionConfiguration = Schema.Struct({
  OptionName: Schema.String,
  Port: Schema.optionalKey(Schema.Finite),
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
}).annotate({ identifier: "OptionConfiguration" });

export type AddRoleToDBClusterMessage = {
  readonly DBClusterIdentifier: string;
  readonly RoleArn: string;
  readonly FeatureName?: string;
};

export const AddRoleToDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]*:role\\/.*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:iam::[0-9]*:role\\/.*$",
      }),
    ),
  FeatureName: Schema.optionalKey(Schema.String),
});

export type DBClusterNotFoundFault = { readonly message?: string };

export const DBClusterNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBClusterRoleAlreadyExistsFault = { readonly message?: string };

export const DBClusterRoleAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBClusterRoleQuotaExceededFault = { readonly message?: string };

export const DBClusterRoleQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBClusterStateFault = { readonly message?: string };

export const InvalidDBClusterStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type AddRoleToDBInstanceMessage = {
  readonly DBInstanceIdentifier: string;
  readonly RoleArn: string;
  readonly FeatureName: string;
};

export const AddRoleToDBInstanceMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  RoleArn: Schema.String,
  FeatureName: Schema.String,
});

export type DBInstanceNotFoundFault = { readonly message?: string };

export const DBInstanceNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBInstanceRoleAlreadyExistsFault = { readonly message?: string };

export const DBInstanceRoleAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBInstanceRoleQuotaExceededFault = { readonly message?: string };

export const DBInstanceRoleQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBInstanceStateFault = { readonly message?: string };

export const InvalidDBInstanceStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type AddSourceIdentifierToSubscriptionMessage = {
  readonly SubscriptionName: string;
  readonly SourceIdentifier: string;
};

export const AddSourceIdentifierToSubscriptionMessage = Schema.Struct({
  SubscriptionName: Schema.String,
  SourceIdentifier: Schema.String,
});

export type AddSourceIdentifierToSubscriptionResult = {
  readonly EventSubscription?: EventSubscription;
};

export const AddSourceIdentifierToSubscriptionResult = awsXmlStruct(
  Schema.Struct({ EventSubscription: Schema.optionalKey(EventSubscription) }),
);

export type SourceNotFoundFault = { readonly message?: string };

export const SourceNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SubscriptionNotFoundFault = { readonly message?: string };

export const SubscriptionNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type AddTagsToResourceMessage = {
  readonly ResourceName: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsToResourceMessage = Schema.Struct({
  ResourceName: Schema.String,
  Tags: awsXmlList(Schema.Array(Tag), "Tag", true),
});

export type BlueGreenDeploymentNotFoundFault = { readonly message?: string };

export const BlueGreenDeploymentNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBCapacityReservationNotFoundFault = { readonly message?: string };

export const DBCapacityReservationNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBProxyEndpointNotFoundFault = { readonly message?: string };

export const DBProxyEndpointNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBProxyNotFoundFault = { readonly message?: string };

export const DBProxyNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBProxyTargetGroupNotFoundFault = { readonly message?: string };

export const DBProxyTargetGroupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBShardGroupNotFoundFault = { readonly message?: string };

export const DBShardGroupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSnapshotNotFoundFault = { readonly message?: string };

export const DBSnapshotNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSnapshotTenantDatabaseNotFoundFault = {
  readonly message?: string;
};

export const DBSnapshotTenantDatabaseNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type IntegrationNotFoundFault = { readonly message?: string };

export const IntegrationNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBClusterEndpointStateFault = { readonly message?: string };

export const InvalidDBClusterEndpointStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type TenantDatabaseNotFoundFault = { readonly message?: string };

export const TenantDatabaseNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ApplyPendingMaintenanceActionMessage = {
  readonly ResourceIdentifier: string;
  readonly ApplyAction: string;
  readonly OptInType: string;
};

export const ApplyPendingMaintenanceActionMessage = Schema.Struct({
  ResourceIdentifier: Schema.String,
  ApplyAction: Schema.String,
  OptInType: Schema.String,
});

export type ApplyPendingMaintenanceActionResult = {
  readonly ResourcePendingMaintenanceActions?: ResourcePendingMaintenanceActions;
};

export const ApplyPendingMaintenanceActionResult = awsXmlStruct(
  Schema.Struct({
    ResourcePendingMaintenanceActions: Schema.optionalKey(
      ResourcePendingMaintenanceActions,
    ),
  }),
);

export type ResourceNotFoundFault = { readonly message?: string };

export const ResourceNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type AuthorizeDBSecurityGroupIngressMessage = {
  readonly DBSecurityGroupName: string;
  readonly CIDRIP?: string;
  readonly EC2SecurityGroupName?: string;
  readonly EC2SecurityGroupId?: string;
  readonly EC2SecurityGroupOwnerId?: string;
};

export const AuthorizeDBSecurityGroupIngressMessage = Schema.Struct({
  DBSecurityGroupName: Schema.String,
  CIDRIP: Schema.optionalKey(Schema.String),
  EC2SecurityGroupName: Schema.optionalKey(Schema.String),
  EC2SecurityGroupId: Schema.optionalKey(Schema.String),
  EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
});

export type AuthorizeDBSecurityGroupIngressResult = {
  readonly DBSecurityGroup?: DBSecurityGroup;
};

export const AuthorizeDBSecurityGroupIngressResult = awsXmlStruct(
  Schema.Struct({ DBSecurityGroup: Schema.optionalKey(DBSecurityGroup) }),
);

export type AuthorizationAlreadyExistsFault = { readonly message?: string };

export const AuthorizationAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type AuthorizationQuotaExceededFault = { readonly message?: string };

export const AuthorizationQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSecurityGroupNotFoundFault = { readonly message?: string };

export const DBSecurityGroupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBSecurityGroupStateFault = { readonly message?: string };

export const InvalidDBSecurityGroupStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type BacktrackDBClusterMessage = {
  readonly DBClusterIdentifier: string;
  readonly BacktrackTo: string;
  readonly Force?: boolean;
  readonly UseEarliestTimeOnPointInTimeUnavailable?: boolean;
};

export const BacktrackDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  BacktrackTo: Schema.String.annotate({ format: "date-time" }),
  Force: Schema.optionalKey(Schema.Boolean),
  UseEarliestTimeOnPointInTimeUnavailable: Schema.optionalKey(Schema.Boolean),
});

export type DBClusterBacktrack1 = {
  readonly DBClusterIdentifier?: string;
  readonly BacktrackIdentifier?: string;
  readonly BacktrackTo?: string;
  readonly BacktrackedFrom?: string;
  readonly BacktrackRequestCreationTime?: string;
  readonly Status?: string;
};

export const DBClusterBacktrack1 = awsXmlStruct(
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
);

export type CancelDBCapacityReservationRequest = {
  readonly DBCapacityReservationIdentifier: string;
};

export const CancelDBCapacityReservationRequest = Schema.Struct({
  DBCapacityReservationIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
      }),
    ),
});

export type CancelDBCapacityReservationResponse = {
  readonly DBCapacityReservation?: DBCapacityReservation;
};

export const CancelDBCapacityReservationResponse = awsXmlStruct(
  Schema.Struct({
    DBCapacityReservation: Schema.optionalKey(DBCapacityReservation),
  }),
);

export type InvalidDBCapacityReservationStateFault = {
  readonly message?: string;
};

export const InvalidDBCapacityReservationStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CancelExportTaskMessage = { readonly ExportTaskIdentifier: string };

export const CancelExportTaskMessage = Schema.Struct({
  ExportTaskIdentifier: Schema.String,
});

export type ExportTask1 = {
  readonly ExportTaskIdentifier?: string;
  readonly SourceArn?: string;
  readonly ExportOnly?: globalThis.ReadonlyArray<string>;
  readonly SnapshotTime?: string;
  readonly TaskStartTime?: string;
  readonly TaskEndTime?: string;
  readonly S3Bucket?: string;
  readonly S3Prefix?: string;
  readonly IamRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly Status?: string;
  readonly PercentProgress?: number;
  readonly TotalExtractedDataInGB?: number;
  readonly FailureCause?: string;
  readonly WarningMessage?: string;
  readonly SourceType?: ExportSourceType;
};

export const ExportTask1 = awsXmlStruct(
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
    PercentProgress: Schema.optionalKey(Schema.Finite),
    TotalExtractedDataInGB: Schema.optionalKey(Schema.Finite),
    FailureCause: Schema.optionalKey(Schema.String),
    WarningMessage: Schema.optionalKey(Schema.String),
    SourceType: Schema.optionalKey(ExportSourceType),
  }),
);

export type ExportTaskNotFoundFault = { readonly message?: string };

export const ExportTaskNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidExportTaskStateFault = { readonly message?: string };

export const InvalidExportTaskStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CopyDBClusterParameterGroupMessage = {
  readonly SourceDBClusterParameterGroupIdentifier: string;
  readonly TargetDBClusterParameterGroupIdentifier: string;
  readonly TargetDBClusterParameterGroupDescription: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CopyDBClusterParameterGroupMessage = Schema.Struct({
  SourceDBClusterParameterGroupIdentifier: Schema.String,
  TargetDBClusterParameterGroupIdentifier: Schema.String,
  TargetDBClusterParameterGroupDescription: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CopyDBClusterParameterGroupResult = {
  readonly DBClusterParameterGroup?: DBClusterParameterGroup;
};

export const CopyDBClusterParameterGroupResult = awsXmlStruct(
  Schema.Struct({
    DBClusterParameterGroup: Schema.optionalKey(DBClusterParameterGroup),
  }),
);

export type DBParameterGroupAlreadyExistsFault = { readonly message?: string };

export const DBParameterGroupAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBParameterGroupNotFoundFault = { readonly message?: string };

export const DBParameterGroupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBParameterGroupQuotaExceededFault = { readonly message?: string };

export const DBParameterGroupQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CopyDBClusterSnapshotMessage = {
  readonly SourceDBClusterSnapshotIdentifier: string;
  readonly TargetDBClusterSnapshotIdentifier: string;
  readonly KmsKeyId?: string;
  readonly PreSignedUrl?: string;
  readonly CopyTags?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CopyDBClusterSnapshotMessage = Schema.Struct({
  SourceDBClusterSnapshotIdentifier: Schema.String,
  TargetDBClusterSnapshotIdentifier: Schema.String,
  KmsKeyId: Schema.optionalKey(Schema.String),
  PreSignedUrl: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  CopyTags: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CopyDBClusterSnapshotResult = {
  readonly DBClusterSnapshot?: DBClusterSnapshot;
};

export const CopyDBClusterSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBClusterSnapshot: Schema.optionalKey(DBClusterSnapshot) }),
);

export type DBClusterSnapshotAlreadyExistsFault = { readonly message?: string };

export const DBClusterSnapshotAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBClusterSnapshotNotFoundFault = { readonly message?: string };

export const DBClusterSnapshotNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBClusterSnapshotStateFault = { readonly message?: string };

export const InvalidDBClusterSnapshotStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type KMSKeyNotAccessibleFault = { readonly message?: string };

export const KMSKeyNotAccessibleFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SnapshotQuotaExceededFault = { readonly message?: string };

export const SnapshotQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CopyDBParameterGroupMessage = {
  readonly SourceDBParameterGroupIdentifier: string;
  readonly TargetDBParameterGroupIdentifier: string;
  readonly TargetDBParameterGroupDescription: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CopyDBParameterGroupMessage = Schema.Struct({
  SourceDBParameterGroupIdentifier: Schema.String,
  TargetDBParameterGroupIdentifier: Schema.String,
  TargetDBParameterGroupDescription: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CopyDBParameterGroupResult = {
  readonly DBParameterGroup?: DBParameterGroup;
};

export const CopyDBParameterGroupResult = awsXmlStruct(
  Schema.Struct({ DBParameterGroup: Schema.optionalKey(DBParameterGroup) }),
);

export type CopyDBSnapshotMessage = {
  readonly SourceDBSnapshotIdentifier: string;
  readonly TargetDBSnapshotIdentifier: string;
  readonly KmsKeyId?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CopyTags?: boolean;
  readonly PreSignedUrl?: string;
  readonly OptionGroupName?: string;
  readonly TargetCustomAvailabilityZone?: string;
  readonly SnapshotTarget?: string;
  readonly CopyOptionGroup?: boolean;
  readonly SnapshotAvailabilityZone?: string;
};

export const CopyDBSnapshotMessage = Schema.Struct({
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
});

export type CopyDBSnapshotResult = { readonly DBSnapshot?: DBSnapshot };

export const CopyDBSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBSnapshot: Schema.optionalKey(DBSnapshot) }),
);

export type CustomAvailabilityZoneNotFoundFault = { readonly message?: string };

export const CustomAvailabilityZoneNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSnapshotAlreadyExistsFault = { readonly message?: string };

export const DBSnapshotAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBSnapshotStateFault = { readonly message?: string };

export const InvalidDBSnapshotStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CopyOptionGroupMessage = {
  readonly SourceOptionGroupIdentifier: string;
  readonly TargetOptionGroupIdentifier: string;
  readonly TargetOptionGroupDescription: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CopyOptionGroupMessage = Schema.Struct({
  SourceOptionGroupIdentifier: Schema.String,
  TargetOptionGroupIdentifier: Schema.String,
  TargetOptionGroupDescription: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CopyOptionGroupResult = { readonly OptionGroup?: OptionGroup };

export const CopyOptionGroupResult = awsXmlStruct(
  Schema.Struct({ OptionGroup: Schema.optionalKey(OptionGroup) }),
);

export type OptionGroupAlreadyExistsFault = { readonly message?: string };

export const OptionGroupAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type OptionGroupNotFoundFault = { readonly message?: string };

export const OptionGroupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type OptionGroupQuotaExceededFault = { readonly message?: string };

export const OptionGroupQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateBlueGreenDeploymentRequest = {
  readonly BlueGreenDeploymentName: string;
  readonly Source: string;
  readonly TargetEngineVersion?: string;
  readonly TargetDBParameterGroupName?: string;
  readonly TargetDBClusterParameterGroupName?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly TargetDBInstanceClass?: string;
  readonly UpgradeTargetStorageConfig?: boolean;
  readonly TargetIops?: number;
  readonly TargetStorageType?: string;
  readonly TargetAllocatedStorage?: number;
  readonly TargetStorageThroughput?: number;
  readonly TargetResourceConfigurations?: globalThis.ReadonlyArray<TargetResourceConfiguration>;
};

export const CreateBlueGreenDeploymentRequest = Schema.Struct({
  BlueGreenDeploymentName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  Source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^arn:[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  TargetEngineVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z-_.]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z-_.]+$",
        }),
      ),
  ),
  TargetDBParameterGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]$",
        }),
      ),
  ),
  TargetDBClusterParameterGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  TargetDBInstanceClass: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^db\\.[0-9a-z]{2,6}\\.[0-9a-z]{4,9}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^db\\.[0-9a-z]{2,6}\\.[0-9a-z]{4,9}$",
        }),
      ),
  ),
  UpgradeTargetStorageConfig: Schema.optionalKey(Schema.Boolean),
  TargetIops: Schema.optionalKey(Schema.Finite),
  TargetStorageType: Schema.optionalKey(Schema.String),
  TargetAllocatedStorage: Schema.optionalKey(Schema.Finite),
  TargetStorageThroughput: Schema.optionalKey(Schema.Finite),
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
});

export type CreateBlueGreenDeploymentResponse = {
  readonly BlueGreenDeployment?: BlueGreenDeployment;
};

export const CreateBlueGreenDeploymentResponse = awsXmlStruct(
  Schema.Struct({
    BlueGreenDeployment: Schema.optionalKey(BlueGreenDeployment),
  }),
);

export type BlueGreenDeploymentAlreadyExistsFault = {
  readonly message?: string;
};

export const BlueGreenDeploymentAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBClusterParameterGroupNotFoundFault = {
  readonly message?: string;
};

export const DBClusterParameterGroupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBClusterQuotaExceededFault = { readonly message?: string };

export const DBClusterQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InstanceQuotaExceededFault = { readonly message?: string };

export const InstanceQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SourceClusterNotSupportedFault = { readonly message?: string };

export const SourceClusterNotSupportedFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SourceDatabaseNotSupportedFault = { readonly message?: string };

export const SourceDatabaseNotSupportedFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type StorageQuotaExceededFault = { readonly message?: string };

export const StorageQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateCustomDBEngineVersionMessage = {
  readonly Engine: string;
  readonly EngineVersion: string;
  readonly DatabaseInstallationFilesS3BucketName?: string;
  readonly DatabaseInstallationFilesS3Prefix?: string;
  readonly DatabaseInstallationFiles?: globalThis.ReadonlyArray<string>;
  readonly ImageId?: string;
  readonly KMSKeyId?: string;
  readonly SourceCustomDbEngineVersionIdentifier?: string;
  readonly UseAwsProvidedLatestImage?: boolean;
  readonly Description?: string;
  readonly Manifest?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateCustomDBEngineVersionMessage = Schema.Struct({
  Engine: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-]{1,35}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-]{1,35}$",
      }),
    ),
  EngineVersion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9_.-]{1,60}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-z0-9_.-]{1,60}$",
      }),
    ),
  DatabaseInstallationFilesS3BucketName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  DatabaseInstallationFilesS3Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  DatabaseInstallationFiles: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  ImageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  KMSKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_:\\-\\/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_:\\-\\/]+$",
        }),
      ),
  ),
  SourceCustomDbEngineVersionIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  UseAwsProvidedLatestImage: Schema.optionalKey(Schema.Boolean),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  Manifest: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(51000).annotate({
          expected: "a string with at most 51000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type DBEngineVersion1 = {
  readonly Engine?: string;
  readonly MajorEngineVersion?: string;
  readonly EngineVersion?: string;
  readonly DatabaseInstallationFilesS3BucketName?: string;
  readonly DatabaseInstallationFilesS3Prefix?: string;
  readonly DatabaseInstallationFiles?: globalThis.ReadonlyArray<string>;
  readonly CustomDBEngineVersionManifest?: string;
  readonly DBParameterGroupFamily?: string;
  readonly DBEngineDescription?: string;
  readonly DBEngineVersionArn?: string;
  readonly DBEngineVersionDescription?: string;
  readonly DefaultCharacterSet?: CharacterSet;
  readonly FailureReason?: string;
  readonly Image?: CustomDBEngineVersionAMI;
  readonly DBEngineMediaType?: string;
  readonly KMSKeyId?: string;
  readonly CreateTime?: string;
  readonly SupportedCharacterSets?: globalThis.ReadonlyArray<CharacterSet>;
  readonly SupportedNcharCharacterSets?: globalThis.ReadonlyArray<CharacterSet>;
  readonly ValidUpgradeTarget?: globalThis.ReadonlyArray<UpgradeTarget>;
  readonly SupportedTimezones?: globalThis.ReadonlyArray<Timezone>;
  readonly ExportableLogTypes?: globalThis.ReadonlyArray<string>;
  readonly SupportsLogExportsToCloudwatchLogs?: boolean;
  readonly SupportsReadReplica?: boolean;
  readonly SupportedEngineModes?: globalThis.ReadonlyArray<string>;
  readonly SupportedFeatureNames?: globalThis.ReadonlyArray<string>;
  readonly Status?: string;
  readonly SupportsParallelQuery?: boolean;
  readonly SupportsGlobalDatabases?: boolean;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
  readonly SupportsBabelfish?: boolean;
  readonly SupportsLimitlessDatabase?: boolean;
  readonly SupportsCertificateRotationWithoutRestart?: boolean;
  readonly SupportedCACertificateIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly SupportsLocalWriteForwarding?: boolean;
  readonly SupportsIntegrations?: boolean;
  readonly ServerlessV2FeaturesSupport?: ServerlessV2FeaturesSupport;
};

export const DBEngineVersion1 = awsXmlStruct(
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(51000).annotate({
            expected: "a string with at most 51000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]*$",
          }),
        ),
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
);

export type CreateCustomDBEngineVersionFault = { readonly message?: string };

export const CreateCustomDBEngineVersionFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CustomDBEngineVersionAlreadyExistsFault = {
  readonly message?: string;
};

export const CustomDBEngineVersionAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CustomDBEngineVersionNotFoundFault = { readonly message?: string };

export const CustomDBEngineVersionNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CustomDBEngineVersionQuotaExceededFault = {
  readonly message?: string;
};

export const CustomDBEngineVersionQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type Ec2ImagePropertiesNotSupportedFault = { readonly message?: string };

export const Ec2ImagePropertiesNotSupportedFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidCustomDBEngineVersionStateFault = {
  readonly message?: string;
};

export const InvalidCustomDBEngineVersionStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBCapacityReservationRequest = {
  readonly DBCapacityReservationName: string;
  readonly DBInstanceClass: string;
  readonly Engine: string;
  readonly CapacityPerAvailabilityZone: number;
  readonly AvailabilityZones: globalThis.ReadonlyArray<string>;
  readonly EndDate?: string;
  readonly StartDate?: string;
  readonly CommitmentDuration?: number;
  readonly LicenseModel?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBCapacityReservationRequest = Schema.Struct({
  DBCapacityReservationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
      }),
    ),
  DBInstanceClass: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^db\\.[0-9a-z]{2,6}\\.[0-9a-z\\.]{4,20}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^db\\.[0-9a-z]{2,6}\\.[0-9a-z\\.]{4,20}$",
      }),
    ),
  Engine: Schema.String,
  CapacityPerAvailabilityZone: Schema.Finite,
  AvailabilityZones: awsXmlList(
    Schema.Array(Schema.String),
    "AvailabilityZone",
    true,
  ),
  EndDate: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  CommitmentDuration: Schema.optionalKey(Schema.Finite),
  LicenseModel: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateDBCapacityReservationResponse = {
  readonly DBCapacityReservation?: DBCapacityReservation;
};

export const CreateDBCapacityReservationResponse = awsXmlStruct(
  Schema.Struct({
    DBCapacityReservation: Schema.optionalKey(DBCapacityReservation),
  }),
);

export type DBCapacityReservationAlreadyExistsFault = {
  readonly message?: string;
};

export const DBCapacityReservationAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBCapacityReservationUnsupportedFault = {
  readonly message?: string;
};

export const DBCapacityReservationUnsupportedFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InsufficientDBInstanceCapacityFault = { readonly message?: string };

export const InsufficientDBInstanceCapacityFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBClusterMessage = {
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly BackupRetentionPeriod?: number;
  readonly CharacterSetName?: string;
  readonly DatabaseName?: string;
  readonly DBClusterIdentifier: string;
  readonly DBClusterParameterGroupName?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly DBSubnetGroupName?: string;
  readonly Engine: string;
  readonly EngineVersion?: string;
  readonly Port?: number;
  readonly MasterUsername?: string;
  readonly MasterUserPassword?: string;
  readonly OptionGroupName?: string;
  readonly PreferredBackupWindow?: string;
  readonly PreferredMaintenanceWindow?: string;
  readonly ReplicationSourceIdentifier?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly StorageEncrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly PreSignedUrl?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly BacktrackWindow?: number;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly EngineMode?: string;
  readonly ScalingConfiguration?: ScalingConfiguration;
  readonly RdsCustomClusterConfiguration?: RdsCustomClusterConfiguration;
  readonly DBClusterInstanceClass?: string;
  readonly AllocatedStorage?: number;
  readonly StorageType?: string;
  readonly Iops?: number;
  readonly PubliclyAccessible?: boolean;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly DeletionProtection?: boolean;
  readonly GlobalClusterIdentifier?: string;
  readonly EnableHttpEndpoint?: boolean;
  readonly CopyTagsToSnapshot?: boolean;
  readonly Domain?: string;
  readonly DomainIAMRoleName?: string;
  readonly EnableGlobalWriteForwarding?: boolean;
  readonly NetworkType?: string;
  readonly ServerlessV2ScalingConfiguration?: ServerlessV2ScalingConfiguration;
  readonly MonitoringInterval?: number;
  readonly MonitoringRoleArn?: string;
  readonly DatabaseInsightsMode?: DatabaseInsightsMode;
  readonly EnablePerformanceInsights?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly EnableLimitlessDatabase?: boolean;
  readonly ClusterScalabilityType?: ClusterScalabilityType;
  readonly DBSystemId?: string;
  readonly ManageMasterUserPassword?: boolean;
  readonly EnableLocalWriteForwarding?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
  readonly CACertificateIdentifier?: string;
  readonly EngineLifecycleSupport?: string;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly MasterUserAuthenticationType?: MasterUserAuthenticationType;
  readonly WithExpressConfiguration?: boolean;
  readonly AssociatedRoles?: globalThis.ReadonlyArray<DBClusterAssociatedRole>;
};

export const CreateDBClusterMessage = Schema.Struct({
  AvailabilityZones: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
  ),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
  Port: Schema.optionalKey(Schema.Finite),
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
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
  EnableCloudwatchLogsExports: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  EngineMode: Schema.optionalKey(Schema.String),
  ScalingConfiguration: Schema.optionalKey(ScalingConfiguration),
  RdsCustomClusterConfiguration: Schema.optionalKey(
    RdsCustomClusterConfiguration,
  ),
  DBClusterInstanceClass: Schema.optionalKey(Schema.String),
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
  StorageType: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  GlobalClusterIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
        }),
      ),
  ),
  EnableHttpEndpoint: Schema.optionalKey(Schema.Boolean),
  CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
  Domain: Schema.optionalKey(Schema.String),
  DomainIAMRoleName: Schema.optionalKey(Schema.String),
  EnableGlobalWriteForwarding: Schema.optionalKey(Schema.Boolean),
  NetworkType: Schema.optionalKey(Schema.String),
  ServerlessV2ScalingConfiguration: Schema.optionalKey(
    ServerlessV2ScalingConfiguration,
  ),
  MonitoringInterval: Schema.optionalKey(Schema.Finite),
  MonitoringRoleArn: Schema.optionalKey(Schema.String),
  DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
  EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
  PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
  PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
      Schema.Array(DBClusterAssociatedRole)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(15).annotate({
            expected: "a value with a length of at most 15",
          }),
        ),
      "DBClusterAssociatedRole",
      true,
    ),
  ),
});

export type CreateDBClusterResult = { readonly DBCluster?: DBCluster };

export const CreateDBClusterResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type DBClusterAlreadyExistsFault = { readonly message?: string };

export const DBClusterAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSubnetGroupDoesNotCoverEnoughAZs = { readonly message?: string };

export const DBSubnetGroupDoesNotCoverEnoughAZs = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSubnetGroupNotFoundFault = { readonly message?: string };

export const DBSubnetGroupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DomainNotFoundFault = { readonly message?: string };

export const DomainNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type GlobalClusterNotFoundFault = { readonly message?: string };

export const GlobalClusterNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InsufficientStorageClusterCapacityFault = {
  readonly message?: string;
};

export const InsufficientStorageClusterCapacityFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBSubnetGroupFault = { readonly message?: string };

export const InvalidDBSubnetGroupFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBSubnetGroupStateFault = { readonly message?: string };

export const InvalidDBSubnetGroupStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidGlobalClusterStateFault = { readonly message?: string };

export const InvalidGlobalClusterStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidSubnet = { readonly message?: string };

export const InvalidSubnet = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidVPCNetworkStateFault = { readonly message?: string };

export const InvalidVPCNetworkStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type NetworkTypeNotSupported = { readonly message?: string };

export const NetworkTypeNotSupported = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type StorageTypeNotSupportedFault = { readonly message?: string };

export const StorageTypeNotSupportedFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type VpcEncryptionControlViolationException = {
  readonly message?: string;
};

export const VpcEncryptionControlViolationException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBClusterEndpointMessage = {
  readonly DBClusterIdentifier: string;
  readonly DBClusterEndpointIdentifier: string;
  readonly EndpointType: string;
  readonly StaticMembers?: globalThis.ReadonlyArray<string>;
  readonly ExcludedMembers?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBClusterEndpointMessage = Schema.Struct({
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
});

export type DBClusterEndpoint1 = {
  readonly DBClusterEndpointIdentifier?: string;
  readonly DBClusterIdentifier?: string;
  readonly DBClusterEndpointResourceIdentifier?: string;
  readonly Endpoint?: string;
  readonly Status?: string;
  readonly EndpointType?: string;
  readonly CustomEndpointType?: string;
  readonly StaticMembers?: globalThis.ReadonlyArray<string>;
  readonly ExcludedMembers?: globalThis.ReadonlyArray<string>;
  readonly DBClusterEndpointArn?: string;
};

export const DBClusterEndpoint1 = awsXmlStruct(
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
);

export type DBClusterEndpointAlreadyExistsFault = { readonly message?: string };

export const DBClusterEndpointAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBClusterEndpointQuotaExceededFault = { readonly message?: string };

export const DBClusterEndpointQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBClusterParameterGroupMessage = {
  readonly DBClusterParameterGroupName: string;
  readonly DBParameterGroupFamily: string;
  readonly Description: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBClusterParameterGroupMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.String,
  DBParameterGroupFamily: Schema.String,
  Description: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateDBClusterParameterGroupResult = {
  readonly DBClusterParameterGroup?: DBClusterParameterGroup;
};

export const CreateDBClusterParameterGroupResult = awsXmlStruct(
  Schema.Struct({
    DBClusterParameterGroup: Schema.optionalKey(DBClusterParameterGroup),
  }),
);

export type CreateDBClusterSnapshotMessage = {
  readonly DBClusterSnapshotIdentifier: string;
  readonly DBClusterIdentifier: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBClusterSnapshotMessage = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.String,
  DBClusterIdentifier: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateDBClusterSnapshotResult = {
  readonly DBClusterSnapshot?: DBClusterSnapshot;
};

export const CreateDBClusterSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBClusterSnapshot: Schema.optionalKey(DBClusterSnapshot) }),
);

export type CreateDBInstanceMessage = {
  readonly DBName?: string;
  readonly DBInstanceIdentifier: string;
  readonly AllocatedStorage?: number;
  readonly DBInstanceClass: string;
  readonly Engine: string;
  readonly MasterUsername?: string;
  readonly MasterUserPassword?: string;
  readonly DBSecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly AvailabilityZone?: string;
  readonly DBSubnetGroupName?: string;
  readonly PreferredMaintenanceWindow?: string;
  readonly DBParameterGroupName?: string;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly Port?: number;
  readonly MultiAZ?: boolean;
  readonly EngineVersion?: string;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly LicenseModel?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupName?: string;
  readonly CharacterSetName?: string;
  readonly NcharCharacterSetName?: string;
  readonly PubliclyAccessible?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly DBClusterIdentifier?: string;
  readonly StorageType?: string;
  readonly TdeCredentialArn?: string;
  readonly TdeCredentialPassword?: string;
  readonly StorageEncrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly Domain?: string;
  readonly DomainFqdn?: string;
  readonly DomainOu?: string;
  readonly DomainAuthSecretArn?: string;
  readonly DomainDnsIps?: globalThis.ReadonlyArray<string>;
  readonly CopyTagsToSnapshot?: boolean;
  readonly MonitoringInterval?: number;
  readonly MonitoringRoleArn?: string;
  readonly DomainIAMRoleName?: string;
  readonly PromotionTier?: number;
  readonly Timezone?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly DatabaseInsightsMode?: DatabaseInsightsMode;
  readonly EnablePerformanceInsights?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly DeletionProtection?: boolean;
  readonly MaxAllocatedStorage?: number;
  readonly EnableCustomerOwnedIp?: boolean;
  readonly NetworkType?: string;
  readonly BackupTarget?: string;
  readonly CustomIamInstanceProfile?: string;
  readonly DBSystemId?: string;
  readonly CACertificateIdentifier?: string;
  readonly ManageMasterUserPassword?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
  readonly MultiTenant?: boolean;
  readonly DedicatedLogVolume?: boolean;
  readonly EngineLifecycleSupport?: string;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolume>;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly DBCapacityReservationIdentifier?: string;
  readonly MasterUserAuthenticationType?: MasterUserAuthenticationType;
};

export const CreateDBInstanceMessage = Schema.Struct({
  DBName: Schema.optionalKey(Schema.String),
  DBInstanceIdentifier: Schema.String,
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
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
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  EngineVersion: Schema.optionalKey(Schema.String),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  LicenseModel: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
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
  MonitoringInterval: Schema.optionalKey(Schema.Finite),
  MonitoringRoleArn: Schema.optionalKey(Schema.String),
  DomainIAMRoleName: Schema.optionalKey(Schema.String),
  PromotionTier: Schema.optionalKey(Schema.Finite),
  Timezone: Schema.optionalKey(Schema.String),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
  EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
  PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
  PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
  EnableCloudwatchLogsExports: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  ProcessorFeatures: Schema.optionalKey(
    awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
  ),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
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
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
  ),
  MasterUserAuthenticationType: Schema.optionalKey(
    MasterUserAuthenticationType,
  ),
});

export type CreateDBInstanceResult = { readonly DBInstance?: DBInstance };

export const CreateDBInstanceResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type AuthorizationNotFoundFault = { readonly message?: string };

export const AuthorizationNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type BackupPolicyNotFoundFault = { readonly message?: string };

export const BackupPolicyNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CertificateNotFoundFault = { readonly message?: string };

export const CertificateNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBInstanceAlreadyExistsFault = { readonly message?: string };

export const DBInstanceAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ProvisionedIopsNotAvailableInAZFault = {
  readonly message?: string;
};

export const ProvisionedIopsNotAvailableInAZFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type TenantDatabaseQuotaExceededFault = { readonly message?: string };

export const TenantDatabaseQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBInstanceReadReplicaMessage = {
  readonly DBInstanceIdentifier: string;
  readonly SourceDBInstanceIdentifier?: string;
  readonly DBInstanceClass?: string;
  readonly AvailabilityZone?: string;
  readonly Port?: number;
  readonly MultiAZ?: boolean;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupName?: string;
  readonly DBParameterGroupName?: string;
  readonly PubliclyAccessible?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly DBSubnetGroupName?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly StorageType?: string;
  readonly CopyTagsToSnapshot?: boolean;
  readonly MonitoringInterval?: number;
  readonly MonitoringRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly PreSignedUrl?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly DatabaseInsightsMode?: DatabaseInsightsMode;
  readonly EnablePerformanceInsights?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly UseDefaultProcessorFeatures?: boolean;
  readonly DeletionProtection?: boolean;
  readonly Domain?: string;
  readonly DomainIAMRoleName?: string;
  readonly DomainFqdn?: string;
  readonly DomainOu?: string;
  readonly DomainAuthSecretArn?: string;
  readonly DomainDnsIps?: globalThis.ReadonlyArray<string>;
  readonly ReplicaMode?: ReplicaMode;
  readonly EnableCustomerOwnedIp?: boolean;
  readonly NetworkType?: string;
  readonly MaxAllocatedStorage?: number;
  readonly BackupTarget?: string;
  readonly CustomIamInstanceProfile?: string;
  readonly AllocatedStorage?: number;
  readonly SourceDBClusterIdentifier?: string;
  readonly DedicatedLogVolume?: boolean;
  readonly UpgradeStorageConfig?: boolean;
  readonly CACertificateIdentifier?: string;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolume>;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly DBCapacityReservationIdentifier?: string;
};

export const CreateDBInstanceReadReplicaMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  SourceDBInstanceIdentifier: Schema.optionalKey(Schema.String),
  DBInstanceClass: Schema.optionalKey(Schema.String),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  Iops: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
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
  MonitoringInterval: Schema.optionalKey(Schema.Finite),
  MonitoringRoleArn: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  PreSignedUrl: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
  EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
  PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
  PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
  BackupTarget: Schema.optionalKey(Schema.String),
  CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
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
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
  ),
});

export type CreateDBInstanceReadReplicaResult = {
  readonly DBInstance?: DBInstance;
};

export const CreateDBInstanceReadReplicaResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type DBSubnetGroupNotAllowedFault = { readonly message?: string };

export const DBSubnetGroupNotAllowedFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBParameterGroupMessage = {
  readonly DBParameterGroupName: string;
  readonly DBParameterGroupFamily: string;
  readonly Description: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBParameterGroupMessage = Schema.Struct({
  DBParameterGroupName: Schema.String,
  DBParameterGroupFamily: Schema.String,
  Description: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateDBParameterGroupResult = {
  readonly DBParameterGroup?: DBParameterGroup;
};

export const CreateDBParameterGroupResult = awsXmlStruct(
  Schema.Struct({ DBParameterGroup: Schema.optionalKey(DBParameterGroup) }),
);

export type CreateDBProxyRequest = {
  readonly DBProxyName: string;
  readonly EngineFamily: EngineFamily;
  readonly DefaultAuthScheme?: DefaultAuthScheme;
  readonly Auth?: globalThis.ReadonlyArray<UserAuthConfig>;
  readonly RoleArn: string;
  readonly VpcSubnetIds: globalThis.ReadonlyArray<string>;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly RequireTLS?: boolean;
  readonly IdleClientTimeout?: number;
  readonly DebugLogging?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly EndpointNetworkType?: EndpointNetworkType;
  readonly TargetConnectionNetworkType?: TargetConnectionNetworkType;
};

export const CreateDBProxyRequest = Schema.Struct({
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  EngineFamily: EngineFamily,
  DefaultAuthScheme: Schema.optionalKey(DefaultAuthScheme),
  Auth: Schema.optionalKey(
    awsXmlList(
      Schema.Array(UserAuthConfig)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      "member",
      true,
    ),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  VpcSubnetIds: awsXmlList(Schema.Array(Schema.String), "member", true),
  VpcSecurityGroupIds: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  RequireTLS: Schema.optionalKey(Schema.Boolean),
  IdleClientTimeout: Schema.optionalKey(Schema.Finite),
  DebugLogging: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
  TargetConnectionNetworkType: Schema.optionalKey(TargetConnectionNetworkType),
});

export type CreateDBProxyResponse = { readonly DBProxy?: DBProxy };

export const CreateDBProxyResponse = awsXmlStruct(
  Schema.Struct({ DBProxy: Schema.optionalKey(DBProxy) }),
);

export type DBProxyAlreadyExistsFault = { readonly message?: string };

export const DBProxyAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBProxyQuotaExceededFault = { readonly message?: string };

export const DBProxyQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBProxyEndpointRequest = {
  readonly DBProxyName: string;
  readonly DBProxyEndpointName: string;
  readonly VpcSubnetIds: globalThis.ReadonlyArray<string>;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly TargetRole?: DBProxyEndpointTargetRole;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly EndpointNetworkType?: EndpointNetworkType;
};

export const CreateDBProxyEndpointRequest = Schema.Struct({
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  DBProxyEndpointName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  VpcSubnetIds: awsXmlList(Schema.Array(Schema.String), "member", true),
  VpcSecurityGroupIds: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  TargetRole: Schema.optionalKey(DBProxyEndpointTargetRole),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
});

export type CreateDBProxyEndpointResponse = {
  readonly DBProxyEndpoint?: DBProxyEndpoint;
};

export const CreateDBProxyEndpointResponse = awsXmlStruct(
  Schema.Struct({ DBProxyEndpoint: Schema.optionalKey(DBProxyEndpoint) }),
);

export type DBProxyEndpointAlreadyExistsFault = { readonly message?: string };

export const DBProxyEndpointAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBProxyEndpointQuotaExceededFault = { readonly message?: string };

export const DBProxyEndpointQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBProxyStateFault = { readonly message?: string };

export const InvalidDBProxyStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBSecurityGroupMessage = {
  readonly DBSecurityGroupName: string;
  readonly DBSecurityGroupDescription: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBSecurityGroupMessage = Schema.Struct({
  DBSecurityGroupName: Schema.String,
  DBSecurityGroupDescription: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateDBSecurityGroupResult = {
  readonly DBSecurityGroup?: DBSecurityGroup;
};

export const CreateDBSecurityGroupResult = awsXmlStruct(
  Schema.Struct({ DBSecurityGroup: Schema.optionalKey(DBSecurityGroup) }),
);

export type DBSecurityGroupAlreadyExistsFault = { readonly message?: string };

export const DBSecurityGroupAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSecurityGroupNotSupportedFault = { readonly message?: string };

export const DBSecurityGroupNotSupportedFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSecurityGroupQuotaExceededFault = { readonly message?: string };

export const DBSecurityGroupQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBShardGroupMessage = {
  readonly DBShardGroupIdentifier: string;
  readonly DBClusterIdentifier: string;
  readonly ComputeRedundancy?: number;
  readonly MaxACU: number;
  readonly MinACU?: number;
  readonly PubliclyAccessible?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBShardGroupMessage = Schema.Struct({
  DBShardGroupIdentifier: Schema.String,
  DBClusterIdentifier: Schema.String,
  ComputeRedundancy: Schema.optionalKey(Schema.Finite),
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
});

export type DBShardGroup1 = {
  readonly DBShardGroupResourceId?: string;
  readonly DBShardGroupIdentifier?: string;
  readonly DBClusterIdentifier?: string;
  readonly MaxACU?: number;
  readonly MinACU?: number;
  readonly ComputeRedundancy?: number;
  readonly Status?: string;
  readonly PubliclyAccessible?: boolean;
  readonly Endpoint?: string;
  readonly DBShardGroupArn?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const DBShardGroup1 = awsXmlStruct(
  Schema.Struct({
    DBShardGroupResourceId: Schema.optionalKey(Schema.String),
    DBShardGroupIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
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
    ComputeRedundancy: Schema.optionalKey(Schema.Finite),
    Status: Schema.optionalKey(Schema.String),
    PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
    Endpoint: Schema.optionalKey(Schema.String),
    DBShardGroupArn: Schema.optionalKey(Schema.String),
    TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }),
);

export type DBShardGroupAlreadyExistsFault = { readonly message?: string };

export const DBShardGroupAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type MaxDBShardGroupLimitReached = { readonly message?: string };

export const MaxDBShardGroupLimitReached = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type UnsupportedDBEngineVersionFault = { readonly message?: string };

export const UnsupportedDBEngineVersionFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateDBSnapshotMessage = {
  readonly DBSnapshotIdentifier: string;
  readonly DBInstanceIdentifier: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBSnapshotMessage = Schema.Struct({
  DBSnapshotIdentifier: Schema.String,
  DBInstanceIdentifier: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateDBSnapshotResult = { readonly DBSnapshot?: DBSnapshot };

export const CreateDBSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBSnapshot: Schema.optionalKey(DBSnapshot) }),
);

export type CreateDBSubnetGroupMessage = {
  readonly DBSubnetGroupName: string;
  readonly DBSubnetGroupDescription: string;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBSubnetGroupMessage = Schema.Struct({
  DBSubnetGroupName: Schema.String,
  DBSubnetGroupDescription: Schema.String,
  SubnetIds: awsXmlList(Schema.Array(Schema.String), "SubnetIdentifier", true),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateDBSubnetGroupResult = {
  readonly DBSubnetGroup?: DBSubnetGroup;
};

export const CreateDBSubnetGroupResult = awsXmlStruct(
  Schema.Struct({ DBSubnetGroup: Schema.optionalKey(DBSubnetGroup) }),
);

export type DBSubnetGroupAlreadyExistsFault = { readonly message?: string };

export const DBSubnetGroupAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSubnetGroupQuotaExceededFault = { readonly message?: string };

export const DBSubnetGroupQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DBSubnetQuotaExceededFault = { readonly message?: string };

export const DBSubnetQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateEventSubscriptionMessage = {
  readonly SubscriptionName: string;
  readonly SnsTopicArn: string;
  readonly SourceType?: string;
  readonly EventCategories?: globalThis.ReadonlyArray<string>;
  readonly SourceIds?: globalThis.ReadonlyArray<string>;
  readonly Enabled?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateEventSubscriptionMessage = Schema.Struct({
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
});

export type CreateEventSubscriptionResult = {
  readonly EventSubscription?: EventSubscription;
};

export const CreateEventSubscriptionResult = awsXmlStruct(
  Schema.Struct({ EventSubscription: Schema.optionalKey(EventSubscription) }),
);

export type EventSubscriptionQuotaExceededFault = { readonly message?: string };

export const EventSubscriptionQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SNSInvalidTopicFault = { readonly message?: string };

export const SNSInvalidTopicFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SNSNoAuthorizationFault = { readonly message?: string };

export const SNSNoAuthorizationFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SNSTopicArnNotFoundFault = { readonly message?: string };

export const SNSTopicArnNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SubscriptionAlreadyExistFault = { readonly message?: string };

export const SubscriptionAlreadyExistFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SubscriptionCategoryNotFoundFault = { readonly message?: string };

export const SubscriptionCategoryNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateGlobalClusterMessage = {
  readonly GlobalClusterIdentifier: string;
  readonly SourceDBClusterIdentifier?: string;
  readonly Engine?: string;
  readonly EngineVersion?: string;
  readonly EngineLifecycleSupport?: string;
  readonly DeletionProtection?: boolean;
  readonly DatabaseName?: string;
  readonly StorageEncrypted?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateGlobalClusterMessage = Schema.Struct({
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  SourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
  Engine: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  EngineLifecycleSupport: Schema.optionalKey(Schema.String),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  DatabaseName: Schema.optionalKey(Schema.String),
  StorageEncrypted: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateGlobalClusterResult = {
  readonly GlobalCluster?: GlobalCluster;
};

export const CreateGlobalClusterResult = awsXmlStruct(
  Schema.Struct({ GlobalCluster: Schema.optionalKey(GlobalCluster) }),
);

export type GlobalClusterAlreadyExistsFault = { readonly message?: string };

export const GlobalClusterAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type GlobalClusterQuotaExceededFault = { readonly message?: string };

export const GlobalClusterQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBShardGroupStateFault = { readonly message?: string };

export const InvalidDBShardGroupStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateIntegrationMessage = {
  readonly SourceArn: string;
  readonly TargetArn: string;
  readonly IntegrationName: string;
  readonly KMSKeyId?: string;
  readonly AdditionalEncryptionContext?: EncryptionContextMap;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly DataFilter?: string;
  readonly Description?: string;
};

export const CreateIntegrationMessage = Schema.Struct({
  SourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:(cluster|db):[a-z][a-z0-9]*(-[a-z0-9]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:(cluster|db):[a-z][a-z0-9]*(-[a-z0-9]+)*$",
      }),
    ),
  TargetArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  IntegrationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  KMSKeyId: Schema.optionalKey(Schema.String),
  AdditionalEncryptionContext: Schema.optionalKey(
    awsXmlMap(EncryptionContextMap, "key", "value", false, true),
  ),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  DataFilter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(25600).annotate({
          expected: "a string with at most 25600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp('^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$', "u"),
        ).annotate({
          expected:
            'a string matching the RegExp ^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$',
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type Integration1 = {
  readonly SourceArn?: string;
  readonly TargetArn?: string;
  readonly IntegrationName?: string;
  readonly IntegrationArn?: string;
  readonly KMSKeyId?: string;
  readonly AdditionalEncryptionContext?: EncryptionContextMap;
  readonly Status?: IntegrationStatus;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly DataFilter?: string;
  readonly Description?: string;
  readonly CreateTime?: string;
  readonly Errors?: globalThis.ReadonlyArray<IntegrationError>;
};

export const Integration1 = awsXmlStruct(
  Schema.Struct({
    SourceArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:(cluster|db):[a-z][a-z0-9]*(-[a-z0-9]+)*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:(cluster|db):[a-z][a-z0-9]*(-[a-z0-9]+)*$",
          }),
        ),
    ),
    TargetArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    IntegrationName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
    IntegrationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[a-z\\-]*:rds(-[a-z]*)?:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          }),
        ),
    ),
    KMSKeyId: Schema.optionalKey(Schema.String),
    AdditionalEncryptionContext: Schema.optionalKey(
      awsXmlMap(EncryptionContextMap, "key", "value", false, true),
    ),
    Status: Schema.optionalKey(IntegrationStatus),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
    DataFilter: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(25600).annotate({
            expected: "a string with at most 25600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp('^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$', "u"),
          ).annotate({
            expected:
              'a string matching the RegExp ^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$',
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    ),
    CreateTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Errors: Schema.optionalKey(
      awsXmlList(Schema.Array(IntegrationError), "IntegrationError", true),
    ),
  }),
);

export type IntegrationAlreadyExistsFault = { readonly message?: string };

export const IntegrationAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type IntegrationConflictOperationFault = { readonly message?: string };

export const IntegrationConflictOperationFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type IntegrationQuotaExceededFault = { readonly message?: string };

export const IntegrationQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateOptionGroupMessage = {
  readonly OptionGroupName: string;
  readonly EngineName: string;
  readonly MajorEngineVersion: string;
  readonly OptionGroupDescription: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateOptionGroupMessage = Schema.Struct({
  OptionGroupName: Schema.String,
  EngineName: Schema.String,
  MajorEngineVersion: Schema.String,
  OptionGroupDescription: Schema.String,
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type CreateOptionGroupResult = { readonly OptionGroup?: OptionGroup };

export const CreateOptionGroupResult = awsXmlStruct(
  Schema.Struct({ OptionGroup: Schema.optionalKey(OptionGroup) }),
);

export type CreateTenantDatabaseMessage = {
  readonly DBInstanceIdentifier: string;
  readonly TenantDBName: string;
  readonly MasterUsername: string;
  readonly MasterUserPassword?: string;
  readonly CharacterSetName?: string;
  readonly NcharCharacterSetName?: string;
  readonly ManageMasterUserPassword?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateTenantDatabaseMessage = Schema.Struct({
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
});

export type CreateTenantDatabaseResult = {
  readonly TenantDatabase?: TenantDatabase;
};

export const CreateTenantDatabaseResult = awsXmlStruct(
  Schema.Struct({ TenantDatabase: Schema.optionalKey(TenantDatabase) }),
);

export type TenantDatabaseAlreadyExistsFault = { readonly message?: string };

export const TenantDatabaseAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteBlueGreenDeploymentRequest = {
  readonly BlueGreenDeploymentIdentifier: string;
  readonly DeleteTarget?: boolean;
};

export const DeleteBlueGreenDeploymentRequest = Schema.Struct({
  BlueGreenDeploymentIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  DeleteTarget: Schema.optionalKey(Schema.Boolean),
});

export type DeleteBlueGreenDeploymentResponse = {
  readonly BlueGreenDeployment?: BlueGreenDeployment;
};

export const DeleteBlueGreenDeploymentResponse = awsXmlStruct(
  Schema.Struct({
    BlueGreenDeployment: Schema.optionalKey(BlueGreenDeployment),
  }),
);

export type InvalidBlueGreenDeploymentStateFault = {
  readonly message?: string;
};

export const InvalidBlueGreenDeploymentStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteCustomDBEngineVersionMessage = {
  readonly Engine: string;
  readonly EngineVersion: string;
};

export const DeleteCustomDBEngineVersionMessage = Schema.Struct({
  Engine: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-]{1,35}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-]{1,35}$",
      }),
    ),
  EngineVersion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9_.-]{1,60}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-z0-9_.-]{1,60}$",
      }),
    ),
});

export type DeleteDBClusterMessage = {
  readonly DBClusterIdentifier: string;
  readonly SkipFinalSnapshot?: boolean;
  readonly FinalDBSnapshotIdentifier?: string;
  readonly DeleteAutomatedBackups?: boolean;
};

export const DeleteDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  SkipFinalSnapshot: Schema.optionalKey(Schema.Boolean),
  FinalDBSnapshotIdentifier: Schema.optionalKey(Schema.String),
  DeleteAutomatedBackups: Schema.optionalKey(Schema.Boolean),
});

export type DeleteDBClusterResult = { readonly DBCluster?: DBCluster };

export const DeleteDBClusterResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type DBClusterAutomatedBackupQuotaExceededFault = {
  readonly message?: string;
};

export const DBClusterAutomatedBackupQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteDBClusterAutomatedBackupMessage = {
  readonly DbClusterResourceId: string;
};

export const DeleteDBClusterAutomatedBackupMessage = Schema.Struct({
  DbClusterResourceId: Schema.String,
});

export type DeleteDBClusterAutomatedBackupResult = {
  readonly DBClusterAutomatedBackup?: DBClusterAutomatedBackup;
};

export const DeleteDBClusterAutomatedBackupResult = awsXmlStruct(
  Schema.Struct({
    DBClusterAutomatedBackup: Schema.optionalKey(DBClusterAutomatedBackup),
  }),
);

export type DBClusterAutomatedBackupNotFoundFault = {
  readonly message?: string;
};

export const DBClusterAutomatedBackupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBClusterAutomatedBackupStateFault = {
  readonly message?: string;
};

export const InvalidDBClusterAutomatedBackupStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteDBClusterEndpointMessage = {
  readonly DBClusterEndpointIdentifier: string;
};

export const DeleteDBClusterEndpointMessage = Schema.Struct({
  DBClusterEndpointIdentifier: Schema.String,
});

export type DBClusterEndpointNotFoundFault = { readonly message?: string };

export const DBClusterEndpointNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteDBClusterParameterGroupMessage = {
  readonly DBClusterParameterGroupName: string;
};

export const DeleteDBClusterParameterGroupMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.String,
});

export type InvalidDBParameterGroupStateFault = { readonly message?: string };

export const InvalidDBParameterGroupStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteDBClusterSnapshotMessage = {
  readonly DBClusterSnapshotIdentifier: string;
};

export const DeleteDBClusterSnapshotMessage = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.String,
});

export type DeleteDBClusterSnapshotResult = {
  readonly DBClusterSnapshot?: DBClusterSnapshot;
};

export const DeleteDBClusterSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBClusterSnapshot: Schema.optionalKey(DBClusterSnapshot) }),
);

export type DeleteDBInstanceMessage = {
  readonly DBInstanceIdentifier: string;
  readonly SkipFinalSnapshot?: boolean;
  readonly FinalDBSnapshotIdentifier?: string;
  readonly DeleteAutomatedBackups?: boolean;
};

export const DeleteDBInstanceMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  SkipFinalSnapshot: Schema.optionalKey(Schema.Boolean),
  FinalDBSnapshotIdentifier: Schema.optionalKey(Schema.String),
  DeleteAutomatedBackups: Schema.optionalKey(Schema.Boolean),
});

export type DeleteDBInstanceResult = { readonly DBInstance?: DBInstance };

export const DeleteDBInstanceResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type DBInstanceAutomatedBackupQuotaExceededFault = {
  readonly message?: string;
};

export const DBInstanceAutomatedBackupQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteDBInstanceAutomatedBackupMessage = {
  readonly DbiResourceId?: string;
  readonly DBInstanceAutomatedBackupsArn?: string;
};

export const DeleteDBInstanceAutomatedBackupMessage = awsXmlStruct(
  Schema.Struct({
    DbiResourceId: Schema.optionalKey(Schema.String),
    DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
  }),
);

export type DeleteDBInstanceAutomatedBackupResult = {
  readonly DBInstanceAutomatedBackup?: DBInstanceAutomatedBackup;
};

export const DeleteDBInstanceAutomatedBackupResult = awsXmlStruct(
  Schema.Struct({
    DBInstanceAutomatedBackup: Schema.optionalKey(DBInstanceAutomatedBackup),
  }),
);

export type DBInstanceAutomatedBackupNotFoundFault = {
  readonly message?: string;
};

export const DBInstanceAutomatedBackupNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDBInstanceAutomatedBackupStateFault = {
  readonly message?: string;
};

export const InvalidDBInstanceAutomatedBackupStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteDBParameterGroupMessage = {
  readonly DBParameterGroupName: string;
};

export const DeleteDBParameterGroupMessage = Schema.Struct({
  DBParameterGroupName: Schema.String,
});

export type DeleteDBProxyRequest = { readonly DBProxyName: string };

export const DeleteDBProxyRequest = Schema.Struct({
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
});

export type DeleteDBProxyResponse = { readonly DBProxy?: DBProxy };

export const DeleteDBProxyResponse = awsXmlStruct(
  Schema.Struct({ DBProxy: Schema.optionalKey(DBProxy) }),
);

export type DeleteDBProxyEndpointRequest = {
  readonly DBProxyEndpointName: string;
};

export const DeleteDBProxyEndpointRequest = Schema.Struct({
  DBProxyEndpointName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
});

export type DeleteDBProxyEndpointResponse = {
  readonly DBProxyEndpoint?: DBProxyEndpoint;
};

export const DeleteDBProxyEndpointResponse = awsXmlStruct(
  Schema.Struct({ DBProxyEndpoint: Schema.optionalKey(DBProxyEndpoint) }),
);

export type InvalidDBProxyEndpointStateFault = { readonly message?: string };

export const InvalidDBProxyEndpointStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteDBSecurityGroupMessage = {
  readonly DBSecurityGroupName: string;
};

export const DeleteDBSecurityGroupMessage = Schema.Struct({
  DBSecurityGroupName: Schema.String,
});

export type DeleteDBShardGroupMessage = {
  readonly DBShardGroupIdentifier: string;
};

export const DeleteDBShardGroupMessage = Schema.Struct({
  DBShardGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
});

export type DeleteDBSnapshotMessage = { readonly DBSnapshotIdentifier: string };

export const DeleteDBSnapshotMessage = Schema.Struct({
  DBSnapshotIdentifier: Schema.String,
});

export type DeleteDBSnapshotResult = { readonly DBSnapshot?: DBSnapshot };

export const DeleteDBSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBSnapshot: Schema.optionalKey(DBSnapshot) }),
);

export type DeleteDBSubnetGroupMessage = { readonly DBSubnetGroupName: string };

export const DeleteDBSubnetGroupMessage = Schema.Struct({
  DBSubnetGroupName: Schema.String,
});

export type InvalidDBSubnetStateFault = { readonly message?: string };

export const InvalidDBSubnetStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteEventSubscriptionMessage = {
  readonly SubscriptionName: string;
};

export const DeleteEventSubscriptionMessage = Schema.Struct({
  SubscriptionName: Schema.String,
});

export type DeleteEventSubscriptionResult = {
  readonly EventSubscription?: EventSubscription;
};

export const DeleteEventSubscriptionResult = awsXmlStruct(
  Schema.Struct({ EventSubscription: Schema.optionalKey(EventSubscription) }),
);

export type InvalidEventSubscriptionStateFault = { readonly message?: string };

export const InvalidEventSubscriptionStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteGlobalClusterMessage = {
  readonly GlobalClusterIdentifier: string;
};

export const DeleteGlobalClusterMessage = Schema.Struct({
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
});

export type DeleteGlobalClusterResult = {
  readonly GlobalCluster?: GlobalCluster;
};

export const DeleteGlobalClusterResult = awsXmlStruct(
  Schema.Struct({ GlobalCluster: Schema.optionalKey(GlobalCluster) }),
);

export type DeleteIntegrationMessage = {
  readonly IntegrationIdentifier: string;
};

export const DeleteIntegrationMessage = Schema.Struct({
  IntegrationIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_:\\-\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_:\\-\\/]+$",
      }),
    ),
});

export type InvalidIntegrationStateFault = { readonly message?: string };

export const InvalidIntegrationStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteOptionGroupMessage = { readonly OptionGroupName: string };

export const DeleteOptionGroupMessage = Schema.Struct({
  OptionGroupName: Schema.String,
});

export type InvalidOptionGroupStateFault = { readonly message?: string };

export const InvalidOptionGroupStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteTenantDatabaseMessage = {
  readonly DBInstanceIdentifier: string;
  readonly TenantDBName: string;
  readonly SkipFinalSnapshot?: boolean;
  readonly FinalDBSnapshotIdentifier?: string;
};

export const DeleteTenantDatabaseMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  TenantDBName: Schema.String,
  SkipFinalSnapshot: Schema.optionalKey(Schema.Boolean),
  FinalDBSnapshotIdentifier: Schema.optionalKey(Schema.String),
});

export type DeleteTenantDatabaseResult = {
  readonly TenantDatabase?: TenantDatabase;
};

export const DeleteTenantDatabaseResult = awsXmlStruct(
  Schema.Struct({ TenantDatabase: Schema.optionalKey(TenantDatabase) }),
);

export type DeregisterDBProxyTargetsRequest = {
  readonly DBProxyName: string;
  readonly TargetGroupName?: string;
  readonly DBInstanceIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly DBClusterIdentifiers?: globalThis.ReadonlyArray<string>;
};

export const DeregisterDBProxyTargetsRequest = Schema.Struct({
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  TargetGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
        }),
      ),
  ),
  DBInstanceIdentifiers: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  DBClusterIdentifiers: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
});

export type DeregisterDBProxyTargetsResponse = {
  readonly [x: string]: Schema.Json;
};

export const DeregisterDBProxyTargetsResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DBProxyTargetNotFoundFault = { readonly message?: string };

export const DBProxyTargetNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DescribeAccountAttributesMessage = { readonly [x: string]: never };

export const DescribeAccountAttributesMessage = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type AccountAttributesMessage = {
  readonly AccountQuotas?: globalThis.ReadonlyArray<AccountQuota>;
};

export const AccountAttributesMessage = awsXmlStruct(
  Schema.Struct({
    AccountQuotas: Schema.optionalKey(
      awsXmlList(Schema.Array(AccountQuota), "AccountQuota", true),
    ),
  }),
);

export type DescribeBlueGreenDeploymentsRequest = {
  readonly BlueGreenDeploymentIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeBlueGreenDeploymentsRequest = awsXmlStruct(
  Schema.Struct({
    BlueGreenDeploymentIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeBlueGreenDeploymentsResponse = {
  readonly BlueGreenDeployments?: globalThis.ReadonlyArray<BlueGreenDeployment>;
  readonly Marker?: string;
};

export const DescribeBlueGreenDeploymentsResponse = awsXmlStruct(
  Schema.Struct({
    BlueGreenDeployments: Schema.optionalKey(
      awsXmlList(Schema.Array(BlueGreenDeployment), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeCertificatesMessage = {
  readonly CertificateIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeCertificatesMessage = awsXmlStruct(
  Schema.Struct({
    CertificateIdentifier: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type CertificateMessage = {
  readonly DefaultCertificateForNewLaunches?: string;
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
  readonly Marker?: string;
};

export const CertificateMessage = awsXmlStruct(
  Schema.Struct({
    DefaultCertificateForNewLaunches: Schema.optionalKey(Schema.String),
    Certificates: Schema.optionalKey(
      awsXmlList(Schema.Array(Certificate), "Certificate", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBCapacityReservationsRequest = {
  readonly DBCapacityReservationIdentifier?: string;
  readonly Marker?: string;
  readonly MaxRecords?: number;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeDBCapacityReservationsRequest = awsXmlStruct(
  Schema.Struct({
    DBCapacityReservationIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
  }),
);

export type DescribeDBCapacityReservationsResponse = {
  readonly DBCapacityReservations?: globalThis.ReadonlyArray<DBCapacityReservation>;
  readonly Marker?: string;
};

export const DescribeDBCapacityReservationsResponse = awsXmlStruct(
  Schema.Struct({
    DBCapacityReservations: Schema.optionalKey(
      awsXmlList(Schema.Array(DBCapacityReservation), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBClusterAutomatedBackupsMessage = {
  readonly DbClusterResourceId?: string;
  readonly DBClusterIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBClusterAutomatedBackupsMessage = awsXmlStruct(
  Schema.Struct({
    DbClusterResourceId: Schema.optionalKey(Schema.String),
    DBClusterIdentifier: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DBClusterAutomatedBackupMessage = {
  readonly Marker?: string;
  readonly DBClusterAutomatedBackups?: globalThis.ReadonlyArray<DBClusterAutomatedBackup>;
};

export const DBClusterAutomatedBackupMessage = awsXmlStruct(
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
);

export type DescribeDBClusterBacktracksMessage = {
  readonly DBClusterIdentifier: string;
  readonly BacktrackIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBClusterBacktracksMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  BacktrackIdentifier: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBClusterBacktrackMessage = {
  readonly Marker?: string;
  readonly DBClusterBacktracks?: globalThis.ReadonlyArray<DBClusterBacktrack>;
};

export const DBClusterBacktrackMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBClusterBacktracks: Schema.optionalKey(
      awsXmlList(Schema.Array(DBClusterBacktrack), "DBClusterBacktrack", true),
    ),
  }),
);

export type DBClusterBacktrackNotFoundFault = { readonly message?: string };

export const DBClusterBacktrackNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DescribeDBClusterEndpointsMessage = {
  readonly DBClusterIdentifier?: string;
  readonly DBClusterEndpointIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBClusterEndpointsMessage = awsXmlStruct(
  Schema.Struct({
    DBClusterIdentifier: Schema.optionalKey(Schema.String),
    DBClusterEndpointIdentifier: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DBClusterEndpointMessage = {
  readonly Marker?: string;
  readonly DBClusterEndpoints?: globalThis.ReadonlyArray<DBClusterEndpoint>;
};

export const DBClusterEndpointMessage = awsXmlStruct(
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
);

export type DescribeDBClusterParameterGroupsMessage = {
  readonly DBClusterParameterGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBClusterParameterGroupsMessage = awsXmlStruct(
  Schema.Struct({
    DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DBClusterParameterGroupsMessage = {
  readonly Marker?: string;
  readonly DBClusterParameterGroups?: globalThis.ReadonlyArray<DBClusterParameterGroup>;
};

export const DBClusterParameterGroupsMessage = awsXmlStruct(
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
);

export type DescribeDBClusterParametersMessage = {
  readonly DBClusterParameterGroupName: string;
  readonly Source?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBClusterParametersMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.String,
  Source: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBClusterParameterGroupDetails = {
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Marker?: string;
};

export const DBClusterParameterGroupDetails = awsXmlStruct(
  Schema.Struct({
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "Parameter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBClusterSnapshotAttributesMessage = {
  readonly DBClusterSnapshotIdentifier: string;
};

export const DescribeDBClusterSnapshotAttributesMessage = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.String,
});

export type DescribeDBClusterSnapshotAttributesResult = {
  readonly DBClusterSnapshotAttributesResult?: DBClusterSnapshotAttributesResult;
};

export const DescribeDBClusterSnapshotAttributesResult = awsXmlStruct(
  Schema.Struct({
    DBClusterSnapshotAttributesResult: Schema.optionalKey(
      DBClusterSnapshotAttributesResult,
    ),
  }),
);

export type DescribeDBClusterSnapshotsMessage = {
  readonly DBClusterIdentifier?: string;
  readonly DBClusterSnapshotIdentifier?: string;
  readonly SnapshotType?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly IncludeShared?: boolean;
  readonly IncludePublic?: boolean;
  readonly DbClusterResourceId?: string;
};

export const DescribeDBClusterSnapshotsMessage = awsXmlStruct(
  Schema.Struct({
    DBClusterIdentifier: Schema.optionalKey(Schema.String),
    DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
    SnapshotType: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
    IncludeShared: Schema.optionalKey(Schema.Boolean),
    IncludePublic: Schema.optionalKey(Schema.Boolean),
    DbClusterResourceId: Schema.optionalKey(Schema.String),
  }),
);

export type DBClusterSnapshotMessage = {
  readonly Marker?: string;
  readonly DBClusterSnapshots?: globalThis.ReadonlyArray<DBClusterSnapshot>;
};

export const DBClusterSnapshotMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBClusterSnapshots: Schema.optionalKey(
      awsXmlList(Schema.Array(DBClusterSnapshot), "DBClusterSnapshot", true),
    ),
  }),
);

export type DescribeDBClustersMessage = {
  readonly DBClusterIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly IncludeShared?: boolean;
};

export const DescribeDBClustersMessage = awsXmlStruct(
  Schema.Struct({
    DBClusterIdentifier: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
    IncludeShared: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DBClusterMessage = {
  readonly Marker?: string;
  readonly DBClusters?: globalThis.ReadonlyArray<DBCluster>;
};

export const DBClusterMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBClusters: Schema.optionalKey(
      awsXmlList(Schema.Array(DBCluster), "DBCluster", true),
    ),
  }),
);

export type DescribeDBEngineVersionsMessage = {
  readonly Engine?: string;
  readonly EngineVersion?: string;
  readonly DBParameterGroupFamily?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly DefaultOnly?: boolean;
  readonly ListSupportedCharacterSets?: boolean;
  readonly ListSupportedTimezones?: boolean;
  readonly IncludeAll?: boolean;
};

export const DescribeDBEngineVersionsMessage = awsXmlStruct(
  Schema.Struct({
    Engine: Schema.optionalKey(Schema.String),
    EngineVersion: Schema.optionalKey(Schema.String),
    DBParameterGroupFamily: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
    DefaultOnly: Schema.optionalKey(Schema.Boolean),
    ListSupportedCharacterSets: Schema.optionalKey(Schema.Boolean),
    ListSupportedTimezones: Schema.optionalKey(Schema.Boolean),
    IncludeAll: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DBEngineVersionMessage = {
  readonly Marker?: string;
  readonly DBEngineVersions?: globalThis.ReadonlyArray<DBEngineVersion>;
};

export const DBEngineVersionMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBEngineVersions: Schema.optionalKey(
      awsXmlList(Schema.Array(DBEngineVersion), "DBEngineVersion", true),
    ),
  }),
);

export type DescribeDBInstanceAutomatedBackupsMessage = {
  readonly DbiResourceId?: string;
  readonly DBInstanceIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly DBInstanceAutomatedBackupsArn?: string;
};

export const DescribeDBInstanceAutomatedBackupsMessage = awsXmlStruct(
  Schema.Struct({
    DbiResourceId: Schema.optionalKey(Schema.String),
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
    DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
  }),
);

export type DBInstanceAutomatedBackupMessage = {
  readonly Marker?: string;
  readonly DBInstanceAutomatedBackups?: globalThis.ReadonlyArray<DBInstanceAutomatedBackup>;
};

export const DBInstanceAutomatedBackupMessage = awsXmlStruct(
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
);

export type DescribeDBInstancesMessage = {
  readonly DBInstanceIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBInstancesMessage = awsXmlStruct(
  Schema.Struct({
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DBInstanceMessage = {
  readonly Marker?: string;
  readonly DBInstances?: globalThis.ReadonlyArray<DBInstance>;
};

export const DBInstanceMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBInstances: Schema.optionalKey(
      awsXmlList(Schema.Array(DBInstance), "DBInstance", true),
    ),
  }),
);

export type DescribeDBLogFilesMessage = {
  readonly DBInstanceIdentifier: string;
  readonly FilenameContains?: string;
  readonly FileLastWritten?: number;
  readonly FileSize?: number;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBLogFilesMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  FilenameContains: Schema.optionalKey(Schema.String),
  FileLastWritten: Schema.optionalKey(Schema.Finite),
  FileSize: Schema.optionalKey(Schema.Finite),
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBLogFilesResponse = {
  readonly DescribeDBLogFiles?: globalThis.ReadonlyArray<DescribeDBLogFilesDetails>;
  readonly Marker?: string;
};

export const DescribeDBLogFilesResponse = awsXmlStruct(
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
);

export type DBInstanceNotReadyFault = { readonly message?: string };

export const DBInstanceNotReadyFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DescribeDBMajorEngineVersionsRequest = {
  readonly Engine?: string;
  readonly MajorEngineVersion?: string;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBMajorEngineVersionsRequest = awsXmlStruct(
  Schema.Struct({
    Engine: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
    MajorEngineVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(340).annotate({
          expected: "a string with at most 340 code points",
        }),
      ),
    ),
    MaxRecords: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeDBMajorEngineVersionsResponse = {
  readonly DBMajorEngineVersions?: globalThis.ReadonlyArray<DBMajorEngineVersion>;
  readonly Marker?: string;
};

export const DescribeDBMajorEngineVersionsResponse = awsXmlStruct(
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
);

export type DescribeDBParameterGroupsMessage = {
  readonly DBParameterGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBParameterGroupsMessage = awsXmlStruct(
  Schema.Struct({
    DBParameterGroupName: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DBParameterGroupsMessage = {
  readonly Marker?: string;
  readonly DBParameterGroups?: globalThis.ReadonlyArray<DBParameterGroup>;
};

export const DBParameterGroupsMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBParameterGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(DBParameterGroup), "DBParameterGroup", true),
    ),
  }),
);

export type DescribeDBParametersMessage = {
  readonly DBParameterGroupName: string;
  readonly Source?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBParametersMessage = Schema.Struct({
  DBParameterGroupName: Schema.String,
  Source: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBParameterGroupDetails = {
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Marker?: string;
};

export const DBParameterGroupDetails = awsXmlStruct(
  Schema.Struct({
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "Parameter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBProxiesRequest = {
  readonly DBProxyName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBProxiesRequest = awsXmlStruct(
  Schema.Struct({
    DBProxyName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeDBProxiesResponse = {
  readonly DBProxies?: globalThis.ReadonlyArray<DBProxy>;
  readonly Marker?: string;
};

export const DescribeDBProxiesResponse = awsXmlStruct(
  Schema.Struct({
    DBProxies: Schema.optionalKey(
      awsXmlList(Schema.Array(DBProxy), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBProxyEndpointsRequest = {
  readonly DBProxyName?: string;
  readonly DBProxyEndpointName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBProxyEndpointsRequest = awsXmlStruct(
  Schema.Struct({
    DBProxyName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
    DBProxyEndpointName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeDBProxyEndpointsResponse = {
  readonly DBProxyEndpoints?: globalThis.ReadonlyArray<DBProxyEndpoint>;
  readonly Marker?: string;
};

export const DescribeDBProxyEndpointsResponse = awsXmlStruct(
  Schema.Struct({
    DBProxyEndpoints: Schema.optionalKey(
      awsXmlList(Schema.Array(DBProxyEndpoint), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBProxyTargetGroupsRequest = {
  readonly DBProxyName: string;
  readonly TargetGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBProxyTargetGroupsRequest = Schema.Struct({
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  TargetGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
        }),
      ),
  ),
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  Marker: Schema.optionalKey(Schema.String),
  MaxRecords: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(20).annotate({
        expected: "a value greater than or equal to 20",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
});

export type DescribeDBProxyTargetGroupsResponse = {
  readonly TargetGroups?: globalThis.ReadonlyArray<DBProxyTargetGroup>;
  readonly Marker?: string;
};

export const DescribeDBProxyTargetGroupsResponse = awsXmlStruct(
  Schema.Struct({
    TargetGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(DBProxyTargetGroup), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBProxyTargetsRequest = {
  readonly DBProxyName: string;
  readonly TargetGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBProxyTargetsRequest = Schema.Struct({
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  TargetGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
        }),
      ),
  ),
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  Marker: Schema.optionalKey(Schema.String),
  MaxRecords: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(20).annotate({
        expected: "a value greater than or equal to 20",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
});

export type DescribeDBProxyTargetsResponse = {
  readonly Targets?: globalThis.ReadonlyArray<DBProxyTarget>;
  readonly Marker?: string;
};

export const DescribeDBProxyTargetsResponse = awsXmlStruct(
  Schema.Struct({
    Targets: Schema.optionalKey(
      awsXmlList(Schema.Array(DBProxyTarget), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBRecommendationsMessage = {
  readonly LastUpdatedAfter?: string;
  readonly LastUpdatedBefore?: string;
  readonly Locale?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBRecommendationsMessage = awsXmlStruct(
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
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DBRecommendationsMessage = {
  readonly DBRecommendations?: globalThis.ReadonlyArray<DBRecommendation>;
  readonly Marker?: string;
};

export const DBRecommendationsMessage = awsXmlStruct(
  Schema.Struct({
    DBRecommendations: Schema.optionalKey(
      awsXmlList(Schema.Array(DBRecommendation), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBSecurityGroupsMessage = {
  readonly DBSecurityGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBSecurityGroupsMessage = awsXmlStruct(
  Schema.Struct({
    DBSecurityGroupName: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DBSecurityGroupMessage = {
  readonly Marker?: string;
  readonly DBSecurityGroups?: globalThis.ReadonlyArray<DBSecurityGroup>;
};

export const DBSecurityGroupMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBSecurityGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(DBSecurityGroup), "DBSecurityGroup", true),
    ),
  }),
);

export type DescribeDBShardGroupsMessage = {
  readonly DBShardGroupIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBShardGroupsMessage = awsXmlStruct(
  Schema.Struct({
    DBShardGroupIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
          }),
        ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeDBShardGroupsResponse = {
  readonly DBShardGroups?: globalThis.ReadonlyArray<DBShardGroup>;
  readonly Marker?: string;
};

export const DescribeDBShardGroupsResponse = awsXmlStruct(
  Schema.Struct({
    DBShardGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(DBShardGroup), "DBShardGroup", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeDBSnapshotAttributesMessage = {
  readonly DBSnapshotIdentifier: string;
};

export const DescribeDBSnapshotAttributesMessage = Schema.Struct({
  DBSnapshotIdentifier: Schema.String,
});

export type DescribeDBSnapshotAttributesResult = {
  readonly DBSnapshotAttributesResult?: DBSnapshotAttributesResult;
};

export const DescribeDBSnapshotAttributesResult = awsXmlStruct(
  Schema.Struct({
    DBSnapshotAttributesResult: Schema.optionalKey(DBSnapshotAttributesResult),
  }),
);

export type DescribeDBSnapshotTenantDatabasesMessage = {
  readonly DBInstanceIdentifier?: string;
  readonly DBSnapshotIdentifier?: string;
  readonly SnapshotType?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly DbiResourceId?: string;
};

export const DescribeDBSnapshotTenantDatabasesMessage = awsXmlStruct(
  Schema.Struct({
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
    SnapshotType: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
    DbiResourceId: Schema.optionalKey(Schema.String),
  }),
);

export type DBSnapshotTenantDatabasesMessage = {
  readonly Marker?: string;
  readonly DBSnapshotTenantDatabases?: globalThis.ReadonlyArray<DBSnapshotTenantDatabase>;
};

export const DBSnapshotTenantDatabasesMessage = awsXmlStruct(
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
);

export type DescribeDBSnapshotsMessage = {
  readonly DBInstanceIdentifier?: string;
  readonly DBSnapshotIdentifier?: string;
  readonly SnapshotType?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly IncludeShared?: boolean;
  readonly IncludePublic?: boolean;
  readonly DbiResourceId?: string;
};

export const DescribeDBSnapshotsMessage = awsXmlStruct(
  Schema.Struct({
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
    SnapshotType: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
    IncludeShared: Schema.optionalKey(Schema.Boolean),
    IncludePublic: Schema.optionalKey(Schema.Boolean),
    DbiResourceId: Schema.optionalKey(Schema.String),
  }),
);

export type DBSnapshotMessage = {
  readonly Marker?: string;
  readonly DBSnapshots?: globalThis.ReadonlyArray<DBSnapshot>;
};

export const DBSnapshotMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBSnapshots: Schema.optionalKey(
      awsXmlList(Schema.Array(DBSnapshot), "DBSnapshot", true),
    ),
  }),
);

export type DescribeDBSubnetGroupsMessage = {
  readonly DBSubnetGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBSubnetGroupsMessage = awsXmlStruct(
  Schema.Struct({
    DBSubnetGroupName: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DBSubnetGroupMessage = {
  readonly Marker?: string;
  readonly DBSubnetGroups?: globalThis.ReadonlyArray<DBSubnetGroup>;
};

export const DBSubnetGroupMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    DBSubnetGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(DBSubnetGroup), "DBSubnetGroup", true),
    ),
  }),
);

export type DescribeEngineDefaultClusterParametersMessage = {
  readonly DBParameterGroupFamily: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeEngineDefaultClusterParametersMessage = Schema.Struct({
  DBParameterGroupFamily: Schema.String,
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeEngineDefaultClusterParametersResult = {
  readonly EngineDefaults?: EngineDefaults;
};

export const DescribeEngineDefaultClusterParametersResult = awsXmlStruct(
  Schema.Struct({ EngineDefaults: Schema.optionalKey(EngineDefaults) }),
);

export type DescribeEngineDefaultParametersMessage = {
  readonly DBParameterGroupFamily: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeEngineDefaultParametersMessage = Schema.Struct({
  DBParameterGroupFamily: Schema.String,
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeEngineDefaultParametersResult = {
  readonly EngineDefaults?: EngineDefaults;
};

export const DescribeEngineDefaultParametersResult = awsXmlStruct(
  Schema.Struct({ EngineDefaults: Schema.optionalKey(EngineDefaults) }),
);

export type DescribeEventCategoriesMessage = {
  readonly SourceType?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeEventCategoriesMessage = awsXmlStruct(
  Schema.Struct({
    SourceType: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
  }),
);

export type EventCategoriesMessage = {
  readonly EventCategoriesMapList?: globalThis.ReadonlyArray<EventCategoriesMap>;
};

export const EventCategoriesMessage = awsXmlStruct(
  Schema.Struct({
    EventCategoriesMapList: Schema.optionalKey(
      awsXmlList(Schema.Array(EventCategoriesMap), "EventCategoriesMap", true),
    ),
  }),
);

export type DescribeEventSubscriptionsMessage = {
  readonly SubscriptionName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeEventSubscriptionsMessage = awsXmlStruct(
  Schema.Struct({
    SubscriptionName: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type EventSubscriptionsMessage = {
  readonly Marker?: string;
  readonly EventSubscriptionsList?: globalThis.ReadonlyArray<EventSubscription>;
};

export const EventSubscriptionsMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    EventSubscriptionsList: Schema.optionalKey(
      awsXmlList(Schema.Array(EventSubscription), "EventSubscription", true),
    ),
  }),
);

export type DescribeEventsMessage = {
  readonly SourceIdentifier?: string;
  readonly SourceType?: SourceType;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly Duration?: number;
  readonly EventCategories?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeEventsMessage = awsXmlStruct(
  Schema.Struct({
    SourceIdentifier: Schema.optionalKey(Schema.String),
    SourceType: Schema.optionalKey(SourceType),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Duration: Schema.optionalKey(Schema.Finite),
    EventCategories: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type EventsMessage = {
  readonly Marker?: string;
  readonly Events?: globalThis.ReadonlyArray<Event>;
};

export const EventsMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    Events: Schema.optionalKey(awsXmlList(Schema.Array(Event), "Event", true)),
  }),
);

export type DescribeExportTasksMessage = {
  readonly ExportTaskIdentifier?: string;
  readonly SourceArn?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
  readonly SourceType?: ExportSourceType;
};

export const DescribeExportTasksMessage = awsXmlStruct(
  Schema.Struct({
    ExportTaskIdentifier: Schema.optionalKey(Schema.String),
    SourceArn: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(20).annotate({
          expected: "a value greater than or equal to 20",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    SourceType: Schema.optionalKey(ExportSourceType),
  }),
);

export type ExportTasksMessage = {
  readonly Marker?: string;
  readonly ExportTasks?: globalThis.ReadonlyArray<ExportTask>;
};

export const ExportTasksMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    ExportTasks: Schema.optionalKey(
      awsXmlList(Schema.Array(ExportTask), "ExportTask", true),
    ),
  }),
);

export type DescribeGlobalClustersMessage = {
  readonly GlobalClusterIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeGlobalClustersMessage = awsXmlStruct(
  Schema.Struct({
    GlobalClusterIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
          }),
        ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type GlobalClustersMessage = {
  readonly Marker?: string;
  readonly GlobalClusters?: globalThis.ReadonlyArray<GlobalCluster>;
};

export const GlobalClustersMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    GlobalClusters: Schema.optionalKey(
      awsXmlList(Schema.Array(GlobalCluster), "GlobalClusterMember", true),
    ),
  }),
);

export type DescribeIntegrationsMessage = {
  readonly IntegrationIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeIntegrationsMessage = awsXmlStruct(
  Schema.Struct({
    IntegrationIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9_:\\-\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9_:\\-\\/]+$",
          }),
        ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(340).annotate({
          expected: "a string with at most 340 code points",
        }),
      ),
    ),
  }),
);

export type DescribeIntegrationsResponse = {
  readonly Marker?: string;
  readonly Integrations?: globalThis.ReadonlyArray<Integration>;
};

export const DescribeIntegrationsResponse = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(340).annotate({
          expected: "a string with at most 340 code points",
        }),
      ),
    ),
    Integrations: Schema.optionalKey(
      awsXmlList(Schema.Array(Integration), "Integration", true),
    ),
  }),
);

export type DescribeOptionGroupOptionsMessage = {
  readonly EngineName: string;
  readonly MajorEngineVersion?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeOptionGroupOptionsMessage = Schema.Struct({
  EngineName: Schema.String,
  MajorEngineVersion: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type OptionGroupOptionsMessage = {
  readonly OptionGroupOptions?: globalThis.ReadonlyArray<OptionGroupOption>;
  readonly Marker?: string;
};

export const OptionGroupOptionsMessage = awsXmlStruct(
  Schema.Struct({
    OptionGroupOptions: Schema.optionalKey(
      awsXmlList(Schema.Array(OptionGroupOption), "OptionGroupOption", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeOptionGroupsMessage = {
  readonly OptionGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
  readonly EngineName?: string;
  readonly MajorEngineVersion?: string;
};

export const DescribeOptionGroupsMessage = awsXmlStruct(
  Schema.Struct({
    OptionGroupName: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    EngineName: Schema.optionalKey(Schema.String),
    MajorEngineVersion: Schema.optionalKey(Schema.String),
  }),
);

export type OptionGroups = {
  readonly OptionGroupsList?: globalThis.ReadonlyArray<OptionGroup>;
  readonly Marker?: string;
};

export const OptionGroups = awsXmlStruct(
  Schema.Struct({
    OptionGroupsList: Schema.optionalKey(
      awsXmlList(Schema.Array(OptionGroup), "OptionGroup", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeOrderableDBInstanceOptionsMessage = {
  readonly Engine: string;
  readonly EngineVersion?: string;
  readonly DBInstanceClass?: string;
  readonly LicenseModel?: string;
  readonly AvailabilityZoneGroup?: string;
  readonly Vpc?: boolean;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeOrderableDBInstanceOptionsMessage = Schema.Struct({
  Engine: Schema.String,
  EngineVersion: Schema.optionalKey(Schema.String),
  DBInstanceClass: Schema.optionalKey(Schema.String),
  LicenseModel: Schema.optionalKey(Schema.String),
  AvailabilityZoneGroup: Schema.optionalKey(Schema.String),
  Vpc: Schema.optionalKey(Schema.Boolean),
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type OrderableDBInstanceOptionsMessage = {
  readonly OrderableDBInstanceOptions?: globalThis.ReadonlyArray<OrderableDBInstanceOption>;
  readonly Marker?: string;
};

export const OrderableDBInstanceOptionsMessage = awsXmlStruct(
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
);

export type DescribePendingMaintenanceActionsMessage = {
  readonly ResourceIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribePendingMaintenanceActionsMessage = awsXmlStruct(
  Schema.Struct({
    ResourceIdentifier: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(Schema.Finite),
  }),
);

export type PendingMaintenanceActionsMessage = {
  readonly PendingMaintenanceActions?: globalThis.ReadonlyArray<ResourcePendingMaintenanceActions>;
  readonly Marker?: string;
};

export const PendingMaintenanceActionsMessage = awsXmlStruct(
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
);

export type DescribeReservedDBInstancesMessage = {
  readonly ReservedDBInstanceId?: string;
  readonly ReservedDBInstancesOfferingId?: string;
  readonly DBInstanceClass?: string;
  readonly Duration?: string;
  readonly ProductDescription?: string;
  readonly OfferingType?: string;
  readonly MultiAZ?: boolean;
  readonly LeaseId?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeReservedDBInstancesMessage = awsXmlStruct(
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
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ReservedDBInstanceMessage = {
  readonly Marker?: string;
  readonly ReservedDBInstances?: globalThis.ReadonlyArray<ReservedDBInstance>;
};

export const ReservedDBInstanceMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    ReservedDBInstances: Schema.optionalKey(
      awsXmlList(Schema.Array(ReservedDBInstance), "ReservedDBInstance", true),
    ),
  }),
);

export type ReservedDBInstanceNotFoundFault = { readonly message?: string };

export const ReservedDBInstanceNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DescribeReservedDBInstancesOfferingsMessage = {
  readonly ReservedDBInstancesOfferingId?: string;
  readonly DBInstanceClass?: string;
  readonly Duration?: string;
  readonly ProductDescription?: string;
  readonly OfferingType?: string;
  readonly MultiAZ?: boolean;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeReservedDBInstancesOfferingsMessage = awsXmlStruct(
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
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ReservedDBInstancesOfferingMessage = {
  readonly Marker?: string;
  readonly ReservedDBInstancesOfferings?: globalThis.ReadonlyArray<ReservedDBInstancesOffering>;
};

export const ReservedDBInstancesOfferingMessage = awsXmlStruct(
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
);

export type ReservedDBInstancesOfferingNotFoundFault = {
  readonly message?: string;
};

export const ReservedDBInstancesOfferingNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DescribeServerlessV2PlatformVersionsMessage = {
  readonly ServerlessV2PlatformVersion?: string;
  readonly Engine?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly DefaultOnly?: boolean;
  readonly IncludeAll?: boolean;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeServerlessV2PlatformVersionsMessage = awsXmlStruct(
  Schema.Struct({
    ServerlessV2PlatformVersion: Schema.optionalKey(Schema.String),
    Engine: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    DefaultOnly: Schema.optionalKey(Schema.Boolean),
    IncludeAll: Schema.optionalKey(Schema.Boolean),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ServerlessV2PlatformVersionsMessage = {
  readonly Marker?: string;
  readonly ServerlessV2PlatformVersions?: globalThis.ReadonlyArray<ServerlessV2PlatformVersionInfo>;
};

export const ServerlessV2PlatformVersionsMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    ServerlessV2PlatformVersions: Schema.optionalKey(
      awsXmlList(Schema.Array(ServerlessV2PlatformVersionInfo), "member", true),
    ),
  }),
);

export type DescribeSourceRegionsMessage = {
  readonly RegionName?: string;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeSourceRegionsMessage = awsXmlStruct(
  Schema.Struct({
    RegionName: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
  }),
);

export type SourceRegionMessage = {
  readonly Marker?: string;
  readonly SourceRegions?: globalThis.ReadonlyArray<SourceRegion>;
};

export const SourceRegionMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    SourceRegions: Schema.optionalKey(
      awsXmlList(Schema.Array(SourceRegion), "SourceRegion", true),
    ),
  }),
);

export type DescribeTenantDatabasesMessage = {
  readonly DBInstanceIdentifier?: string;
  readonly TenantDBName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeTenantDatabasesMessage = awsXmlStruct(
  Schema.Struct({
    DBInstanceIdentifier: Schema.optionalKey(Schema.String),
    TenantDBName: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "Filter", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    MaxRecords: Schema.optionalKey(Schema.Finite),
  }),
);

export type TenantDatabasesMessage = {
  readonly Marker?: string;
  readonly TenantDatabases?: globalThis.ReadonlyArray<TenantDatabase>;
};

export const TenantDatabasesMessage = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    TenantDatabases: Schema.optionalKey(
      awsXmlList(Schema.Array(TenantDatabase), "TenantDatabase", true),
    ),
  }),
);

export type DescribeValidDBInstanceModificationsMessage = {
  readonly DBInstanceIdentifier: string;
};

export const DescribeValidDBInstanceModificationsMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
});

export type DescribeValidDBInstanceModificationsResult = {
  readonly ValidDBInstanceModificationsMessage?: ValidDBInstanceModificationsMessage;
};

export const DescribeValidDBInstanceModificationsResult = awsXmlStruct(
  Schema.Struct({
    ValidDBInstanceModificationsMessage: Schema.optionalKey(
      ValidDBInstanceModificationsMessage,
    ),
  }),
);

export type DisableHttpEndpointRequest = { readonly ResourceArn: string };

export const DisableHttpEndpointRequest = Schema.Struct({
  ResourceArn: Schema.String,
});

export type DisableHttpEndpointResponse = {
  readonly ResourceArn?: string;
  readonly HttpEndpointEnabled?: boolean;
};

export const DisableHttpEndpointResponse = awsXmlStruct(
  Schema.Struct({
    ResourceArn: Schema.optionalKey(Schema.String),
    HttpEndpointEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type InvalidResourceStateFault = { readonly message?: string };

export const InvalidResourceStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DownloadDBLogFilePortionMessage = {
  readonly DBInstanceIdentifier: string;
  readonly LogFileName: string;
  readonly Marker?: string;
  readonly NumberOfLines?: number;
};

export const DownloadDBLogFilePortionMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  LogFileName: Schema.String,
  Marker: Schema.optionalKey(Schema.String),
  NumberOfLines: Schema.optionalKey(Schema.Finite),
});

export type DownloadDBLogFilePortionDetails = {
  readonly LogFileData?: string;
  readonly Marker?: string;
  readonly AdditionalDataPending?: boolean;
};

export const DownloadDBLogFilePortionDetails = awsXmlStruct(
  Schema.Struct({
    LogFileData: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    Marker: Schema.optionalKey(Schema.String),
    AdditionalDataPending: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DBLogFileNotFoundFault = { readonly message?: string };

export const DBLogFileNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type EnableHttpEndpointRequest = { readonly ResourceArn: string };

export const EnableHttpEndpointRequest = Schema.Struct({
  ResourceArn: Schema.String,
});

export type EnableHttpEndpointResponse = {
  readonly ResourceArn?: string;
  readonly HttpEndpointEnabled?: boolean;
};

export const EnableHttpEndpointResponse = awsXmlStruct(
  Schema.Struct({
    ResourceArn: Schema.optionalKey(Schema.String),
    HttpEndpointEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type FailoverDBClusterMessage = {
  readonly DBClusterIdentifier: string;
  readonly TargetDBInstanceIdentifier?: string;
};

export const FailoverDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  TargetDBInstanceIdentifier: Schema.optionalKey(Schema.String),
});

export type FailoverDBClusterResult = { readonly DBCluster?: DBCluster };

export const FailoverDBClusterResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type FailoverGlobalClusterMessage = {
  readonly GlobalClusterIdentifier: string;
  readonly TargetDbClusterIdentifier: string;
  readonly AllowDataLoss?: boolean;
  readonly Switchover?: boolean;
};

export const FailoverGlobalClusterMessage = Schema.Struct({
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  TargetDbClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  AllowDataLoss: Schema.optionalKey(Schema.Boolean),
  Switchover: Schema.optionalKey(Schema.Boolean),
});

export type FailoverGlobalClusterResult = {
  readonly GlobalCluster?: GlobalCluster;
};

export const FailoverGlobalClusterResult = awsXmlStruct(
  Schema.Struct({ GlobalCluster: Schema.optionalKey(GlobalCluster) }),
);

export type ListTagsForResourceMessage = {
  readonly ResourceName: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const ListTagsForResourceMessage = Schema.Struct({
  ResourceName: Schema.String,
  Filters: Schema.optionalKey(awsXmlList(Schema.Array(Filter), "Filter", true)),
});

export type TagListMessage = {
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const TagListMessage = awsXmlStruct(
  Schema.Struct({
    TagList: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  }),
);

export type ModifyActivityStreamRequest = {
  readonly ResourceArn?: string;
  readonly AuditPolicyState?: AuditPolicyState;
};

export const ModifyActivityStreamRequest = awsXmlStruct(
  Schema.Struct({
    ResourceArn: Schema.optionalKey(Schema.String),
    AuditPolicyState: Schema.optionalKey(AuditPolicyState),
  }),
);

export type ModifyActivityStreamResponse = {
  readonly KmsKeyId?: string;
  readonly KinesisStreamName?: string;
  readonly Status?: ActivityStreamStatus;
  readonly Mode?: ActivityStreamMode;
  readonly EngineNativeAuditFieldsIncluded?: boolean;
  readonly PolicyStatus?: ActivityStreamPolicyStatus;
};

export const ModifyActivityStreamResponse = awsXmlStruct(
  Schema.Struct({
    KmsKeyId: Schema.optionalKey(Schema.String),
    KinesisStreamName: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(ActivityStreamStatus),
    Mode: Schema.optionalKey(ActivityStreamMode),
    EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
    PolicyStatus: Schema.optionalKey(ActivityStreamPolicyStatus),
  }),
);

export type ModifyCertificatesMessage = {
  readonly CertificateIdentifier?: string;
  readonly RemoveCustomerOverride?: boolean;
};

export const ModifyCertificatesMessage = awsXmlStruct(
  Schema.Struct({
    CertificateIdentifier: Schema.optionalKey(Schema.String),
    RemoveCustomerOverride: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyCertificatesResult = { readonly Certificate?: Certificate };

export const ModifyCertificatesResult = awsXmlStruct(
  Schema.Struct({ Certificate: Schema.optionalKey(Certificate) }),
);

export type ModifyCurrentDBClusterCapacityMessage = {
  readonly DBClusterIdentifier: string;
  readonly Capacity?: number;
  readonly SecondsBeforeTimeout?: number;
  readonly TimeoutAction?: string;
};

export const ModifyCurrentDBClusterCapacityMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  Capacity: Schema.optionalKey(Schema.Finite),
  SecondsBeforeTimeout: Schema.optionalKey(Schema.Finite),
  TimeoutAction: Schema.optionalKey(Schema.String),
});

export type DBClusterCapacityInfo = {
  readonly DBClusterIdentifier?: string;
  readonly PendingCapacity?: number;
  readonly CurrentCapacity?: number;
  readonly SecondsBeforeTimeout?: number;
  readonly TimeoutAction?: string;
};

export const DBClusterCapacityInfo = awsXmlStruct(
  Schema.Struct({
    DBClusterIdentifier: Schema.optionalKey(Schema.String),
    PendingCapacity: Schema.optionalKey(Schema.Finite),
    CurrentCapacity: Schema.optionalKey(Schema.Finite),
    SecondsBeforeTimeout: Schema.optionalKey(Schema.Finite),
    TimeoutAction: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidDBClusterCapacityFault = { readonly message?: string };

export const InvalidDBClusterCapacityFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ModifyCustomDBEngineVersionMessage = {
  readonly Engine: string;
  readonly EngineVersion: string;
  readonly Description?: string;
  readonly Status?: CustomEngineVersionStatus;
};

export const ModifyCustomDBEngineVersionMessage = Schema.Struct({
  Engine: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-]{1,35}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-]{1,35}$",
      }),
    ),
  EngineVersion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9_.-]{1,60}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-z0-9_.-]{1,60}$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  Status: Schema.optionalKey(CustomEngineVersionStatus),
});

export type ModifyDBCapacityReservationRequest = {
  readonly DBCapacityReservationIdentifier: string;
  readonly CapacityPerAvailabilityZone?: number;
  readonly EndDateType?: EndDateType;
  readonly EndDate?: string;
};

export const ModifyDBCapacityReservationRequest = Schema.Struct({
  DBCapacityReservationIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
      }),
    ),
  CapacityPerAvailabilityZone: Schema.optionalKey(Schema.Finite),
  EndDateType: Schema.optionalKey(EndDateType),
  EndDate: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
});

export type ModifyDBCapacityReservationResponse = {
  readonly DBCapacityReservation?: DBCapacityReservation;
};

export const ModifyDBCapacityReservationResponse = awsXmlStruct(
  Schema.Struct({
    DBCapacityReservation: Schema.optionalKey(DBCapacityReservation),
  }),
);

export type ModifyDBClusterMessage = {
  readonly DBClusterIdentifier: string;
  readonly NewDBClusterIdentifier?: string;
  readonly ApplyImmediately?: boolean;
  readonly BackupRetentionPeriod?: number;
  readonly DBClusterParameterGroupName?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Port?: number;
  readonly MasterUserPassword?: string;
  readonly OptionGroupName?: string;
  readonly PreferredBackupWindow?: string;
  readonly PreferredMaintenanceWindow?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly BacktrackWindow?: number;
  readonly CloudwatchLogsExportConfiguration?: CloudwatchLogsExportConfiguration;
  readonly EngineVersion?: string;
  readonly AllowMajorVersionUpgrade?: boolean;
  readonly DBInstanceParameterGroupName?: string;
  readonly Domain?: string;
  readonly DomainIAMRoleName?: string;
  readonly ScalingConfiguration?: ScalingConfiguration;
  readonly DeletionProtection?: boolean;
  readonly EnableHttpEndpoint?: boolean;
  readonly CopyTagsToSnapshot?: boolean;
  readonly EnableGlobalWriteForwarding?: boolean;
  readonly DBClusterInstanceClass?: string;
  readonly AllocatedStorage?: number;
  readonly StorageType?: string;
  readonly Iops?: number;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly NetworkType?: string;
  readonly ServerlessV2ScalingConfiguration?: ServerlessV2ScalingConfiguration;
  readonly MonitoringInterval?: number;
  readonly MonitoringRoleArn?: string;
  readonly DatabaseInsightsMode?: DatabaseInsightsMode;
  readonly EnablePerformanceInsights?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly ManageMasterUserPassword?: boolean;
  readonly RotateMasterUserPassword?: boolean;
  readonly EnableLocalWriteForwarding?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
  readonly EngineMode?: string;
  readonly AllowEngineModeChange?: boolean;
  readonly AwsBackupRecoveryPointArn?: string;
  readonly EnableLimitlessDatabase?: boolean;
  readonly CACertificateIdentifier?: string;
  readonly MasterUserAuthenticationType?: MasterUserAuthenticationType;
  readonly EngineLifecycleSupport?: string;
};

export const ModifyDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  NewDBClusterIdentifier: Schema.optionalKey(Schema.String),
  ApplyImmediately: Schema.optionalKey(Schema.Boolean),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
  ),
  Port: Schema.optionalKey(Schema.Finite),
  MasterUserPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  OptionGroupName: Schema.optionalKey(Schema.String),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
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
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
  StorageType: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  NetworkType: Schema.optionalKey(Schema.String),
  ServerlessV2ScalingConfiguration: Schema.optionalKey(
    ServerlessV2ScalingConfiguration,
  ),
  MonitoringInterval: Schema.optionalKey(Schema.Finite),
  MonitoringRoleArn: Schema.optionalKey(Schema.String),
  DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
  EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
  PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
  PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
  ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  RotateMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  EnableLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
  MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
  EngineMode: Schema.optionalKey(Schema.String),
  AllowEngineModeChange: Schema.optionalKey(Schema.Boolean),
  AwsBackupRecoveryPointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(43).annotate({
        expected: "a string with at least 43 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\\-]+:)?[a-z][a-z0-9\\-]{0,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\\-]+:)?[a-z][a-z0-9\\-]{0,255}$",
        }),
      ),
  ),
  EnableLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
  CACertificateIdentifier: Schema.optionalKey(Schema.String),
  MasterUserAuthenticationType: Schema.optionalKey(
    MasterUserAuthenticationType,
  ),
  EngineLifecycleSupport: Schema.optionalKey(Schema.String),
});

export type ModifyDBClusterResult = { readonly DBCluster?: DBCluster };

export const ModifyDBClusterResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type StorageTypeNotAvailableFault = { readonly message?: string };

export const StorageTypeNotAvailableFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ModifyDBClusterEndpointMessage = {
  readonly DBClusterEndpointIdentifier: string;
  readonly EndpointType?: string;
  readonly StaticMembers?: globalThis.ReadonlyArray<string>;
  readonly ExcludedMembers?: globalThis.ReadonlyArray<string>;
};

export const ModifyDBClusterEndpointMessage = Schema.Struct({
  DBClusterEndpointIdentifier: Schema.String,
  EndpointType: Schema.optionalKey(Schema.String),
  StaticMembers: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  ExcludedMembers: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
});

export type ModifyDBClusterParameterGroupMessage = {
  readonly DBClusterParameterGroupName: string;
  readonly Parameters: globalThis.ReadonlyArray<Parameter>;
};

export const ModifyDBClusterParameterGroupMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.String,
  Parameters: awsXmlList(Schema.Array(Parameter), "Parameter", true),
});

export type DBClusterParameterGroupNameMessage = {
  readonly DBClusterParameterGroupName?: string;
};

export const DBClusterParameterGroupNameMessage = awsXmlStruct(
  Schema.Struct({
    DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
  }),
);

export type ModifyDBClusterSnapshotAttributeMessage = {
  readonly DBClusterSnapshotIdentifier: string;
  readonly AttributeName: string;
  readonly ValuesToAdd?: globalThis.ReadonlyArray<string>;
  readonly ValuesToRemove?: globalThis.ReadonlyArray<string>;
};

export const ModifyDBClusterSnapshotAttributeMessage = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.String,
  AttributeName: Schema.String,
  ValuesToAdd: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
  ),
  ValuesToRemove: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
  ),
});

export type ModifyDBClusterSnapshotAttributeResult = {
  readonly DBClusterSnapshotAttributesResult?: DBClusterSnapshotAttributesResult;
};

export const ModifyDBClusterSnapshotAttributeResult = awsXmlStruct(
  Schema.Struct({
    DBClusterSnapshotAttributesResult: Schema.optionalKey(
      DBClusterSnapshotAttributesResult,
    ),
  }),
);

export type SharedSnapshotQuotaExceededFault = { readonly message?: string };

export const SharedSnapshotQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ModifyDBInstanceMessage = {
  readonly DBInstanceIdentifier: string;
  readonly AllocatedStorage?: number;
  readonly DBInstanceClass?: string;
  readonly DBSubnetGroupName?: string;
  readonly DBSecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly ApplyImmediately?: boolean;
  readonly MasterUserPassword?: string;
  readonly DBParameterGroupName?: string;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly PreferredMaintenanceWindow?: string;
  readonly MultiAZ?: boolean;
  readonly EngineVersion?: string;
  readonly AllowMajorVersionUpgrade?: boolean;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly LicenseModel?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupName?: string;
  readonly NewDBInstanceIdentifier?: string;
  readonly StorageType?: string;
  readonly TdeCredentialArn?: string;
  readonly TdeCredentialPassword?: string;
  readonly CACertificateIdentifier?: string;
  readonly Domain?: string;
  readonly DomainFqdn?: string;
  readonly DomainOu?: string;
  readonly DomainAuthSecretArn?: string;
  readonly DomainDnsIps?: globalThis.ReadonlyArray<string>;
  readonly DisableDomain?: boolean;
  readonly CopyTagsToSnapshot?: boolean;
  readonly MonitoringInterval?: number;
  readonly DBPortNumber?: number;
  readonly PubliclyAccessible?: boolean;
  readonly MonitoringRoleArn?: string;
  readonly DomainIAMRoleName?: string;
  readonly PromotionTier?: number;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly DatabaseInsightsMode?: DatabaseInsightsMode;
  readonly EnablePerformanceInsights?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly CloudwatchLogsExportConfiguration?: CloudwatchLogsExportConfiguration;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly UseDefaultProcessorFeatures?: boolean;
  readonly DeletionProtection?: boolean;
  readonly MaxAllocatedStorage?: number;
  readonly CertificateRotationRestart?: boolean;
  readonly ReplicaMode?: ReplicaMode;
  readonly AutomationMode?: AutomationMode;
  readonly ResumeFullAutomationModeMinutes?: number;
  readonly EnableCustomerOwnedIp?: boolean;
  readonly NetworkType?: string;
  readonly AwsBackupRecoveryPointArn?: string;
  readonly ManageMasterUserPassword?: boolean;
  readonly RotateMasterUserPassword?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
  readonly MultiTenant?: boolean;
  readonly DedicatedLogVolume?: boolean;
  readonly Engine?: string;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<ModifyAdditionalStorageVolume>;
  readonly DBCapacityReservationIdentifier?: string;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly MasterUserAuthenticationType?: MasterUserAuthenticationType;
  readonly EngineLifecycleSupport?: string;
};

export const ModifyDBInstanceMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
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
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  EngineVersion: Schema.optionalKey(Schema.String),
  AllowMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  LicenseModel: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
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
  MonitoringInterval: Schema.optionalKey(Schema.Finite),
  DBPortNumber: Schema.optionalKey(Schema.Finite),
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  MonitoringRoleArn: Schema.optionalKey(Schema.String),
  DomainIAMRoleName: Schema.optionalKey(Schema.String),
  PromotionTier: Schema.optionalKey(Schema.Finite),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  DatabaseInsightsMode: Schema.optionalKey(DatabaseInsightsMode),
  EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
  PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
  PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
  CloudwatchLogsExportConfiguration: Schema.optionalKey(
    CloudwatchLogsExportConfiguration,
  ),
  ProcessorFeatures: Schema.optionalKey(
    awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
  ),
  UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
  CertificateRotationRestart: Schema.optionalKey(Schema.Boolean),
  ReplicaMode: Schema.optionalKey(ReplicaMode),
  AutomationMode: Schema.optionalKey(AutomationMode),
  ResumeFullAutomationModeMinutes: Schema.optionalKey(Schema.Finite),
  EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
  NetworkType: Schema.optionalKey(Schema.String),
  AwsBackupRecoveryPointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(43).annotate({
        expected: "a string with at least 43 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\\-]+:)?[a-z][a-z0-9\\-]{0,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\\-]+:)?[a-z][a-z0-9\\-]{0,255}$",
        }),
      ),
  ),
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
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
  ),
  TagSpecifications: Schema.optionalKey(
    awsXmlList(Schema.Array(TagSpecification), "item", true),
  ),
  MasterUserAuthenticationType: Schema.optionalKey(
    MasterUserAuthenticationType,
  ),
  EngineLifecycleSupport: Schema.optionalKey(Schema.String),
});

export type ModifyDBInstanceResult = { readonly DBInstance?: DBInstance };

export const ModifyDBInstanceResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type DBUpgradeDependencyFailureFault = { readonly message?: string };

export const DBUpgradeDependencyFailureFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ModifyDBParameterGroupMessage = {
  readonly DBParameterGroupName: string;
  readonly Parameters: globalThis.ReadonlyArray<Parameter>;
};

export const ModifyDBParameterGroupMessage = Schema.Struct({
  DBParameterGroupName: Schema.String,
  Parameters: awsXmlList(Schema.Array(Parameter), "Parameter", true),
});

export type DBParameterGroupNameMessage = {
  readonly DBParameterGroupName?: string;
};

export const DBParameterGroupNameMessage = awsXmlStruct(
  Schema.Struct({ DBParameterGroupName: Schema.optionalKey(Schema.String) }),
);

export type ModifyDBProxyRequest = {
  readonly DBProxyName: string;
  readonly NewDBProxyName?: string;
  readonly DefaultAuthScheme?: DefaultAuthScheme;
  readonly Auth?: globalThis.ReadonlyArray<UserAuthConfig>;
  readonly RequireTLS?: boolean;
  readonly IdleClientTimeout?: number;
  readonly DebugLogging?: boolean;
  readonly RoleArn?: string;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
};

export const ModifyDBProxyRequest = Schema.Struct({
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  NewDBProxyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
        }),
      ),
  ),
  DefaultAuthScheme: Schema.optionalKey(DefaultAuthScheme),
  Auth: Schema.optionalKey(
    awsXmlList(
      Schema.Array(UserAuthConfig)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      "member",
      true,
    ),
  ),
  RequireTLS: Schema.optionalKey(Schema.Boolean),
  IdleClientTimeout: Schema.optionalKey(Schema.Finite),
  DebugLogging: Schema.optionalKey(Schema.Boolean),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  SecurityGroups: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
});

export type ModifyDBProxyResponse = { readonly DBProxy?: DBProxy };

export const ModifyDBProxyResponse = awsXmlStruct(
  Schema.Struct({ DBProxy: Schema.optionalKey(DBProxy) }),
);

export type ModifyDBProxyEndpointRequest = {
  readonly DBProxyEndpointName: string;
  readonly NewDBProxyEndpointName?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
};

export const ModifyDBProxyEndpointRequest = Schema.Struct({
  DBProxyEndpointName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  NewDBProxyEndpointName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
        }),
      ),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
});

export type ModifyDBProxyEndpointResponse = {
  readonly DBProxyEndpoint?: DBProxyEndpoint;
};

export const ModifyDBProxyEndpointResponse = awsXmlStruct(
  Schema.Struct({ DBProxyEndpoint: Schema.optionalKey(DBProxyEndpoint) }),
);

export type ModifyDBProxyTargetGroupRequest = {
  readonly TargetGroupName: string;
  readonly DBProxyName: string;
  readonly ConnectionPoolConfig?: ConnectionPoolConfiguration;
  readonly NewName?: string;
};

export const ModifyDBProxyTargetGroupRequest = Schema.Struct({
  TargetGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  ConnectionPoolConfig: Schema.optionalKey(ConnectionPoolConfiguration),
  NewName: Schema.optionalKey(Schema.String),
});

export type ModifyDBProxyTargetGroupResponse = {
  readonly DBProxyTargetGroup?: DBProxyTargetGroup;
};

export const ModifyDBProxyTargetGroupResponse = awsXmlStruct(
  Schema.Struct({ DBProxyTargetGroup: Schema.optionalKey(DBProxyTargetGroup) }),
);

export type ModifyDBRecommendationMessage = {
  readonly RecommendationId: string;
  readonly Locale?: string;
  readonly Status?: string;
  readonly RecommendedActionUpdates?: globalThis.ReadonlyArray<RecommendedActionUpdate>;
};

export const ModifyDBRecommendationMessage = Schema.Struct({
  RecommendationId: Schema.String,
  Locale: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  RecommendedActionUpdates: Schema.optionalKey(
    awsXmlList(Schema.Array(RecommendedActionUpdate), "member", true),
  ),
});

export type DBRecommendationMessage = {
  readonly DBRecommendation?: DBRecommendation;
};

export const DBRecommendationMessage = awsXmlStruct(
  Schema.Struct({ DBRecommendation: Schema.optionalKey(DBRecommendation) }),
);

export type ModifyDBShardGroupMessage = {
  readonly DBShardGroupIdentifier: string;
  readonly MaxACU?: number;
  readonly MinACU?: number;
  readonly ComputeRedundancy?: number;
};

export const ModifyDBShardGroupMessage = Schema.Struct({
  DBShardGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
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
  ComputeRedundancy: Schema.optionalKey(Schema.Finite),
});

export type ModifyDBSnapshotMessage = {
  readonly DBSnapshotIdentifier: string;
  readonly EngineVersion?: string;
  readonly OptionGroupName?: string;
};

export const ModifyDBSnapshotMessage = Schema.Struct({
  DBSnapshotIdentifier: Schema.String,
  EngineVersion: Schema.optionalKey(Schema.String),
  OptionGroupName: Schema.optionalKey(Schema.String),
});

export type ModifyDBSnapshotResult = { readonly DBSnapshot?: DBSnapshot };

export const ModifyDBSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBSnapshot: Schema.optionalKey(DBSnapshot) }),
);

export type ModifyDBSnapshotAttributeMessage = {
  readonly DBSnapshotIdentifier: string;
  readonly AttributeName: string;
  readonly ValuesToAdd?: globalThis.ReadonlyArray<string>;
  readonly ValuesToRemove?: globalThis.ReadonlyArray<string>;
};

export const ModifyDBSnapshotAttributeMessage = Schema.Struct({
  DBSnapshotIdentifier: Schema.String,
  AttributeName: Schema.String,
  ValuesToAdd: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
  ),
  ValuesToRemove: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "AttributeValue", true),
  ),
});

export type ModifyDBSnapshotAttributeResult = {
  readonly DBSnapshotAttributesResult?: DBSnapshotAttributesResult;
};

export const ModifyDBSnapshotAttributeResult = awsXmlStruct(
  Schema.Struct({
    DBSnapshotAttributesResult: Schema.optionalKey(DBSnapshotAttributesResult),
  }),
);

export type ModifyDBSubnetGroupMessage = {
  readonly DBSubnetGroupName: string;
  readonly DBSubnetGroupDescription?: string;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
};

export const ModifyDBSubnetGroupMessage = Schema.Struct({
  DBSubnetGroupName: Schema.String,
  DBSubnetGroupDescription: Schema.optionalKey(Schema.String),
  SubnetIds: awsXmlList(Schema.Array(Schema.String), "SubnetIdentifier", true),
});

export type ModifyDBSubnetGroupResult = {
  readonly DBSubnetGroup?: DBSubnetGroup;
};

export const ModifyDBSubnetGroupResult = awsXmlStruct(
  Schema.Struct({ DBSubnetGroup: Schema.optionalKey(DBSubnetGroup) }),
);

export type SubnetAlreadyInUse = { readonly message?: string };

export const SubnetAlreadyInUse = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ModifyEventSubscriptionMessage = {
  readonly SubscriptionName: string;
  readonly SnsTopicArn?: string;
  readonly SourceType?: string;
  readonly EventCategories?: globalThis.ReadonlyArray<string>;
  readonly Enabled?: boolean;
};

export const ModifyEventSubscriptionMessage = Schema.Struct({
  SubscriptionName: Schema.String,
  SnsTopicArn: Schema.optionalKey(Schema.String),
  SourceType: Schema.optionalKey(Schema.String),
  EventCategories: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "EventCategory", true),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
});

export type ModifyEventSubscriptionResult = {
  readonly EventSubscription?: EventSubscription;
};

export const ModifyEventSubscriptionResult = awsXmlStruct(
  Schema.Struct({ EventSubscription: Schema.optionalKey(EventSubscription) }),
);

export type ModifyGlobalClusterMessage = {
  readonly GlobalClusterIdentifier: string;
  readonly NewGlobalClusterIdentifier?: string;
  readonly DeletionProtection?: boolean;
  readonly EngineVersion?: string;
  readonly AllowMajorVersionUpgrade?: boolean;
};

export const ModifyGlobalClusterMessage = Schema.Struct({
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  NewGlobalClusterIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
        }),
      ),
  ),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  EngineVersion: Schema.optionalKey(Schema.String),
  AllowMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
});

export type ModifyGlobalClusterResult = {
  readonly GlobalCluster?: GlobalCluster;
};

export const ModifyGlobalClusterResult = awsXmlStruct(
  Schema.Struct({ GlobalCluster: Schema.optionalKey(GlobalCluster) }),
);

export type ModifyIntegrationMessage = {
  readonly IntegrationIdentifier: string;
  readonly IntegrationName?: string;
  readonly DataFilter?: string;
  readonly Description?: string;
};

export const ModifyIntegrationMessage = Schema.Struct({
  IntegrationIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_:\\-\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_:\\-\\/]+$",
      }),
    ),
  IntegrationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
        }),
      ),
  ),
  DataFilter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(25600).annotate({
          expected: "a string with at most 25600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp('^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$', "u"),
        ).annotate({
          expected:
            'a string matching the RegExp ^[a-zA-Z0-9_ "\\\\\\-$,*.:?+\\/]*$',
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type ModifyOptionGroupMessage = {
  readonly OptionGroupName: string;
  readonly OptionsToInclude?: globalThis.ReadonlyArray<OptionConfiguration>;
  readonly OptionsToRemove?: globalThis.ReadonlyArray<string>;
  readonly ApplyImmediately?: boolean;
};

export const ModifyOptionGroupMessage = Schema.Struct({
  OptionGroupName: Schema.String,
  OptionsToInclude: Schema.optionalKey(
    awsXmlList(Schema.Array(OptionConfiguration), "OptionConfiguration", true),
  ),
  OptionsToRemove: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  ApplyImmediately: Schema.optionalKey(Schema.Boolean),
});

export type ModifyOptionGroupResult = { readonly OptionGroup?: OptionGroup };

export const ModifyOptionGroupResult = awsXmlStruct(
  Schema.Struct({ OptionGroup: Schema.optionalKey(OptionGroup) }),
);

export type ModifyTenantDatabaseMessage = {
  readonly DBInstanceIdentifier: string;
  readonly TenantDBName: string;
  readonly MasterUserPassword?: string;
  readonly NewTenantDBName?: string;
  readonly ManageMasterUserPassword?: boolean;
  readonly RotateMasterUserPassword?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
};

export const ModifyTenantDatabaseMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  TenantDBName: Schema.String,
  MasterUserPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  NewTenantDBName: Schema.optionalKey(Schema.String),
  ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  RotateMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
});

export type ModifyTenantDatabaseResult = {
  readonly TenantDatabase?: TenantDatabase;
};

export const ModifyTenantDatabaseResult = awsXmlStruct(
  Schema.Struct({ TenantDatabase: Schema.optionalKey(TenantDatabase) }),
);

export type PromoteReadReplicaMessage = {
  readonly DBInstanceIdentifier: string;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
};

export const PromoteReadReplicaMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  TagSpecifications: Schema.optionalKey(
    awsXmlList(Schema.Array(TagSpecification), "item", true),
  ),
});

export type PromoteReadReplicaResult = { readonly DBInstance?: DBInstance };

export const PromoteReadReplicaResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type PromoteReadReplicaDBClusterMessage = {
  readonly DBClusterIdentifier: string;
};

export const PromoteReadReplicaDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
});

export type PromoteReadReplicaDBClusterResult = {
  readonly DBCluster?: DBCluster;
};

export const PromoteReadReplicaDBClusterResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type PurchaseReservedDBInstancesOfferingMessage = {
  readonly ReservedDBInstancesOfferingId: string;
  readonly ReservedDBInstanceId?: string;
  readonly DBInstanceCount?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PurchaseReservedDBInstancesOfferingMessage = Schema.Struct({
  ReservedDBInstancesOfferingId: Schema.String,
  ReservedDBInstanceId: Schema.optionalKey(Schema.String),
  DBInstanceCount: Schema.optionalKey(Schema.Finite),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type PurchaseReservedDBInstancesOfferingResult = {
  readonly ReservedDBInstance?: ReservedDBInstance;
};

export const PurchaseReservedDBInstancesOfferingResult = awsXmlStruct(
  Schema.Struct({ ReservedDBInstance: Schema.optionalKey(ReservedDBInstance) }),
);

export type ReservedDBInstanceAlreadyExistsFault = {
  readonly message?: string;
};

export const ReservedDBInstanceAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ReservedDBInstanceQuotaExceededFault = {
  readonly message?: string;
};

export const ReservedDBInstanceQuotaExceededFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RebootDBClusterMessage = { readonly DBClusterIdentifier: string };

export const RebootDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
});

export type RebootDBClusterResult = { readonly DBCluster?: DBCluster };

export const RebootDBClusterResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type RebootDBInstanceMessage = {
  readonly DBInstanceIdentifier: string;
  readonly ForceFailover?: boolean;
};

export const RebootDBInstanceMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  ForceFailover: Schema.optionalKey(Schema.Boolean),
});

export type RebootDBInstanceResult = { readonly DBInstance?: DBInstance };

export const RebootDBInstanceResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type RebootDBShardGroupMessage = {
  readonly DBShardGroupIdentifier: string;
};

export const RebootDBShardGroupMessage = Schema.Struct({
  DBShardGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
});

export type RegisterDBProxyTargetsRequest = {
  readonly DBProxyName: string;
  readonly TargetGroupName?: string;
  readonly DBInstanceIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly DBClusterIdentifiers?: globalThis.ReadonlyArray<string>;
};

export const RegisterDBProxyTargetsRequest = Schema.Struct({
  DBProxyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
      }),
    ),
  TargetGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z](?:-?[a-zA-Z0-9]+)*$",
        }),
      ),
  ),
  DBInstanceIdentifiers: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  DBClusterIdentifiers: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
});

export type RegisterDBProxyTargetsResponse = {
  readonly DBProxyTargets?: globalThis.ReadonlyArray<DBProxyTarget>;
};

export const RegisterDBProxyTargetsResponse = awsXmlStruct(
  Schema.Struct({
    DBProxyTargets: Schema.optionalKey(
      awsXmlList(Schema.Array(DBProxyTarget), "member", true),
    ),
  }),
);

export type DBProxyTargetAlreadyRegisteredFault = { readonly message?: string };

export const DBProxyTargetAlreadyRegisteredFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InsufficientAvailableIPsInSubnetFault = {
  readonly message?: string;
};

export const InsufficientAvailableIPsInSubnetFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RemoveFromGlobalClusterMessage = {
  readonly GlobalClusterIdentifier: string;
  readonly DbClusterIdentifier: string;
};

export const RemoveFromGlobalClusterMessage = Schema.Struct({
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  DbClusterIdentifier: Schema.String,
});

export type RemoveFromGlobalClusterResult = {
  readonly GlobalCluster?: GlobalCluster;
};

export const RemoveFromGlobalClusterResult = awsXmlStruct(
  Schema.Struct({ GlobalCluster: Schema.optionalKey(GlobalCluster) }),
);

export type RemoveRoleFromDBClusterMessage = {
  readonly DBClusterIdentifier: string;
  readonly RoleArn: string;
  readonly FeatureName?: string;
};

export const RemoveRoleFromDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]*:role\\/.*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:iam::[0-9]*:role\\/.*$",
      }),
    ),
  FeatureName: Schema.optionalKey(Schema.String),
});

export type DBClusterRoleNotFoundFault = { readonly message?: string };

export const DBClusterRoleNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RemoveRoleFromDBInstanceMessage = {
  readonly DBInstanceIdentifier: string;
  readonly RoleArn: string;
  readonly FeatureName: string;
};

export const RemoveRoleFromDBInstanceMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  RoleArn: Schema.String,
  FeatureName: Schema.String,
});

export type DBInstanceRoleNotFoundFault = { readonly message?: string };

export const DBInstanceRoleNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RemoveSourceIdentifierFromSubscriptionMessage = {
  readonly SubscriptionName: string;
  readonly SourceIdentifier: string;
};

export const RemoveSourceIdentifierFromSubscriptionMessage = Schema.Struct({
  SubscriptionName: Schema.String,
  SourceIdentifier: Schema.String,
});

export type RemoveSourceIdentifierFromSubscriptionResult = {
  readonly EventSubscription?: EventSubscription;
};

export const RemoveSourceIdentifierFromSubscriptionResult = awsXmlStruct(
  Schema.Struct({ EventSubscription: Schema.optionalKey(EventSubscription) }),
);

export type RemoveTagsFromResourceMessage = {
  readonly ResourceName: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const RemoveTagsFromResourceMessage = Schema.Struct({
  ResourceName: Schema.String,
  TagKeys: awsXmlList(Schema.Array(Schema.String), "member", true),
});

export type ResetDBClusterParameterGroupMessage = {
  readonly DBClusterParameterGroupName: string;
  readonly ResetAllParameters?: boolean;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
};

export const ResetDBClusterParameterGroupMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.String,
  ResetAllParameters: Schema.optionalKey(Schema.Boolean),
  Parameters: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "Parameter", true),
  ),
});

export type ResetDBParameterGroupMessage = {
  readonly DBParameterGroupName: string;
  readonly ResetAllParameters?: boolean;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
};

export const ResetDBParameterGroupMessage = Schema.Struct({
  DBParameterGroupName: Schema.String,
  ResetAllParameters: Schema.optionalKey(Schema.Boolean),
  Parameters: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "Parameter", true),
  ),
});

export type RestoreDBClusterFromS3Message = {
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly BackupRetentionPeriod?: number;
  readonly CharacterSetName?: string;
  readonly DatabaseName?: string;
  readonly DBClusterIdentifier: string;
  readonly DBClusterParameterGroupName?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly DBSubnetGroupName?: string;
  readonly Engine: string;
  readonly EngineVersion?: string;
  readonly Port?: number;
  readonly MasterUsername: string;
  readonly MasterUserPassword?: string;
  readonly OptionGroupName?: string;
  readonly PreferredBackupWindow?: string;
  readonly PreferredMaintenanceWindow?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly StorageEncrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly SourceEngine: string;
  readonly SourceEngineVersion: string;
  readonly S3BucketName: string;
  readonly S3Prefix?: string;
  readonly S3IngestionRoleArn: string;
  readonly BacktrackWindow?: number;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly DeletionProtection?: boolean;
  readonly CopyTagsToSnapshot?: boolean;
  readonly Domain?: string;
  readonly DomainIAMRoleName?: string;
  readonly StorageType?: string;
  readonly NetworkType?: string;
  readonly ServerlessV2ScalingConfiguration?: ServerlessV2ScalingConfiguration;
  readonly ManageMasterUserPassword?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
  readonly EngineLifecycleSupport?: string;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly AssociatedRoles?: globalThis.ReadonlyArray<DBClusterAssociatedRole>;
};

export const RestoreDBClusterFromS3Message = Schema.Struct({
  AvailabilityZones: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
  ),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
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
  Port: Schema.optionalKey(Schema.Finite),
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
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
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
      Schema.Array(DBClusterAssociatedRole)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(15).annotate({
            expected: "a value with a length of at most 15",
          }),
        ),
      "DBClusterAssociatedRole",
      true,
    ),
  ),
});

export type RestoreDBClusterFromS3Result = { readonly DBCluster?: DBCluster };

export const RestoreDBClusterFromS3Result = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type InvalidS3BucketFault = { readonly message?: string };

export const InvalidS3BucketFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RestoreDBClusterFromSnapshotMessage = {
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly DBClusterIdentifier: string;
  readonly SnapshotIdentifier: string;
  readonly Engine: string;
  readonly EngineVersion?: string;
  readonly Port?: number;
  readonly DBSubnetGroupName?: string;
  readonly DatabaseName?: string;
  readonly OptionGroupName?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly KmsKeyId?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly BacktrackWindow?: number;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly EngineMode?: string;
  readonly ScalingConfiguration?: ScalingConfiguration;
  readonly DBClusterParameterGroupName?: string;
  readonly DeletionProtection?: boolean;
  readonly CopyTagsToSnapshot?: boolean;
  readonly Domain?: string;
  readonly DomainIAMRoleName?: string;
  readonly DBClusterInstanceClass?: string;
  readonly StorageType?: string;
  readonly Iops?: number;
  readonly PubliclyAccessible?: boolean;
  readonly NetworkType?: string;
  readonly ServerlessV2ScalingConfiguration?: ServerlessV2ScalingConfiguration;
  readonly RdsCustomClusterConfiguration?: RdsCustomClusterConfiguration;
  readonly MonitoringInterval?: number;
  readonly MonitoringRoleArn?: string;
  readonly EnablePerformanceInsights?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly EngineLifecycleSupport?: string;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly EnableVPCNetworking?: boolean;
  readonly EnableInternetAccessGateway?: boolean;
  readonly AssociatedRoles?: globalThis.ReadonlyArray<DBClusterAssociatedRole>;
};

export const RestoreDBClusterFromSnapshotMessage = Schema.Struct({
  AvailabilityZones: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "AvailabilityZone", true),
  ),
  DBClusterIdentifier: Schema.String,
  SnapshotIdentifier: Schema.String,
  Engine: Schema.String,
  EngineVersion: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(Schema.String),
  OptionGroupName: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
  ),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  KmsKeyId: Schema.optionalKey(Schema.String),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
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
  Iops: Schema.optionalKey(Schema.Finite),
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  NetworkType: Schema.optionalKey(Schema.String),
  ServerlessV2ScalingConfiguration: Schema.optionalKey(
    ServerlessV2ScalingConfiguration,
  ),
  RdsCustomClusterConfiguration: Schema.optionalKey(
    RdsCustomClusterConfiguration,
  ),
  MonitoringInterval: Schema.optionalKey(Schema.Finite),
  MonitoringRoleArn: Schema.optionalKey(Schema.String),
  EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
  PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
  PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  EngineLifecycleSupport: Schema.optionalKey(Schema.String),
  TagSpecifications: Schema.optionalKey(
    awsXmlList(Schema.Array(TagSpecification), "item", true),
  ),
  EnableVPCNetworking: Schema.optionalKey(Schema.Boolean),
  EnableInternetAccessGateway: Schema.optionalKey(Schema.Boolean),
  AssociatedRoles: Schema.optionalKey(
    awsXmlList(
      Schema.Array(DBClusterAssociatedRole)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(15).annotate({
            expected: "a value with a length of at most 15",
          }),
        ),
      "DBClusterAssociatedRole",
      true,
    ),
  ),
});

export type RestoreDBClusterFromSnapshotResult = {
  readonly DBCluster?: DBCluster;
};

export const RestoreDBClusterFromSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type InsufficientDBClusterCapacityFault = { readonly message?: string };

export const InsufficientDBClusterCapacityFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidRestoreFault = { readonly message?: string };

export const InvalidRestoreFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RestoreDBClusterToPointInTimeMessage = {
  readonly DBClusterIdentifier: string;
  readonly RestoreType?: string;
  readonly SourceDBClusterIdentifier?: string;
  readonly RestoreToTime?: string;
  readonly UseLatestRestorableTime?: boolean;
  readonly Port?: number;
  readonly DBSubnetGroupName?: string;
  readonly OptionGroupName?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly KmsKeyId?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly BacktrackWindow?: number;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly DBClusterParameterGroupName?: string;
  readonly DeletionProtection?: boolean;
  readonly CopyTagsToSnapshot?: boolean;
  readonly Domain?: string;
  readonly DomainIAMRoleName?: string;
  readonly DBClusterInstanceClass?: string;
  readonly StorageType?: string;
  readonly PubliclyAccessible?: boolean;
  readonly Iops?: number;
  readonly NetworkType?: string;
  readonly SourceDbClusterResourceId?: string;
  readonly ServerlessV2ScalingConfiguration?: ServerlessV2ScalingConfiguration;
  readonly ScalingConfiguration?: ScalingConfiguration;
  readonly EngineMode?: string;
  readonly RdsCustomClusterConfiguration?: RdsCustomClusterConfiguration;
  readonly MonitoringInterval?: number;
  readonly MonitoringRoleArn?: string;
  readonly EnablePerformanceInsights?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly EngineLifecycleSupport?: string;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly EnableVPCNetworking?: boolean;
  readonly EnableInternetAccessGateway?: boolean;
  readonly AssociatedRoles?: globalThis.ReadonlyArray<DBClusterAssociatedRole>;
};

export const RestoreDBClusterToPointInTimeMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  RestoreType: Schema.optionalKey(Schema.String),
  SourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
  RestoreToTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  UseLatestRestorableTime: Schema.optionalKey(Schema.Boolean),
  Port: Schema.optionalKey(Schema.Finite),
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  OptionGroupName: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "VpcSecurityGroupId", true),
  ),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  KmsKeyId: Schema.optionalKey(Schema.String),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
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
  Iops: Schema.optionalKey(Schema.Finite),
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
  MonitoringInterval: Schema.optionalKey(Schema.Finite),
  MonitoringRoleArn: Schema.optionalKey(Schema.String),
  EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
  PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
  PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  EngineLifecycleSupport: Schema.optionalKey(Schema.String),
  TagSpecifications: Schema.optionalKey(
    awsXmlList(Schema.Array(TagSpecification), "item", true),
  ),
  EnableVPCNetworking: Schema.optionalKey(Schema.Boolean),
  EnableInternetAccessGateway: Schema.optionalKey(Schema.Boolean),
  AssociatedRoles: Schema.optionalKey(
    awsXmlList(
      Schema.Array(DBClusterAssociatedRole)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(15).annotate({
            expected: "a value with a length of at most 15",
          }),
        ),
      "DBClusterAssociatedRole",
      true,
    ),
  ),
});

export type RestoreDBClusterToPointInTimeResult = {
  readonly DBCluster?: DBCluster;
};

export const RestoreDBClusterToPointInTimeResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type RestoreDBInstanceFromDBSnapshotMessage = {
  readonly DBInstanceIdentifier: string;
  readonly DBSnapshotIdentifier?: string;
  readonly DBInstanceClass?: string;
  readonly Port?: number;
  readonly AvailabilityZone?: string;
  readonly DBSubnetGroupName?: string;
  readonly MultiAZ?: boolean;
  readonly PubliclyAccessible?: boolean;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly LicenseModel?: string;
  readonly DBName?: string;
  readonly Engine?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupName?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly StorageType?: string;
  readonly TdeCredentialArn?: string;
  readonly TdeCredentialPassword?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Domain?: string;
  readonly DomainFqdn?: string;
  readonly DomainOu?: string;
  readonly DomainAuthSecretArn?: string;
  readonly DomainDnsIps?: globalThis.ReadonlyArray<string>;
  readonly CopyTagsToSnapshot?: boolean;
  readonly DomainIAMRoleName?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly UseDefaultProcessorFeatures?: boolean;
  readonly DBParameterGroupName?: string;
  readonly DeletionProtection?: boolean;
  readonly EnableCustomerOwnedIp?: boolean;
  readonly NetworkType?: string;
  readonly BackupTarget?: string;
  readonly CustomIamInstanceProfile?: string;
  readonly AllocatedStorage?: number;
  readonly DBClusterSnapshotIdentifier?: string;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly DBCapacityReservationIdentifier?: string;
  readonly DedicatedLogVolume?: boolean;
  readonly CACertificateIdentifier?: string;
  readonly EngineLifecycleSupport?: string;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolume>;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly ManageMasterUserPassword?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
};

export const RestoreDBInstanceFromDBSnapshotMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
  DBInstanceClass: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  LicenseModel: Schema.optionalKey(Schema.String),
  DBName: Schema.optionalKey(Schema.String),
  Engine: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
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
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
  DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  DBCapacityReservationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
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
});

export type RestoreDBInstanceFromDBSnapshotResult = {
  readonly DBInstance?: DBInstance;
};

export const RestoreDBInstanceFromDBSnapshotResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type RestoreDBInstanceFromS3Message = {
  readonly DBName?: string;
  readonly DBInstanceIdentifier: string;
  readonly AllocatedStorage?: number;
  readonly DBInstanceClass: string;
  readonly Engine: string;
  readonly MasterUsername?: string;
  readonly MasterUserPassword?: string;
  readonly DBSecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly AvailabilityZone?: string;
  readonly DBSubnetGroupName?: string;
  readonly PreferredMaintenanceWindow?: string;
  readonly DBParameterGroupName?: string;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly Port?: number;
  readonly MultiAZ?: boolean;
  readonly EngineVersion?: string;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly LicenseModel?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupName?: string;
  readonly PubliclyAccessible?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly StorageType?: string;
  readonly StorageEncrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly CopyTagsToSnapshot?: boolean;
  readonly MonitoringInterval?: number;
  readonly MonitoringRoleArn?: string;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly SourceEngine: string;
  readonly SourceEngineVersion: string;
  readonly S3BucketName: string;
  readonly S3Prefix?: string;
  readonly S3IngestionRoleArn: string;
  readonly DatabaseInsightsMode?: DatabaseInsightsMode;
  readonly EnablePerformanceInsights?: boolean;
  readonly PerformanceInsightsKMSKeyId?: string;
  readonly PerformanceInsightsRetentionPeriod?: number;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly UseDefaultProcessorFeatures?: boolean;
  readonly DeletionProtection?: boolean;
  readonly MaxAllocatedStorage?: number;
  readonly NetworkType?: string;
  readonly ManageMasterUserPassword?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
  readonly DBCapacityReservationIdentifier?: string;
  readonly DedicatedLogVolume?: boolean;
  readonly CACertificateIdentifier?: string;
  readonly EngineLifecycleSupport?: string;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolume>;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
};

export const RestoreDBInstanceFromS3Message = Schema.Struct({
  DBName: Schema.optionalKey(Schema.String),
  DBInstanceIdentifier: Schema.String,
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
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
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  EngineVersion: Schema.optionalKey(Schema.String),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  LicenseModel: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
  OptionGroupName: Schema.optionalKey(Schema.String),
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
  StorageType: Schema.optionalKey(Schema.String),
  StorageEncrypted: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(Schema.String),
  CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
  MonitoringInterval: Schema.optionalKey(Schema.Finite),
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
  PerformanceInsightsRetentionPeriod: Schema.optionalKey(Schema.Finite),
  EnableCloudwatchLogsExports: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  ProcessorFeatures: Schema.optionalKey(
    awsXmlList(Schema.Array(ProcessorFeature), "ProcessorFeature", true),
  ),
  UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
  NetworkType: Schema.optionalKey(Schema.String),
  ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
  DBCapacityReservationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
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
});

export type RestoreDBInstanceFromS3Result = {
  readonly DBInstance?: DBInstance;
};

export const RestoreDBInstanceFromS3Result = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type RestoreDBInstanceToPointInTimeMessage = {
  readonly SourceDBInstanceIdentifier?: string;
  readonly TargetDBInstanceIdentifier: string;
  readonly RestoreTime?: string;
  readonly UseLatestRestorableTime?: boolean;
  readonly DBInstanceClass?: string;
  readonly Port?: number;
  readonly AvailabilityZone?: string;
  readonly DBSubnetGroupName?: string;
  readonly MultiAZ?: boolean;
  readonly PubliclyAccessible?: boolean;
  readonly AutoMinorVersionUpgrade?: boolean;
  readonly LicenseModel?: string;
  readonly DBName?: string;
  readonly Engine?: string;
  readonly Iops?: number;
  readonly StorageThroughput?: number;
  readonly OptionGroupName?: string;
  readonly CopyTagsToSnapshot?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly StorageType?: string;
  readonly TdeCredentialArn?: string;
  readonly TdeCredentialPassword?: string;
  readonly VpcSecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Domain?: string;
  readonly DomainIAMRoleName?: string;
  readonly DomainFqdn?: string;
  readonly DomainOu?: string;
  readonly DomainAuthSecretArn?: string;
  readonly DomainDnsIps?: globalThis.ReadonlyArray<string>;
  readonly EnableIAMDatabaseAuthentication?: boolean;
  readonly EnableCloudwatchLogsExports?: globalThis.ReadonlyArray<string>;
  readonly ProcessorFeatures?: globalThis.ReadonlyArray<ProcessorFeature>;
  readonly UseDefaultProcessorFeatures?: boolean;
  readonly DBParameterGroupName?: string;
  readonly DeletionProtection?: boolean;
  readonly SourceDbiResourceId?: string;
  readonly MaxAllocatedStorage?: number;
  readonly EnableCustomerOwnedIp?: boolean;
  readonly NetworkType?: string;
  readonly SourceDBInstanceAutomatedBackupsArn?: string;
  readonly BackupTarget?: string;
  readonly CustomIamInstanceProfile?: string;
  readonly AllocatedStorage?: number;
  readonly BackupRetentionPeriod?: number;
  readonly PreferredBackupWindow?: string;
  readonly DBCapacityReservationIdentifier?: string;
  readonly DedicatedLogVolume?: boolean;
  readonly CACertificateIdentifier?: string;
  readonly EngineLifecycleSupport?: string;
  readonly AdditionalStorageVolumes?: globalThis.ReadonlyArray<AdditionalStorageVolume>;
  readonly TagSpecifications?: globalThis.ReadonlyArray<TagSpecification>;
  readonly ManageMasterUserPassword?: boolean;
  readonly MasterUserSecretKmsKeyId?: string;
};

export const RestoreDBInstanceToPointInTimeMessage = Schema.Struct({
  SourceDBInstanceIdentifier: Schema.optionalKey(Schema.String),
  TargetDBInstanceIdentifier: Schema.String,
  RestoreTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  UseLatestRestorableTime: Schema.optionalKey(Schema.Boolean),
  DBInstanceClass: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  LicenseModel: Schema.optionalKey(Schema.String),
  DBName: Schema.optionalKey(Schema.String),
  Engine: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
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
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
  EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
  NetworkType: Schema.optionalKey(Schema.String),
  SourceDBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
  BackupTarget: Schema.optionalKey(Schema.String),
  CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  DBCapacityReservationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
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
});

export type RestoreDBInstanceToPointInTimeResult = {
  readonly DBInstance?: DBInstance;
};

export const RestoreDBInstanceToPointInTimeResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type PointInTimeRestoreNotEnabledFault = { readonly message?: string };

export const PointInTimeRestoreNotEnabledFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RevokeDBSecurityGroupIngressMessage = {
  readonly DBSecurityGroupName: string;
  readonly CIDRIP?: string;
  readonly EC2SecurityGroupName?: string;
  readonly EC2SecurityGroupId?: string;
  readonly EC2SecurityGroupOwnerId?: string;
};

export const RevokeDBSecurityGroupIngressMessage = Schema.Struct({
  DBSecurityGroupName: Schema.String,
  CIDRIP: Schema.optionalKey(Schema.String),
  EC2SecurityGroupName: Schema.optionalKey(Schema.String),
  EC2SecurityGroupId: Schema.optionalKey(Schema.String),
  EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
});

export type RevokeDBSecurityGroupIngressResult = {
  readonly DBSecurityGroup?: DBSecurityGroup;
};

export const RevokeDBSecurityGroupIngressResult = awsXmlStruct(
  Schema.Struct({ DBSecurityGroup: Schema.optionalKey(DBSecurityGroup) }),
);

export type StartActivityStreamRequest = {
  readonly ResourceArn: string;
  readonly Mode: ActivityStreamMode;
  readonly KmsKeyId: string;
  readonly ApplyImmediately?: boolean;
  readonly EngineNativeAuditFieldsIncluded?: boolean;
};

export const StartActivityStreamRequest = Schema.Struct({
  ResourceArn: Schema.String,
  Mode: ActivityStreamMode,
  KmsKeyId: Schema.String,
  ApplyImmediately: Schema.optionalKey(Schema.Boolean),
  EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
});

export type StartActivityStreamResponse = {
  readonly KmsKeyId?: string;
  readonly KinesisStreamName?: string;
  readonly Status?: ActivityStreamStatus;
  readonly Mode?: ActivityStreamMode;
  readonly EngineNativeAuditFieldsIncluded?: boolean;
  readonly ApplyImmediately?: boolean;
};

export const StartActivityStreamResponse = awsXmlStruct(
  Schema.Struct({
    KmsKeyId: Schema.optionalKey(Schema.String),
    KinesisStreamName: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(ActivityStreamStatus),
    Mode: Schema.optionalKey(ActivityStreamMode),
    EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
    ApplyImmediately: Schema.optionalKey(Schema.Boolean),
  }),
);

export type StartDBClusterMessage = { readonly DBClusterIdentifier: string };

export const StartDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
});

export type StartDBClusterResult = { readonly DBCluster?: DBCluster };

export const StartDBClusterResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type StartDBInstanceMessage = {
  readonly DBInstanceIdentifier: string;
  readonly DBCapacityReservationIdentifier?: string;
};

export const StartDBInstanceMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  DBCapacityReservationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z](?:-?[a-z0-9]+){0,15}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
  ),
});

export type StartDBInstanceResult = { readonly DBInstance?: DBInstance };

export const StartDBInstanceResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type StartDBInstanceAutomatedBackupsReplicationMessage = {
  readonly SourceDBInstanceArn: string;
  readonly BackupRetentionPeriod?: number;
  readonly KmsKeyId?: string;
  readonly PreSignedUrl?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const StartDBInstanceAutomatedBackupsReplicationMessage = Schema.Struct({
  SourceDBInstanceArn: Schema.String,
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  KmsKeyId: Schema.optionalKey(Schema.String),
  PreSignedUrl: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag", true)),
});

export type StartDBInstanceAutomatedBackupsReplicationResult = {
  readonly DBInstanceAutomatedBackup?: DBInstanceAutomatedBackup;
};

export const StartDBInstanceAutomatedBackupsReplicationResult = awsXmlStruct(
  Schema.Struct({
    DBInstanceAutomatedBackup: Schema.optionalKey(DBInstanceAutomatedBackup),
  }),
);

export type StartExportTaskMessage = {
  readonly ExportTaskIdentifier: string;
  readonly SourceArn: string;
  readonly S3BucketName: string;
  readonly IamRoleArn: string;
  readonly KmsKeyId: string;
  readonly S3Prefix?: string;
  readonly ExportOnly?: globalThis.ReadonlyArray<string>;
};

export const StartExportTaskMessage = Schema.Struct({
  ExportTaskIdentifier: Schema.String,
  SourceArn: Schema.String,
  S3BucketName: Schema.String,
  IamRoleArn: Schema.String,
  KmsKeyId: Schema.String,
  S3Prefix: Schema.optionalKey(Schema.String),
  ExportOnly: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
});

export type ExportTaskAlreadyExistsFault = { readonly message?: string };

export const ExportTaskAlreadyExistsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type IamRoleMissingPermissionsFault = { readonly message?: string };

export const IamRoleMissingPermissionsFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type IamRoleNotFoundFault = { readonly message?: string };

export const IamRoleNotFoundFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidExportOnlyFault = { readonly message?: string };

export const InvalidExportOnlyFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidExportSourceStateFault = { readonly message?: string };

export const InvalidExportSourceStateFault = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type StopActivityStreamRequest = {
  readonly ResourceArn: string;
  readonly ApplyImmediately?: boolean;
};

export const StopActivityStreamRequest = Schema.Struct({
  ResourceArn: Schema.String,
  ApplyImmediately: Schema.optionalKey(Schema.Boolean),
});

export type StopActivityStreamResponse = {
  readonly KmsKeyId?: string;
  readonly KinesisStreamName?: string;
  readonly Status?: ActivityStreamStatus;
};

export const StopActivityStreamResponse = awsXmlStruct(
  Schema.Struct({
    KmsKeyId: Schema.optionalKey(Schema.String),
    KinesisStreamName: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(ActivityStreamStatus),
  }),
);

export type StopDBClusterMessage = { readonly DBClusterIdentifier: string };

export const StopDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
});

export type StopDBClusterResult = { readonly DBCluster?: DBCluster };

export const StopDBClusterResult = awsXmlStruct(
  Schema.Struct({ DBCluster: Schema.optionalKey(DBCluster) }),
);

export type StopDBInstanceMessage = {
  readonly DBInstanceIdentifier: string;
  readonly DBSnapshotIdentifier?: string;
  readonly DetachFromDBCapacityReservation?: boolean;
};

export const StopDBInstanceMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
  DetachFromDBCapacityReservation: Schema.optionalKey(Schema.Boolean),
});

export type StopDBInstanceResult = { readonly DBInstance?: DBInstance };

export const StopDBInstanceResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);

export type StopDBInstanceAutomatedBackupsReplicationMessage = {
  readonly SourceDBInstanceArn: string;
};

export const StopDBInstanceAutomatedBackupsReplicationMessage = Schema.Struct({
  SourceDBInstanceArn: Schema.String,
});

export type StopDBInstanceAutomatedBackupsReplicationResult = {
  readonly DBInstanceAutomatedBackup?: DBInstanceAutomatedBackup;
};

export const StopDBInstanceAutomatedBackupsReplicationResult = awsXmlStruct(
  Schema.Struct({
    DBInstanceAutomatedBackup: Schema.optionalKey(DBInstanceAutomatedBackup),
  }),
);

export type SwitchoverBlueGreenDeploymentRequest = {
  readonly BlueGreenDeploymentIdentifier: string;
  readonly SwitchoverTimeout?: number;
};

export const SwitchoverBlueGreenDeploymentRequest = Schema.Struct({
  BlueGreenDeploymentIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  SwitchoverTimeout: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
    ),
  ),
});

export type SwitchoverBlueGreenDeploymentResponse = {
  readonly BlueGreenDeployment?: BlueGreenDeployment;
};

export const SwitchoverBlueGreenDeploymentResponse = awsXmlStruct(
  Schema.Struct({
    BlueGreenDeployment: Schema.optionalKey(BlueGreenDeployment),
  }),
);

export type SwitchoverGlobalClusterMessage = {
  readonly GlobalClusterIdentifier: string;
  readonly TargetDbClusterIdentifier: string;
};

export const SwitchoverGlobalClusterMessage = Schema.Struct({
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
  TargetDbClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z][0-9A-Za-z-:._]*$",
      }),
    ),
});

export type SwitchoverGlobalClusterResult = {
  readonly GlobalCluster?: GlobalCluster;
};

export const SwitchoverGlobalClusterResult = awsXmlStruct(
  Schema.Struct({ GlobalCluster: Schema.optionalKey(GlobalCluster) }),
);

export type SwitchoverReadReplicaMessage = {
  readonly DBInstanceIdentifier: string;
};

export const SwitchoverReadReplicaMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
});

export type SwitchoverReadReplicaResult = { readonly DBInstance?: DBInstance };

export const SwitchoverReadReplicaResult = awsXmlStruct(
  Schema.Struct({ DBInstance: Schema.optionalKey(DBInstance) }),
);
