// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\\d$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^backup-[2-7a-zA-Z]{11,16}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^((p|)hsm[0-9][a-z.]*\\.[a-zA-Z]+)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-(us-gov))?:cloudhsm:([a-z]{2}(-(gov|isob|iso))?-(east|west|north|south|central){1,2}-[0-9]{1}):[0-9]{12}:backup\\/)?backup-[2-7a-zA-Z]{11,16}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,17}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^cluster-[2-7a-zA-Z]{11,16}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\\d[a-z]$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^hsm-[2-7a-zA-Z]{11,16}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^eni-[0-9a-fA-F]{8,17}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(us-gov))?:cloudhsm:([a-z]{2}(-(gov|isob|iso))?-(east|west|north|south|central){1,2}-[0-9]{1}):[0-9]{12}:(backup\\/backup|cluster\\/cluster|hsm\\/hsm)-[2-7a-zA-Z]{11,16}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+-/=\\s]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:cluster|backup)-[2-7a-zA-Z]{11,16}$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-fA-F]{8,17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[0-9a-fA-F]$", "u")),
);

export const CloudHsmAccessDeniedException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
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
  Schema_Union([Schema_Literal("IPV4"), Schema_Literal("DUALSTACK")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = typeof NetworkType.Type;

export const ClusterMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FIPS"), Schema_Literal("NON_FIPS")]).annotate({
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20000).annotate({ identifier: "ResourcePolicy" }),
  ),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(30).annotate({
      expected: "a value with at most 30 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_13)).annotate({
      identifier: "Filters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Filters = typeof Filters.Type;

export const Cert = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(20000),
    schemaPattern_14.annotate({ identifier: "Cert" }),
  ),
);

export type Cert = typeof Cert.Type;

export const ClusterState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_IN_PROGRESS"),
    Schema_Literal("UNINITIALIZED"),
    Schema_Literal("INITIALIZE_IN_PROGRESS"),
    Schema_Literal("INITIALIZED"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATE_IN_PROGRESS"),
    Schema_Literal("MODIFY_IN_PROGRESS"),
    Schema_Literal("ROLLBACK_IN_PROGRESS"),
    Schema_Literal("DELETE_IN_PROGRESS"),
    Schema_Literal("DELETED"),
    Schema_Literal("DEGRADED"),
  ]).annotate({ identifier: "ClusterState" }),
);

export type ClusterState = typeof ClusterState.Type;

export const StateMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(300),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const BackupRetentionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DAYS").annotate({ identifier: "BackupRetentionType" }),
);

export type BackupRetentionType = typeof BackupRetentionType.Type;

export const BackupRetentionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(3),
    schemaPattern_17.annotate({ identifier: "BackupRetentionValue" }),
  ),
);

export type BackupRetentionValue = typeof BackupRetentionValue.Type;

export const BackupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DEFAULT").annotate({ identifier: "BackupPolicy" }),
);

export type BackupPolicy = typeof BackupPolicy.Type;

export const PreCoPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(7),
    Schema_isMaxCodePoints(32).annotate({ identifier: "PreCoPassword" }),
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100).annotate({ identifier: "IpV6Address" }),
  ),
);

export type IpV6Address = typeof IpV6Address.Type;

export const HsmState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_IN_PROGRESS"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DEGRADED"),
    Schema_Literal("DELETE_IN_PROGRESS"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "HsmState" }),
);

export type HsmState = typeof HsmState.Type;

export const BackupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_IN_PROGRESS"),
    Schema_Literal("READY"),
    Schema_Literal("DELETED"),
    Schema_Literal("PENDING_DELETION"),
  ]).annotate({ identifier: "BackupState" }),
);

export type BackupState = typeof BackupState.Type;

export const DeleteBackupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackupId: BackupId,
  }),
);

export type DeleteBackupRequest = typeof DeleteBackupRequest.Type;

