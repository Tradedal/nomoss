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
  isMinCodePoints as Schema_isMinCodePoints,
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
  Schema_isPattern(new globalThis.RegExp("^wsinst-[0-9a-zA-Z]{8,63}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vol-[0-9a-zA-Z]{1,63}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^snap-[0-9a-zA-Z]{1,63}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ami-[0-9a-zA-Z]{1,63}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z0-9-]+)\\.([a-z0-9]+)$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\b25[0-5]|\\b2[0-4][0-9]|\\b[01]?[0-9][0-9]?)(\\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]{1,63}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!sg-)[\\w .:/()#,@\\[\\]+=&;{}!$*-]{0,255}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-zA-Z]{1,63}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-0-9a-z]{1,31}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ephemeral(0|[1-9][0-9]{0,2})$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^eni-[0-9a-zA-Z]{1,63}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}-[a-z]+-\\d(?:[a-z]|-[a-z]+-\\d[a-z])$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pg-[0-9a-zA-Z]{1,63}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^h-[0-9a-zA-Z]{1,63}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(?:(?:\\d|[01]?\\d\\d|2[0-4]\\d|25[0-5])\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d|\\d)(?:\\/\\d{1,2})?",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/([0-9]{1,2}|1[01][0-9]|12[0-8])$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ServiceCode: Schema_optionalKey(Schema_String),
    QuotaCode: Schema_optionalKey(Schema_String),
    RetryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    RetryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      ServiceCode: Schema_String,
      QuotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const VolumeModificationRateExceededException =
  ResourceNotFoundException;

export type VolumeModificationRateExceededException =
  typeof VolumeModificationRateExceededException.Type;

export const WorkspaceInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(15),
    Schema_isMaxCodePoints(70),
    schemaPattern.annotate({ identifier: "WorkspaceInstanceId" }),
  ),
);

export type WorkspaceInstanceId = typeof WorkspaceInstanceId.Type;

export const VolumeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "VolumeId" })),
);

export type VolumeId = typeof VolumeId.Type;

export const DeviceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32).annotate({ identifier: "DeviceName" }),
  ),
);

export type DeviceName = typeof DeviceName.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UNKNOWN_OPERATION"),
    Schema_Literal("UNSUPPORTED_OPERATION"),
    Schema_Literal("CANNOT_PARSE"),
    Schema_Literal("FIELD_VALIDATION_FAILED"),
    Schema_Literal("DEPENDENCY_FAILURE"),
    Schema_Literal("OTHER"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Reason: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const String64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64).annotate({ identifier: "String64" }),
  ),
);

export type String64 = typeof String64.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const SnapshotId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "SnapshotId" })),
);

export type SnapshotId = typeof SnapshotId.Type;

export const VolumeTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("standard"),
    Schema_Literal("io1"),
    Schema_Literal("io2"),
    Schema_Literal("gp2"),
    Schema_Literal("sc1"),
    Schema_Literal("st1"),
    Schema_Literal("gp3"),
  ]).annotate({ identifier: "VolumeTypeEnum" }),
);

export type VolumeTypeEnum = typeof VolumeTypeEnum.Type;

export const DisassociateModeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FORCE"), Schema_Literal("NO_FORCE")]).annotate({
    identifier: "DisassociateModeEnum",
  }),
);

export type DisassociateModeEnum = typeof DisassociateModeEnum.Type;

export const WorkspaceInstanceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(Schema_String),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "WorkspaceInstanceError" }),
);

export type WorkspaceInstanceError = typeof WorkspaceInstanceError.Type;

export const EC2InstanceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EC2ErrorCode: Schema_optionalKey(Schema_String),
    EC2ExceptionType: Schema_optionalKey(Schema_String),
    EC2ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EC2InstanceError" }),
);

export type EC2InstanceError = typeof EC2InstanceError.Type;

