// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Never as Schema_Never,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w :+=./\\\\-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hapg-[0-9a-f]{8}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-f]{8}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/= ._:\\\\@-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-iso)?:iam::[0-9]{12}:role\\/[a-zA-Z0-9_\\+=,\\.\\-@]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w :+=./-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{1,64}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hsm-[0-9a-f]{8}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]{2,64}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w :+=./\\n-]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:client-[0-9a-f]{8}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{6,12}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{1,16}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^eni-[0-9a-f]{8}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[0-9a-f]{8}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\\-]*:[0-9]{12}:hsm-[0-9a-f]{8}\\/partition-[0-9]{6,12}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-fA-F][0-9a-fA-F]:){15}[0-9a-fA-F][0-9a-fA-F]$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/]*$", "u")),
);

export const ListAvailableZonesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type ListAvailableZonesRequest = typeof ListAvailableZonesRequest.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "String" })),
);

export type String1 = typeof String1.Type;

export const Label = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "Label" })),
);

export type Label = typeof Label.Type;

export const HapgArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "HapgArn" })),
);

export type HapgArn = typeof HapgArn.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "SubnetId" })),
);

export type SubnetId = typeof SubnetId.Type;

export const SshKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "SshKey" })),
);

export type SshKey = typeof SshKey.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "IpAddress" })),
);

export type IpAddress = typeof IpAddress.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "IamRoleArn" })),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const ExternalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "ExternalId" })),
);

export type ExternalId = typeof ExternalId.Type;

export const SubscriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("PRODUCTION").annotate({ identifier: "SubscriptionType" }),
);

export type SubscriptionType = typeof SubscriptionType.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "ClientToken" })),
);

export type ClientToken = typeof ClientToken.Type;

export const HsmArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_10.annotate({ identifier: "HsmArn" })),
);

export type HsmArn = typeof HsmArn.Type;

export const ClientLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "ClientLabel" })),
);

export type ClientLabel = typeof ClientLabel.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(600),
    Schema_isMaxCodePoints(2400),
    schemaPattern_12.annotate({ identifier: "Certificate" }),
  ),
);

export type Certificate = typeof Certificate.Type;

export const ClientArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_13.annotate({ identifier: "ClientArn" })),
);

export type ClientArn = typeof ClientArn.Type;

export const Timestamp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "Timestamp" })),
);

export type Timestamp = typeof Timestamp.Type;

export const PartitionSerial = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "PartitionSerial" }),
  ),
);

export type PartitionSerial = typeof PartitionSerial.Type;

export const CloudHsmObjectState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("READY"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DEGRADED"),
  ]).annotate({ identifier: "CloudHsmObjectState" }),
);

export type CloudHsmObjectState = typeof CloudHsmObjectState.Type;

export const HsmSerialNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_16.annotate({ identifier: "HsmSerialNumber" }),
  ),
);

export type HsmSerialNumber = typeof HsmSerialNumber.Type;

export const HsmStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("DEGRADED"),
  ]).annotate({ identifier: "HsmStatus" }),
);

export type HsmStatus = typeof HsmStatus.Type;

export const AZ = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_17.annotate({ identifier: "AZ" })),
);

export type AZ = typeof AZ.Type;

export const EniId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_18.annotate({ identifier: "EniId" })),
);

export type EniId = typeof EniId.Type;

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_19.annotate({ identifier: "VpcId" })),
);

export type VpcId = typeof VpcId.Type;

export const PartitionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_20.annotate({ identifier: "PartitionArn" }),
  ),
);

export type PartitionArn = typeof PartitionArn.Type;

export const CertificateFingerprint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_21.annotate({ identifier: "CertificateFingerprint" }),
  ),
);

export type CertificateFingerprint = typeof CertificateFingerprint.Type;

export const ClientVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("5.1"), Schema_Literal("5.3")]).annotate({
    identifier: "ClientVersion",
  }),
);

export type ClientVersion = typeof ClientVersion.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_22.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AddTagsToResourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: String1,
  }),
);

export type AddTagsToResourceResponse = typeof AddTagsToResourceResponse.Type;

export const CloudHsmServiceException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(String1),
    retryable: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type CloudHsmServiceException = typeof CloudHsmServiceException.Type;

export const InvalidRequestException = CloudHsmServiceException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const CloudHsmInternalException = CloudHsmServiceException;

export type CloudHsmInternalException = typeof CloudHsmInternalException.Type;

export const DeleteHapgResponse = AddTagsToResourceResponse;

