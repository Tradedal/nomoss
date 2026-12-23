// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Literal,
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
  isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\\d$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^backup-[2-7a-zA-Z]{11,16}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^((p|)hsm[0-9][a-z.]*\\.[a-zA-Z]+)$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-(us-gov))?:cloudhsm:([a-z]{2}(-(gov|isob|iso))?-(east|west|north|south|central){1,2}-[0-9]{1}):[0-9]{12}:backup\\/)?backup-[2-7a-zA-Z]{11,16}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,17}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^cluster-[2-7a-zA-Z]{11,16}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\\d[a-z]$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^hsm-[2-7a-zA-Z]{11,16}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^eni-[0-9a-fA-F]{8,17}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(us-gov))?:cloudhsm:([a-z]{2}(-(gov|isob|iso))?-(east|west|north|south|central){1,2}-[0-9]{1}):[0-9]{12}:(backup\\/backup|cluster\\/cluster|hsm\\/hsm)-[2-7a-zA-Z]{11,16}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9+-/=\\s]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?:cluster|backup)-[2-7a-zA-Z]{11,16}$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-fA-F]{8,17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[0-9a-fA-F]$", "u")),
);

export const CloudHsmAccessDeniedException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
    }),
);

export type CloudHsmAccessDeniedException =
  typeof CloudHsmAccessDeniedException.Type;

export const CloudHsmInvalidRequestException = CloudHsmAccessDeniedException;

export type CloudHsmInvalidRequestException =
  typeof CloudHsmInvalidRequestException.Type;

export const CloudHsmResourceNotFoundException = CloudHsmAccessDeniedException;

export type CloudHsmResourceNotFoundException =
  typeof CloudHsmResourceNotFoundException.Type;

export const CloudHsmServiceException = CloudHsmAccessDeniedException;

export type CloudHsmServiceException = typeof CloudHsmServiceException.Type;

export const CloudHsmTagException = CloudHsmAccessDeniedException;

export type CloudHsmTagException = typeof CloudHsmTagException.Type;

export const CloudHsmInternalFailureException = CloudHsmAccessDeniedException;

export type CloudHsmInternalFailureException =
  typeof CloudHsmInternalFailureException.Type;

export const CloudHsmResourceLimitExceededException =
  CloudHsmAccessDeniedException;

export type CloudHsmResourceLimitExceededException =
  typeof CloudHsmResourceLimitExceededException.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "Region" })),
);

export type Region = typeof Region.Type;

export const BackupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "BackupId" })),
);

export type BackupId = typeof BackupId.Type;

export const HsmType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "HsmType" }),
  ),
);

export type HsmType = typeof HsmType.Type;

export const BackupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "BackupArn" })),
);

export type BackupArn = typeof BackupArn.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "SubnetId" })),
);

export type SubnetId = typeof SubnetId.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPV4"), Literal("DUALSTACK")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = typeof NetworkType.Type;

export const ClusterMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FIPS"), Literal("NON_FIPS")]).annotate({
    identifier: "ClusterMode",
  }),
);

export type ClusterMode = typeof ClusterMode.Type;

export const ClusterId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "ClusterId" })),
);

export type ClusterId = typeof ClusterId.Type;

export const ExternalAz = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "ExternalAz" })),
);

export type ExternalAz = typeof ExternalAz.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "IpAddress" })),
);

export type IpAddress = typeof IpAddress.Type;

export const HsmId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "HsmId" })),
);

export type HsmId = typeof HsmId.Type;

export const EniId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_10.annotate({ identifier: "EniId" })),
);

export type EniId = typeof EniId.Type;

export const CloudHsmArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "CloudHsmArn" })),
);

export type CloudHsmArn = typeof CloudHsmArn.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20000).annotate({ identifier: "ResourcePolicy" }),
  ),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(30).annotate({
      expected: "a value with at most 30 entries",
    }),
    isPropertyNames(Schema_String.check(schemaPattern_13)).annotate({
      identifier: "Filters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Filters = typeof Filters.Type;

export const Cert = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(20000),
    schemaPattern_14.annotate({ identifier: "Cert" }),
  ),
);

export type Cert = typeof Cert.Type;

export const ClusterState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_IN_PROGRESS"),
    Literal("UNINITIALIZED"),
    Literal("INITIALIZE_IN_PROGRESS"),
    Literal("INITIALIZED"),
    Literal("ACTIVE"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("MODIFY_IN_PROGRESS"),
    Literal("ROLLBACK_IN_PROGRESS"),
    Literal("PENDING_ROLLBACK"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETED"),
    Literal("DEGRADED"),
  ]).annotate({ identifier: "ClusterState" }),
);

export type ClusterState = typeof ClusterState.Type;

export const StateMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(300),
    schemaPattern_12.annotate({ identifier: "StateMessage" }),
  ),
);

export type StateMessage = typeof StateMessage.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_15.annotate({ identifier: "ResourceId" })),
);