export const ProvisionStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALLOCATING"),
    Schema_Literal("ALLOCATED"),
    Schema_Literal("DEALLOCATING"),
    Schema_Literal("DEALLOCATED"),
    Schema_Literal("ERROR_ALLOCATING"),
    Schema_Literal("ERROR_DEALLOCATING"),
  ]).annotate({ identifier: "ProvisionStateEnum" }),
);

export type ProvisionStateEnum = typeof ProvisionStateEnum.Type;

export const EC2ManagedInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EC2ManagedInstance" }),
);

export type EC2ManagedInstance = typeof EC2ManagedInstance.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ResourceTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("instance"),
    Schema_Literal("volume"),
    Schema_Literal("spot-instances-request"),
    Schema_Literal("network-interface"),
  ]).annotate({ identifier: "ResourceTypeEnum" }),
);

export type ResourceTypeEnum = typeof ResourceTypeEnum.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const EnclaveOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EnclaveOptionsRequest" }),
);

export type EnclaveOptionsRequest = typeof EnclaveOptionsRequest.Type;

export const HibernationOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Configured: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "HibernationOptionsRequest" }),
);

export type HibernationOptionsRequest = typeof HibernationOptionsRequest.Type;

export const ImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "ImageId" })),
);

export type ImageId = typeof ImageId.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "InstanceType" }),
  ),
);

export type InstanceType = typeof InstanceType.Type;

export const String128 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "String128" }),
  ),
);

export type String128 = typeof String128.Type;

export const RunInstancesMonitoringEnabled = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "RunInstancesMonitoringEnabled" }),
);

export type RunInstancesMonitoringEnabled =
  typeof RunInstancesMonitoringEnabled.Type;

export const Ipv4Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_9.annotate({ identifier: "Ipv4Address" }),
  ),
);

export type Ipv4Address = typeof Ipv4Address.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const SecurityGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "SecurityGroupName" }),
  ),
);

export type SecurityGroupName = typeof SecurityGroupName.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "SubnetId" })),
);

export type SubnetId = typeof SubnetId.Type;

export const UserData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(16000).annotate({ identifier: "UserData" }),
  ),
);

export type UserData = typeof UserData.Type;

export const BillingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("MONTHLY"), Schema_Literal("HOURLY")]).annotate({
    identifier: "BillingMode",
  }),
);

export type BillingMode = typeof BillingMode.Type;

export const PlatformTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Windows"),
    Schema_Literal("Windows BYOL"),
    Schema_Literal("Linux/UNIX"),
    Schema_Literal("Ubuntu Pro Linux"),
    Schema_Literal("Red Hat Enterprise Linux"),
    Schema_Literal("Red Hat BYOL Linux"),
    Schema_Literal("SUSE Linux"),
  ]).annotate({ identifier: "PlatformTypeEnum" }),
);

export type PlatformTypeEnum = typeof PlatformTypeEnum.Type;

export const InstanceConfigurationTenancyEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("SHARED"),
      Schema_Literal("DEDICATED"),
    ]).annotate({ identifier: "InstanceConfigurationTenancyEnum" }),
  );

export type InstanceConfigurationTenancyEnum =
  typeof InstanceConfigurationTenancyEnum.Type;

export const RegionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_13.annotate({ identifier: "RegionName" })),
);

export type RegionName = typeof RegionName.Type;

export const VirtualName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "VirtualName" })),
);

export type VirtualName = typeof VirtualName.Type;

export const CapacityReservationPreferenceEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("capacity-reservations-only"),
      Schema_Literal("open"),
      Schema_Literal("none"),
    ]).annotate({ identifier: "CapacityReservationPreferenceEnum" }),
  );

export type CapacityReservationPreferenceEnum =
  typeof CapacityReservationPreferenceEnum.Type;

export const AmdSevSnpEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "AmdSevSnpEnum" }),
);

export type AmdSevSnpEnum = typeof AmdSevSnpEnum.Type;

export const NestedVirtualizationEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "NestedVirtualizationEnum" }),
);

export type NestedVirtualizationEnum = typeof NestedVirtualizationEnum.Type;