export type DeleteHapgResponse = typeof DeleteHapgResponse.Type;

export const DeleteHsmResponse = AddTagsToResourceResponse;

export type DeleteHsmResponse = typeof DeleteHsmResponse.Type;

export const DeleteLunaClientResponse = AddTagsToResourceResponse;

export type DeleteLunaClientResponse = typeof DeleteLunaClientResponse.Type;

export const GetConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigType: Schema_optionalKey(String1),
    ConfigFile: Schema_optionalKey(String1),
    ConfigCred: Schema_optionalKey(String1),
  }),
);

export type GetConfigResponse = typeof GetConfigResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: String1,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RemoveTagsFromResourceResponse = AddTagsToResourceResponse;

export type RemoveTagsFromResourceResponse =
  typeof RemoveTagsFromResourceResponse.Type;

export const CreateHapgRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Label: Label,
  }),
);

export type CreateHapgRequest = typeof CreateHapgRequest.Type;

export const CreateHapgResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HapgArn: Schema_optionalKey(HapgArn),
  }),
);

export type CreateHapgResponse = typeof CreateHapgResponse.Type;

export const DeleteHapgRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HapgArn: HapgArn,
  }),
);

export type DeleteHapgRequest = typeof DeleteHapgRequest.Type;

export const DescribeHapgRequest = DeleteHapgRequest;

export type DescribeHapgRequest = typeof DescribeHapgRequest.Type;

export const ModifyHapgResponse = CreateHapgResponse;

export type ModifyHapgResponse = typeof ModifyHapgResponse.Type;

export const CreateHsmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetId: SubnetId,
    SshKey: SshKey,
    EniIp: Schema_optionalKey(IpAddress),
    IamRoleArn: IamRoleArn,
    ExternalId: Schema_optionalKey(ExternalId),
    SubscriptionType: SubscriptionType,
    ClientToken: Schema_optionalKey(ClientToken),
    SyslogIp: Schema_optionalKey(IpAddress),
  }),
);

export type CreateHsmRequest = typeof CreateHsmRequest.Type;

export const CreateHsmResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsmArn: Schema_optionalKey(HsmArn),
  }),
);

export type CreateHsmResponse = typeof CreateHsmResponse.Type;

export const DeleteHsmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsmArn: HsmArn,
  }),
);

export type DeleteHsmRequest = typeof DeleteHsmRequest.Type;

export const ModifyHsmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsmArn: HsmArn,
    SubnetId: Schema_optionalKey(SubnetId),
    EniIp: Schema_optionalKey(IpAddress),
    IamRoleArn: Schema_optionalKey(IamRoleArn),
    ExternalId: Schema_optionalKey(ExternalId),
    SyslogIp: Schema_optionalKey(IpAddress),
  }),
);

export type ModifyHsmRequest = typeof ModifyHsmRequest.Type;

export const ModifyHsmResponse = CreateHsmResponse;

export type ModifyHsmResponse = typeof ModifyHsmResponse.Type;

export const CreateLunaClientRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Label: Schema_optionalKey(ClientLabel),
    Certificate: Certificate,
  }),
);

export type CreateLunaClientRequest = typeof CreateLunaClientRequest.Type;

export const CreateLunaClientResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientArn: Schema_optionalKey(ClientArn),
  }),
);

export type CreateLunaClientResponse = typeof CreateLunaClientResponse.Type;

export const DeleteLunaClientRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientArn: ClientArn,
  }),
);

export type DeleteLunaClientRequest = typeof DeleteLunaClientRequest.Type;

export const ModifyLunaClientRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientArn: ClientArn,
    Certificate: Certificate,
  }),
);

export type ModifyLunaClientRequest = typeof ModifyLunaClientRequest.Type;

export const ModifyLunaClientResponse = CreateLunaClientResponse;

export type ModifyLunaClientResponse = typeof ModifyLunaClientResponse.Type;

export const ModifyHapgRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HapgArn: HapgArn,
    Label: Schema_optionalKey(Label),
    PartitionSerialList: Schema_optionalKey(Schema_Array(PartitionSerial)),
  }),
);

export type ModifyHapgRequest = typeof ModifyHapgRequest.Type;