export const ModifyBackupAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_isPropertyNames(Schema_String.check(schemaPattern_7)).annotate({
      identifier: "ExternalSubnetMapping",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExternalSubnetMapping = typeof ExternalSubnetMapping.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DestinationBackup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SourceRegion: Schema_optionalKey(Region),
    SourceBackup: Schema_optionalKey(BackupId),
    SourceCluster: Schema_optionalKey(ClusterId),
  }).annotate({ identifier: "DestinationBackup" }),
);

export type DestinationBackup = typeof DestinationBackup.Type;

export const CreateHsmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    AvailabilityZone: ExternalAz,
    IpAddress: Schema_optionalKey(IpAddress),
  }),
);

export type CreateHsmRequest = typeof CreateHsmRequest.Type;

export const DeleteHsmResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsmId: Schema_optionalKey(HsmId),
  }),
);

export type DeleteHsmResponse = typeof DeleteHsmResponse.Type;

export const DeleteHsmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    HsmId: Schema_optionalKey(HsmId),
    EniId: Schema_optionalKey(EniId),
    EniIp: Schema_optionalKey(IpAddress),
  }),
);

export type DeleteHsmRequest = typeof DeleteHsmRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(CloudHsmArn),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const DeleteResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(CloudHsmArn),
      Policy: Schema_optionalKey(ResourcePolicy),
    }),
);

export type DeleteResourcePolicyResponse =
  typeof DeleteResourcePolicyResponse.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: Schema_optionalKey(ResourcePolicy),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = DeleteResourcePolicyResponse;

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponse = DeleteResourcePolicyResponse;

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const DescribeBackupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    Filters: Schema_optionalKey(Filters),
    Shared: Schema_optionalKey(Schema_Boolean),
    SortAscending: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeBackupsRequest = typeof DescribeBackupsRequest.Type;

export const DescribeClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(Filters),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type DescribeClustersRequest = typeof DescribeClustersRequest.Type;

export const InitializeClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    SignedCert: Cert,
    TrustAnchor: Cert,
  }),
);

export type InitializeClusterRequest = typeof InitializeClusterRequest.Type;

export const Certificates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterCsr: Schema_optionalKey(Cert),
    HsmCertificate: Schema_optionalKey(Cert),
    AwsHardwareCertificate: Schema_optionalKey(Cert),
    ManufacturerHardwareCertificate: Schema_optionalKey(Cert),
    ClusterCertificate: Schema_optionalKey(Cert),
  }).annotate({ identifier: "Certificates" }),
);

export type Certificates = typeof Certificates.Type;

export const InitializeClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(ClusterState),
    StateMessage: Schema_optionalKey(StateMessage),
  }),
);

export type InitializeClusterResponse = typeof InitializeClusterResponse.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: ResourceId,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: ResourceId,
    TagKeyList: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BackupRetentionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(BackupRetentionType),
    Value: Schema_optionalKey(BackupRetentionValue),
  }).annotate({ identifier: "BackupRetentionPolicy" }),
);

export type BackupRetentionPolicy = typeof BackupRetentionPolicy.Type;

export const Hsm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZone: Schema_optionalKey(ExternalAz),
    ClusterId: Schema_optionalKey(ClusterId),
    SubnetId: Schema_optionalKey(SubnetId),
    EniId: Schema_optionalKey(EniId),
    EniIp: Schema_optionalKey(IpAddress),
    EniIpV6: Schema_optionalKey(IpV6Address),
    HsmId: HsmId,
    HsmType: Schema_optionalKey(HsmType),
    State: Schema_optionalKey(HsmState),
    StateMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Hsm" }),
);

export type Hsm = typeof Hsm.Type;

export const CopyBackupToRegionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationBackup: Schema_optionalKey(DestinationBackup),
  }),
);

export type CopyBackupToRegionResponse = typeof CopyBackupToRegionResponse.Type;

export const CopyBackupToRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationRegion: Region,
    BackupId: BackupId,
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
  }),
);