export const CpuCreditsEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("standard"),
    Schema_Literal("unlimited"),
  ]).annotate({ identifier: "CpuCreditsEnum" }),
);

export type CpuCreditsEnum = typeof CpuCreditsEnum.Type;

export const ARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_15.annotate({ identifier: "ARN" }),
  ),
);

export type ARN = typeof ARN.Type;

export const MarketTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("spot"),
    Schema_Literal("capacity-block"),
  ]).annotate({ identifier: "MarketTypeEnum" }),
);

export type MarketTypeEnum = typeof MarketTypeEnum.Type;

export const Ipv6Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "Ipv6Address" }),
  ),
);

export type Ipv6Address = typeof Ipv6Address.Type;

export const AutoRecoveryEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("disabled"),
    Schema_Literal("default"),
  ]).annotate({ identifier: "AutoRecoveryEnum" }),
);

export type AutoRecoveryEnum = typeof AutoRecoveryEnum.Type;

export const HttpEndpointEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "HttpEndpointEnum" }),
);

export type HttpEndpointEnum = typeof HttpEndpointEnum.Type;

export const HttpProtocolIpv6Enum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "HttpProtocolIpv6Enum" }),
);

export type HttpProtocolIpv6Enum = typeof HttpProtocolIpv6Enum.Type;

export const HttpTokensEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("optional"),
    Schema_Literal("required"),
  ]).annotate({ identifier: "HttpTokensEnum" }),
);

export type HttpTokensEnum = typeof HttpTokensEnum.Type;

export const InstanceMetadataTagsEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "InstanceMetadataTagsEnum" }),
);

export type InstanceMetadataTagsEnum = typeof InstanceMetadataTagsEnum.Type;

export const ConnectionTrackingSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TcpEstablishedTimeout: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      UdpStreamTimeout: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      UdpTimeout: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "ConnectionTrackingSpecificationRequest" }),
  );

export type ConnectionTrackingSpecificationRequest =
  typeof ConnectionTrackingSpecificationRequest.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_16.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const InterfaceTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("interface"),
    Schema_Literal("efa"),
    Schema_Literal("efa-only"),
  ]).annotate({ identifier: "InterfaceTypeEnum" }),
);

export type InterfaceTypeEnum = typeof InterfaceTypeEnum.Type;

export const NetworkInterfaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_17.annotate({ identifier: "NetworkInterfaceId" }),
  ),
);

export type NetworkInterfaceId = typeof NetworkInterfaceId.Type;

export const BandwidthWeightingEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("default"),
    Schema_Literal("vpc-1"),
    Schema_Literal("ebs-1"),
  ]).annotate({ identifier: "BandwidthWeightingEnum" }),
);

export type BandwidthWeightingEnum = typeof BandwidthWeightingEnum.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const PlacementGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_19.annotate({ identifier: "PlacementGroupId" }),
  ),
);

export type PlacementGroupId = typeof PlacementGroupId.Type;

export const HostId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_20.annotate({ identifier: "HostId" })),
);

export type HostId = typeof HostId.Type;

export const TenancyEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("default"),
    Schema_Literal("dedicated"),
    Schema_Literal("host"),
  ]).annotate({ identifier: "TenancyEnum" }),
);

export type TenancyEnum = typeof TenancyEnum.Type;

export const HostnameTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ip-name"),
    Schema_Literal("resource-name"),
  ]).annotate({ identifier: "HostnameTypeEnum" }),
);

export type HostnameTypeEnum = typeof HostnameTypeEnum.Type;

export const InstanceInterruptionBehaviorEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("hibernate"),
      Schema_Literal("stop"),
    ]).annotate({ identifier: "InstanceInterruptionBehaviorEnum" }),
  );

export type InstanceInterruptionBehaviorEnum =
  typeof InstanceInterruptionBehaviorEnum.Type;

export const SpotInstanceTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("one-time"),
    Schema_Literal("persistent"),
  ]).annotate({ identifier: "SpotInstanceTypeEnum" }),
);