export type ResourceId = typeof ResourceId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const BackupRetentionType = /* @__PURE__ */ initializeSchema(() =>
  Literal("DAYS").annotate({ identifier: "BackupRetentionType" }),
);

export type BackupRetentionType = typeof BackupRetentionType.Type;

export const BackupRetentionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(3),
    schemaPattern_17.annotate({ identifier: "BackupRetentionValue" }),
  ),
);

export type BackupRetentionValue = typeof BackupRetentionValue.Type;

export const BackupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Literal("DEFAULT").annotate({ identifier: "BackupPolicy" }),
);

export type BackupPolicy = typeof BackupPolicy.Type;

export const PreCoPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(32).annotate({ identifier: "PreCoPassword" }),
  ),
);

export type PreCoPassword = typeof PreCoPassword.Type;

export const SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "SecurityGroup" }),
  ),
);

export type SecurityGroup = typeof SecurityGroup.Type;

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_19.annotate({ identifier: "VpcId" })),
);

export type VpcId = typeof VpcId.Type;

export const IpV6Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "IpV6Address" }),
  ),
);

export type IpV6Address = typeof IpV6Address.Type;

export const HsmState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_IN_PROGRESS"),
    Literal("ACTIVE"),
    Literal("DEGRADED"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETED"),
  ]).annotate({ identifier: "HsmState" }),
);

export type HsmState = typeof HsmState.Type;

export const BackupState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_IN_PROGRESS"),
    Literal("READY"),
    Literal("DELETED"),
    Literal("PENDING_DELETION"),
  ]).annotate({ identifier: "BackupState" }),
);

export type BackupState = typeof BackupState.Type;

export const DeleteBackupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupId: BackupId,
  }),
);

export type DeleteBackupRequest = typeof DeleteBackupRequest.Type;

export const ModifyBackupAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupId: BackupId,
      NeverExpires: Schema_Boolean,
    }),
);

export type ModifyBackupAttributesRequest =
  typeof ModifyBackupAttributesRequest.Type;

export const RestoreBackupRequest = DeleteBackupRequest;

export type RestoreBackupRequest = typeof RestoreBackupRequest.Type;

export const ExternalSubnetMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SubnetId).check(
    isPropertyNames(Schema_String.check(schemaPattern_7)).annotate({
      identifier: "ExternalSubnetMapping",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExternalSubnetMapping = typeof ExternalSubnetMapping.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: ClusterId,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DestinationBackup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreateTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SourceRegion: optionalKey(Region),
    SourceBackup: optionalKey(BackupId),
    SourceCluster: optionalKey(ClusterId),
  }).annotate({ identifier: "DestinationBackup" }),
);

export type DestinationBackup = typeof DestinationBackup.Type;

export const CreateHsmRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: ClusterId,
    AvailabilityZone: ExternalAz,
    IpAddress: optionalKey(IpAddress),
  }),
);

export type CreateHsmRequest = typeof CreateHsmRequest.Type;

export const DeleteHsmResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HsmId: optionalKey(HsmId),
  }),
);

export type DeleteHsmResponse = typeof DeleteHsmResponse.Type;

export const DeleteHsmRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: ClusterId,
    HsmId: optionalKey(HsmId),
    EniId: optionalKey(EniId),
    EniIp: optionalKey(IpAddress),
  }),
);

export type DeleteHsmRequest = typeof DeleteHsmRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: optionalKey(CloudHsmArn),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const DeleteResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: optionalKey(CloudHsmArn),
      Policy: optionalKey(ResourcePolicy),
    }),
);

export type DeleteResourcePolicyResponse =
  typeof DeleteResourcePolicyResponse.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Policy: optionalKey(ResourcePolicy),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = DeleteResourcePolicyResponse;

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponse = DeleteResourcePolicyResponse;

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const DescribeBackupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    Filters: optionalKey(Filters),
    Shared: optionalKey(Schema_Boolean),
    SortAscending: optionalKey(Schema_Boolean),
  }),
);

export type DescribeBackupsRequest = typeof DescribeBackupsRequest.Type;

export const DescribeClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Filters),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type DescribeClustersRequest = typeof DescribeClustersRequest.Type;

export const InitializeClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: ClusterId,
    SignedCert: Cert,
    TrustAnchor: Cert,
  }),
);

export type InitializeClusterRequest = typeof InitializeClusterRequest.Type;

export const Certificates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterCsr: optionalKey(Cert),
    HsmCertificate: optionalKey(Cert),
    AwsHardwareCertificate: optionalKey(Cert),
    ManufacturerHardwareCertificate: optionalKey(Cert),
    ClusterCertificate: optionalKey(Cert),
  }).annotate({ identifier: "Certificates" }),
);

export type Certificates = typeof Certificates.Type;

export const InitializeClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: optionalKey(ClusterState),
    StateMessage: optionalKey(StateMessage),
  }),
);