export const DescribeHapgResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HapgArn: Schema_optionalKey(HapgArn),
    HapgSerial: Schema_optionalKey(String1),
    HsmsLastActionFailed: Schema_optionalKey(Schema_Array(HsmArn)),
    HsmsPendingDeletion: Schema_optionalKey(Schema_Array(HsmArn)),
    HsmsPendingRegistration: Schema_optionalKey(Schema_Array(HsmArn)),
    Label: Schema_optionalKey(Label),
    LastModifiedTimestamp: Schema_optionalKey(Timestamp),
    PartitionSerialList: Schema_optionalKey(Schema_Array(PartitionSerial)),
    State: Schema_optionalKey(CloudHsmObjectState),
  }),
);

export type DescribeHapgResponse = typeof DescribeHapgResponse.Type;

export const DescribeHsmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsmArn: Schema_optionalKey(HsmArn),
    HsmSerialNumber: Schema_optionalKey(HsmSerialNumber),
  }),
);

export type DescribeHsmRequest = typeof DescribeHsmRequest.Type;

export const ListAvailableZonesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AZList: Schema_optionalKey(Schema_Array(AZ)),
  }),
);

export type ListAvailableZonesResponse = typeof ListAvailableZonesResponse.Type;

export const DescribeHsmResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsmArn: Schema_optionalKey(HsmArn),
    Status: Schema_optionalKey(HsmStatus),
    StatusDetails: Schema_optionalKey(String1),
    AvailabilityZone: Schema_optionalKey(AZ),
    EniId: Schema_optionalKey(EniId),
    EniIp: Schema_optionalKey(IpAddress),
    SubscriptionType: Schema_optionalKey(SubscriptionType),
    SubscriptionStartDate: Schema_optionalKey(Timestamp),
    SubscriptionEndDate: Schema_optionalKey(Timestamp),
    VpcId: Schema_optionalKey(VpcId),
    SubnetId: Schema_optionalKey(SubnetId),
    IamRoleArn: Schema_optionalKey(IamRoleArn),
    SerialNumber: Schema_optionalKey(HsmSerialNumber),
    VendorName: Schema_optionalKey(String1),
    HsmType: Schema_optionalKey(String1),
    SoftwareVersion: Schema_optionalKey(String1),
    SshPublicKey: Schema_optionalKey(SshKey),
    SshKeyLastUpdated: Schema_optionalKey(Timestamp),
    ServerCertUri: Schema_optionalKey(String1),
    ServerCertLastUpdated: Schema_optionalKey(Timestamp),
    Partitions: Schema_optionalKey(Schema_Array(PartitionArn)),
  }),
);

export type DescribeHsmResponse = typeof DescribeHsmResponse.Type;

export const DescribeLunaClientRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientArn: Schema_optionalKey(ClientArn),
    CertificateFingerprint: Schema_optionalKey(CertificateFingerprint),
  }),
);

export type DescribeLunaClientRequest = typeof DescribeLunaClientRequest.Type;

export const DescribeLunaClientResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientArn: Schema_optionalKey(ClientArn),
    Certificate: Schema_optionalKey(Certificate),
    CertificateFingerprint: Schema_optionalKey(CertificateFingerprint),
    LastModifiedTimestamp: Schema_optionalKey(Timestamp),
    Label: Schema_optionalKey(Label),
  }),
);

export type DescribeLunaClientResponse = typeof DescribeLunaClientResponse.Type;

export const GetConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientArn: ClientArn,
    ClientVersion: ClientVersion,
    HapgList: Schema_Array(HapgArn),
  }),
);

export type GetConfigRequest = typeof GetConfigRequest.Type;

export const ListHapgsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListHapgsRequest = typeof ListHapgsRequest.Type;

export const ListHapgsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HapgList: Schema_Array(HapgArn),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListHapgsResponse = typeof ListHapgsResponse.Type;

export const ListHsmsRequest = ListHapgsRequest;

export type ListHsmsRequest = typeof ListHsmsRequest.Type;

export const ListHsmsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsmList: Schema_optionalKey(Schema_Array(HsmArn)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListHsmsResponse = typeof ListHsmsResponse.Type;

export const ListLunaClientsRequest = ListHapgsRequest;

export type ListLunaClientsRequest = typeof ListLunaClientsRequest.Type;

export const ListLunaClientsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientList: Schema_Array(ClientArn),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListLunaClientsResponse = typeof ListLunaClientsResponse.Type;

export const RemoveTagsFromResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: String1,
      TagKeyList: Schema_Array(TagKey),
    }),
);

export type RemoveTagsFromResourceRequest =
  typeof RemoveTagsFromResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AddTagsToResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: String1,
    TagList: Schema_Array(Tag),
  }),
);

export type AddTagsToResourceRequest = typeof AddTagsToResourceRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TagList: Schema_Array(Tag),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;