export type SpotInstanceTypeEnum = typeof SpotInstanceTypeEnum.Type;

export const EnaSrdUdpSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnaSrdUdpEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "EnaSrdUdpSpecificationRequest" }),
);

export type EnaSrdUdpSpecificationRequest =
  typeof EnaSrdUdpSpecificationRequest.Type;

export const Ipv4Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_21.annotate({ identifier: "Ipv4Prefix" })),
);

export type Ipv4Prefix = typeof Ipv4Prefix.Type;

export const Ipv6Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_22.annotate({ identifier: "Ipv6Prefix" })),
);

export type Ipv6Prefix = typeof Ipv6Prefix.Type;

export const CreateWorkspaceInstanceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceInstanceId: Schema_optionalKey(WorkspaceInstanceId),
    }),
);

export type CreateWorkspaceInstanceResponse =
  typeof CreateWorkspaceInstanceResponse.Type;

export const DeleteWorkspaceInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceInstanceId: WorkspaceInstanceId,
    }),
);

export type DeleteWorkspaceInstanceRequest =
  typeof DeleteWorkspaceInstanceRequest.Type;

export const GetWorkspaceInstanceRequest = DeleteWorkspaceInstanceRequest;

export type GetWorkspaceInstanceRequest =
  typeof GetWorkspaceInstanceRequest.Type;

export const ListTagsForResourceRequest = DeleteWorkspaceInstanceRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const CreateVolumeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeId: Schema_optionalKey(VolumeId),
  }),
);

export type CreateVolumeResponse = typeof CreateVolumeResponse.Type;

export const DeleteVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeId: VolumeId,
  }),
);

export type DeleteVolumeRequest = typeof DeleteVolumeRequest.Type;

export const AssociateVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceInstanceId: WorkspaceInstanceId,
    VolumeId: VolumeId,
    Device: DeviceName,
  }),
);

export type AssociateVolumeRequest = typeof AssociateVolumeRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ValidationExceptionReason,
    FieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ModifyVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeId: VolumeId,
    SizeInGB: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(16384).annotate({
          expected: "a value less than or equal to 16384",
        }),
      ),
    ),
    VolumeType: Schema_optionalKey(VolumeTypeEnum),
    Iops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Throughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type ModifyVolumeRequest = typeof ModifyVolumeRequest.Type;

export const ModifyVolumeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeId: Schema_optionalKey(VolumeId),
    TargetSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TargetVolumeType: Schema_optionalKey(VolumeTypeEnum),
    TargetIops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TargetThroughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type ModifyVolumeResponse = typeof ModifyVolumeResponse.Type;

export const EbsBlockDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeType: Schema_optionalKey(VolumeTypeEnum),
    Encrypted: Schema_optionalKey(Schema_Boolean),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    Iops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Throughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    VolumeSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "EbsBlockDevice" }),
);

export type EbsBlockDevice = typeof EbsBlockDevice.Type;

export const DisassociateVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceInstanceId: WorkspaceInstanceId,
    VolumeId: VolumeId,
    Device: Schema_optionalKey(DeviceName),
    DisassociateMode: Schema_optionalKey(DisassociateModeEnum),
  }),
);

export type DisassociateVolumeRequest = typeof DisassociateVolumeRequest.Type;

export const WorkspaceInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProvisionState: Schema_optionalKey(ProvisionStateEnum),
    WorkspaceInstanceId: Schema_optionalKey(WorkspaceInstanceId),
    EC2ManagedInstance: Schema_optionalKey(EC2ManagedInstance),
  }).annotate({ identifier: "WorkspaceInstance" }),
);

export type WorkspaceInstance = typeof WorkspaceInstance.Type;

export const ListRegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListRegionsRequest = typeof ListRegionsRequest.Type;