export type CopyBackupToRegionRequest = typeof CopyBackupToRegionRequest.Type;

export const ListTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagList: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTagsResponse = typeof ListTagsResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: ResourceId,
    TagList: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const Backup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackupId: BackupId,
    BackupArn: Schema_optionalKey(BackupArn),
    BackupState: Schema_optionalKey(BackupState),
    ClusterId: Schema_optionalKey(ClusterId),
    CreateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CopyTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NeverExpires: Schema_optionalKey(Schema_Boolean),
    SourceRegion: Schema_optionalKey(Region),
    SourceBackup: Schema_optionalKey(BackupId),
    SourceCluster: Schema_optionalKey(ClusterId),
    DeleteTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    HsmType: Schema_optionalKey(HsmType),
    Mode: Schema_optionalKey(ClusterMode),
  }).annotate({ identifier: "Backup" }),
);

export type Backup = typeof Backup.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackupRetentionPolicy: Schema_optionalKey(BackupRetentionPolicy),
    HsmType: HsmType,
    SourceBackupId: Schema_optionalKey(BackupArn),
    SubnetIds: Schema_Array(SubnetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    NetworkType: Schema_optionalKey(NetworkType),
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    Mode: Schema_optionalKey(ClusterMode),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const ModifyClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsmType: Schema_optionalKey(HsmType),
    BackupRetentionPolicy: Schema_optionalKey(BackupRetentionPolicy),
    ClusterId: ClusterId,
  }),
);

export type ModifyClusterRequest = typeof ModifyClusterRequest.Type;

export const CreateHsmResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hsm: Schema_optionalKey(Hsm),
  }),
);

export type CreateHsmResponse = typeof CreateHsmResponse.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackupPolicy: Schema_optionalKey(BackupPolicy),
    BackupRetentionPolicy: Schema_optionalKey(BackupRetentionPolicy),
    ClusterId: Schema_optionalKey(ClusterId),
    CreateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Hsms: Schema_optionalKey(Schema_Array(Hsm)),
    HsmType: Schema_optionalKey(HsmType),
    HsmTypeRollbackExpiration: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PreCoPassword: Schema_optionalKey(PreCoPassword),
    SecurityGroup: Schema_optionalKey(SecurityGroup),
    SourceBackupId: Schema_optionalKey(BackupId),
    State: Schema_optionalKey(ClusterState),
    StateMessage: Schema_optionalKey(StateMessage),
    SubnetMapping: Schema_optionalKey(ExternalSubnetMapping),
    VpcId: Schema_optionalKey(VpcId),
    NetworkType: Schema_optionalKey(NetworkType),
    Certificates: Schema_optionalKey(Certificates),
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    Mode: Schema_optionalKey(ClusterMode),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const DeleteBackupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Backup: Schema_optionalKey(Backup),
  }),
);

export type DeleteBackupResponse = typeof DeleteBackupResponse.Type;

export const DescribeBackupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Backups: Schema_optionalKey(Schema_Array(Backup)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeBackupsResponse = typeof DescribeBackupsResponse.Type;

export const ModifyBackupAttributesResponse = DeleteBackupResponse;

export type ModifyBackupAttributesResponse =
  typeof ModifyBackupAttributesResponse.Type;

export const RestoreBackupResponse = DeleteBackupResponse;

export type RestoreBackupResponse = typeof RestoreBackupResponse.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cluster: Schema_optionalKey(Cluster),
  }),
);

export type CreateClusterResponse = typeof CreateClusterResponse.Type;

export const DeleteClusterResponse = CreateClusterResponse;

export type DeleteClusterResponse = typeof DeleteClusterResponse.Type;

export const DescribeClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Clusters: Schema_optionalKey(Schema_Array(Cluster)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeClustersResponse = typeof DescribeClustersResponse.Type;

export const ModifyClusterResponse = CreateClusterResponse;

export type ModifyClusterResponse = typeof ModifyClusterResponse.Type;
