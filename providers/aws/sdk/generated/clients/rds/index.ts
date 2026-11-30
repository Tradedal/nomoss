// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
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

export const EventSubscription = Schema.Struct({
  CustomerAwsId: Schema.optionalKey(Schema.String),
  CustSubscriptionId: Schema.optionalKey(Schema.String),
  SnsTopicArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  SubscriptionCreationTime: Schema.optionalKey(Schema.String),
  SourceType: Schema.optionalKey(Schema.String),
  SourceIdsList: Schema.optionalKey(Schema.Array(Schema.String)),
  EventCategoriesList: Schema.optionalKey(Schema.Array(Schema.String)),
  Enabled: Schema.optionalKey(Schema.Boolean),
  EventSubscriptionArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EventSubscription" });

export type Tag = { readonly Key?: string; readonly Value?: string };

export const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

export type PendingMaintenanceAction = {
  readonly Action?: string;
  readonly AutoAppliedAfterDate?: string;
  readonly ForcedApplyDate?: string;
  readonly OptInStatus?: string;
  readonly CurrentApplyDate?: string;
  readonly Description?: string;
};

export const PendingMaintenanceAction = Schema.Struct({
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
}).annotate({ identifier: "PendingMaintenanceAction" });

export type ResourcePendingMaintenanceActions = {
  readonly ResourceIdentifier?: string;
  readonly PendingMaintenanceActionDetails?: globalThis.ReadonlyArray<PendingMaintenanceAction>;
};

export const ResourcePendingMaintenanceActions = Schema.Struct({
  ResourceIdentifier: Schema.optionalKey(Schema.String),
  PendingMaintenanceActionDetails: Schema.optionalKey(
    Schema.Array(PendingMaintenanceAction),
  ),
}).annotate({ identifier: "ResourcePendingMaintenanceActions" });

export type EC2SecurityGroup = {
  readonly Status?: string;
  readonly EC2SecurityGroupName?: string;
  readonly EC2SecurityGroupId?: string;
  readonly EC2SecurityGroupOwnerId?: string;
};

export const EC2SecurityGroup = Schema.Struct({
  Status: Schema.optionalKey(Schema.String),
  EC2SecurityGroupName: Schema.optionalKey(Schema.String),
  EC2SecurityGroupId: Schema.optionalKey(Schema.String),
  EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EC2SecurityGroup" });

export type IPRange = { readonly Status?: string; readonly CIDRIP?: string };

export const IPRange = Schema.Struct({
  Status: Schema.optionalKey(Schema.String),
  CIDRIP: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IPRange" });

export type DBSecurityGroup = {
  readonly OwnerId?: string;
  readonly DBSecurityGroupName?: string;
  readonly DBSecurityGroupDescription?: string;
  readonly VpcId?: string;
  readonly EC2SecurityGroups?: globalThis.ReadonlyArray<EC2SecurityGroup>;
  readonly IPRanges?: globalThis.ReadonlyArray<IPRange>;
  readonly DBSecurityGroupArn?: string;
};

export const DBSecurityGroup = Schema.Struct({
  OwnerId: Schema.optionalKey(Schema.String),
  DBSecurityGroupName: Schema.optionalKey(Schema.String),
  DBSecurityGroupDescription: Schema.optionalKey(Schema.String),
  VpcId: Schema.optionalKey(Schema.String),
  EC2SecurityGroups: Schema.optionalKey(Schema.Array(EC2SecurityGroup)),
  IPRanges: Schema.optionalKey(Schema.Array(IPRange)),
  DBSecurityGroupArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBSecurityGroup" });

export type AvailableCapacityPerAvailabilityZone = {
  readonly AvailabilityZone?: string;
  readonly AvailableCapacity?: number;
};

export const AvailableCapacityPerAvailabilityZone = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(Schema.String),
  AvailableCapacity: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AvailableCapacityPerAvailabilityZone" });

export type DBCapacityReservationCommitmentInfo = {
  readonly CommittedCapacityPerAvailabilityZone?: number;
  readonly CommitmentEndDate?: string;
};

export const DBCapacityReservationCommitmentInfo = Schema.Struct({
  CommittedCapacityPerAvailabilityZone: Schema.optionalKey(Schema.Finite),
  CommitmentEndDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "DBCapacityReservationCommitmentInfo" });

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

export const DBCapacityReservation = Schema.Struct({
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
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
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
    Schema.Array(AvailableCapacityPerAvailabilityZone),
  ),
  EndDate: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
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
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
  ),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "DBCapacityReservation" });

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

export const DBClusterParameterGroup = Schema.Struct({
  DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
  DBParameterGroupFamily: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  DBClusterParameterGroupArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBClusterParameterGroup" });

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

export const DBClusterSnapshot = Schema.Struct({
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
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
  TagList: Schema.optionalKey(Schema.Array(Tag)),
  StorageType: Schema.optionalKey(Schema.String),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
  DbClusterResourceId: Schema.optionalKey(Schema.String),
  DBSystemId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBClusterSnapshot" });

export type DBParameterGroup = {
  readonly DBParameterGroupName?: string;
  readonly DBParameterGroupFamily?: string;
  readonly Description?: string;
  readonly DBParameterGroupArn?: string;
};

export const DBParameterGroup = Schema.Struct({
  DBParameterGroupName: Schema.optionalKey(Schema.String),
  DBParameterGroupFamily: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  DBParameterGroupArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBParameterGroup" });

export type ProcessorFeature = {
  readonly Name?: string;
  readonly Value?: string;
};

export const ProcessorFeature = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProcessorFeature" });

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

export const DBSnapshot = Schema.Struct({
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
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
  DbiResourceId: Schema.optionalKey(Schema.String),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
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
    Schema.Array(AdditionalStorageVolume),
  ),
  SnapshotAvailabilityZone: Schema.optionalKey(Schema.String),
  FullSnapshotSizeInBytes: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "DBSnapshot" });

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

export const OptionSetting = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  DefaultValue: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  ApplyType: Schema.optionalKey(Schema.String),
  DataType: Schema.optionalKey(Schema.String),
  AllowedValues: Schema.optionalKey(Schema.String),
  IsModifiable: Schema.optionalKey(Schema.Boolean),
  IsCollection: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OptionSetting" });

export type DBSecurityGroupMembership = {
  readonly DBSecurityGroupName?: string;
  readonly Status?: string;
};

export const DBSecurityGroupMembership = Schema.Struct({
  DBSecurityGroupName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBSecurityGroupMembership" });

export type VpcSecurityGroupMembership = {
  readonly VpcSecurityGroupId?: string;
  readonly Status?: string;
};

export const VpcSecurityGroupMembership = Schema.Struct({
  VpcSecurityGroupId: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VpcSecurityGroupMembership" });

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

export const Option = Schema.Struct({
  OptionName: Schema.optionalKey(Schema.String),
  OptionDescription: Schema.optionalKey(Schema.String),
  Persistent: Schema.optionalKey(Schema.Boolean),
  Permanent: Schema.optionalKey(Schema.Boolean),
  Port: Schema.optionalKey(Schema.Finite),
  OptionVersion: Schema.optionalKey(Schema.String),
  OptionSettings: Schema.optionalKey(Schema.Array(OptionSetting)),
  DBSecurityGroupMemberships: Schema.optionalKey(
    Schema.Array(DBSecurityGroupMembership),
  ),
  VpcSecurityGroupMemberships: Schema.optionalKey(
    Schema.Array(VpcSecurityGroupMembership),
  ),
}).annotate({ identifier: "Option" });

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

export const OptionGroup = Schema.Struct({
  OptionGroupName: Schema.optionalKey(Schema.String),
  OptionGroupDescription: Schema.optionalKey(Schema.String),
  EngineName: Schema.optionalKey(Schema.String),
  MajorEngineVersion: Schema.optionalKey(Schema.String),
  Options: Schema.optionalKey(Schema.Array(Option)),
  AllowsVpcAndNonVpcInstanceMemberships: Schema.optionalKey(Schema.Boolean),
  VpcId: Schema.optionalKey(Schema.String),
  OptionGroupArn: Schema.optionalKey(Schema.String),
  SourceOptionGroup: Schema.optionalKey(Schema.String),
  SourceAccountId: Schema.optionalKey(Schema.String),
  CopyTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "OptionGroup" });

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

export const SwitchoverDetail = Schema.Struct({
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
}).annotate({ identifier: "SwitchoverDetail" });

export type BlueGreenDeploymentTask = {
  readonly Name?: string;
  readonly Status?: string;
};

export const BlueGreenDeploymentTask = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BlueGreenDeploymentTask" });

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

export const BlueGreenDeployment = Schema.Struct({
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
  SwitchoverDetails: Schema.optionalKey(Schema.Array(SwitchoverDetail)),
  Tasks: Schema.optionalKey(Schema.Array(BlueGreenDeploymentTask)),
  Status: Schema.optionalKey(Schema.String),
  StatusDetails: Schema.optionalKey(Schema.String),
  CreateTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DeleteTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "BlueGreenDeployment" });

export type CharacterSet = {
  readonly CharacterSetName?: string;
  readonly CharacterSetDescription?: string;
};

export const CharacterSet = Schema.Struct({
  CharacterSetName: Schema.optionalKey(Schema.String),
  CharacterSetDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CharacterSet" });

export type CustomDBEngineVersionAMI = {
  readonly ImageId?: string;
  readonly Status?: string;
};

export const CustomDBEngineVersionAMI = Schema.Struct({
  ImageId: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomDBEngineVersionAMI" });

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

export const UpgradeTarget = Schema.Struct({
  Engine: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  AutoUpgrade: Schema.optionalKey(Schema.Boolean),
  IsMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  SupportedEngineModes: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportsParallelQuery: Schema.optionalKey(Schema.Boolean),
  SupportsGlobalDatabases: Schema.optionalKey(Schema.Boolean),
  SupportsBabelfish: Schema.optionalKey(Schema.Boolean),
  SupportsLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
  SupportsLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
  SupportsIntegrations: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "UpgradeTarget" });

export type Timezone = { readonly TimezoneName?: string };

export const Timezone = Schema.Struct({
  TimezoneName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Timezone" });

export type ServerlessV2FeaturesSupport = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
};

export const ServerlessV2FeaturesSupport = Schema.Struct({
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
}).annotate({ identifier: "ServerlessV2FeaturesSupport" });

export type ScalingConfiguration = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
  readonly AutoPause?: boolean;
  readonly SecondsUntilAutoPause?: number;
  readonly TimeoutAction?: string;
  readonly SecondsBeforeTimeout?: number;
};

export const ScalingConfiguration = Schema.Struct({
  MinCapacity: Schema.optionalKey(Schema.Finite),
  MaxCapacity: Schema.optionalKey(Schema.Finite),
  AutoPause: Schema.optionalKey(Schema.Boolean),
  SecondsUntilAutoPause: Schema.optionalKey(Schema.Finite),
  TimeoutAction: Schema.optionalKey(Schema.String),
  SecondsBeforeTimeout: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "ScalingConfiguration" });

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

export const RdsCustomClusterConfiguration = Schema.Struct({
  InterconnectSubnetId: Schema.optionalKey(Schema.String),
  TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
  ReplicaMode: Schema.optionalKey(ReplicaMode),
}).annotate({ identifier: "RdsCustomClusterConfiguration" });

export type ServerlessV2ScalingConfiguration = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
  readonly SecondsUntilAutoPause?: number;
};

export const ServerlessV2ScalingConfiguration = Schema.Struct({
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
}).annotate({ identifier: "ServerlessV2ScalingConfiguration" });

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

export const TagSpecification = Schema.Struct({
  ResourceType: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "TagSpecification" });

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

export const DBClusterOptionGroupStatus = Schema.Struct({
  DBClusterOptionGroupName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBClusterOptionGroupStatus" });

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

export const DBClusterStatusInfo = Schema.Struct({
  StatusType: Schema.optionalKey(Schema.String),
  Normal: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBClusterStatusInfo" });

export type DBClusterMember = {
  readonly DBInstanceIdentifier?: string;
  readonly IsClusterWriter?: boolean;
  readonly DBClusterParameterGroupStatus?: string;
  readonly PromotionTier?: number;
};

export const DBClusterMember = Schema.Struct({
  DBInstanceIdentifier: Schema.optionalKey(Schema.String),
  IsClusterWriter: Schema.optionalKey(Schema.Boolean),
  DBClusterParameterGroupStatus: Schema.optionalKey(Schema.String),
  PromotionTier: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "DBClusterMember" });

export type DBClusterRole = {
  readonly RoleArn?: string;
  readonly Status?: string;
  readonly FeatureName?: string;
};

export const DBClusterRole = Schema.Struct({
  RoleArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  FeatureName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBClusterRole" });

export type PendingCloudwatchLogsExports = {
  readonly LogTypesToEnable?: globalThis.ReadonlyArray<string>;
  readonly LogTypesToDisable?: globalThis.ReadonlyArray<string>;
};

export const PendingCloudwatchLogsExports = Schema.Struct({
  LogTypesToEnable: Schema.optionalKey(Schema.Array(Schema.String)),
  LogTypesToDisable: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "PendingCloudwatchLogsExports" });

export type CertificateDetails = {
  readonly CAIdentifier?: string;
  readonly ValidTill?: string;
};

export const CertificateDetails = Schema.Struct({
  CAIdentifier: Schema.optionalKey(Schema.String),
  ValidTill: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "CertificateDetails" });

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

export const ClusterPendingModifiedValues = Schema.Struct({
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
}).annotate({ identifier: "ClusterPendingModifiedValues" });

export type ScalingConfigurationInfo = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
  readonly AutoPause?: boolean;
  readonly SecondsUntilAutoPause?: number;
  readonly TimeoutAction?: string;
  readonly SecondsBeforeTimeout?: number;
};

export const ScalingConfigurationInfo = Schema.Struct({
  MinCapacity: Schema.optionalKey(Schema.Finite),
  MaxCapacity: Schema.optionalKey(Schema.Finite),
  AutoPause: Schema.optionalKey(Schema.Boolean),
  SecondsUntilAutoPause: Schema.optionalKey(Schema.Finite),
  TimeoutAction: Schema.optionalKey(Schema.String),
  SecondsBeforeTimeout: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "ScalingConfigurationInfo" });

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

export const DomainMembership = Schema.Struct({
  Domain: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  FQDN: Schema.optionalKey(Schema.String),
  IAMRoleName: Schema.optionalKey(Schema.String),
  OU: Schema.optionalKey(Schema.String),
  AuthSecretArn: Schema.optionalKey(Schema.String),
  DnsIps: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DomainMembership" });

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

export const ServerlessV2ScalingConfigurationInfo = Schema.Struct({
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
}).annotate({ identifier: "ServerlessV2ScalingConfigurationInfo" });

export type MasterUserSecret = {
  readonly SecretArn?: string;
  readonly SecretStatus?: string;
  readonly KmsKeyId?: string;
};

export const MasterUserSecret = Schema.Struct({
  SecretArn: Schema.optionalKey(Schema.String),
  SecretStatus: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MasterUserSecret" });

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

export const LimitlessDatabase = Schema.Struct({
  Status: Schema.optionalKey(LimitlessDatabaseStatus),
  MinRequiredACU: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "LimitlessDatabase" });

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

export const DBCluster = Schema.Struct({
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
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
  CustomEndpoints: Schema.optionalKey(Schema.Array(Schema.String)),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  Engine: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  LatestRestorableTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Port: Schema.optionalKey(Schema.Finite),
  MasterUsername: Schema.optionalKey(Schema.String),
  DBClusterOptionGroupMemberships: Schema.optionalKey(
    Schema.Array(DBClusterOptionGroupStatus),
  ),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  UpgradeRolloutOrder: Schema.optionalKey(UpgradeRolloutOrder),
  ReplicationSourceIdentifier: Schema.optionalKey(Schema.String),
  ReadReplicaIdentifiers: Schema.optionalKey(Schema.Array(Schema.String)),
  StatusInfos: Schema.optionalKey(Schema.Array(DBClusterStatusInfo)),
  DBClusterMembers: Schema.optionalKey(Schema.Array(DBClusterMember)),
  VpcSecurityGroups: Schema.optionalKey(
    Schema.Array(VpcSecurityGroupMembership),
  ),
  HostedZoneId: Schema.optionalKey(Schema.String),
  StorageEncrypted: Schema.optionalKey(Schema.Boolean),
  StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
  KmsKeyId: Schema.optionalKey(Schema.String),
  DbClusterResourceId: Schema.optionalKey(Schema.String),
  DBClusterArn: Schema.optionalKey(Schema.String),
  AssociatedRoles: Schema.optionalKey(Schema.Array(DBClusterRole)),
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
  EnabledCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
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
  DomainMemberships: Schema.optionalKey(Schema.Array(DomainMembership)),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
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
}).annotate({ identifier: "DBCluster" });

export type Endpoint = {
  readonly Address?: string;
  readonly Port?: number;
  readonly HostedZoneId?: string;
};

export const Endpoint = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  HostedZoneId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Endpoint" });

export type DBParameterGroupStatus = {
  readonly DBParameterGroupName?: string;
  readonly ParameterApplyStatus?: string;
};

export const DBParameterGroupStatus = Schema.Struct({
  DBParameterGroupName: Schema.optionalKey(Schema.String),
  ParameterApplyStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBParameterGroupStatus" });

export type AvailabilityZone = { readonly Name?: string };

export const AvailabilityZone = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AvailabilityZone" });

export type Outpost = { readonly Arn?: string };

export const Outpost = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Outpost" });

export type Subnet = {
  readonly SubnetIdentifier?: string;
  readonly SubnetAvailabilityZone?: AvailabilityZone;
  readonly SubnetOutpost?: Outpost;
  readonly SubnetStatus?: string;
};

export const Subnet = Schema.Struct({
  SubnetIdentifier: Schema.optionalKey(Schema.String),
  SubnetAvailabilityZone: Schema.optionalKey(AvailabilityZone),
  SubnetOutpost: Schema.optionalKey(Outpost),
  SubnetStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Subnet" });

export type DBSubnetGroup = {
  readonly DBSubnetGroupName?: string;
  readonly DBSubnetGroupDescription?: string;
  readonly VpcId?: string;
  readonly SubnetGroupStatus?: string;
  readonly Subnets?: globalThis.ReadonlyArray<Subnet>;
  readonly DBSubnetGroupArn?: string;
  readonly SupportedNetworkTypes?: globalThis.ReadonlyArray<string>;
};

export const DBSubnetGroup = Schema.Struct({
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  DBSubnetGroupDescription: Schema.optionalKey(Schema.String),
  VpcId: Schema.optionalKey(Schema.String),
  SubnetGroupStatus: Schema.optionalKey(Schema.String),
  Subnets: Schema.optionalKey(Schema.Array(Subnet)),
  DBSubnetGroupArn: Schema.optionalKey(Schema.String),
  SupportedNetworkTypes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DBSubnetGroup" });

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

export const PendingModifiedValues = Schema.Struct({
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
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
  AutomationMode: Schema.optionalKey(AutomationMode),
  ResumeFullAutomationModeTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  MultiTenant: Schema.optionalKey(Schema.Boolean),
  IAMDatabaseAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
  DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
  Engine: Schema.optionalKey(Schema.String),
  AdditionalStorageVolumes: Schema.optionalKey(
    Schema.Array(AdditionalStorageVolume),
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
}).annotate({ identifier: "PendingModifiedValues" });

export type OptionGroupMembership = {
  readonly OptionGroupName?: string;
  readonly Status?: string;
};

export const OptionGroupMembership = Schema.Struct({
  OptionGroupName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OptionGroupMembership" });

export type DBInstanceStatusInfo = {
  readonly StatusType?: string;
  readonly Normal?: boolean;
  readonly Status?: string;
  readonly Message?: string;
};

export const DBInstanceStatusInfo = Schema.Struct({
  StatusType: Schema.optionalKey(Schema.String),
  Normal: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBInstanceStatusInfo" });

export type DBInstanceRole = {
  readonly RoleArn?: string;
  readonly FeatureName?: string;
  readonly Status?: string;
};

export const DBInstanceRole = Schema.Struct({
  RoleArn: Schema.optionalKey(Schema.String),
  FeatureName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBInstanceRole" });

export type DBInstanceAutomatedBackupsReplication = {
  readonly DBInstanceAutomatedBackupsArn?: string;
};

export const DBInstanceAutomatedBackupsReplication = Schema.Struct({
  DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBInstanceAutomatedBackupsReplication" });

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

export const AdditionalStorageVolumeOutput = Schema.Struct({
  VolumeName: Schema.optionalKey(Schema.String),
  StorageVolumeStatus: Schema.optionalKey(Schema.String),
  StorageOperationStatus: Schema.optionalKey(Schema.String),
  StorageOperationPercentProgress: Schema.optionalKey(Schema.Finite),
  AllocatedStorage: Schema.optionalKey(Schema.Finite),
  IOPS: Schema.optionalKey(Schema.Finite),
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
  StorageType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AdditionalStorageVolumeOutput" });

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

export const DBInstance = Schema.Struct({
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
  DBSecurityGroups: Schema.optionalKey(Schema.Array(DBSecurityGroupMembership)),
  VpcSecurityGroups: Schema.optionalKey(
    Schema.Array(VpcSecurityGroupMembership),
  ),
  DBParameterGroups: Schema.optionalKey(Schema.Array(DBParameterGroupStatus)),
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
    Schema.Array(Schema.String),
  ),
  ReadReplicaDBClusterIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
  ReplicaMode: Schema.optionalKey(ReplicaMode),
  LicenseModel: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
  OptionGroupMemberships: Schema.optionalKey(
    Schema.Array(OptionGroupMembership),
  ),
  CharacterSetName: Schema.optionalKey(Schema.String),
  NcharCharacterSetName: Schema.optionalKey(Schema.String),
  SecondaryAvailabilityZone: Schema.optionalKey(Schema.String),
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  StatusInfos: Schema.optionalKey(Schema.Array(DBInstanceStatusInfo)),
  StorageType: Schema.optionalKey(Schema.String),
  StorageEncryptionType: Schema.optionalKey(StorageEncryptionType),
  TdeCredentialArn: Schema.optionalKey(Schema.String),
  DbInstancePort: Schema.optionalKey(Schema.Finite),
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  StorageEncrypted: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(Schema.String),
  DbiResourceId: Schema.optionalKey(Schema.String),
  CACertificateIdentifier: Schema.optionalKey(Schema.String),
  DomainMemberships: Schema.optionalKey(Schema.Array(DomainMembership)),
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
  EnabledCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  AssociatedRoles: Schema.optionalKey(Schema.Array(DBInstanceRole)),
  ListenerEndpoint: Schema.optionalKey(Endpoint),
  MaxAllocatedStorage: Schema.optionalKey(Schema.Finite),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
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
    Schema.Array(DBInstanceAutomatedBackupsReplication),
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
    Schema.Array(AdditionalStorageVolumeOutput),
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
          expected: "a string matching the RegExp ^[a-z](?:-?[a-z0-9]+){0,15}$",
        }),
      ),
  ),
}).annotate({ identifier: "DBInstance" });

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

export const UserAuthConfig = Schema.Struct({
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
}).annotate({ identifier: "UserAuthConfig" });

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

export const UserAuthConfigInfo = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  UserName: Schema.optionalKey(Schema.String),
  AuthScheme: Schema.optionalKey(AuthScheme),
  SecretArn: Schema.optionalKey(Schema.String),
  IAMAuth: Schema.optionalKey(IAMAuthMode),
  ClientPasswordAuthType: Schema.optionalKey(ClientPasswordAuthType),
}).annotate({ identifier: "UserAuthConfigInfo" });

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

export const DBProxy = Schema.Struct({
  DBProxyName: Schema.optionalKey(Schema.String),
  DBProxyArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(DBProxyStatus),
  EngineFamily: Schema.optionalKey(Schema.String),
  VpcId: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  VpcSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  DefaultAuthScheme: Schema.optionalKey(Schema.String),
  Auth: Schema.optionalKey(Schema.Array(UserAuthConfigInfo)),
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
  TargetConnectionNetworkType: Schema.optionalKey(TargetConnectionNetworkType),
}).annotate({ identifier: "DBProxy" });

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

export const DBProxyEndpoint = Schema.Struct({
  DBProxyEndpointName: Schema.optionalKey(Schema.String),
  DBProxyEndpointArn: Schema.optionalKey(Schema.String),
  DBProxyName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(DBProxyEndpointStatus),
  VpcId: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  VpcSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Endpoint: Schema.optionalKey(Schema.String),
  CreatedDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  TargetRole: Schema.optionalKey(DBProxyEndpointTargetRole),
  IsDefault: Schema.optionalKey(Schema.Boolean),
  EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
}).annotate({ identifier: "DBProxyEndpoint" });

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

export const GlobalClusterMember = Schema.Struct({
  DBClusterArn: Schema.optionalKey(Schema.String),
  Readers: Schema.optionalKey(Schema.Array(Schema.String)),
  IsWriter: Schema.optionalKey(Schema.Boolean),
  GlobalWriteForwardingStatus: Schema.optionalKey(WriteForwardingStatus),
  SynchronizationStatus: Schema.optionalKey(
    GlobalClusterMemberSynchronizationStatus,
  ),
}).annotate({ identifier: "GlobalClusterMember" });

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

export const FailoverState = Schema.Struct({
  Status: Schema.optionalKey(FailoverStatus),
  FromDbClusterArn: Schema.optionalKey(Schema.String),
  ToDbClusterArn: Schema.optionalKey(Schema.String),
  IsDataLossAllowed: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "FailoverState" });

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

export const GlobalCluster = Schema.Struct({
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
  GlobalClusterMembers: Schema.optionalKey(Schema.Array(GlobalClusterMember)),
  Endpoint: Schema.optionalKey(Schema.String),
  FailoverState: Schema.optionalKey(FailoverState),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "GlobalCluster" });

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

export const TenantDatabasePendingModifiedValues = Schema.Struct({
  MasterUserPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  TenantDBName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TenantDatabasePendingModifiedValues" });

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

export const TenantDatabase = Schema.Struct({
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
  TagList: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "TenantDatabase" });

export type RestoreWindow = {
  readonly EarliestTime?: string;
  readonly LatestTime?: string;
};

export const RestoreWindow = Schema.Struct({
  EarliestTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LatestTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "RestoreWindow" });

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

export const DBClusterAutomatedBackup = Schema.Struct({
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
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
  Port: Schema.optionalKey(Schema.Finite),
  KmsKeyId: Schema.optionalKey(Schema.String),
  StorageType: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Finite),
  StorageThroughput: Schema.optionalKey(Schema.Finite),
  AwsBackupRecoveryPointArn: Schema.optionalKey(Schema.String),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "DBClusterAutomatedBackup" });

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

export const DBInstanceAutomatedBackup = Schema.Struct({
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
    Schema.Array(DBInstanceAutomatedBackupsReplication),
  ),
  BackupTarget: Schema.optionalKey(Schema.String),
  MultiTenant: Schema.optionalKey(Schema.Boolean),
  AwsBackupRecoveryPointArn: Schema.optionalKey(Schema.String),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
  DedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
  AdditionalStorageVolumes: Schema.optionalKey(
    Schema.Array(AdditionalStorageVolume),
  ),
}).annotate({ identifier: "DBInstanceAutomatedBackup" });

export type AccountQuota = {
  readonly AccountQuotaName?: string;
  readonly Used?: number;
  readonly Max?: number;
};

export const AccountQuota = Schema.Struct({
  AccountQuotaName: Schema.optionalKey(Schema.String),
  Used: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AccountQuota" });

export type Filter = {
  readonly Name: string;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const Filter = Schema.Struct({
  Name: Schema.String,
  Values: Schema.Array(Schema.String),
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

export const Certificate = Schema.Struct({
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
}).annotate({ identifier: "Certificate" });

export type DBClusterBacktrack = {
  readonly DBClusterIdentifier?: string;
  readonly BacktrackIdentifier?: string;
  readonly BacktrackTo?: string;
  readonly BacktrackedFrom?: string;
  readonly BacktrackRequestCreationTime?: string;
  readonly Status?: string;
};

export const DBClusterBacktrack = Schema.Struct({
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
}).annotate({ identifier: "DBClusterBacktrack" });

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

export const DBClusterEndpoint = Schema.Struct({
  DBClusterEndpointIdentifier: Schema.optionalKey(Schema.String),
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  DBClusterEndpointResourceIdentifier: Schema.optionalKey(Schema.String),
  Endpoint: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  EndpointType: Schema.optionalKey(Schema.String),
  CustomEndpointType: Schema.optionalKey(Schema.String),
  StaticMembers: Schema.optionalKey(Schema.Array(Schema.String)),
  ExcludedMembers: Schema.optionalKey(Schema.Array(Schema.String)),
  DBClusterEndpointArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DBClusterEndpoint" });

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

export const Parameter = Schema.Struct({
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
  SupportedEngineModes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "Parameter" });

export type DBClusterSnapshotAttribute = {
  readonly AttributeName?: string;
  readonly AttributeValues?: globalThis.ReadonlyArray<string>;
};

export const DBClusterSnapshotAttribute = Schema.Struct({
  AttributeName: Schema.optionalKey(Schema.String),
  AttributeValues: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DBClusterSnapshotAttribute" });

export type DBClusterSnapshotAttributesResult = {
  readonly DBClusterSnapshotIdentifier?: string;
  readonly DBClusterSnapshotAttributes?: globalThis.ReadonlyArray<DBClusterSnapshotAttribute>;
};

export const DBClusterSnapshotAttributesResult = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
  DBClusterSnapshotAttributes: Schema.optionalKey(
    Schema.Array(DBClusterSnapshotAttribute),
  ),
}).annotate({ identifier: "DBClusterSnapshotAttributesResult" });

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

export const DBEngineVersion = Schema.Struct({
  Engine: Schema.optionalKey(Schema.String),
  MajorEngineVersion: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  DatabaseInstallationFilesS3BucketName: Schema.optionalKey(Schema.String),
  DatabaseInstallationFilesS3Prefix: Schema.optionalKey(Schema.String),
  DatabaseInstallationFiles: Schema.optionalKey(Schema.Array(Schema.String)),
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
  SupportedCharacterSets: Schema.optionalKey(Schema.Array(CharacterSet)),
  SupportedNcharCharacterSets: Schema.optionalKey(Schema.Array(CharacterSet)),
  ValidUpgradeTarget: Schema.optionalKey(Schema.Array(UpgradeTarget)),
  SupportedTimezones: Schema.optionalKey(Schema.Array(Timezone)),
  ExportableLogTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportsLogExportsToCloudwatchLogs: Schema.optionalKey(Schema.Boolean),
  SupportsReadReplica: Schema.optionalKey(Schema.Boolean),
  SupportedEngineModes: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportedFeatureNames: Schema.optionalKey(Schema.Array(Schema.String)),
  Status: Schema.optionalKey(Schema.String),
  SupportsParallelQuery: Schema.optionalKey(Schema.Boolean),
  SupportsGlobalDatabases: Schema.optionalKey(Schema.Boolean),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
  SupportsBabelfish: Schema.optionalKey(Schema.Boolean),
  SupportsLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
  SupportsCertificateRotationWithoutRestart: Schema.optionalKey(Schema.Boolean),
  SupportedCACertificateIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
  SupportsLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
  SupportsIntegrations: Schema.optionalKey(Schema.Boolean),
  ServerlessV2FeaturesSupport: Schema.optionalKey(ServerlessV2FeaturesSupport),
}).annotate({ identifier: "DBEngineVersion" });

export type DescribeDBLogFilesDetails = {
  readonly LogFileName?: string;
  readonly LastWritten?: number;
  readonly Size?: number;
};

export const DescribeDBLogFilesDetails = Schema.Struct({
  LogFileName: Schema.optionalKey(Schema.String),
  LastWritten: Schema.optionalKey(Schema.Finite),
  Size: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "DescribeDBLogFilesDetails" });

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

export const DBMajorEngineVersion = Schema.Struct({
  Engine: Schema.optionalKey(Schema.String),
  MajorEngineVersion: Schema.optionalKey(Schema.String),
  SupportedEngineLifecycles: Schema.optionalKey(
    Schema.Array(SupportedEngineLifecycle),
  ),
}).annotate({ identifier: "DBMajorEngineVersion" });

export type ConnectionPoolConfigurationInfo = {
  readonly MaxConnectionsPercent?: number;
  readonly MaxIdleConnectionsPercent?: number;
  readonly ConnectionBorrowTimeout?: number;
  readonly SessionPinningFilters?: globalThis.ReadonlyArray<string>;
  readonly InitQuery?: string;
};

export const ConnectionPoolConfigurationInfo = Schema.Struct({
  MaxConnectionsPercent: Schema.optionalKey(Schema.Finite),
  MaxIdleConnectionsPercent: Schema.optionalKey(Schema.Finite),
  ConnectionBorrowTimeout: Schema.optionalKey(Schema.Finite),
  SessionPinningFilters: Schema.optionalKey(Schema.Array(Schema.String)),
  InitQuery: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
}).annotate({ identifier: "ConnectionPoolConfigurationInfo" });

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

export const DBProxyTargetGroup = Schema.Struct({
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
}).annotate({ identifier: "DBProxyTargetGroup" });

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

export const TargetHealth = Schema.Struct({
  State: Schema.optionalKey(TargetState),
  Reason: Schema.optionalKey(TargetHealthReason),
  Description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TargetHealth" });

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

export const DBProxyTarget = Schema.Struct({
  TargetArn: Schema.optionalKey(Schema.String),
  Endpoint: Schema.optionalKey(Schema.String),
  TrackedClusterId: Schema.optionalKey(Schema.String),
  RdsResourceId: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  Type: Schema.optionalKey(TargetType),
  Role: Schema.optionalKey(TargetRole),
  TargetHealth: Schema.optionalKey(TargetHealth),
}).annotate({ identifier: "DBProxyTarget" });

export type RecommendedActionParameter = {
  readonly Key?: string;
  readonly Value?: string;
};

export const RecommendedActionParameter = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RecommendedActionParameter" });

export type ScalarReferenceDetails = { readonly Value?: number };

export const ScalarReferenceDetails = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ScalarReferenceDetails" });

export type ReferenceDetails = {
  readonly ScalarReferenceDetails?: ScalarReferenceDetails;
};

export const ReferenceDetails = Schema.Struct({
  ScalarReferenceDetails: Schema.optionalKey(ScalarReferenceDetails),
}).annotate({ identifier: "ReferenceDetails" });

export type MetricReference = {
  readonly Name?: string;
  readonly ReferenceDetails?: ReferenceDetails;
};

export const MetricReference = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  ReferenceDetails: Schema.optionalKey(ReferenceDetails),
}).annotate({ identifier: "MetricReference" });

export type PerformanceInsightsMetricDimensionGroup = {
  readonly Dimensions?: globalThis.ReadonlyArray<string>;
  readonly Group?: string;
  readonly Limit?: number;
};

export const PerformanceInsightsMetricDimensionGroup = Schema.Struct({
  Dimensions: Schema.optionalKey(Schema.Array(Schema.String)),
  Group: Schema.optionalKey(Schema.String),
  Limit: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "PerformanceInsightsMetricDimensionGroup" });

export type PerformanceInsightsMetricQuery = {
  readonly GroupBy?: PerformanceInsightsMetricDimensionGroup;
  readonly Metric?: string;
};

export const PerformanceInsightsMetricQuery = Schema.Struct({
  GroupBy: Schema.optionalKey(PerformanceInsightsMetricDimensionGroup),
  Metric: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PerformanceInsightsMetricQuery" });

export type MetricQuery = {
  readonly PerformanceInsightsMetricQuery?: PerformanceInsightsMetricQuery;
};

export const MetricQuery = Schema.Struct({
  PerformanceInsightsMetricQuery: Schema.optionalKey(
    PerformanceInsightsMetricQuery,
  ),
}).annotate({ identifier: "MetricQuery" });

export type Metric = {
  readonly Name?: string;
  readonly References?: globalThis.ReadonlyArray<MetricReference>;
  readonly StatisticsDetails?: string;
  readonly MetricQuery?: MetricQuery;
};

export const Metric = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  References: Schema.optionalKey(Schema.Array(MetricReference)),
  StatisticsDetails: Schema.optionalKey(Schema.String),
  MetricQuery: Schema.optionalKey(MetricQuery),
}).annotate({ identifier: "Metric" });

export type PerformanceIssueDetails = {
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly Metrics?: globalThis.ReadonlyArray<Metric>;
  readonly Analysis?: string;
};

export const PerformanceIssueDetails = Schema.Struct({
  StartTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  EndTime: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  Metrics: Schema.optionalKey(Schema.Array(Metric)),
  Analysis: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PerformanceIssueDetails" });

export type IssueDetails = {
  readonly PerformanceIssueDetails?: PerformanceIssueDetails;
};

export const IssueDetails = Schema.Struct({
  PerformanceIssueDetails: Schema.optionalKey(PerformanceIssueDetails),
}).annotate({ identifier: "IssueDetails" });

export type ContextAttribute = {
  readonly Key?: string;
  readonly Value?: string;
};

export const ContextAttribute = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ContextAttribute" });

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

export const RecommendedAction = Schema.Struct({
  ActionId: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  Operation: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(Schema.Array(RecommendedActionParameter)),
  ApplyModes: Schema.optionalKey(Schema.Array(Schema.String)),
  Status: Schema.optionalKey(Schema.String),
  IssueDetails: Schema.optionalKey(IssueDetails),
  ContextAttributes: Schema.optionalKey(Schema.Array(ContextAttribute)),
}).annotate({ identifier: "RecommendedAction" });

export type DocLink = { readonly Text?: string; readonly Url?: string };

export const DocLink = Schema.Struct({
  Text: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DocLink" });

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

export const DBRecommendation = Schema.Struct({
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
  RecommendedActions: Schema.optionalKey(Schema.Array(RecommendedAction)),
  Category: Schema.optionalKey(Schema.String),
  Source: Schema.optionalKey(Schema.String),
  TypeDetection: Schema.optionalKey(Schema.String),
  TypeRecommendation: Schema.optionalKey(Schema.String),
  Impact: Schema.optionalKey(Schema.String),
  AdditionalInfo: Schema.optionalKey(Schema.String),
  Links: Schema.optionalKey(Schema.Array(DocLink)),
  IssueDetails: Schema.optionalKey(IssueDetails),
}).annotate({ identifier: "DBRecommendation" });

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

export const DBShardGroup = Schema.Struct({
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
  TagList: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "DBShardGroup" });

export type DBSnapshotAttribute = {
  readonly AttributeName?: string;
  readonly AttributeValues?: globalThis.ReadonlyArray<string>;
};

export const DBSnapshotAttribute = Schema.Struct({
  AttributeName: Schema.optionalKey(Schema.String),
  AttributeValues: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DBSnapshotAttribute" });

export type DBSnapshotAttributesResult = {
  readonly DBSnapshotIdentifier?: string;
  readonly DBSnapshotAttributes?: globalThis.ReadonlyArray<DBSnapshotAttribute>;
};

export const DBSnapshotAttributesResult = Schema.Struct({
  DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
  DBSnapshotAttributes: Schema.optionalKey(Schema.Array(DBSnapshotAttribute)),
}).annotate({ identifier: "DBSnapshotAttributesResult" });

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

export const DBSnapshotTenantDatabase = Schema.Struct({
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
  TagList: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "DBSnapshotTenantDatabase" });

export type EngineDefaults = {
  readonly DBParameterGroupFamily?: string;
  readonly Marker?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
};

export const EngineDefaults = Schema.Struct({
  DBParameterGroupFamily: Schema.optionalKey(Schema.String),
  Marker: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(Schema.Array(Parameter)),
}).annotate({ identifier: "EngineDefaults" });

export type EventCategoriesMap = {
  readonly SourceType?: string;
  readonly EventCategories?: globalThis.ReadonlyArray<string>;
};

export const EventCategoriesMap = Schema.Struct({
  SourceType: Schema.optionalKey(Schema.String),
  EventCategories: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "EventCategoriesMap" });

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

export const Event = Schema.Struct({
  SourceIdentifier: Schema.optionalKey(Schema.String),
  SourceType: Schema.optionalKey(SourceType),
  Message: Schema.optionalKey(Schema.String),
  EventCategories: Schema.optionalKey(Schema.Array(Schema.String)),
  Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  SourceArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Event" });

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

export const ExportTask = Schema.Struct({
  ExportTaskIdentifier: Schema.optionalKey(Schema.String),
  SourceArn: Schema.optionalKey(Schema.String),
  ExportOnly: Schema.optionalKey(Schema.Array(Schema.String)),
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
}).annotate({ identifier: "ExportTask" });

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

export const Integration = Schema.Struct({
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
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
  Status: Schema.optionalKey(IntegrationStatus),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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
  Errors: Schema.optionalKey(Schema.Array(IntegrationError)),
}).annotate({ identifier: "Integration" });

export type MinimumEngineVersionPerAllowedValue = {
  readonly AllowedValue?: string;
  readonly MinimumEngineVersion?: string;
};

export const MinimumEngineVersionPerAllowedValue = Schema.Struct({
  AllowedValue: Schema.optionalKey(Schema.String),
  MinimumEngineVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MinimumEngineVersionPerAllowedValue" });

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

export const OptionGroupOptionSetting = Schema.Struct({
  SettingName: Schema.optionalKey(Schema.String),
  SettingDescription: Schema.optionalKey(Schema.String),
  DefaultValue: Schema.optionalKey(Schema.String),
  ApplyType: Schema.optionalKey(Schema.String),
  AllowedValues: Schema.optionalKey(Schema.String),
  IsModifiable: Schema.optionalKey(Schema.Boolean),
  IsRequired: Schema.optionalKey(Schema.Boolean),
  MinimumEngineVersionPerAllowedValue: Schema.optionalKey(
    Schema.Array(MinimumEngineVersionPerAllowedValue),
  ),
}).annotate({ identifier: "OptionGroupOptionSetting" });

export type OptionVersion = {
  readonly Version?: string;
  readonly IsDefault?: boolean;
};

export const OptionVersion = Schema.Struct({
  Version: Schema.optionalKey(Schema.String),
  IsDefault: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OptionVersion" });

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

export const OptionGroupOption = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  EngineName: Schema.optionalKey(Schema.String),
  MajorEngineVersion: Schema.optionalKey(Schema.String),
  MinimumRequiredMinorEngineVersion: Schema.optionalKey(Schema.String),
  PortRequired: Schema.optionalKey(Schema.Boolean),
  DefaultPort: Schema.optionalKey(Schema.Finite),
  OptionsDependedOn: Schema.optionalKey(Schema.Array(Schema.String)),
  OptionsConflictsWith: Schema.optionalKey(Schema.Array(Schema.String)),
  Persistent: Schema.optionalKey(Schema.Boolean),
  Permanent: Schema.optionalKey(Schema.Boolean),
  RequiresAutoMinorEngineVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  VpcOnly: Schema.optionalKey(Schema.Boolean),
  SupportsOptionVersionDowngrade: Schema.optionalKey(Schema.Boolean),
  OptionGroupOptionSettings: Schema.optionalKey(
    Schema.Array(OptionGroupOptionSetting),
  ),
  OptionGroupOptionVersions: Schema.optionalKey(Schema.Array(OptionVersion)),
  CopyableCrossAccount: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OptionGroupOption" });

export type AvailableProcessorFeature = {
  readonly Name?: string;
  readonly DefaultValue?: string;
  readonly AllowedValues?: string;
};

export const AvailableProcessorFeature = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  DefaultValue: Schema.optionalKey(Schema.String),
  AllowedValues: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AvailableProcessorFeature" });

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

export const AvailableAdditionalStorageVolumesOption = Schema.Struct({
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
}).annotate({ identifier: "AvailableAdditionalStorageVolumesOption" });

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

export const OrderableDBInstanceOption = Schema.Struct({
  Engine: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  DBInstanceClass: Schema.optionalKey(Schema.String),
  LicenseModel: Schema.optionalKey(Schema.String),
  AvailabilityZoneGroup: Schema.optionalKey(Schema.String),
  AvailabilityZones: Schema.optionalKey(Schema.Array(AvailabilityZone)),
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
    Schema.Array(AvailableProcessorFeature),
  ),
  SupportedEngineModes: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportsStorageAutoscaling: Schema.optionalKey(Schema.Boolean),
  SupportsKerberosAuthentication: Schema.optionalKey(Schema.Boolean),
  OutpostCapable: Schema.optionalKey(Schema.Boolean),
  SupportedActivityStreamModes: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportsGlobalDatabases: Schema.optionalKey(Schema.Boolean),
  SupportedNetworkTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportsClusters: Schema.optionalKey(Schema.Boolean),
  SupportsDedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
  SupportsAdditionalStorageVolumes: Schema.optionalKey(Schema.Boolean),
  SupportsHttpEndpoint: Schema.optionalKey(Schema.Boolean),
  AvailableAdditionalStorageVolumesOptions: Schema.optionalKey(
    Schema.Array(AvailableAdditionalStorageVolumesOption),
  ),
}).annotate({ identifier: "OrderableDBInstanceOption" });

export type RecurringCharge = {
  readonly RecurringChargeAmount?: number;
  readonly RecurringChargeFrequency?: string;
};

export const RecurringCharge = Schema.Struct({
  RecurringChargeAmount: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RecurringChargeFrequency: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RecurringCharge" });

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

export const ReservedDBInstance = Schema.Struct({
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
  RecurringCharges: Schema.optionalKey(Schema.Array(RecurringCharge)),
  ReservedDBInstanceArn: Schema.optionalKey(Schema.String),
  LeaseId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ReservedDBInstance" });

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

export const ReservedDBInstancesOffering = Schema.Struct({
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
  RecurringCharges: Schema.optionalKey(Schema.Array(RecurringCharge)),
}).annotate({ identifier: "ReservedDBInstancesOffering" });

export type ServerlessV2PlatformVersionInfo = {
  readonly ServerlessV2PlatformVersion?: string;
  readonly ServerlessV2PlatformVersionDescription?: string;
  readonly Engine?: string;
  readonly ServerlessV2FeaturesSupport?: ServerlessV2FeaturesSupport;
  readonly Status?: string;
  readonly IsDefault?: boolean;
};

export const ServerlessV2PlatformVersionInfo = Schema.Struct({
  ServerlessV2PlatformVersion: Schema.optionalKey(Schema.String),
  ServerlessV2PlatformVersionDescription: Schema.optionalKey(Schema.String),
  Engine: Schema.optionalKey(Schema.String),
  ServerlessV2FeaturesSupport: Schema.optionalKey(ServerlessV2FeaturesSupport),
  Status: Schema.optionalKey(Schema.String),
  IsDefault: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ServerlessV2PlatformVersionInfo" });

export type SourceRegion = {
  readonly RegionName?: string;
  readonly Endpoint?: string;
  readonly Status?: string;
  readonly SupportsDBInstanceAutomatedBackupsReplication?: boolean;
};

export const SourceRegion = Schema.Struct({
  RegionName: Schema.optionalKey(Schema.String),
  Endpoint: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  SupportsDBInstanceAutomatedBackupsReplication: Schema.optionalKey(
    Schema.Boolean,
  ),
}).annotate({ identifier: "SourceRegion" });

export type Range = {
  readonly From?: number;
  readonly To?: number;
  readonly Step?: number;
};

export const Range = Schema.Struct({
  From: Schema.optionalKey(Schema.Finite),
  To: Schema.optionalKey(Schema.Finite),
  Step: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "Range" });

export type DoubleRange = { readonly From?: number; readonly To?: number };

export const DoubleRange = Schema.Struct({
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
}).annotate({ identifier: "DoubleRange" });

export type ValidStorageOptions = {
  readonly StorageType?: string;
  readonly StorageSize?: globalThis.ReadonlyArray<Range>;
  readonly ProvisionedIops?: globalThis.ReadonlyArray<Range>;
  readonly IopsToStorageRatio?: globalThis.ReadonlyArray<DoubleRange>;
  readonly ProvisionedStorageThroughput?: globalThis.ReadonlyArray<Range>;
  readonly StorageThroughputToIopsRatio?: globalThis.ReadonlyArray<DoubleRange>;
  readonly SupportsStorageAutoscaling?: boolean;
};

export const ValidStorageOptions = Schema.Struct({
  StorageType: Schema.optionalKey(Schema.String),
  StorageSize: Schema.optionalKey(Schema.Array(Range)),
  ProvisionedIops: Schema.optionalKey(Schema.Array(Range)),
  IopsToStorageRatio: Schema.optionalKey(Schema.Array(DoubleRange)),
  ProvisionedStorageThroughput: Schema.optionalKey(Schema.Array(Range)),
  StorageThroughputToIopsRatio: Schema.optionalKey(Schema.Array(DoubleRange)),
  SupportsStorageAutoscaling: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ValidStorageOptions" });

export type ValidVolumeOptions = {
  readonly VolumeName?: string;
  readonly Storage?: globalThis.ReadonlyArray<ValidStorageOptions>;
};

export const ValidVolumeOptions = Schema.Struct({
  VolumeName: Schema.optionalKey(Schema.String),
  Storage: Schema.optionalKey(Schema.Array(ValidStorageOptions)),
}).annotate({ identifier: "ValidVolumeOptions" });

export type ValidAdditionalStorageOptions = {
  readonly SupportsAdditionalStorageVolumes?: boolean;
  readonly Volumes?: globalThis.ReadonlyArray<ValidVolumeOptions>;
};

export const ValidAdditionalStorageOptions = Schema.Struct({
  SupportsAdditionalStorageVolumes: Schema.optionalKey(Schema.Boolean),
  Volumes: Schema.optionalKey(Schema.Array(ValidVolumeOptions)),
}).annotate({ identifier: "ValidAdditionalStorageOptions" });

export type ValidDBInstanceModificationsMessage = {
  readonly Storage?: globalThis.ReadonlyArray<ValidStorageOptions>;
  readonly ValidProcessorFeatures?: globalThis.ReadonlyArray<AvailableProcessorFeature>;
  readonly SupportsDedicatedLogVolume?: boolean;
  readonly AdditionalStorage?: ValidAdditionalStorageOptions;
};

export const ValidDBInstanceModificationsMessage = Schema.Struct({
  Storage: Schema.optionalKey(Schema.Array(ValidStorageOptions)),
  ValidProcessorFeatures: Schema.optionalKey(
    Schema.Array(AvailableProcessorFeature),
  ),
  SupportsDedicatedLogVolume: Schema.optionalKey(Schema.Boolean),
  AdditionalStorage: Schema.optionalKey(ValidAdditionalStorageOptions),
}).annotate({ identifier: "ValidDBInstanceModificationsMessage" });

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

export const CloudwatchLogsExportConfiguration = Schema.Struct({
  EnableLogTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  DisableLogTypes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "CloudwatchLogsExportConfiguration" });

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

export const ConnectionPoolConfiguration = Schema.Struct({
  MaxConnectionsPercent: Schema.optionalKey(Schema.Finite),
  MaxIdleConnectionsPercent: Schema.optionalKey(Schema.Finite),
  ConnectionBorrowTimeout: Schema.optionalKey(Schema.Finite),
  SessionPinningFilters: Schema.optionalKey(Schema.Array(Schema.String)),
  InitQuery: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
}).annotate({ identifier: "ConnectionPoolConfiguration" });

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
  DBSecurityGroupMemberships: Schema.optionalKey(Schema.Array(Schema.String)),
  VpcSecurityGroupMemberships: Schema.optionalKey(Schema.Array(Schema.String)),
  OptionSettings: Schema.optionalKey(Schema.Array(OptionSetting)),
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

export const DBClusterNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBClusterRoleAlreadyExistsFault = { readonly message?: string };

export const DBClusterRoleAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBClusterRoleQuotaExceededFault = { readonly message?: string };

export const DBClusterRoleQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBClusterStateFault = { readonly message?: string };

export const InvalidDBClusterStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DBInstanceNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBInstanceRoleAlreadyExistsFault = { readonly message?: string };

export const DBInstanceRoleAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBInstanceRoleQuotaExceededFault = { readonly message?: string };

export const DBInstanceRoleQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBInstanceStateFault = { readonly message?: string };

export const InvalidDBInstanceStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const AddSourceIdentifierToSubscriptionResult = Schema.Struct({
  EventSubscription: Schema.optionalKey(EventSubscription),
});

export type SourceNotFoundFault = { readonly message?: string };

export const SourceNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SubscriptionNotFoundFault = { readonly message?: string };

export const SubscriptionNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AddTagsToResourceMessage = {
  readonly ResourceName: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsToResourceMessage = Schema.Struct({
  ResourceName: Schema.String,
  Tags: Schema.Array(Tag),
});

export type BlueGreenDeploymentNotFoundFault = { readonly message?: string };

export const BlueGreenDeploymentNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBCapacityReservationNotFoundFault = { readonly message?: string };

export const DBCapacityReservationNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBProxyEndpointNotFoundFault = { readonly message?: string };

export const DBProxyEndpointNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBProxyNotFoundFault = { readonly message?: string };

export const DBProxyNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBProxyTargetGroupNotFoundFault = { readonly message?: string };

export const DBProxyTargetGroupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBShardGroupNotFoundFault = { readonly message?: string };

export const DBShardGroupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSnapshotNotFoundFault = { readonly message?: string };

export const DBSnapshotNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSnapshotTenantDatabaseNotFoundFault = {
  readonly message?: string;
};

export const DBSnapshotTenantDatabaseNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IntegrationNotFoundFault = { readonly message?: string };

export const IntegrationNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBClusterEndpointStateFault = { readonly message?: string };

export const InvalidDBClusterEndpointStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TenantDatabaseNotFoundFault = { readonly message?: string };

export const TenantDatabaseNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const ApplyPendingMaintenanceActionResult = Schema.Struct({
  ResourcePendingMaintenanceActions: Schema.optionalKey(
    ResourcePendingMaintenanceActions,
  ),
});

export type ResourceNotFoundFault = { readonly message?: string };

export const ResourceNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const AuthorizeDBSecurityGroupIngressResult = Schema.Struct({
  DBSecurityGroup: Schema.optionalKey(DBSecurityGroup),
});

export type AuthorizationAlreadyExistsFault = { readonly message?: string };

export const AuthorizationAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AuthorizationQuotaExceededFault = { readonly message?: string };

export const AuthorizationQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSecurityGroupNotFoundFault = { readonly message?: string };

export const DBSecurityGroupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBSecurityGroupStateFault = { readonly message?: string };

export const InvalidDBSecurityGroupStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DBClusterBacktrack1 = Schema.Struct({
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
});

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

export const CancelDBCapacityReservationResponse = Schema.Struct({
  DBCapacityReservation: Schema.optionalKey(DBCapacityReservation),
});

export type InvalidDBCapacityReservationStateFault = {
  readonly message?: string;
};

export const InvalidDBCapacityReservationStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const ExportTask1 = Schema.Struct({
  ExportTaskIdentifier: Schema.optionalKey(Schema.String),
  SourceArn: Schema.optionalKey(Schema.String),
  ExportOnly: Schema.optionalKey(Schema.Array(Schema.String)),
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
});

export type ExportTaskNotFoundFault = { readonly message?: string };

export const ExportTaskNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidExportTaskStateFault = { readonly message?: string };

export const InvalidExportTaskStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CopyDBClusterParameterGroupResult = {
  readonly DBClusterParameterGroup?: DBClusterParameterGroup;
};

export const CopyDBClusterParameterGroupResult = Schema.Struct({
  DBClusterParameterGroup: Schema.optionalKey(DBClusterParameterGroup),
});

export type DBParameterGroupAlreadyExistsFault = { readonly message?: string };

export const DBParameterGroupAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBParameterGroupNotFoundFault = { readonly message?: string };

export const DBParameterGroupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBParameterGroupQuotaExceededFault = { readonly message?: string };

export const DBParameterGroupQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CopyDBClusterSnapshotResult = {
  readonly DBClusterSnapshot?: DBClusterSnapshot;
};

export const CopyDBClusterSnapshotResult = Schema.Struct({
  DBClusterSnapshot: Schema.optionalKey(DBClusterSnapshot),
});

export type DBClusterSnapshotAlreadyExistsFault = { readonly message?: string };

export const DBClusterSnapshotAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBClusterSnapshotNotFoundFault = { readonly message?: string };

export const DBClusterSnapshotNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBClusterSnapshotStateFault = { readonly message?: string };

export const InvalidDBClusterSnapshotStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KMSKeyNotAccessibleFault = { readonly message?: string };

export const KMSKeyNotAccessibleFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SnapshotQuotaExceededFault = { readonly message?: string };

export const SnapshotQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CopyDBParameterGroupResult = {
  readonly DBParameterGroup?: DBParameterGroup;
};

export const CopyDBParameterGroupResult = Schema.Struct({
  DBParameterGroup: Schema.optionalKey(DBParameterGroup),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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

export const CopyDBSnapshotResult = Schema.Struct({
  DBSnapshot: Schema.optionalKey(DBSnapshot),
});

export type CustomAvailabilityZoneNotFoundFault = { readonly message?: string };

export const CustomAvailabilityZoneNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSnapshotAlreadyExistsFault = { readonly message?: string };

export const DBSnapshotAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBSnapshotStateFault = { readonly message?: string };

export const InvalidDBSnapshotStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CopyOptionGroupResult = { readonly OptionGroup?: OptionGroup };

export const CopyOptionGroupResult = Schema.Struct({
  OptionGroup: Schema.optionalKey(OptionGroup),
});

export type OptionGroupAlreadyExistsFault = { readonly message?: string };

export const OptionGroupAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OptionGroupNotFoundFault = { readonly message?: string };

export const OptionGroupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OptionGroupQuotaExceededFault = { readonly message?: string };

export const OptionGroupQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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
    Schema.Array(TargetResourceConfiguration).check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  ),
});

export type CreateBlueGreenDeploymentResponse = {
  readonly BlueGreenDeployment?: BlueGreenDeployment;
};

export const CreateBlueGreenDeploymentResponse = Schema.Struct({
  BlueGreenDeployment: Schema.optionalKey(BlueGreenDeployment),
});

export type BlueGreenDeploymentAlreadyExistsFault = {
  readonly message?: string;
};

export const BlueGreenDeploymentAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBClusterParameterGroupNotFoundFault = {
  readonly message?: string;
};

export const DBClusterParameterGroupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBClusterQuotaExceededFault = { readonly message?: string };

export const DBClusterQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InstanceQuotaExceededFault = { readonly message?: string };

export const InstanceQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SourceClusterNotSupportedFault = { readonly message?: string };

export const SourceClusterNotSupportedFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SourceDatabaseNotSupportedFault = { readonly message?: string };

export const SourceDatabaseNotSupportedFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StorageQuotaExceededFault = { readonly message?: string };

export const StorageQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  DatabaseInstallationFiles: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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

export const DBEngineVersion1 = Schema.Struct({
  Engine: Schema.optionalKey(Schema.String),
  MajorEngineVersion: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  DatabaseInstallationFilesS3BucketName: Schema.optionalKey(Schema.String),
  DatabaseInstallationFilesS3Prefix: Schema.optionalKey(Schema.String),
  DatabaseInstallationFiles: Schema.optionalKey(Schema.Array(Schema.String)),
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
  SupportedCharacterSets: Schema.optionalKey(Schema.Array(CharacterSet)),
  SupportedNcharCharacterSets: Schema.optionalKey(Schema.Array(CharacterSet)),
  ValidUpgradeTarget: Schema.optionalKey(Schema.Array(UpgradeTarget)),
  SupportedTimezones: Schema.optionalKey(Schema.Array(Timezone)),
  ExportableLogTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportsLogExportsToCloudwatchLogs: Schema.optionalKey(Schema.Boolean),
  SupportsReadReplica: Schema.optionalKey(Schema.Boolean),
  SupportedEngineModes: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportedFeatureNames: Schema.optionalKey(Schema.Array(Schema.String)),
  Status: Schema.optionalKey(Schema.String),
  SupportsParallelQuery: Schema.optionalKey(Schema.Boolean),
  SupportsGlobalDatabases: Schema.optionalKey(Schema.Boolean),
  TagList: Schema.optionalKey(Schema.Array(Tag)),
  SupportsBabelfish: Schema.optionalKey(Schema.Boolean),
  SupportsLimitlessDatabase: Schema.optionalKey(Schema.Boolean),
  SupportsCertificateRotationWithoutRestart: Schema.optionalKey(Schema.Boolean),
  SupportedCACertificateIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
  SupportsLocalWriteForwarding: Schema.optionalKey(Schema.Boolean),
  SupportsIntegrations: Schema.optionalKey(Schema.Boolean),
  ServerlessV2FeaturesSupport: Schema.optionalKey(ServerlessV2FeaturesSupport),
});

export type CreateCustomDBEngineVersionFault = { readonly message?: string };

export const CreateCustomDBEngineVersionFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CustomDBEngineVersionAlreadyExistsFault = {
  readonly message?: string;
};

export const CustomDBEngineVersionAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CustomDBEngineVersionNotFoundFault = { readonly message?: string };

export const CustomDBEngineVersionNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CustomDBEngineVersionQuotaExceededFault = {
  readonly message?: string;
};

export const CustomDBEngineVersionQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type Ec2ImagePropertiesNotSupportedFault = { readonly message?: string };

export const Ec2ImagePropertiesNotSupportedFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidCustomDBEngineVersionStateFault = {
  readonly message?: string;
};

export const InvalidCustomDBEngineVersionStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  AvailabilityZones: Schema.Array(Schema.String),
  EndDate: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  CommitmentDuration: Schema.optionalKey(Schema.Finite),
  LicenseModel: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateDBCapacityReservationResponse = {
  readonly DBCapacityReservation?: DBCapacityReservation;
};

export const CreateDBCapacityReservationResponse = Schema.Struct({
  DBCapacityReservation: Schema.optionalKey(DBCapacityReservation),
});

export type DBCapacityReservationAlreadyExistsFault = {
  readonly message?: string;
};

export const DBCapacityReservationAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBCapacityReservationUnsupportedFault = {
  readonly message?: string;
};

export const DBCapacityReservationUnsupportedFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InsufficientDBInstanceCapacityFault = { readonly message?: string };

export const InsufficientDBInstanceCapacityFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  CharacterSetName: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(Schema.String),
  DBClusterIdentifier: Schema.String,
  DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  StorageEncrypted: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(Schema.String),
  PreSignedUrl: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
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
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  MasterUserAuthenticationType: Schema.optionalKey(
    MasterUserAuthenticationType,
  ),
  WithExpressConfiguration: Schema.optionalKey(Schema.Boolean),
  AssociatedRoles: Schema.optionalKey(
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
  ),
});

export type CreateDBClusterResult = { readonly DBCluster?: DBCluster };

export const CreateDBClusterResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

export type DBClusterAlreadyExistsFault = { readonly message?: string };

export const DBClusterAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSubnetGroupDoesNotCoverEnoughAZs = { readonly message?: string };

export const DBSubnetGroupDoesNotCoverEnoughAZs = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSubnetGroupNotFoundFault = { readonly message?: string };

export const DBSubnetGroupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DomainNotFoundFault = { readonly message?: string };

export const DomainNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GlobalClusterNotFoundFault = { readonly message?: string };

export const GlobalClusterNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InsufficientStorageClusterCapacityFault = {
  readonly message?: string;
};

export const InsufficientStorageClusterCapacityFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBSubnetGroupFault = { readonly message?: string };

export const InvalidDBSubnetGroupFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBSubnetGroupStateFault = { readonly message?: string };

export const InvalidDBSubnetGroupStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidGlobalClusterStateFault = { readonly message?: string };

export const InvalidGlobalClusterStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSubnet = { readonly message?: string };

export const InvalidSubnet = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidVPCNetworkStateFault = { readonly message?: string };

export const InvalidVPCNetworkStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NetworkTypeNotSupported = { readonly message?: string };

export const NetworkTypeNotSupported = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StorageTypeNotSupportedFault = { readonly message?: string };

export const StorageTypeNotSupportedFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type VpcEncryptionControlViolationException = {
  readonly message?: string;
};

export const VpcEncryptionControlViolationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  StaticMembers: Schema.optionalKey(Schema.Array(Schema.String)),
  ExcludedMembers: Schema.optionalKey(Schema.Array(Schema.String)),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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

export const DBClusterEndpoint1 = Schema.Struct({
  DBClusterEndpointIdentifier: Schema.optionalKey(Schema.String),
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  DBClusterEndpointResourceIdentifier: Schema.optionalKey(Schema.String),
  Endpoint: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  EndpointType: Schema.optionalKey(Schema.String),
  CustomEndpointType: Schema.optionalKey(Schema.String),
  StaticMembers: Schema.optionalKey(Schema.Array(Schema.String)),
  ExcludedMembers: Schema.optionalKey(Schema.Array(Schema.String)),
  DBClusterEndpointArn: Schema.optionalKey(Schema.String),
});

export type DBClusterEndpointAlreadyExistsFault = { readonly message?: string };

export const DBClusterEndpointAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBClusterEndpointQuotaExceededFault = { readonly message?: string };

export const DBClusterEndpointQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateDBClusterParameterGroupResult = {
  readonly DBClusterParameterGroup?: DBClusterParameterGroup;
};

export const CreateDBClusterParameterGroupResult = Schema.Struct({
  DBClusterParameterGroup: Schema.optionalKey(DBClusterParameterGroup),
});

export type CreateDBClusterSnapshotMessage = {
  readonly DBClusterSnapshotIdentifier: string;
  readonly DBClusterIdentifier: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBClusterSnapshotMessage = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.String,
  DBClusterIdentifier: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateDBClusterSnapshotResult = {
  readonly DBClusterSnapshot?: DBClusterSnapshot;
};

export const CreateDBClusterSnapshotResult = Schema.Struct({
  DBClusterSnapshot: Schema.optionalKey(DBClusterSnapshot),
});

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
  DBSecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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
  DomainDnsIps: Schema.optionalKey(Schema.Array(Schema.String)),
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
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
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
    Schema.Array(AdditionalStorageVolume),
  ),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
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

export const CreateDBInstanceResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

export type AuthorizationNotFoundFault = { readonly message?: string };

export const AuthorizationNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BackupPolicyNotFoundFault = { readonly message?: string };

export const BackupPolicyNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CertificateNotFoundFault = { readonly message?: string };

export const CertificateNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBInstanceAlreadyExistsFault = { readonly message?: string };

export const DBInstanceAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ProvisionedIopsNotAvailableInAZFault = {
  readonly message?: string;
};

export const ProvisionedIopsNotAvailableInAZFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TenantDatabaseQuotaExceededFault = { readonly message?: string };

export const TenantDatabaseQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
  UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  Domain: Schema.optionalKey(Schema.String),
  DomainIAMRoleName: Schema.optionalKey(Schema.String),
  DomainFqdn: Schema.optionalKey(Schema.String),
  DomainOu: Schema.optionalKey(Schema.String),
  DomainAuthSecretArn: Schema.optionalKey(Schema.String),
  DomainDnsIps: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Array(AdditionalStorageVolume),
  ),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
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

export const CreateDBInstanceReadReplicaResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

export type DBSubnetGroupNotAllowedFault = { readonly message?: string };

export const DBSubnetGroupNotAllowedFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateDBParameterGroupResult = {
  readonly DBParameterGroup?: DBParameterGroup;
};

export const CreateDBParameterGroupResult = Schema.Struct({
  DBParameterGroup: Schema.optionalKey(DBParameterGroup),
});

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
  VpcSubnetIds: Schema.Array(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  RequireTLS: Schema.optionalKey(Schema.Boolean),
  IdleClientTimeout: Schema.optionalKey(Schema.Finite),
  DebugLogging: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
  TargetConnectionNetworkType: Schema.optionalKey(TargetConnectionNetworkType),
});

export type CreateDBProxyResponse = { readonly DBProxy?: DBProxy };

export const CreateDBProxyResponse = Schema.Struct({
  DBProxy: Schema.optionalKey(DBProxy),
});

export type DBProxyAlreadyExistsFault = { readonly message?: string };

export const DBProxyAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBProxyQuotaExceededFault = { readonly message?: string };

export const DBProxyQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  VpcSubnetIds: Schema.Array(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  TargetRole: Schema.optionalKey(DBProxyEndpointTargetRole),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  EndpointNetworkType: Schema.optionalKey(EndpointNetworkType),
});

export type CreateDBProxyEndpointResponse = {
  readonly DBProxyEndpoint?: DBProxyEndpoint;
};

export const CreateDBProxyEndpointResponse = Schema.Struct({
  DBProxyEndpoint: Schema.optionalKey(DBProxyEndpoint),
});

export type DBProxyEndpointAlreadyExistsFault = { readonly message?: string };

export const DBProxyEndpointAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBProxyEndpointQuotaExceededFault = { readonly message?: string };

export const DBProxyEndpointQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBProxyStateFault = { readonly message?: string };

export const InvalidDBProxyStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateDBSecurityGroupMessage = {
  readonly DBSecurityGroupName: string;
  readonly DBSecurityGroupDescription: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBSecurityGroupMessage = Schema.Struct({
  DBSecurityGroupName: Schema.String,
  DBSecurityGroupDescription: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateDBSecurityGroupResult = {
  readonly DBSecurityGroup?: DBSecurityGroup;
};

export const CreateDBSecurityGroupResult = Schema.Struct({
  DBSecurityGroup: Schema.optionalKey(DBSecurityGroup),
});

export type DBSecurityGroupAlreadyExistsFault = { readonly message?: string };

export const DBSecurityGroupAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSecurityGroupNotSupportedFault = { readonly message?: string };

export const DBSecurityGroupNotSupportedFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSecurityGroupQuotaExceededFault = { readonly message?: string };

export const DBSecurityGroupQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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

export const DBShardGroup1 = Schema.Struct({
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
  TagList: Schema.optionalKey(Schema.Array(Tag)),
});

export type DBShardGroupAlreadyExistsFault = { readonly message?: string };

export const DBShardGroupAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MaxDBShardGroupLimitReached = { readonly message?: string };

export const MaxDBShardGroupLimitReached = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedDBEngineVersionFault = { readonly message?: string };

export const UnsupportedDBEngineVersionFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateDBSnapshotMessage = {
  readonly DBSnapshotIdentifier: string;
  readonly DBInstanceIdentifier: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBSnapshotMessage = Schema.Struct({
  DBSnapshotIdentifier: Schema.String,
  DBInstanceIdentifier: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateDBSnapshotResult = { readonly DBSnapshot?: DBSnapshot };

export const CreateDBSnapshotResult = Schema.Struct({
  DBSnapshot: Schema.optionalKey(DBSnapshot),
});

export type CreateDBSubnetGroupMessage = {
  readonly DBSubnetGroupName: string;
  readonly DBSubnetGroupDescription: string;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDBSubnetGroupMessage = Schema.Struct({
  DBSubnetGroupName: Schema.String,
  DBSubnetGroupDescription: Schema.String,
  SubnetIds: Schema.Array(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateDBSubnetGroupResult = {
  readonly DBSubnetGroup?: DBSubnetGroup;
};

export const CreateDBSubnetGroupResult = Schema.Struct({
  DBSubnetGroup: Schema.optionalKey(DBSubnetGroup),
});

export type DBSubnetGroupAlreadyExistsFault = { readonly message?: string };

export const DBSubnetGroupAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSubnetGroupQuotaExceededFault = { readonly message?: string };

export const DBSubnetGroupQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DBSubnetQuotaExceededFault = { readonly message?: string };

export const DBSubnetQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  EventCategories: Schema.optionalKey(Schema.Array(Schema.String)),
  SourceIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Enabled: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateEventSubscriptionResult = {
  readonly EventSubscription?: EventSubscription;
};

export const CreateEventSubscriptionResult = Schema.Struct({
  EventSubscription: Schema.optionalKey(EventSubscription),
});

export type EventSubscriptionQuotaExceededFault = { readonly message?: string };

export const EventSubscriptionQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SNSInvalidTopicFault = { readonly message?: string };

export const SNSInvalidTopicFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SNSNoAuthorizationFault = { readonly message?: string };

export const SNSNoAuthorizationFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SNSTopicArnNotFoundFault = { readonly message?: string };

export const SNSTopicArnNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SubscriptionAlreadyExistFault = { readonly message?: string };

export const SubscriptionAlreadyExistFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SubscriptionCategoryNotFoundFault = { readonly message?: string };

export const SubscriptionCategoryNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateGlobalClusterResult = {
  readonly GlobalCluster?: GlobalCluster;
};

export const CreateGlobalClusterResult = Schema.Struct({
  GlobalCluster: Schema.optionalKey(GlobalCluster),
});

export type GlobalClusterAlreadyExistsFault = { readonly message?: string };

export const GlobalClusterAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GlobalClusterQuotaExceededFault = { readonly message?: string };

export const GlobalClusterQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBShardGroupStateFault = { readonly message?: string };

export const InvalidDBShardGroupStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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

export const Integration1 = Schema.Struct({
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
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
  Status: Schema.optionalKey(IntegrationStatus),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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
  Errors: Schema.optionalKey(Schema.Array(IntegrationError)),
});

export type IntegrationAlreadyExistsFault = { readonly message?: string };

export const IntegrationAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IntegrationConflictOperationFault = { readonly message?: string };

export const IntegrationConflictOperationFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IntegrationQuotaExceededFault = { readonly message?: string };

export const IntegrationQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateOptionGroupResult = { readonly OptionGroup?: OptionGroup };

export const CreateOptionGroupResult = Schema.Struct({
  OptionGroup: Schema.optionalKey(OptionGroup),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateTenantDatabaseResult = {
  readonly TenantDatabase?: TenantDatabase;
};

export const CreateTenantDatabaseResult = Schema.Struct({
  TenantDatabase: Schema.optionalKey(TenantDatabase),
});

export type TenantDatabaseAlreadyExistsFault = { readonly message?: string };

export const TenantDatabaseAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DeleteBlueGreenDeploymentResponse = Schema.Struct({
  BlueGreenDeployment: Schema.optionalKey(BlueGreenDeployment),
});

export type InvalidBlueGreenDeploymentStateFault = {
  readonly message?: string;
};

export const InvalidBlueGreenDeploymentStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DeleteDBClusterResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

export type DBClusterAutomatedBackupQuotaExceededFault = {
  readonly message?: string;
};

export const DBClusterAutomatedBackupQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDBClusterAutomatedBackupMessage = {
  readonly DbClusterResourceId: string;
};

export const DeleteDBClusterAutomatedBackupMessage = Schema.Struct({
  DbClusterResourceId: Schema.String,
});

export type DeleteDBClusterAutomatedBackupResult = {
  readonly DBClusterAutomatedBackup?: DBClusterAutomatedBackup;
};

export const DeleteDBClusterAutomatedBackupResult = Schema.Struct({
  DBClusterAutomatedBackup: Schema.optionalKey(DBClusterAutomatedBackup),
});

export type DBClusterAutomatedBackupNotFoundFault = {
  readonly message?: string;
};

export const DBClusterAutomatedBackupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBClusterAutomatedBackupStateFault = {
  readonly message?: string;
};

export const InvalidDBClusterAutomatedBackupStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDBClusterEndpointMessage = {
  readonly DBClusterEndpointIdentifier: string;
};

export const DeleteDBClusterEndpointMessage = Schema.Struct({
  DBClusterEndpointIdentifier: Schema.String,
});

export type DBClusterEndpointNotFoundFault = { readonly message?: string };

export const DBClusterEndpointNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDBClusterParameterGroupMessage = {
  readonly DBClusterParameterGroupName: string;
};

export const DeleteDBClusterParameterGroupMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.String,
});

export type InvalidDBParameterGroupStateFault = { readonly message?: string };

export const InvalidDBParameterGroupStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDBClusterSnapshotMessage = {
  readonly DBClusterSnapshotIdentifier: string;
};

export const DeleteDBClusterSnapshotMessage = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.String,
});

export type DeleteDBClusterSnapshotResult = {
  readonly DBClusterSnapshot?: DBClusterSnapshot;
};

export const DeleteDBClusterSnapshotResult = Schema.Struct({
  DBClusterSnapshot: Schema.optionalKey(DBClusterSnapshot),
});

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

export const DeleteDBInstanceResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

export type DBInstanceAutomatedBackupQuotaExceededFault = {
  readonly message?: string;
};

export const DBInstanceAutomatedBackupQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDBInstanceAutomatedBackupMessage = {
  readonly DbiResourceId?: string;
  readonly DBInstanceAutomatedBackupsArn?: string;
};

export const DeleteDBInstanceAutomatedBackupMessage = Schema.Struct({
  DbiResourceId: Schema.optionalKey(Schema.String),
  DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
});

export type DeleteDBInstanceAutomatedBackupResult = {
  readonly DBInstanceAutomatedBackup?: DBInstanceAutomatedBackup;
};

export const DeleteDBInstanceAutomatedBackupResult = Schema.Struct({
  DBInstanceAutomatedBackup: Schema.optionalKey(DBInstanceAutomatedBackup),
});

export type DBInstanceAutomatedBackupNotFoundFault = {
  readonly message?: string;
};

export const DBInstanceAutomatedBackupNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDBInstanceAutomatedBackupStateFault = {
  readonly message?: string;
};

export const InvalidDBInstanceAutomatedBackupStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DeleteDBProxyResponse = Schema.Struct({
  DBProxy: Schema.optionalKey(DBProxy),
});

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

export const DeleteDBProxyEndpointResponse = Schema.Struct({
  DBProxyEndpoint: Schema.optionalKey(DBProxyEndpoint),
});

export type InvalidDBProxyEndpointStateFault = { readonly message?: string };

export const InvalidDBProxyEndpointStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DeleteDBSnapshotResult = Schema.Struct({
  DBSnapshot: Schema.optionalKey(DBSnapshot),
});

export type DeleteDBSubnetGroupMessage = { readonly DBSubnetGroupName: string };

export const DeleteDBSubnetGroupMessage = Schema.Struct({
  DBSubnetGroupName: Schema.String,
});

export type InvalidDBSubnetStateFault = { readonly message?: string };

export const InvalidDBSubnetStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteEventSubscriptionMessage = {
  readonly SubscriptionName: string;
};

export const DeleteEventSubscriptionMessage = Schema.Struct({
  SubscriptionName: Schema.String,
});

export type DeleteEventSubscriptionResult = {
  readonly EventSubscription?: EventSubscription;
};

export const DeleteEventSubscriptionResult = Schema.Struct({
  EventSubscription: Schema.optionalKey(EventSubscription),
});

export type InvalidEventSubscriptionStateFault = { readonly message?: string };

export const InvalidEventSubscriptionStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DeleteGlobalClusterResult = Schema.Struct({
  GlobalCluster: Schema.optionalKey(GlobalCluster),
});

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

export const InvalidIntegrationStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteOptionGroupMessage = { readonly OptionGroupName: string };

export const DeleteOptionGroupMessage = Schema.Struct({
  OptionGroupName: Schema.String,
});

export type InvalidOptionGroupStateFault = { readonly message?: string };

export const InvalidOptionGroupStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DeleteTenantDatabaseResult = Schema.Struct({
  TenantDatabase: Schema.optionalKey(TenantDatabase),
});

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
  DBInstanceIdentifiers: Schema.optionalKey(Schema.Array(Schema.String)),
  DBClusterIdentifiers: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type DeregisterDBProxyTargetsResponse = {
  readonly [x: string]: Schema.Json;
};

export const DeregisterDBProxyTargetsResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DBProxyTargetNotFoundFault = { readonly message?: string };

export const DBProxyTargetNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeAccountAttributesMessage = { readonly [x: string]: never };

export const DescribeAccountAttributesMessage = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type AccountAttributesMessage = {
  readonly AccountQuotas?: globalThis.ReadonlyArray<AccountQuota>;
};

export const AccountAttributesMessage = Schema.Struct({
  AccountQuotas: Schema.optionalKey(Schema.Array(AccountQuota)),
});

export type DescribeBlueGreenDeploymentsRequest = {
  readonly BlueGreenDeploymentIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeBlueGreenDeploymentsRequest = Schema.Struct({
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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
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

export type DescribeBlueGreenDeploymentsResponse = {
  readonly BlueGreenDeployments?: globalThis.ReadonlyArray<BlueGreenDeployment>;
  readonly Marker?: string;
};

export const DescribeBlueGreenDeploymentsResponse = Schema.Struct({
  BlueGreenDeployments: Schema.optionalKey(Schema.Array(BlueGreenDeployment)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeCertificatesMessage = {
  readonly CertificateIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeCertificatesMessage = Schema.Struct({
  CertificateIdentifier: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type CertificateMessage = {
  readonly DefaultCertificateForNewLaunches?: string;
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
  readonly Marker?: string;
};

export const CertificateMessage = Schema.Struct({
  DefaultCertificateForNewLaunches: Schema.optionalKey(Schema.String),
  Certificates: Schema.optionalKey(Schema.Array(Certificate)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBCapacityReservationsRequest = {
  readonly DBCapacityReservationIdentifier?: string;
  readonly Marker?: string;
  readonly MaxRecords?: number;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeDBCapacityReservationsRequest = Schema.Struct({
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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
});

export type DescribeDBCapacityReservationsResponse = {
  readonly DBCapacityReservations?: globalThis.ReadonlyArray<DBCapacityReservation>;
  readonly Marker?: string;
};

export const DescribeDBCapacityReservationsResponse = Schema.Struct({
  DBCapacityReservations: Schema.optionalKey(
    Schema.Array(DBCapacityReservation),
  ),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBClusterAutomatedBackupsMessage = {
  readonly DbClusterResourceId?: string;
  readonly DBClusterIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBClusterAutomatedBackupsMessage = Schema.Struct({
  DbClusterResourceId: Schema.optionalKey(Schema.String),
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBClusterAutomatedBackupMessage = {
  readonly Marker?: string;
  readonly DBClusterAutomatedBackups?: globalThis.ReadonlyArray<DBClusterAutomatedBackup>;
};

export const DBClusterAutomatedBackupMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBClusterAutomatedBackups: Schema.optionalKey(
    Schema.Array(DBClusterAutomatedBackup),
  ),
});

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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBClusterBacktrackMessage = {
  readonly Marker?: string;
  readonly DBClusterBacktracks?: globalThis.ReadonlyArray<DBClusterBacktrack>;
};

export const DBClusterBacktrackMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBClusterBacktracks: Schema.optionalKey(Schema.Array(DBClusterBacktrack)),
});

export type DBClusterBacktrackNotFoundFault = { readonly message?: string };

export const DBClusterBacktrackNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeDBClusterEndpointsMessage = {
  readonly DBClusterIdentifier?: string;
  readonly DBClusterEndpointIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBClusterEndpointsMessage = Schema.Struct({
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  DBClusterEndpointIdentifier: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBClusterEndpointMessage = {
  readonly Marker?: string;
  readonly DBClusterEndpoints?: globalThis.ReadonlyArray<DBClusterEndpoint>;
};

export const DBClusterEndpointMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBClusterEndpoints: Schema.optionalKey(Schema.Array(DBClusterEndpoint)),
});

export type DescribeDBClusterParameterGroupsMessage = {
  readonly DBClusterParameterGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBClusterParameterGroupsMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBClusterParameterGroupsMessage = {
  readonly Marker?: string;
  readonly DBClusterParameterGroups?: globalThis.ReadonlyArray<DBClusterParameterGroup>;
};

export const DBClusterParameterGroupsMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBClusterParameterGroups: Schema.optionalKey(
    Schema.Array(DBClusterParameterGroup),
  ),
});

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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBClusterParameterGroupDetails = {
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Marker?: string;
};

export const DBClusterParameterGroupDetails = Schema.Struct({
  Parameters: Schema.optionalKey(Schema.Array(Parameter)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBClusterSnapshotAttributesMessage = {
  readonly DBClusterSnapshotIdentifier: string;
};

export const DescribeDBClusterSnapshotAttributesMessage = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.String,
});

export type DescribeDBClusterSnapshotAttributesResult = {
  readonly DBClusterSnapshotAttributesResult?: DBClusterSnapshotAttributesResult;
};

export const DescribeDBClusterSnapshotAttributesResult = Schema.Struct({
  DBClusterSnapshotAttributesResult: Schema.optionalKey(
    DBClusterSnapshotAttributesResult,
  ),
});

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

export const DescribeDBClusterSnapshotsMessage = Schema.Struct({
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
  SnapshotType: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
  IncludeShared: Schema.optionalKey(Schema.Boolean),
  IncludePublic: Schema.optionalKey(Schema.Boolean),
  DbClusterResourceId: Schema.optionalKey(Schema.String),
});

export type DBClusterSnapshotMessage = {
  readonly Marker?: string;
  readonly DBClusterSnapshots?: globalThis.ReadonlyArray<DBClusterSnapshot>;
};

export const DBClusterSnapshotMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBClusterSnapshots: Schema.optionalKey(Schema.Array(DBClusterSnapshot)),
});

export type DescribeDBClustersMessage = {
  readonly DBClusterIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly IncludeShared?: boolean;
};

export const DescribeDBClustersMessage = Schema.Struct({
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
  IncludeShared: Schema.optionalKey(Schema.Boolean),
});

export type DBClusterMessage = {
  readonly Marker?: string;
  readonly DBClusters?: globalThis.ReadonlyArray<DBCluster>;
};

export const DBClusterMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBClusters: Schema.optionalKey(Schema.Array(DBCluster)),
});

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

export const DescribeDBEngineVersionsMessage = Schema.Struct({
  Engine: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  DBParameterGroupFamily: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
  DefaultOnly: Schema.optionalKey(Schema.Boolean),
  ListSupportedCharacterSets: Schema.optionalKey(Schema.Boolean),
  ListSupportedTimezones: Schema.optionalKey(Schema.Boolean),
  IncludeAll: Schema.optionalKey(Schema.Boolean),
});

export type DBEngineVersionMessage = {
  readonly Marker?: string;
  readonly DBEngineVersions?: globalThis.ReadonlyArray<DBEngineVersion>;
};

export const DBEngineVersionMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBEngineVersions: Schema.optionalKey(Schema.Array(DBEngineVersion)),
});

export type DescribeDBInstanceAutomatedBackupsMessage = {
  readonly DbiResourceId?: string;
  readonly DBInstanceIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly DBInstanceAutomatedBackupsArn?: string;
};

export const DescribeDBInstanceAutomatedBackupsMessage = Schema.Struct({
  DbiResourceId: Schema.optionalKey(Schema.String),
  DBInstanceIdentifier: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
  DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
});

export type DBInstanceAutomatedBackupMessage = {
  readonly Marker?: string;
  readonly DBInstanceAutomatedBackups?: globalThis.ReadonlyArray<DBInstanceAutomatedBackup>;
};

export const DBInstanceAutomatedBackupMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBInstanceAutomatedBackups: Schema.optionalKey(
    Schema.Array(DBInstanceAutomatedBackup),
  ),
});

export type DescribeDBInstancesMessage = {
  readonly DBInstanceIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBInstancesMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBInstanceMessage = {
  readonly Marker?: string;
  readonly DBInstances?: globalThis.ReadonlyArray<DBInstance>;
};

export const DBInstanceMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBInstances: Schema.optionalKey(Schema.Array(DBInstance)),
});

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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBLogFilesResponse = {
  readonly DescribeDBLogFiles?: globalThis.ReadonlyArray<DescribeDBLogFilesDetails>;
  readonly Marker?: string;
};

export const DescribeDBLogFilesResponse = Schema.Struct({
  DescribeDBLogFiles: Schema.optionalKey(
    Schema.Array(DescribeDBLogFilesDetails),
  ),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBInstanceNotReadyFault = { readonly message?: string };

export const DBInstanceNotReadyFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeDBMajorEngineVersionsRequest = {
  readonly Engine?: string;
  readonly MajorEngineVersion?: string;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBMajorEngineVersionsRequest = Schema.Struct({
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
});

export type DescribeDBMajorEngineVersionsResponse = {
  readonly DBMajorEngineVersions?: globalThis.ReadonlyArray<DBMajorEngineVersion>;
  readonly Marker?: string;
};

export const DescribeDBMajorEngineVersionsResponse = Schema.Struct({
  DBMajorEngineVersions: Schema.optionalKey(Schema.Array(DBMajorEngineVersion)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBParameterGroupsMessage = {
  readonly DBParameterGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBParameterGroupsMessage = Schema.Struct({
  DBParameterGroupName: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBParameterGroupsMessage = {
  readonly Marker?: string;
  readonly DBParameterGroups?: globalThis.ReadonlyArray<DBParameterGroup>;
};

export const DBParameterGroupsMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBParameterGroups: Schema.optionalKey(Schema.Array(DBParameterGroup)),
});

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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBParameterGroupDetails = {
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Marker?: string;
};

export const DBParameterGroupDetails = Schema.Struct({
  Parameters: Schema.optionalKey(Schema.Array(Parameter)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBProxiesRequest = {
  readonly DBProxyName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBProxiesRequest = Schema.Struct({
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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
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

export type DescribeDBProxiesResponse = {
  readonly DBProxies?: globalThis.ReadonlyArray<DBProxy>;
  readonly Marker?: string;
};

export const DescribeDBProxiesResponse = Schema.Struct({
  DBProxies: Schema.optionalKey(Schema.Array(DBProxy)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBProxyEndpointsRequest = {
  readonly DBProxyName?: string;
  readonly DBProxyEndpointName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBProxyEndpointsRequest = Schema.Struct({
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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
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

export type DescribeDBProxyEndpointsResponse = {
  readonly DBProxyEndpoints?: globalThis.ReadonlyArray<DBProxyEndpoint>;
  readonly Marker?: string;
};

export const DescribeDBProxyEndpointsResponse = Schema.Struct({
  DBProxyEndpoints: Schema.optionalKey(Schema.Array(DBProxyEndpoint)),
  Marker: Schema.optionalKey(Schema.String),
});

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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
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

export const DescribeDBProxyTargetGroupsResponse = Schema.Struct({
  TargetGroups: Schema.optionalKey(Schema.Array(DBProxyTargetGroup)),
  Marker: Schema.optionalKey(Schema.String),
});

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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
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

export const DescribeDBProxyTargetsResponse = Schema.Struct({
  Targets: Schema.optionalKey(Schema.Array(DBProxyTarget)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBRecommendationsMessage = {
  readonly LastUpdatedAfter?: string;
  readonly LastUpdatedBefore?: string;
  readonly Locale?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBRecommendationsMessage = Schema.Struct({
  LastUpdatedAfter: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastUpdatedBefore: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Locale: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBRecommendationsMessage = {
  readonly DBRecommendations?: globalThis.ReadonlyArray<DBRecommendation>;
  readonly Marker?: string;
};

export const DBRecommendationsMessage = Schema.Struct({
  DBRecommendations: Schema.optionalKey(Schema.Array(DBRecommendation)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBSecurityGroupsMessage = {
  readonly DBSecurityGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBSecurityGroupsMessage = Schema.Struct({
  DBSecurityGroupName: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBSecurityGroupMessage = {
  readonly Marker?: string;
  readonly DBSecurityGroups?: globalThis.ReadonlyArray<DBSecurityGroup>;
};

export const DBSecurityGroupMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBSecurityGroups: Schema.optionalKey(Schema.Array(DBSecurityGroup)),
});

export type DescribeDBShardGroupsMessage = {
  readonly DBShardGroupIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeDBShardGroupsMessage = Schema.Struct({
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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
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

export type DescribeDBShardGroupsResponse = {
  readonly DBShardGroups?: globalThis.ReadonlyArray<DBShardGroup>;
  readonly Marker?: string;
};

export const DescribeDBShardGroupsResponse = Schema.Struct({
  DBShardGroups: Schema.optionalKey(Schema.Array(DBShardGroup)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeDBSnapshotAttributesMessage = {
  readonly DBSnapshotIdentifier: string;
};

export const DescribeDBSnapshotAttributesMessage = Schema.Struct({
  DBSnapshotIdentifier: Schema.String,
});

export type DescribeDBSnapshotAttributesResult = {
  readonly DBSnapshotAttributesResult?: DBSnapshotAttributesResult;
};

export const DescribeDBSnapshotAttributesResult = Schema.Struct({
  DBSnapshotAttributesResult: Schema.optionalKey(DBSnapshotAttributesResult),
});

export type DescribeDBSnapshotTenantDatabasesMessage = {
  readonly DBInstanceIdentifier?: string;
  readonly DBSnapshotIdentifier?: string;
  readonly SnapshotType?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly DbiResourceId?: string;
};

export const DescribeDBSnapshotTenantDatabasesMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.optionalKey(Schema.String),
  DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
  SnapshotType: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
  DbiResourceId: Schema.optionalKey(Schema.String),
});

export type DBSnapshotTenantDatabasesMessage = {
  readonly Marker?: string;
  readonly DBSnapshotTenantDatabases?: globalThis.ReadonlyArray<DBSnapshotTenantDatabase>;
};

export const DBSnapshotTenantDatabasesMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBSnapshotTenantDatabases: Schema.optionalKey(
    Schema.Array(DBSnapshotTenantDatabase),
  ),
});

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

export const DescribeDBSnapshotsMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.optionalKey(Schema.String),
  DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
  SnapshotType: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
  IncludeShared: Schema.optionalKey(Schema.Boolean),
  IncludePublic: Schema.optionalKey(Schema.Boolean),
  DbiResourceId: Schema.optionalKey(Schema.String),
});

export type DBSnapshotMessage = {
  readonly Marker?: string;
  readonly DBSnapshots?: globalThis.ReadonlyArray<DBSnapshot>;
};

export const DBSnapshotMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBSnapshots: Schema.optionalKey(Schema.Array(DBSnapshot)),
});

export type DescribeDBSubnetGroupsMessage = {
  readonly DBSubnetGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeDBSubnetGroupsMessage = Schema.Struct({
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DBSubnetGroupMessage = {
  readonly Marker?: string;
  readonly DBSubnetGroups?: globalThis.ReadonlyArray<DBSubnetGroup>;
};

export const DBSubnetGroupMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  DBSubnetGroups: Schema.optionalKey(Schema.Array(DBSubnetGroup)),
});

export type DescribeEngineDefaultClusterParametersMessage = {
  readonly DBParameterGroupFamily: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeEngineDefaultClusterParametersMessage = Schema.Struct({
  DBParameterGroupFamily: Schema.String,
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeEngineDefaultClusterParametersResult = {
  readonly EngineDefaults?: EngineDefaults;
};

export const DescribeEngineDefaultClusterParametersResult = Schema.Struct({
  EngineDefaults: Schema.optionalKey(EngineDefaults),
});

export type DescribeEngineDefaultParametersMessage = {
  readonly DBParameterGroupFamily: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeEngineDefaultParametersMessage = Schema.Struct({
  DBParameterGroupFamily: Schema.String,
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeEngineDefaultParametersResult = {
  readonly EngineDefaults?: EngineDefaults;
};

export const DescribeEngineDefaultParametersResult = Schema.Struct({
  EngineDefaults: Schema.optionalKey(EngineDefaults),
});

export type DescribeEventCategoriesMessage = {
  readonly SourceType?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeEventCategoriesMessage = Schema.Struct({
  SourceType: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
});

export type EventCategoriesMessage = {
  readonly EventCategoriesMapList?: globalThis.ReadonlyArray<EventCategoriesMap>;
};

export const EventCategoriesMessage = Schema.Struct({
  EventCategoriesMapList: Schema.optionalKey(Schema.Array(EventCategoriesMap)),
});

export type DescribeEventSubscriptionsMessage = {
  readonly SubscriptionName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeEventSubscriptionsMessage = Schema.Struct({
  SubscriptionName: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type EventSubscriptionsMessage = {
  readonly Marker?: string;
  readonly EventSubscriptionsList?: globalThis.ReadonlyArray<EventSubscription>;
};

export const EventSubscriptionsMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  EventSubscriptionsList: Schema.optionalKey(Schema.Array(EventSubscription)),
});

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

export const DescribeEventsMessage = Schema.Struct({
  SourceIdentifier: Schema.optionalKey(Schema.String),
  SourceType: Schema.optionalKey(SourceType),
  StartTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  EndTime: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  Duration: Schema.optionalKey(Schema.Finite),
  EventCategories: Schema.optionalKey(Schema.Array(Schema.String)),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type EventsMessage = {
  readonly Marker?: string;
  readonly Events?: globalThis.ReadonlyArray<Event>;
};

export const EventsMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  Events: Schema.optionalKey(Schema.Array(Event)),
});

export type DescribeExportTasksMessage = {
  readonly ExportTaskIdentifier?: string;
  readonly SourceArn?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
  readonly SourceType?: ExportSourceType;
};

export const DescribeExportTasksMessage = Schema.Struct({
  ExportTaskIdentifier: Schema.optionalKey(Schema.String),
  SourceArn: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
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
});

export type ExportTasksMessage = {
  readonly Marker?: string;
  readonly ExportTasks?: globalThis.ReadonlyArray<ExportTask>;
};

export const ExportTasksMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  ExportTasks: Schema.optionalKey(Schema.Array(ExportTask)),
});

export type DescribeGlobalClustersMessage = {
  readonly GlobalClusterIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeGlobalClustersMessage = Schema.Struct({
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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type GlobalClustersMessage = {
  readonly Marker?: string;
  readonly GlobalClusters?: globalThis.ReadonlyArray<GlobalCluster>;
};

export const GlobalClustersMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  GlobalClusters: Schema.optionalKey(Schema.Array(GlobalCluster)),
});

export type DescribeIntegrationsMessage = {
  readonly IntegrationIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeIntegrationsMessage = Schema.Struct({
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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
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
});

export type DescribeIntegrationsResponse = {
  readonly Marker?: string;
  readonly Integrations?: globalThis.ReadonlyArray<Integration>;
};

export const DescribeIntegrationsResponse = Schema.Struct({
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
  Integrations: Schema.optionalKey(Schema.Array(Integration)),
});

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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type OptionGroupOptionsMessage = {
  readonly OptionGroupOptions?: globalThis.ReadonlyArray<OptionGroupOption>;
  readonly Marker?: string;
};

export const OptionGroupOptionsMessage = Schema.Struct({
  OptionGroupOptions: Schema.optionalKey(Schema.Array(OptionGroupOption)),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribeOptionGroupsMessage = {
  readonly OptionGroupName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
  readonly EngineName?: string;
  readonly MajorEngineVersion?: string;
};

export const DescribeOptionGroupsMessage = Schema.Struct({
  OptionGroupName: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  Marker: Schema.optionalKey(Schema.String),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  EngineName: Schema.optionalKey(Schema.String),
  MajorEngineVersion: Schema.optionalKey(Schema.String),
});

export type OptionGroups = {
  readonly OptionGroupsList?: globalThis.ReadonlyArray<OptionGroup>;
  readonly Marker?: string;
};

export const OptionGroups = Schema.Struct({
  OptionGroupsList: Schema.optionalKey(Schema.Array(OptionGroup)),
  Marker: Schema.optionalKey(Schema.String),
});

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
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type OrderableDBInstanceOptionsMessage = {
  readonly OrderableDBInstanceOptions?: globalThis.ReadonlyArray<OrderableDBInstanceOption>;
  readonly Marker?: string;
};

export const OrderableDBInstanceOptionsMessage = Schema.Struct({
  OrderableDBInstanceOptions: Schema.optionalKey(
    Schema.Array(OrderableDBInstanceOption),
  ),
  Marker: Schema.optionalKey(Schema.String),
});

export type DescribePendingMaintenanceActionsMessage = {
  readonly ResourceIdentifier?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribePendingMaintenanceActionsMessage = Schema.Struct({
  ResourceIdentifier: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  Marker: Schema.optionalKey(Schema.String),
  MaxRecords: Schema.optionalKey(Schema.Finite),
});

export type PendingMaintenanceActionsMessage = {
  readonly PendingMaintenanceActions?: globalThis.ReadonlyArray<ResourcePendingMaintenanceActions>;
  readonly Marker?: string;
};

export const PendingMaintenanceActionsMessage = Schema.Struct({
  PendingMaintenanceActions: Schema.optionalKey(
    Schema.Array(ResourcePendingMaintenanceActions),
  ),
  Marker: Schema.optionalKey(Schema.String),
});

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

export const DescribeReservedDBInstancesMessage = Schema.Struct({
  ReservedDBInstanceId: Schema.optionalKey(Schema.String),
  ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
  DBInstanceClass: Schema.optionalKey(Schema.String),
  Duration: Schema.optionalKey(Schema.String),
  ProductDescription: Schema.optionalKey(Schema.String),
  OfferingType: Schema.optionalKey(Schema.String),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  LeaseId: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type ReservedDBInstanceMessage = {
  readonly Marker?: string;
  readonly ReservedDBInstances?: globalThis.ReadonlyArray<ReservedDBInstance>;
};

export const ReservedDBInstanceMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  ReservedDBInstances: Schema.optionalKey(Schema.Array(ReservedDBInstance)),
});

export type ReservedDBInstanceNotFoundFault = { readonly message?: string };

export const ReservedDBInstanceNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DescribeReservedDBInstancesOfferingsMessage = Schema.Struct({
  ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
  DBInstanceClass: Schema.optionalKey(Schema.String),
  Duration: Schema.optionalKey(Schema.String),
  ProductDescription: Schema.optionalKey(Schema.String),
  OfferingType: Schema.optionalKey(Schema.String),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type ReservedDBInstancesOfferingMessage = {
  readonly Marker?: string;
  readonly ReservedDBInstancesOfferings?: globalThis.ReadonlyArray<ReservedDBInstancesOffering>;
};

export const ReservedDBInstancesOfferingMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  ReservedDBInstancesOfferings: Schema.optionalKey(
    Schema.Array(ReservedDBInstancesOffering),
  ),
});

export type ReservedDBInstancesOfferingNotFoundFault = {
  readonly message?: string;
};

export const ReservedDBInstancesOfferingNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeServerlessV2PlatformVersionsMessage = {
  readonly ServerlessV2PlatformVersion?: string;
  readonly Engine?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly DefaultOnly?: boolean;
  readonly IncludeAll?: boolean;
  readonly MaxRecords?: number;
  readonly Marker?: string;
};

export const DescribeServerlessV2PlatformVersionsMessage = Schema.Struct({
  ServerlessV2PlatformVersion: Schema.optionalKey(Schema.String),
  Engine: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  DefaultOnly: Schema.optionalKey(Schema.Boolean),
  IncludeAll: Schema.optionalKey(Schema.Boolean),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
});

export type ServerlessV2PlatformVersionsMessage = {
  readonly Marker?: string;
  readonly ServerlessV2PlatformVersions?: globalThis.ReadonlyArray<ServerlessV2PlatformVersionInfo>;
};

export const ServerlessV2PlatformVersionsMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  ServerlessV2PlatformVersions: Schema.optionalKey(
    Schema.Array(ServerlessV2PlatformVersionInfo),
  ),
});

export type DescribeSourceRegionsMessage = {
  readonly RegionName?: string;
  readonly MaxRecords?: number;
  readonly Marker?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeSourceRegionsMessage = Schema.Struct({
  RegionName: Schema.optionalKey(Schema.String),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  Marker: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
});

export type SourceRegionMessage = {
  readonly Marker?: string;
  readonly SourceRegions?: globalThis.ReadonlyArray<SourceRegion>;
};

export const SourceRegionMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  SourceRegions: Schema.optionalKey(Schema.Array(SourceRegion)),
});

export type DescribeTenantDatabasesMessage = {
  readonly DBInstanceIdentifier?: string;
  readonly TenantDBName?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly Marker?: string;
  readonly MaxRecords?: number;
};

export const DescribeTenantDatabasesMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.optionalKey(Schema.String),
  TenantDBName: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  Marker: Schema.optionalKey(Schema.String),
  MaxRecords: Schema.optionalKey(Schema.Finite),
});

export type TenantDatabasesMessage = {
  readonly Marker?: string;
  readonly TenantDatabases?: globalThis.ReadonlyArray<TenantDatabase>;
};

export const TenantDatabasesMessage = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  TenantDatabases: Schema.optionalKey(Schema.Array(TenantDatabase)),
});

export type DescribeValidDBInstanceModificationsMessage = {
  readonly DBInstanceIdentifier: string;
};

export const DescribeValidDBInstanceModificationsMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
});

export type DescribeValidDBInstanceModificationsResult = {
  readonly ValidDBInstanceModificationsMessage?: ValidDBInstanceModificationsMessage;
};

export const DescribeValidDBInstanceModificationsResult = Schema.Struct({
  ValidDBInstanceModificationsMessage: Schema.optionalKey(
    ValidDBInstanceModificationsMessage,
  ),
});

export type DisableHttpEndpointRequest = { readonly ResourceArn: string };

export const DisableHttpEndpointRequest = Schema.Struct({
  ResourceArn: Schema.String,
});

export type DisableHttpEndpointResponse = {
  readonly ResourceArn?: string;
  readonly HttpEndpointEnabled?: boolean;
};

export const DisableHttpEndpointResponse = Schema.Struct({
  ResourceArn: Schema.optionalKey(Schema.String),
  HttpEndpointEnabled: Schema.optionalKey(Schema.Boolean),
});

export type InvalidResourceStateFault = { readonly message?: string };

export const InvalidResourceStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DownloadDBLogFilePortionDetails = Schema.Struct({
  LogFileData: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  Marker: Schema.optionalKey(Schema.String),
  AdditionalDataPending: Schema.optionalKey(Schema.Boolean),
});

export type DBLogFileNotFoundFault = { readonly message?: string };

export const DBLogFileNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type EnableHttpEndpointRequest = { readonly ResourceArn: string };

export const EnableHttpEndpointRequest = Schema.Struct({
  ResourceArn: Schema.String,
});

export type EnableHttpEndpointResponse = {
  readonly ResourceArn?: string;
  readonly HttpEndpointEnabled?: boolean;
};

export const EnableHttpEndpointResponse = Schema.Struct({
  ResourceArn: Schema.optionalKey(Schema.String),
  HttpEndpointEnabled: Schema.optionalKey(Schema.Boolean),
});

export type FailoverDBClusterMessage = {
  readonly DBClusterIdentifier: string;
  readonly TargetDBInstanceIdentifier?: string;
};

export const FailoverDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
  TargetDBInstanceIdentifier: Schema.optionalKey(Schema.String),
});

export type FailoverDBClusterResult = { readonly DBCluster?: DBCluster };

export const FailoverDBClusterResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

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

export const FailoverGlobalClusterResult = Schema.Struct({
  GlobalCluster: Schema.optionalKey(GlobalCluster),
});

export type ListTagsForResourceMessage = {
  readonly ResourceName: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const ListTagsForResourceMessage = Schema.Struct({
  ResourceName: Schema.String,
  Filters: Schema.optionalKey(Schema.Array(Filter)),
});

export type TagListMessage = {
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const TagListMessage = Schema.Struct({
  TagList: Schema.optionalKey(Schema.Array(Tag)),
});

export type ModifyActivityStreamRequest = {
  readonly ResourceArn?: string;
  readonly AuditPolicyState?: AuditPolicyState;
};

export const ModifyActivityStreamRequest = Schema.Struct({
  ResourceArn: Schema.optionalKey(Schema.String),
  AuditPolicyState: Schema.optionalKey(AuditPolicyState),
});

export type ModifyActivityStreamResponse = {
  readonly KmsKeyId?: string;
  readonly KinesisStreamName?: string;
  readonly Status?: ActivityStreamStatus;
  readonly Mode?: ActivityStreamMode;
  readonly EngineNativeAuditFieldsIncluded?: boolean;
  readonly PolicyStatus?: ActivityStreamPolicyStatus;
};

export const ModifyActivityStreamResponse = Schema.Struct({
  KmsKeyId: Schema.optionalKey(Schema.String),
  KinesisStreamName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(ActivityStreamStatus),
  Mode: Schema.optionalKey(ActivityStreamMode),
  EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
  PolicyStatus: Schema.optionalKey(ActivityStreamPolicyStatus),
});

export type ModifyCertificatesMessage = {
  readonly CertificateIdentifier?: string;
  readonly RemoveCustomerOverride?: boolean;
};

export const ModifyCertificatesMessage = Schema.Struct({
  CertificateIdentifier: Schema.optionalKey(Schema.String),
  RemoveCustomerOverride: Schema.optionalKey(Schema.Boolean),
});

export type ModifyCertificatesResult = { readonly Certificate?: Certificate };

export const ModifyCertificatesResult = Schema.Struct({
  Certificate: Schema.optionalKey(Certificate),
});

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

export const DBClusterCapacityInfo = Schema.Struct({
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  PendingCapacity: Schema.optionalKey(Schema.Finite),
  CurrentCapacity: Schema.optionalKey(Schema.Finite),
  SecondsBeforeTimeout: Schema.optionalKey(Schema.Finite),
  TimeoutAction: Schema.optionalKey(Schema.String),
});

export type InvalidDBClusterCapacityFault = { readonly message?: string };

export const InvalidDBClusterCapacityFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const ModifyDBCapacityReservationResponse = Schema.Struct({
  DBCapacityReservation: Schema.optionalKey(DBCapacityReservation),
});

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
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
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

export const ModifyDBClusterResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

export type StorageTypeNotAvailableFault = { readonly message?: string };

export const StorageTypeNotAvailableFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ModifyDBClusterEndpointMessage = {
  readonly DBClusterEndpointIdentifier: string;
  readonly EndpointType?: string;
  readonly StaticMembers?: globalThis.ReadonlyArray<string>;
  readonly ExcludedMembers?: globalThis.ReadonlyArray<string>;
};

export const ModifyDBClusterEndpointMessage = Schema.Struct({
  DBClusterEndpointIdentifier: Schema.String,
  EndpointType: Schema.optionalKey(Schema.String),
  StaticMembers: Schema.optionalKey(Schema.Array(Schema.String)),
  ExcludedMembers: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type ModifyDBClusterParameterGroupMessage = {
  readonly DBClusterParameterGroupName: string;
  readonly Parameters: globalThis.ReadonlyArray<Parameter>;
};

export const ModifyDBClusterParameterGroupMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.String,
  Parameters: Schema.Array(Parameter),
});

export type DBClusterParameterGroupNameMessage = {
  readonly DBClusterParameterGroupName?: string;
};

export const DBClusterParameterGroupNameMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
});

export type ModifyDBClusterSnapshotAttributeMessage = {
  readonly DBClusterSnapshotIdentifier: string;
  readonly AttributeName: string;
  readonly ValuesToAdd?: globalThis.ReadonlyArray<string>;
  readonly ValuesToRemove?: globalThis.ReadonlyArray<string>;
};

export const ModifyDBClusterSnapshotAttributeMessage = Schema.Struct({
  DBClusterSnapshotIdentifier: Schema.String,
  AttributeName: Schema.String,
  ValuesToAdd: Schema.optionalKey(Schema.Array(Schema.String)),
  ValuesToRemove: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type ModifyDBClusterSnapshotAttributeResult = {
  readonly DBClusterSnapshotAttributesResult?: DBClusterSnapshotAttributesResult;
};

export const ModifyDBClusterSnapshotAttributeResult = Schema.Struct({
  DBClusterSnapshotAttributesResult: Schema.optionalKey(
    DBClusterSnapshotAttributesResult,
  ),
});

export type SharedSnapshotQuotaExceededFault = { readonly message?: string };

export const SharedSnapshotQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  DBSecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  DomainDnsIps: Schema.optionalKey(Schema.Array(Schema.String)),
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
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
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
    Schema.Array(ModifyAdditionalStorageVolume),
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
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  MasterUserAuthenticationType: Schema.optionalKey(
    MasterUserAuthenticationType,
  ),
  EngineLifecycleSupport: Schema.optionalKey(Schema.String),
});

export type ModifyDBInstanceResult = { readonly DBInstance?: DBInstance };

export const ModifyDBInstanceResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

export type DBUpgradeDependencyFailureFault = { readonly message?: string };

export const DBUpgradeDependencyFailureFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ModifyDBParameterGroupMessage = {
  readonly DBParameterGroupName: string;
  readonly Parameters: globalThis.ReadonlyArray<Parameter>;
};

export const ModifyDBParameterGroupMessage = Schema.Struct({
  DBParameterGroupName: Schema.String,
  Parameters: Schema.Array(Parameter),
});

export type DBParameterGroupNameMessage = {
  readonly DBParameterGroupName?: string;
};

export const DBParameterGroupNameMessage = Schema.Struct({
  DBParameterGroupName: Schema.optionalKey(Schema.String),
});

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
  SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type ModifyDBProxyResponse = { readonly DBProxy?: DBProxy };

export const ModifyDBProxyResponse = Schema.Struct({
  DBProxy: Schema.optionalKey(DBProxy),
});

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
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type ModifyDBProxyEndpointResponse = {
  readonly DBProxyEndpoint?: DBProxyEndpoint;
};

export const ModifyDBProxyEndpointResponse = Schema.Struct({
  DBProxyEndpoint: Schema.optionalKey(DBProxyEndpoint),
});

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

export const ModifyDBProxyTargetGroupResponse = Schema.Struct({
  DBProxyTargetGroup: Schema.optionalKey(DBProxyTargetGroup),
});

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
    Schema.Array(RecommendedActionUpdate),
  ),
});

export type DBRecommendationMessage = {
  readonly DBRecommendation?: DBRecommendation;
};

export const DBRecommendationMessage = Schema.Struct({
  DBRecommendation: Schema.optionalKey(DBRecommendation),
});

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

export const ModifyDBSnapshotResult = Schema.Struct({
  DBSnapshot: Schema.optionalKey(DBSnapshot),
});

export type ModifyDBSnapshotAttributeMessage = {
  readonly DBSnapshotIdentifier: string;
  readonly AttributeName: string;
  readonly ValuesToAdd?: globalThis.ReadonlyArray<string>;
  readonly ValuesToRemove?: globalThis.ReadonlyArray<string>;
};

export const ModifyDBSnapshotAttributeMessage = Schema.Struct({
  DBSnapshotIdentifier: Schema.String,
  AttributeName: Schema.String,
  ValuesToAdd: Schema.optionalKey(Schema.Array(Schema.String)),
  ValuesToRemove: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type ModifyDBSnapshotAttributeResult = {
  readonly DBSnapshotAttributesResult?: DBSnapshotAttributesResult;
};

export const ModifyDBSnapshotAttributeResult = Schema.Struct({
  DBSnapshotAttributesResult: Schema.optionalKey(DBSnapshotAttributesResult),
});

export type ModifyDBSubnetGroupMessage = {
  readonly DBSubnetGroupName: string;
  readonly DBSubnetGroupDescription?: string;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
};

export const ModifyDBSubnetGroupMessage = Schema.Struct({
  DBSubnetGroupName: Schema.String,
  DBSubnetGroupDescription: Schema.optionalKey(Schema.String),
  SubnetIds: Schema.Array(Schema.String),
});

export type ModifyDBSubnetGroupResult = {
  readonly DBSubnetGroup?: DBSubnetGroup;
};

export const ModifyDBSubnetGroupResult = Schema.Struct({
  DBSubnetGroup: Schema.optionalKey(DBSubnetGroup),
});

export type SubnetAlreadyInUse = { readonly message?: string };

export const SubnetAlreadyInUse = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  EventCategories: Schema.optionalKey(Schema.Array(Schema.String)),
  Enabled: Schema.optionalKey(Schema.Boolean),
});

export type ModifyEventSubscriptionResult = {
  readonly EventSubscription?: EventSubscription;
};

export const ModifyEventSubscriptionResult = Schema.Struct({
  EventSubscription: Schema.optionalKey(EventSubscription),
});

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

export const ModifyGlobalClusterResult = Schema.Struct({
  GlobalCluster: Schema.optionalKey(GlobalCluster),
});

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
  OptionsToInclude: Schema.optionalKey(Schema.Array(OptionConfiguration)),
  OptionsToRemove: Schema.optionalKey(Schema.Array(Schema.String)),
  ApplyImmediately: Schema.optionalKey(Schema.Boolean),
});

export type ModifyOptionGroupResult = { readonly OptionGroup?: OptionGroup };

export const ModifyOptionGroupResult = Schema.Struct({
  OptionGroup: Schema.optionalKey(OptionGroup),
});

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

export const ModifyTenantDatabaseResult = Schema.Struct({
  TenantDatabase: Schema.optionalKey(TenantDatabase),
});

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
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
});

export type PromoteReadReplicaResult = { readonly DBInstance?: DBInstance };

export const PromoteReadReplicaResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

export type PromoteReadReplicaDBClusterMessage = {
  readonly DBClusterIdentifier: string;
};

export const PromoteReadReplicaDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
});

export type PromoteReadReplicaDBClusterResult = {
  readonly DBCluster?: DBCluster;
};

export const PromoteReadReplicaDBClusterResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type PurchaseReservedDBInstancesOfferingResult = {
  readonly ReservedDBInstance?: ReservedDBInstance;
};

export const PurchaseReservedDBInstancesOfferingResult = Schema.Struct({
  ReservedDBInstance: Schema.optionalKey(ReservedDBInstance),
});

export type ReservedDBInstanceAlreadyExistsFault = {
  readonly message?: string;
};

export const ReservedDBInstanceAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ReservedDBInstanceQuotaExceededFault = {
  readonly message?: string;
};

export const ReservedDBInstanceQuotaExceededFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RebootDBClusterMessage = { readonly DBClusterIdentifier: string };

export const RebootDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
});

export type RebootDBClusterResult = { readonly DBCluster?: DBCluster };

export const RebootDBClusterResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

export type RebootDBInstanceMessage = {
  readonly DBInstanceIdentifier: string;
  readonly ForceFailover?: boolean;
};

export const RebootDBInstanceMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
  ForceFailover: Schema.optionalKey(Schema.Boolean),
});

export type RebootDBInstanceResult = { readonly DBInstance?: DBInstance };

export const RebootDBInstanceResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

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
  DBInstanceIdentifiers: Schema.optionalKey(Schema.Array(Schema.String)),
  DBClusterIdentifiers: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type RegisterDBProxyTargetsResponse = {
  readonly DBProxyTargets?: globalThis.ReadonlyArray<DBProxyTarget>;
};

export const RegisterDBProxyTargetsResponse = Schema.Struct({
  DBProxyTargets: Schema.optionalKey(Schema.Array(DBProxyTarget)),
});

export type DBProxyTargetAlreadyRegisteredFault = { readonly message?: string };

export const DBProxyTargetAlreadyRegisteredFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InsufficientAvailableIPsInSubnetFault = {
  readonly message?: string;
};

export const InsufficientAvailableIPsInSubnetFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const RemoveFromGlobalClusterResult = Schema.Struct({
  GlobalCluster: Schema.optionalKey(GlobalCluster),
});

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

export const DBClusterRoleNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const DBInstanceRoleNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const RemoveSourceIdentifierFromSubscriptionResult = Schema.Struct({
  EventSubscription: Schema.optionalKey(EventSubscription),
});

export type RemoveTagsFromResourceMessage = {
  readonly ResourceName: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const RemoveTagsFromResourceMessage = Schema.Struct({
  ResourceName: Schema.String,
  TagKeys: Schema.Array(Schema.String),
});

export type ResetDBClusterParameterGroupMessage = {
  readonly DBClusterParameterGroupName: string;
  readonly ResetAllParameters?: boolean;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
};

export const ResetDBClusterParameterGroupMessage = Schema.Struct({
  DBClusterParameterGroupName: Schema.String,
  ResetAllParameters: Schema.optionalKey(Schema.Boolean),
  Parameters: Schema.optionalKey(Schema.Array(Parameter)),
});

export type ResetDBParameterGroupMessage = {
  readonly DBParameterGroupName: string;
  readonly ResetAllParameters?: boolean;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
};

export const ResetDBParameterGroupMessage = Schema.Struct({
  DBParameterGroupName: Schema.String,
  ResetAllParameters: Schema.optionalKey(Schema.Boolean),
  Parameters: Schema.optionalKey(Schema.Array(Parameter)),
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
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Finite),
  CharacterSetName: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(Schema.String),
  DBClusterIdentifier: Schema.String,
  DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  StorageEncrypted: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(Schema.String),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  SourceEngine: Schema.String,
  SourceEngineVersion: Schema.String,
  S3BucketName: Schema.String,
  S3Prefix: Schema.optionalKey(Schema.String),
  S3IngestionRoleArn: Schema.String,
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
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
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  AssociatedRoles: Schema.optionalKey(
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
  ),
});

export type RestoreDBClusterFromS3Result = { readonly DBCluster?: DBCluster };

export const RestoreDBClusterFromS3Result = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

export type InvalidS3BucketFault = { readonly message?: string };

export const InvalidS3BucketFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
  DBClusterIdentifier: Schema.String,
  SnapshotIdentifier: Schema.String,
  Engine: Schema.String,
  EngineVersion: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(Schema.String),
  OptionGroupName: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  KmsKeyId: Schema.optionalKey(Schema.String),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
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
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  EnableVPCNetworking: Schema.optionalKey(Schema.Boolean),
  EnableInternetAccessGateway: Schema.optionalKey(Schema.Boolean),
  AssociatedRoles: Schema.optionalKey(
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
  ),
});

export type RestoreDBClusterFromSnapshotResult = {
  readonly DBCluster?: DBCluster;
};

export const RestoreDBClusterFromSnapshotResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

export type InsufficientDBClusterCapacityFault = { readonly message?: string };

export const InsufficientDBClusterCapacityFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidRestoreFault = { readonly message?: string };

export const InvalidRestoreFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  KmsKeyId: Schema.optionalKey(Schema.String),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  BacktrackWindow: Schema.optionalKey(Schema.Finite),
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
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
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  EnableVPCNetworking: Schema.optionalKey(Schema.Boolean),
  EnableInternetAccessGateway: Schema.optionalKey(Schema.Boolean),
  AssociatedRoles: Schema.optionalKey(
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
  ),
});

export type RestoreDBClusterToPointInTimeResult = {
  readonly DBCluster?: DBCluster;
};

export const RestoreDBClusterToPointInTimeResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  StorageType: Schema.optionalKey(Schema.String),
  TdeCredentialArn: Schema.optionalKey(Schema.String),
  TdeCredentialPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Domain: Schema.optionalKey(Schema.String),
  DomainFqdn: Schema.optionalKey(Schema.String),
  DomainOu: Schema.optionalKey(Schema.String),
  DomainAuthSecretArn: Schema.optionalKey(Schema.String),
  DomainDnsIps: Schema.optionalKey(Schema.Array(Schema.String)),
  CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
  DomainIAMRoleName: Schema.optionalKey(Schema.String),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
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
    Schema.Array(AdditionalStorageVolume),
  ),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
});

export type RestoreDBInstanceFromDBSnapshotResult = {
  readonly DBInstance?: DBInstance;
};

export const RestoreDBInstanceFromDBSnapshotResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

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
  DBSecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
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
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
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
    Schema.Array(AdditionalStorageVolume),
  ),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
});

export type RestoreDBInstanceFromS3Result = {
  readonly DBInstance?: DBInstance;
};

export const RestoreDBInstanceFromS3Result = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  StorageType: Schema.optionalKey(Schema.String),
  TdeCredentialArn: Schema.optionalKey(Schema.String),
  TdeCredentialPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Domain: Schema.optionalKey(Schema.String),
  DomainIAMRoleName: Schema.optionalKey(Schema.String),
  DomainFqdn: Schema.optionalKey(Schema.String),
  DomainOu: Schema.optionalKey(Schema.String),
  DomainAuthSecretArn: Schema.optionalKey(Schema.String),
  DomainDnsIps: Schema.optionalKey(Schema.Array(Schema.String)),
  EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
  ProcessorFeatures: Schema.optionalKey(Schema.Array(ProcessorFeature)),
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
    Schema.Array(AdditionalStorageVolume),
  ),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
});

export type RestoreDBInstanceToPointInTimeResult = {
  readonly DBInstance?: DBInstance;
};

export const RestoreDBInstanceToPointInTimeResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

export type PointInTimeRestoreNotEnabledFault = { readonly message?: string };

export const PointInTimeRestoreNotEnabledFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const RevokeDBSecurityGroupIngressResult = Schema.Struct({
  DBSecurityGroup: Schema.optionalKey(DBSecurityGroup),
});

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

export const StartActivityStreamResponse = Schema.Struct({
  KmsKeyId: Schema.optionalKey(Schema.String),
  KinesisStreamName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(ActivityStreamStatus),
  Mode: Schema.optionalKey(ActivityStreamMode),
  EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
  ApplyImmediately: Schema.optionalKey(Schema.Boolean),
});

export type StartDBClusterMessage = { readonly DBClusterIdentifier: string };

export const StartDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
});

export type StartDBClusterResult = { readonly DBCluster?: DBCluster };

export const StartDBClusterResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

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

export const StartDBInstanceResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type StartDBInstanceAutomatedBackupsReplicationResult = {
  readonly DBInstanceAutomatedBackup?: DBInstanceAutomatedBackup;
};

export const StartDBInstanceAutomatedBackupsReplicationResult = Schema.Struct({
  DBInstanceAutomatedBackup: Schema.optionalKey(DBInstanceAutomatedBackup),
});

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
  ExportOnly: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type ExportTaskAlreadyExistsFault = { readonly message?: string };

export const ExportTaskAlreadyExistsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IamRoleMissingPermissionsFault = { readonly message?: string };

export const IamRoleMissingPermissionsFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IamRoleNotFoundFault = { readonly message?: string };

export const IamRoleNotFoundFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidExportOnlyFault = { readonly message?: string };

export const InvalidExportOnlyFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidExportSourceStateFault = { readonly message?: string };

export const InvalidExportSourceStateFault = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const StopActivityStreamResponse = Schema.Struct({
  KmsKeyId: Schema.optionalKey(Schema.String),
  KinesisStreamName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(ActivityStreamStatus),
});

export type StopDBClusterMessage = { readonly DBClusterIdentifier: string };

export const StopDBClusterMessage = Schema.Struct({
  DBClusterIdentifier: Schema.String,
});

export type StopDBClusterResult = { readonly DBCluster?: DBCluster };

export const StopDBClusterResult = Schema.Struct({
  DBCluster: Schema.optionalKey(DBCluster),
});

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

export const StopDBInstanceResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

export type StopDBInstanceAutomatedBackupsReplicationMessage = {
  readonly SourceDBInstanceArn: string;
};

export const StopDBInstanceAutomatedBackupsReplicationMessage = Schema.Struct({
  SourceDBInstanceArn: Schema.String,
});

export type StopDBInstanceAutomatedBackupsReplicationResult = {
  readonly DBInstanceAutomatedBackup?: DBInstanceAutomatedBackup;
};

export const StopDBInstanceAutomatedBackupsReplicationResult = Schema.Struct({
  DBInstanceAutomatedBackup: Schema.optionalKey(DBInstanceAutomatedBackup),
});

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

export const SwitchoverBlueGreenDeploymentResponse = Schema.Struct({
  BlueGreenDeployment: Schema.optionalKey(BlueGreenDeployment),
});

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

export const SwitchoverGlobalClusterResult = Schema.Struct({
  GlobalCluster: Schema.optionalKey(GlobalCluster),
});

export type SwitchoverReadReplicaMessage = {
  readonly DBInstanceIdentifier: string;
};

export const SwitchoverReadReplicaMessage = Schema.Struct({
  DBInstanceIdentifier: Schema.String,
});

export type SwitchoverReadReplicaResult = { readonly DBInstance?: DBInstance };

export const SwitchoverReadReplicaResult = Schema.Struct({
  DBInstance: Schema.optionalKey(DBInstance),
});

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