export const ListWorkspaceInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProvisionStates: Schema_optionalKey(Schema_Array(ProvisionStateEnum)),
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
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListWorkspaceInstancesRequest =
  typeof ListWorkspaceInstancesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceInstanceId: WorkspaceInstanceId,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PrivateIpAddressSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Primary: Schema_optionalKey(Schema_Boolean),
      PrivateIpAddress: Schema_optionalKey(Ipv4Address),
    }).annotate({ identifier: "PrivateIpAddressSpecification" }),
);

export type PrivateIpAddressSpecification =
  typeof PrivateIpAddressSpecification.Type;

export const BillingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BillingMode: BillingMode,
  }).annotate({ identifier: "BillingConfiguration" }),
);

export type BillingConfiguration = typeof BillingConfiguration.Type;

export const InstanceConfigurationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BillingMode: BillingMode,
      PlatformType: PlatformTypeEnum,
      Tenancy: InstanceConfigurationTenancyEnum,
    }).annotate({ identifier: "InstanceConfigurationFilter" }),
);

export type InstanceConfigurationFilter =
  typeof InstanceConfigurationFilter.Type;

export const SupportedInstanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BillingMode: Schema_optionalKey(BillingMode),
      PlatformType: Schema_optionalKey(PlatformTypeEnum),
      Tenancy: Schema_optionalKey(InstanceConfigurationTenancyEnum),
    }).annotate({ identifier: "SupportedInstanceConfiguration" }),
);

export type SupportedInstanceConfiguration =
  typeof SupportedInstanceConfiguration.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegionName: Schema_optionalKey(RegionName),
  }).annotate({ identifier: "Region" }),
);

export type Region = typeof Region.Type;

export const CpuOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmdSevSnp: Schema_optionalKey(AmdSevSnpEnum),
    CoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ThreadsPerCore: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    NestedVirtualization: Schema_optionalKey(NestedVirtualizationEnum),
  }).annotate({ identifier: "CpuOptionsRequest" }),
);

export type CpuOptionsRequest = typeof CpuOptionsRequest.Type;

export const CreditSpecificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CpuCredits: Schema_optionalKey(CpuCreditsEnum),
  }).annotate({ identifier: "CreditSpecificationRequest" }),
);

export type CreditSpecificationRequest = typeof CreditSpecificationRequest.Type;

export const IamInstanceProfileSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(ARN),
      Name: Schema_optionalKey(String64),
    }).annotate({ identifier: "IamInstanceProfileSpecification" }),
);

export type IamInstanceProfileSpecification =
  typeof IamInstanceProfileSpecification.Type;

export const LicenseConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseConfigurationArn: Schema_optionalKey(ARN),
    }).annotate({ identifier: "LicenseConfigurationRequest" }),
);

export type LicenseConfigurationRequest =
  typeof LicenseConfigurationRequest.Type;

export const CapacityReservationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CapacityReservationId: Schema_optionalKey(String128),
    CapacityReservationResourceGroupArn: Schema_optionalKey(ARN),
  }).annotate({ identifier: "CapacityReservationTarget" }),
);

export type CapacityReservationTarget = typeof CapacityReservationTarget.Type;

export const InstanceIpv6Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ipv6Address: Schema_optionalKey(Ipv6Address),
    IsPrimaryIpv6: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InstanceIpv6Address" }),
);

export type InstanceIpv6Address = typeof InstanceIpv6Address.Type;

export const InstanceMaintenanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoRecovery: Schema_optionalKey(AutoRecoveryEnum),
    }).annotate({ identifier: "InstanceMaintenanceOptionsRequest" }),
  );

export type InstanceMaintenanceOptionsRequest =
  typeof InstanceMaintenanceOptionsRequest.Type;

export const InstanceMetadataOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HttpEndpoint: Schema_optionalKey(HttpEndpointEnum),
      HttpProtocolIpv6: Schema_optionalKey(HttpProtocolIpv6Enum),
      HttpPutResponseHopLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(64).annotate({
            expected: "a value less than or equal to 64",
          }),
        ),
      ),
      HttpTokens: Schema_optionalKey(HttpTokensEnum),
      InstanceMetadataTags: Schema_optionalKey(InstanceMetadataTagsEnum),
    }).annotate({ identifier: "InstanceMetadataOptionsRequest" }),
);