export type InitializeClusterResponse = typeof InitializeClusterResponse.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: ResourceId,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: ResourceId,
    TagKeyList: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BackupRetentionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(BackupRetentionType),
    Value: optionalKey(BackupRetentionValue),
  }).annotate({ identifier: "BackupRetentionPolicy" }),
);

export type BackupRetentionPolicy = typeof BackupRetentionPolicy.Type;

export const Hsm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZone: optionalKey(ExternalAz),
    ClusterId: optionalKey(ClusterId),
    SubnetId: optionalKey(SubnetId),
    EniId: optionalKey(EniId),
    EniIp: optionalKey(IpAddress),
    EniIpV6: optionalKey(IpV6Address),
    HsmId: HsmId,
    HsmType: optionalKey(HsmType),
    State: optionalKey(HsmState),
    StateMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "Hsm" }),
);

export type Hsm = typeof Hsm.Type;

export const CopyBackupToRegionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationBackup: optionalKey(DestinationBackup),
  }),
);

export type CopyBackupToRegionResponse = typeof CopyBackupToRegionResponse.Type;

export const CopyBackupToRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationRegion: Region,
    BackupId: BackupId,
    TagList: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    ),
  }),
);

export type CopyBackupToRegionRequest = typeof CopyBackupToRegionRequest.Type;

export const ListTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagList: Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTagsResponse = typeof ListTagsResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: ResourceId,
    TagList: Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const Backup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupId: BackupId,
    BackupArn: optionalKey(BackupArn),
    BackupState: optionalKey(BackupState),
    ClusterId: optionalKey(ClusterId),
    CreateTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CopyTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NeverExpires: optionalKey(Schema_Boolean),
    SourceRegion: optionalKey(Region),
    SourceBackup: optionalKey(BackupId),
    SourceCluster: optionalKey(ClusterId),
    DeleteTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TagList: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    ),
    HsmType: optionalKey(HsmType),
    Mode: optionalKey(ClusterMode),
  }).annotate({ identifier: "Backup" }),
);

export type Backup = typeof Backup.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupRetentionPolicy: optionalKey(BackupRetentionPolicy),
    HsmType: HsmType,
    SourceBackupId: optionalKey(BackupArn),
    SubnetIds: Schema_Array(SubnetId).check(isMinLength(1), isMaxLength(10)),
    NetworkType: optionalKey(NetworkType),
    TagList: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    ),
    Mode: optionalKey(ClusterMode),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const ModifyClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HsmType: optionalKey(HsmType),
    BackupRetentionPolicy: optionalKey(BackupRetentionPolicy),
    ClusterId: ClusterId,
  }),
);

export type ModifyClusterRequest = typeof ModifyClusterRequest.Type;

export const CreateHsmResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Hsm: optionalKey(Hsm),
  }),
);

export type CreateHsmResponse = typeof CreateHsmResponse.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPolicy: optionalKey(BackupPolicy),
    BackupRetentionPolicy: optionalKey(BackupRetentionPolicy),
    ClusterId: optionalKey(ClusterId),
    CreateTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Hsms: optionalKey(Schema_Array(Hsm)),
    HsmType: optionalKey(HsmType),
    HsmTypeRollbackExpiration: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PreCoPassword: optionalKey(PreCoPassword),
    SecurityGroup: optionalKey(SecurityGroup),
    SourceBackupId: optionalKey(BackupId),
    State: optionalKey(ClusterState),
    StateMessage: optionalKey(StateMessage),
    SubnetMapping: optionalKey(ExternalSubnetMapping),
    VpcId: optionalKey(VpcId),
    NetworkType: optionalKey(NetworkType),
    Certificates: optionalKey(Certificates),
    TagList: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    ),
    Mode: optionalKey(ClusterMode),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const DeleteBackupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Backup: optionalKey(Backup),
  }),
);

export type DeleteBackupResponse = typeof DeleteBackupResponse.Type;

export const DescribeBackupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Backups: optionalKey(Schema_Array(Backup)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeBackupsResponse = typeof DescribeBackupsResponse.Type;

export const ModifyBackupAttributesResponse = DeleteBackupResponse;

export type ModifyBackupAttributesResponse =
  typeof ModifyBackupAttributesResponse.Type;

export const RestoreBackupResponse = DeleteBackupResponse;

export type RestoreBackupResponse = typeof RestoreBackupResponse.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cluster: optionalKey(Cluster),
  }),
);

export type CreateClusterResponse = typeof CreateClusterResponse.Type;

export const DeleteClusterResponse = CreateClusterResponse;

export type DeleteClusterResponse = typeof DeleteClusterResponse.Type;

export const DescribeClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Clusters: optionalKey(Schema_Array(Cluster)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeClustersResponse = typeof DescribeClustersResponse.Type;

export const ModifyClusterResponse = CreateClusterResponse;

export type ModifyClusterResponse = typeof ModifyClusterResponse.Type;