export type InstanceMetadataOptionsRequest =
  typeof InstanceMetadataOptionsRequest.Type;

export const InstanceNetworkPerformanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BandwidthWeighting: Schema_optionalKey(BandwidthWeightingEnum),
    }).annotate({ identifier: "InstanceNetworkPerformanceOptionsRequest" }),
  );

export type InstanceNetworkPerformanceOptionsRequest =
  typeof InstanceNetworkPerformanceOptionsRequest.Type;

export const Placement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Affinity: Schema_optionalKey(String64),
    AvailabilityZone: Schema_optionalKey(AvailabilityZone),
    GroupId: Schema_optionalKey(PlacementGroupId),
    GroupName: Schema_optionalKey(String64),
    HostId: Schema_optionalKey(HostId),
    HostResourceGroupArn: Schema_optionalKey(ARN),
    PartitionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Tenancy: Schema_optionalKey(TenancyEnum),
  }).annotate({ identifier: "Placement" }),
);

export type Placement = typeof Placement.Type;

export const PrivateDnsNameOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HostnameType: Schema_optionalKey(HostnameTypeEnum),
      EnableResourceNameDnsARecord: Schema_optionalKey(Schema_Boolean),
      EnableResourceNameDnsAAAARecord: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "PrivateDnsNameOptionsRequest" }),
);

export type PrivateDnsNameOptionsRequest =
  typeof PrivateDnsNameOptionsRequest.Type;

export const SpotMarketOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlockDurationMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    InstanceInterruptionBehavior: Schema_optionalKey(
      InstanceInterruptionBehaviorEnum,
    ),
    MaxPrice: Schema_optionalKey(String64),
    SpotInstanceType: Schema_optionalKey(SpotInstanceTypeEnum),
    ValidUntilUtc: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SpotMarketOptions" }),
);

export type SpotMarketOptions = typeof SpotMarketOptions.Type;

export const EnaSrdSpecificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnaSrdEnabled: Schema_optionalKey(Schema_Boolean),
    EnaSrdUdpSpecification: Schema_optionalKey(EnaSrdUdpSpecificationRequest),
  }).annotate({ identifier: "EnaSrdSpecificationRequest" }),
);

export type EnaSrdSpecificationRequest = typeof EnaSrdSpecificationRequest.Type;

export const Ipv4PrefixSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Ipv4Prefix: Schema_optionalKey(Ipv4Prefix),
    }).annotate({ identifier: "Ipv4PrefixSpecificationRequest" }),
);

export type Ipv4PrefixSpecificationRequest =
  typeof Ipv4PrefixSpecificationRequest.Type;

export const Ipv6PrefixSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Ipv6Prefix: Schema_optionalKey(Ipv6Prefix),
    }).annotate({ identifier: "Ipv6PrefixSpecificationRequest" }),
);

export type Ipv6PrefixSpecificationRequest =
  typeof Ipv6PrefixSpecificationRequest.Type;

export const BlockDeviceMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceName: Schema_optionalKey(DeviceName),
    Ebs: Schema_optionalKey(EbsBlockDevice),
    NoDevice: Schema_optionalKey(DeviceName),
    VirtualName: Schema_optionalKey(VirtualName),
  }).annotate({ identifier: "BlockDeviceMappingRequest" }),
);

export type BlockDeviceMappingRequest = typeof BlockDeviceMappingRequest.Type;

export const ListWorkspaceInstancesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceInstances: Schema_Array(WorkspaceInstance),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListWorkspaceInstancesResponse =
  typeof ListWorkspaceInstancesResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceInstanceId: WorkspaceInstanceId,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TagSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(ResourceTypeEnum),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "TagSpecification" }),
);

export type TagSpecification = typeof TagSpecification.Type;

export const GetWorkspaceInstanceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceInstanceErrors: Schema_optionalKey(
        Schema_Array(WorkspaceInstanceError),
      ),
      EC2InstanceErrors: Schema_optionalKey(Schema_Array(EC2InstanceError)),
      ProvisionState: Schema_optionalKey(ProvisionStateEnum),
      WorkspaceInstanceId: Schema_optionalKey(WorkspaceInstanceId),
      EC2ManagedInstance: Schema_optionalKey(EC2ManagedInstance),
      BillingConfiguration: Schema_optionalKey(BillingConfiguration),
    }),
);

export type GetWorkspaceInstanceResponse =
  typeof GetWorkspaceInstanceResponse.Type;

export const ListInstanceTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(600).annotate({
          expected: "a value less than or equal to 600",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
    InstanceConfigurationFilter: Schema_optionalKey(
      InstanceConfigurationFilter,
    ),
  }),
);

export type ListInstanceTypesRequest = typeof ListInstanceTypesRequest.Type;

export const InstanceTypeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_optionalKey(InstanceType),
    SupportedInstanceConfigurations: Schema_optionalKey(
      Schema_Array(SupportedInstanceConfiguration),
    ),
  }).annotate({ identifier: "InstanceTypeInfo" }),
);

export type InstanceTypeInfo = typeof InstanceTypeInfo.Type;

export const ListRegionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Regions: Schema_Array(Region),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListRegionsResponse = typeof ListRegionsResponse.Type;

export const CapacityReservationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CapacityReservationPreference: Schema_optionalKey(
        CapacityReservationPreferenceEnum,
      ),
      CapacityReservationTarget: Schema_optionalKey(CapacityReservationTarget),
    }).annotate({ identifier: "CapacityReservationSpecification" }),
  );

export type CapacityReservationSpecification =
  typeof CapacityReservationSpecification.Type;

export const InstanceMarketOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MarketType: Schema_optionalKey(MarketTypeEnum),
      SpotOptions: Schema_optionalKey(SpotMarketOptions),
    }).annotate({ identifier: "InstanceMarketOptionsRequest" }),
);

export type InstanceMarketOptionsRequest =
  typeof InstanceMarketOptionsRequest.Type;

export const InstanceNetworkInterfaceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssociateCarrierIpAddress: Schema_optionalKey(Schema_Boolean),
      AssociatePublicIpAddress: Schema_optionalKey(Schema_Boolean),
      ConnectionTrackingSpecification: Schema_optionalKey(
        ConnectionTrackingSpecificationRequest,
      ),
      Description: Schema_optionalKey(Description),
      DeviceIndex: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      EnaSrdSpecification: Schema_optionalKey(EnaSrdSpecificationRequest),
      InterfaceType: Schema_optionalKey(InterfaceTypeEnum),
      Ipv4Prefixes: Schema_optionalKey(
        Schema_Array(Ipv4PrefixSpecificationRequest),
      ),
      Ipv4PrefixCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Ipv6AddressCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Ipv6Addresses: Schema_optionalKey(Schema_Array(InstanceIpv6Address)),
      Ipv6Prefixes: Schema_optionalKey(
        Schema_Array(Ipv6PrefixSpecificationRequest),
      ),
      Ipv6PrefixCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      NetworkCardIndex: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      NetworkInterfaceId: Schema_optionalKey(NetworkInterfaceId),
      PrimaryIpv6: Schema_optionalKey(Schema_Boolean),
      PrivateIpAddress: Schema_optionalKey(Ipv4Address),
      PrivateIpAddresses: Schema_optionalKey(
        Schema_Array(PrivateIpAddressSpecification),
      ),
      SecondaryPrivateIpAddressCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Groups: Schema_optionalKey(Schema_Array(SecurityGroupId)),
      SubnetId: Schema_optionalKey(SubnetId),
    }).annotate({ identifier: "InstanceNetworkInterfaceSpecification" }),
  );

export type InstanceNetworkInterfaceSpecification =
  typeof InstanceNetworkInterfaceSpecification.Type;

export const CreateVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZone: String64,
    ClientToken: Schema_optionalKey(ClientToken),
    Encrypted: Schema_optionalKey(Schema_Boolean),
    Iops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    SizeInGB: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(16384).annotate({
          expected: "a value less than or equal to 16384",
        }),
      ),
    ),
    SnapshotId: Schema_optionalKey(SnapshotId),
    TagSpecifications: Schema_optionalKey(
      Schema_Array(TagSpecification).check(Schema_isMaxLength(30)),
    ),
    Throughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    VolumeType: Schema_optionalKey(VolumeTypeEnum),
  }),
);

export type CreateVolumeRequest = typeof CreateVolumeRequest.Type;

export const ListInstanceTypesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceTypes: Schema_Array(InstanceTypeInfo),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListInstanceTypesResponse = typeof ListInstanceTypesResponse.Type;

export const ManagedInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlockDeviceMappings: Schema_optionalKey(
      Schema_Array(BlockDeviceMappingRequest),
    ),
    CapacityReservationSpecification: Schema_optionalKey(
      CapacityReservationSpecification,
    ),
    CpuOptions: Schema_optionalKey(CpuOptionsRequest),
    CreditSpecification: Schema_optionalKey(CreditSpecificationRequest),
    DisableApiStop: Schema_optionalKey(Schema_Boolean),
    EbsOptimized: Schema_optionalKey(Schema_Boolean),
    EnablePrimaryIpv6: Schema_optionalKey(Schema_Boolean),
    EnclaveOptions: Schema_optionalKey(EnclaveOptionsRequest),
    HibernationOptions: Schema_optionalKey(HibernationOptionsRequest),
    IamInstanceProfile: Schema_optionalKey(IamInstanceProfileSpecification),
    ImageId: Schema_optionalKey(ImageId),
    InstanceMarketOptions: Schema_optionalKey(InstanceMarketOptionsRequest),
    InstanceType: Schema_optionalKey(InstanceType),
    Ipv6Addresses: Schema_optionalKey(Schema_Array(InstanceIpv6Address)),
    Ipv6AddressCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    KernelId: Schema_optionalKey(String128),
    KeyName: Schema_optionalKey(String64),
    LicenseSpecifications: Schema_optionalKey(
      Schema_Array(LicenseConfigurationRequest),
    ),
    MaintenanceOptions: Schema_optionalKey(InstanceMaintenanceOptionsRequest),
    MetadataOptions: Schema_optionalKey(InstanceMetadataOptionsRequest),
    Monitoring: Schema_optionalKey(RunInstancesMonitoringEnabled),
    NetworkInterfaces: Schema_optionalKey(
      Schema_Array(InstanceNetworkInterfaceSpecification),
    ),
    NetworkPerformanceOptions: Schema_optionalKey(
      InstanceNetworkPerformanceOptionsRequest,
    ),
    Placement: Schema_optionalKey(Placement),
    PrivateDnsNameOptions: Schema_optionalKey(PrivateDnsNameOptionsRequest),
    PrivateIpAddress: Schema_optionalKey(Ipv4Address),
    RamdiskId: Schema_optionalKey(String128),
    SecurityGroupIds: Schema_optionalKey(Schema_Array(SecurityGroupId)),
    SecurityGroups: Schema_optionalKey(Schema_Array(SecurityGroupName)),
    SubnetId: Schema_optionalKey(SubnetId),
    TagSpecifications: Schema_optionalKey(
      Schema_Array(TagSpecification).check(Schema_isMaxLength(30)),
    ),
    UserData: Schema_optionalKey(UserData),
  }).annotate({ identifier: "ManagedInstanceRequest" }),
);

export type ManagedInstanceRequest = typeof ManagedInstanceRequest.Type;

export const CreateWorkspaceInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(ClientToken),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      ManagedInstance: ManagedInstanceRequest,
      BillingConfiguration: Schema_optionalKey(BillingConfiguration),
    }),
);

export type CreateWorkspaceInstanceRequest =
  typeof CreateWorkspaceInstanceRequest.Type;
