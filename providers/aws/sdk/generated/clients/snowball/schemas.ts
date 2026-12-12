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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Never as Schema_Never,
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
      "^CID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(M|J)ID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^ADID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws.*:kms:.*:[0-9]{12}:key\\/", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws.*:iam::[0-9]{12}:role\\/", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^LTPID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws.*:sns:.*:[0-9]{12}:", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\s*(?:\\+?(\\d{1,3}))?[-. (]*(\\d{3})[-. )]*(\\d{3})[-. ]*(\\d{4})(?: *x(\\d+))?\\s*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?=.{3,100}$).+@.+[.].+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^DPID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws.*:*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(ami-[0-9a-f]{8})|(ami-[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\d{2}[A-Z]{5}\\d{4}[A-Z]{1}[A-Z\\d]{1}[Z]{1}[A-Z\\d]{1}$",
      "u",
    ),
  ),
);

export const GetSnowballUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetSnowballUsageRequest = typeof GetSnowballUsageRequest.Type;

export const GetSnowballUsageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnowballLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SnowballsInUse: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type GetSnowballUsageResult = typeof GetSnowballUsageResult.Type;

export const ClusterId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(39),
    Schema_isMaxCodePoints(39),
    schemaPattern.annotate({ identifier: "ClusterId" }),
  ),
);

export type ClusterId = typeof ClusterId.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof String1.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(39),
    Schema_isMaxCodePoints(39),
    schemaPattern_3.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IMPORT"),
    Schema_Literal("EXPORT"),
    Schema_Literal("LOCAL_USE"),
  ]).annotate({ identifier: "JobType" }),
);

export type JobType = typeof JobType.Type;

export const AddressId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(40),
    Schema_isMaxCodePoints(40),
    schemaPattern_4.annotate({ identifier: "AddressId" }),
  ),
);

export type AddressId = typeof AddressId.Type;

export const KmsKeyARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "KmsKeyARN" }),
  ),
);

export type KmsKeyARN = typeof KmsKeyARN.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_6.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const SnowballType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STANDARD"),
    Schema_Literal("EDGE"),
    Schema_Literal("EDGE_C"),
    Schema_Literal("EDGE_CG"),
    Schema_Literal("EDGE_S"),
    Schema_Literal("SNC1_HDD"),
    Schema_Literal("SNC1_SSD"),
    Schema_Literal("V3_5C"),
    Schema_Literal("V3_5S"),
    Schema_Literal("RACK_5U_C"),
  ]).annotate({ identifier: "SnowballType" }),
);

export type SnowballType = typeof SnowballType.Type;

export const ShippingOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SECOND_DAY"),
    Schema_Literal("NEXT_DAY"),
    Schema_Literal("EXPRESS"),
    Schema_Literal("STANDARD"),
  ]).annotate({ identifier: "ShippingOption" }),
);

export type ShippingOption = typeof ShippingOption.Type;

export const RemoteManagement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INSTALLED_ONLY"),
    Schema_Literal("INSTALLED_AUTOSTART"),
    Schema_Literal("NOT_INSTALLED"),
  ]).annotate({ identifier: "RemoteManagement" }),
);

export type RemoteManagement = typeof RemoteManagement.Type;

export const LongTermPricingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(41),
    Schema_isMaxCodePoints(41),
    schemaPattern_7.annotate({ identifier: "LongTermPricingId" }),
  ),
);

export type LongTermPricingId = typeof LongTermPricingId.Type;

export const SnowballCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("T50"),
    Schema_Literal("T80"),
    Schema_Literal("T100"),
    Schema_Literal("T42"),
    Schema_Literal("T98"),
    Schema_Literal("T8"),
    Schema_Literal("T14"),
    Schema_Literal("T32"),
    Schema_Literal("NoPreference"),
    Schema_Literal("T240"),
    Schema_Literal("T13"),
  ]).annotate({ identifier: "SnowballCapacity" }),
);

export type SnowballCapacity = typeof SnowballCapacity.Type;

export const ImpactLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IL2"),
    Schema_Literal("IL4"),
    Schema_Literal("IL5"),
    Schema_Literal("IL6"),
    Schema_Literal("IL99"),
  ]).annotate({ identifier: "ImpactLevel" }),
);

export type ImpactLevel = typeof ImpactLevel.Type;

export const LongTermPricingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OneYear"),
    Schema_Literal("ThreeYear"),
    Schema_Literal("OneMonth"),
  ]).annotate({ identifier: "LongTermPricingType" }),
);

export type LongTermPricingType = typeof LongTermPricingType.Type;

export const ShippingLabelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InProgress"),
    Schema_Literal("TimedOut"),
    Schema_Literal("Succeeded"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "ShippingLabelStatus" }),
);

export type ShippingLabelStatus = typeof ShippingLabelStatus.Type;

export const ServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("KUBERNETES"),
    Schema_Literal("EKS_ANYWHERE"),
  ]).annotate({ identifier: "ServiceName" }),
);

export type ServiceName = typeof ServiceName.Type;

export const ShipmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RECEIVED"),
    Schema_Literal("RETURNED"),
  ]).annotate({ identifier: "ShipmentState" }),
);

export type ShipmentState = typeof ShipmentState.Type;

export const AddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUST_PICKUP"),
    Schema_Literal("AWS_SHIP"),
  ]).annotate({ identifier: "AddressType" }),
);

export type AddressType = typeof AddressType.Type;

export const SnsTopicARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "SnsTopicARN" }),
  ),
);

export type SnsTopicARN = typeof SnsTopicARN.Type;

export const JobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("New"),
    Schema_Literal("PreparingAppliance"),
    Schema_Literal("PreparingShipment"),
    Schema_Literal("InTransitToCustomer"),
    Schema_Literal("WithCustomer"),
    Schema_Literal("InTransitToAWS"),
    Schema_Literal("WithAWSSortingFacility"),
    Schema_Literal("WithAWS"),
    Schema_Literal("InProgress"),
    Schema_Literal("Complete"),
    Schema_Literal("Cancelled"),
    Schema_Literal("Listing"),
    Schema_Literal("Pending"),
  ]).annotate({ identifier: "JobState" }),
);

export type JobState = typeof JobState.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(7),
    Schema_isMaxCodePoints(30),
    schemaPattern_9.annotate({ identifier: "PhoneNumber" }),
  ),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(320),
    schemaPattern_10.annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Email.Type;

export const DevicePickupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(40),
    Schema_isMaxCodePoints(40),
    schemaPattern_11.annotate({ identifier: "DevicePickupId" }),
  ),
);

export type DevicePickupId = typeof DevicePickupId.Type;

export const ClusterState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AwaitingQuorum"),
    Schema_Literal("Pending"),
    Schema_Literal("InUse"),
    Schema_Literal("Complete"),
    Schema_Literal("Cancelled"),
  ]).annotate({ identifier: "ClusterState" }),
);

export type ClusterState = typeof ClusterState.Type;

export const DataTransfer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BytesTransferred: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ObjectsTransferred: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TotalBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TotalObjects: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "DataTransfer" }),
);

export type DataTransfer = typeof DataTransfer.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_12.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const AmiId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(21),
    schemaPattern_13.annotate({ identifier: "AmiId" }),
  ),
);

export type AmiId = typeof AmiId.Type;

export const StorageUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("TB").annotate({ identifier: "StorageUnit" }),
);

export type StorageUnit = typeof StorageUnit.Type;

export const GSTIN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(15),
    Schema_isMaxCodePoints(15),
    schemaPattern_14.annotate({ identifier: "GSTIN" }),
  ),
);

export type GSTIN = typeof GSTIN.Type;

export const WirelessConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsWifiEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "WirelessConnection" }),
);

export type WirelessConnection = typeof WirelessConnection.Type;

export const DeviceServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NFS_ON_DEVICE_SERVICE"),
    Schema_Literal("S3_ON_DEVICE_SERVICE"),
  ]).annotate({ identifier: "DeviceServiceName" }),
);

export type DeviceServiceName = typeof DeviceServiceName.Type;

export const TransferOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IMPORT"),
    Schema_Literal("EXPORT"),
    Schema_Literal("LOCAL_USE"),
  ]).annotate({ identifier: "TransferOption" }),
);

export type TransferOption = typeof TransferOption.Type;

export const CancelClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
  }),
);

export type CancelClusterRequest = typeof CancelClusterRequest.Type;

export const DescribeClusterRequest = CancelClusterRequest;

export type DescribeClusterRequest = typeof DescribeClusterRequest.Type;

export const InvalidJobStateException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(String1),
  }),
);

export type InvalidJobStateException = typeof InvalidJobStateException.Type;

export const InvalidResourceException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(String1),
    ResourceType: Schema_optionalKey(String1),
  }),
);

export type InvalidResourceException = typeof InvalidResourceException.Type;

export const KMSRequestFailedException = InvalidJobStateException;

export type KMSRequestFailedException = typeof KMSRequestFailedException.Type;

export const CreateAddressResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddressId: Schema_optionalKey(String1),
  }),
);

export type CreateAddressResult = typeof CreateAddressResult.Type;

export const InvalidAddressException = InvalidJobStateException;

export type InvalidAddressException = typeof InvalidAddressException.Type;

export const UnsupportedAddressException = InvalidJobStateException;

export type UnsupportedAddressException =
  typeof UnsupportedAddressException.Type;

export const Ec2RequestFailedException = InvalidJobStateException;

export type Ec2RequestFailedException = typeof Ec2RequestFailedException.Type;

export const InvalidInputCombinationException = InvalidJobStateException;

export type InvalidInputCombinationException =
  typeof InvalidInputCombinationException.Type;

export const ClusterLimitExceededException = InvalidJobStateException;

export type ClusterLimitExceededException =
  typeof ClusterLimitExceededException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConflictResource: Schema_optionalKey(String1),
    Message: Schema_optionalKey(String1),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ReturnShippingLabelAlreadyExistsException =
  InvalidJobStateException;

export type ReturnShippingLabelAlreadyExistsException =
  typeof ReturnShippingLabelAlreadyExistsException.Type;

export const DescribeAddressesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeAddressesRequest = typeof DescribeAddressesRequest.Type;

export const InvalidNextTokenException = InvalidJobStateException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const GetJobManifestResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ManifestURI: Schema_optionalKey(String1),
  }),
);

export type GetJobManifestResult = typeof GetJobManifestResult.Type;

export const GetJobUnlockCodeResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UnlockCode: Schema_optionalKey(String1),
  }),
);

export type GetJobUnlockCodeResult = typeof GetJobUnlockCodeResult.Type;

export const GetSoftwareUpdatesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdatesURI: Schema_optionalKey(String1),
  }),
);

export type GetSoftwareUpdatesResult = typeof GetSoftwareUpdatesResult.Type;

export const ListClusterJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListClusterJobsRequest = typeof ListClusterJobsRequest.Type;

export const ListClustersRequest = DescribeAddressesRequest;

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListCompatibleImagesRequest = DescribeAddressesRequest;

export type ListCompatibleImagesRequest =
  typeof ListCompatibleImagesRequest.Type;

export const ListJobsRequest = DescribeAddressesRequest;

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListLongTermPricingRequest = DescribeAddressesRequest;

export type ListLongTermPricingRequest = typeof ListLongTermPricingRequest.Type;

export const ListPickupLocationsRequest = DescribeAddressesRequest;

export type ListPickupLocationsRequest = typeof ListPickupLocationsRequest.Type;

export const CompatibleImage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmiId: Schema_optionalKey(String1),
    Name: Schema_optionalKey(String1),
  }).annotate({ identifier: "CompatibleImage" }),
);

export type CompatibleImage = typeof CompatibleImage.Type;

export const ServiceVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Version: Schema_optionalKey(String1),
  }).annotate({ identifier: "ServiceVersion" }),
);

export type ServiceVersion = typeof ServiceVersion.Type;

export const EKSOnDeviceServiceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KubernetesVersion: Schema_optionalKey(String1),
      EKSAnywhereVersion: Schema_optionalKey(String1),
    }).annotate({ identifier: "EKSOnDeviceServiceConfiguration" }),
);

export type EKSOnDeviceServiceConfiguration =
  typeof EKSOnDeviceServiceConfiguration.Type;

export const JobLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobCompletionReportURI: Schema_optionalKey(String1),
    JobSuccessLogURI: Schema_optionalKey(String1),
    JobFailureLogURI: Schema_optionalKey(String1),
  }).annotate({ identifier: "JobLogs" }),
);

export type JobLogs = typeof JobLogs.Type;

export const KeyRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginMarker: Schema_optionalKey(String1),
    EndMarker: Schema_optionalKey(String1),
  }).annotate({ identifier: "KeyRange" }),
);

export type KeyRange = typeof KeyRange.Type;

export const Shipment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(String1),
    TrackingNumber: Schema_optionalKey(String1),
  }).annotate({ identifier: "Shipment" }),
);

export type Shipment = typeof Shipment.Type;

export const CancelJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: JobId,
  }),
);

export type CancelJobRequest = typeof CancelJobRequest.Type;

export const CreateJobResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(JobId),
  }),
);

export type CreateJobResult = typeof CreateJobResult.Type;

export const DescribeJobRequest = CancelJobRequest;

export type DescribeJobRequest = typeof DescribeJobRequest.Type;

export const DescribeReturnShippingLabelRequest = CancelJobRequest;

export type DescribeReturnShippingLabelRequest =
  typeof DescribeReturnShippingLabelRequest.Type;

export const GetJobManifestRequest = CancelJobRequest;

export type GetJobManifestRequest = typeof GetJobManifestRequest.Type;

export const GetJobUnlockCodeRequest = CancelJobRequest;

export type GetJobUnlockCodeRequest = typeof GetJobUnlockCodeRequest.Type;

export const GetSoftwareUpdatesRequest = CancelJobRequest;

export type GetSoftwareUpdatesRequest = typeof GetSoftwareUpdatesRequest.Type;

export const DescribeAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddressId: AddressId,
  }),
);

export type DescribeAddressRequest = typeof DescribeAddressRequest.Type;

export const CreateReturnShippingLabelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: JobId,
      ShippingOption: Schema_optionalKey(ShippingOption),
    }),
  );

export type CreateReturnShippingLabelRequest =
  typeof CreateReturnShippingLabelRequest.Type;

export const CreateLongTermPricingResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LongTermPricingId: Schema_optionalKey(LongTermPricingId),
    }),
);

export type CreateLongTermPricingResult =
  typeof CreateLongTermPricingResult.Type;

export const UpdateLongTermPricingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LongTermPricingId: LongTermPricingId,
      ReplacementJob: Schema_optionalKey(JobId),
      IsLongTermPricingAutoRenew: Schema_optionalKey(Schema_Boolean),
    }),
);

export type UpdateLongTermPricingRequest =
  typeof UpdateLongTermPricingRequest.Type;

export const CreateLongTermPricingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LongTermPricingType: LongTermPricingType,
      IsLongTermPricingAutoRenew: Schema_optionalKey(Schema_Boolean),
      SnowballType: SnowballType,
    }),
);

export type CreateLongTermPricingRequest =
  typeof CreateLongTermPricingRequest.Type;

export const LongTermPricingListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LongTermPricingId: Schema_optionalKey(LongTermPricingId),
    LongTermPricingEndDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LongTermPricingStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LongTermPricingType: Schema_optionalKey(LongTermPricingType),
    CurrentActiveJob: Schema_optionalKey(JobId),
    ReplacementJob: Schema_optionalKey(JobId),
    IsLongTermPricingAutoRenew: Schema_optionalKey(Schema_Boolean),
    LongTermPricingStatus: Schema_optionalKey(String1),
    SnowballType: Schema_optionalKey(SnowballType),
    JobIds: Schema_optionalKey(Schema_Array(JobId)),
  }).annotate({ identifier: "LongTermPricingListEntry" }),
);

export type LongTermPricingListEntry = typeof LongTermPricingListEntry.Type;

export const CreateReturnShippingLabelResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(ShippingLabelStatus),
    }),
);

export type CreateReturnShippingLabelResult =
  typeof CreateReturnShippingLabelResult.Type;

export const DescribeReturnShippingLabelResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(ShippingLabelStatus),
      ExpirationDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ReturnShippingLabelURI: Schema_optionalKey(String1),
    }),
  );

export type DescribeReturnShippingLabelResult =
  typeof DescribeReturnShippingLabelResult.Type;

export const UpdateJobShipmentStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: JobId,
      ShipmentState: ShipmentState,
    }),
);

export type UpdateJobShipmentStateRequest =
  typeof UpdateJobShipmentStateRequest.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddressId: Schema_optionalKey(AddressId),
    Name: Schema_optionalKey(String1),
    Company: Schema_optionalKey(String1),
    Street1: Schema_optionalKey(String1),
    Street2: Schema_optionalKey(String1),
    Street3: Schema_optionalKey(String1),
    City: Schema_optionalKey(String1),
    StateOrProvince: Schema_optionalKey(String1),
    PrefectureOrDistrict: Schema_optionalKey(String1),
    Landmark: Schema_optionalKey(String1),
    Country: Schema_optionalKey(String1),
    PostalCode: Schema_optionalKey(String1),
    PhoneNumber: Schema_optionalKey(String1),
    IsRestricted: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Type: Schema_optionalKey(AddressType),
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const Notification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnsTopicARN: Schema_optionalKey(SnsTopicARN),
    JobStatesToNotify: Schema_optionalKey(Schema_Array(JobState)),
    NotifyAll: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    DevicePickupSnsTopicARN: Schema_optionalKey(SnsTopicARN),
  }).annotate({ identifier: "Notification" }),
);

export type Notification = typeof Notification.Type;

export const JobListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(String1),
    JobState: Schema_optionalKey(JobState),
    IsMaster: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    JobType: Schema_optionalKey(JobType),
    SnowballType: Schema_optionalKey(SnowballType),
    CreationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(String1),
  }).annotate({ identifier: "JobListEntry" }),
);

export type JobListEntry = typeof JobListEntry.Type;

export const PickupDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(String1),
    PhoneNumber: Schema_optionalKey(PhoneNumber),
    Email: Schema_optionalKey(Email),
    IdentificationNumber: Schema_optionalKey(String1),
    IdentificationExpirationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IdentificationIssuingOrg: Schema_optionalKey(String1),
    DevicePickupId: Schema_optionalKey(DevicePickupId),
  }).annotate({ identifier: "PickupDetails" }),
);

export type PickupDetails = typeof PickupDetails.Type;

export const ClusterListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: Schema_optionalKey(String1),
    ClusterState: Schema_optionalKey(ClusterState),
    CreationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(String1),
  }).annotate({ identifier: "ClusterListEntry" }),
);

export type ClusterListEntry = typeof ClusterListEntry.Type;

export const EventTriggerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventResourceARN: Schema_optionalKey(ResourceARN),
  }).annotate({ identifier: "EventTriggerDefinition" }),
);

export type EventTriggerDefinition = typeof EventTriggerDefinition.Type;

export const Ec2AmiResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmiId: AmiId,
    SnowballAmiId: Schema_optionalKey(String1),
  }).annotate({ identifier: "Ec2AmiResource" }),
);

export type Ec2AmiResource = typeof Ec2AmiResource.Type;

export const NFSOnDeviceServiceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StorageLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StorageUnit: Schema_optionalKey(StorageUnit),
    }).annotate({ identifier: "NFSOnDeviceServiceConfiguration" }),
);

export type NFSOnDeviceServiceConfiguration =
  typeof NFSOnDeviceServiceConfiguration.Type;

export const TGWOnDeviceServiceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StorageLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StorageUnit: Schema_optionalKey(StorageUnit),
    }).annotate({ identifier: "TGWOnDeviceServiceConfiguration" }),
);

export type TGWOnDeviceServiceConfiguration =
  typeof TGWOnDeviceServiceConfiguration.Type;

export const S3OnDeviceServiceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StorageLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StorageUnit: Schema_optionalKey(StorageUnit),
      ServiceSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema_isLessThanOrEqualTo(16).annotate({
            expected: "a value less than or equal to 16",
          }),
        ),
      ),
      FaultTolerance: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
    }).annotate({ identifier: "S3OnDeviceServiceConfiguration" }),
);

export type S3OnDeviceServiceConfiguration =
  typeof S3OnDeviceServiceConfiguration.Type;

export const INDTaxDocuments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GSTIN: Schema_optionalKey(GSTIN),
  }).annotate({ identifier: "INDTaxDocuments" }),
);

export type INDTaxDocuments = typeof INDTaxDocuments.Type;

export const SnowconeDeviceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WirelessConnection: Schema_optionalKey(WirelessConnection),
    }).annotate({ identifier: "SnowconeDeviceConfiguration" }),
);

export type SnowconeDeviceConfiguration =
  typeof SnowconeDeviceConfiguration.Type;

export const TargetOnDeviceService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: Schema_optionalKey(DeviceServiceName),
    TransferOption: Schema_optionalKey(TransferOption),
  }).annotate({ identifier: "TargetOnDeviceService" }),
);

export type TargetOnDeviceService = typeof TargetOnDeviceService.Type;

export const ListCompatibleImagesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CompatibleImages: Schema_optionalKey(Schema_Array(CompatibleImage)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListCompatibleImagesResult = typeof ListCompatibleImagesResult.Type;

export const DependentService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: Schema_optionalKey(ServiceName),
    ServiceVersion: Schema_optionalKey(ServiceVersion),
  }).annotate({ identifier: "DependentService" }),
);

export type DependentService = typeof DependentService.Type;

export const ShippingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShippingOption: Schema_optionalKey(ShippingOption),
    InboundShipment: Schema_optionalKey(Shipment),
    OutboundShipment: Schema_optionalKey(Shipment),
  }).annotate({ identifier: "ShippingDetails" }),
);

export type ShippingDetails = typeof ShippingDetails.Type;

export const ListLongTermPricingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LongTermPricingEntries: Schema_optionalKey(
      Schema_Array(LongTermPricingListEntry),
    ),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListLongTermPricingResult = typeof ListLongTermPricingResult.Type;

export const CreateAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Address,
  }),
);

export type CreateAddressRequest = typeof CreateAddressRequest.Type;

export const DescribeAddressResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(Address),
  }),
);

export type DescribeAddressResult = typeof DescribeAddressResult.Type;

export const DescribeAddressesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Addresses: Schema_optionalKey(Schema_Array(Address)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeAddressesResult = typeof DescribeAddressesResult.Type;

export const ListPickupLocationsResult = DescribeAddressesResult;

export type ListPickupLocationsResult = typeof ListPickupLocationsResult.Type;

export const CreateClusterResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: Schema_optionalKey(ClusterId),
    JobListEntries: Schema_optionalKey(Schema_Array(JobListEntry)),
  }),
);

export type CreateClusterResult = typeof CreateClusterResult.Type;

export const ListClusterJobsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobListEntries: Schema_optionalKey(Schema_Array(JobListEntry)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListClusterJobsResult = typeof ListClusterJobsResult.Type;

export const ListJobsResult = ListClusterJobsResult;

export type ListJobsResult = typeof ListJobsResult.Type;

export const ListClustersResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterListEntries: Schema_optionalKey(Schema_Array(ClusterListEntry)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListClustersResult = typeof ListClustersResult.Type;

export const LambdaResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LambdaArn: Schema_optionalKey(ResourceARN),
    EventTriggers: Schema_optionalKey(Schema_Array(EventTriggerDefinition)),
  }).annotate({ identifier: "LambdaResource" }),
);

export type LambdaResource = typeof LambdaResource.Type;

export const OnDeviceServiceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NFSOnDeviceService: Schema_optionalKey(NFSOnDeviceServiceConfiguration),
      TGWOnDeviceService: Schema_optionalKey(TGWOnDeviceServiceConfiguration),
      EKSOnDeviceService: Schema_optionalKey(EKSOnDeviceServiceConfiguration),
      S3OnDeviceService: Schema_optionalKey(S3OnDeviceServiceConfiguration),
    }).annotate({ identifier: "OnDeviceServiceConfiguration" }),
);

export type OnDeviceServiceConfiguration =
  typeof OnDeviceServiceConfiguration.Type;

export const TaxDocuments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IND: Schema_optionalKey(INDTaxDocuments),
  }).annotate({ identifier: "TaxDocuments" }),
);

export type TaxDocuments = typeof TaxDocuments.Type;

export const DeviceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnowconeDeviceConfiguration: Schema_optionalKey(
      SnowconeDeviceConfiguration,
    ),
  }).annotate({ identifier: "DeviceConfiguration" }),
);

export type DeviceConfiguration = typeof DeviceConfiguration.Type;

export const S3Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketArn: Schema_optionalKey(ResourceARN),
    KeyRange: Schema_optionalKey(KeyRange),
    TargetOnDeviceServices: Schema_optionalKey(
      Schema_Array(TargetOnDeviceService),
    ),
  }).annotate({ identifier: "S3Resource" }),
);

export type S3Resource = typeof S3Resource.Type;

export const ListServiceVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: ServiceName,
    DependentServices: Schema_optionalKey(Schema_Array(DependentService)),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListServiceVersionsRequest = typeof ListServiceVersionsRequest.Type;

export const ListServiceVersionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceVersions: Schema_Array(ServiceVersion),
    ServiceName: ServiceName,
    DependentServices: Schema_optionalKey(Schema_Array(DependentService)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListServiceVersionsResult = typeof ListServiceVersionsResult.Type;

export const JobResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Resources: Schema_optionalKey(Schema_Array(S3Resource)),
    LambdaResources: Schema_optionalKey(Schema_Array(LambdaResource)),
    Ec2AmiResources: Schema_optionalKey(Schema_Array(Ec2AmiResource)),
  }).annotate({ identifier: "JobResource" }),
);

export type JobResource = typeof JobResource.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobType: JobType,
    Resources: Schema_optionalKey(JobResource),
    OnDeviceServiceConfiguration: Schema_optionalKey(
      OnDeviceServiceConfiguration,
    ),
    Description: Schema_optionalKey(String1),
    AddressId: AddressId,
    KmsKeyARN: Schema_optionalKey(KmsKeyARN),
    RoleARN: Schema_optionalKey(RoleARN),
    SnowballType: SnowballType,
    ShippingOption: ShippingOption,
    Notification: Schema_optionalKey(Notification),
    ForwardingAddressId: Schema_optionalKey(AddressId),
    TaxDocuments: Schema_optionalKey(TaxDocuments),
    RemoteManagement: Schema_optionalKey(RemoteManagement),
    InitialClusterSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(16).annotate({
          expected: "a value less than or equal to 16",
        }),
      ),
    ),
    ForceCreateJobs: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    LongTermPricingIds: Schema_optionalKey(Schema_Array(LongTermPricingId)),
    SnowballCapacityPreference: Schema_optionalKey(SnowballCapacity),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobType: Schema_optionalKey(JobType),
    Resources: Schema_optionalKey(JobResource),
    OnDeviceServiceConfiguration: Schema_optionalKey(
      OnDeviceServiceConfiguration,
    ),
    Description: Schema_optionalKey(String1),
    AddressId: Schema_optionalKey(AddressId),
    KmsKeyARN: Schema_optionalKey(KmsKeyARN),
    RoleARN: Schema_optionalKey(RoleARN),
    SnowballCapacityPreference: Schema_optionalKey(SnowballCapacity),
    ShippingOption: Schema_optionalKey(ShippingOption),
    Notification: Schema_optionalKey(Notification),
    ClusterId: Schema_optionalKey(ClusterId),
    SnowballType: Schema_optionalKey(SnowballType),
    ForwardingAddressId: Schema_optionalKey(AddressId),
    TaxDocuments: Schema_optionalKey(TaxDocuments),
    DeviceConfiguration: Schema_optionalKey(DeviceConfiguration),
    RemoteManagement: Schema_optionalKey(RemoteManagement),
    LongTermPricingId: Schema_optionalKey(LongTermPricingId),
    ImpactLevel: Schema_optionalKey(ImpactLevel),
    PickupDetails: Schema_optionalKey(PickupDetails),
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: ClusterId,
    RoleARN: Schema_optionalKey(RoleARN),
    Description: Schema_optionalKey(String1),
    Resources: Schema_optionalKey(JobResource),
    OnDeviceServiceConfiguration: Schema_optionalKey(
      OnDeviceServiceConfiguration,
    ),
    AddressId: Schema_optionalKey(AddressId),
    ShippingOption: Schema_optionalKey(ShippingOption),
    Notification: Schema_optionalKey(Notification),
    ForwardingAddressId: Schema_optionalKey(AddressId),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const UpdateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: JobId,
    RoleARN: Schema_optionalKey(RoleARN),
    Notification: Schema_optionalKey(Notification),
    Resources: Schema_optionalKey(JobResource),
    OnDeviceServiceConfiguration: Schema_optionalKey(
      OnDeviceServiceConfiguration,
    ),
    AddressId: Schema_optionalKey(AddressId),
    ShippingOption: Schema_optionalKey(ShippingOption),
    Description: Schema_optionalKey(String1),
    SnowballCapacityPreference: Schema_optionalKey(SnowballCapacity),
    ForwardingAddressId: Schema_optionalKey(AddressId),
    PickupDetails: Schema_optionalKey(PickupDetails),
  }),
);

export type UpdateJobRequest = typeof UpdateJobRequest.Type;

export const ClusterMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterId: Schema_optionalKey(String1),
    Description: Schema_optionalKey(String1),
    KmsKeyARN: Schema_optionalKey(KmsKeyARN),
    RoleARN: Schema_optionalKey(RoleARN),
    ClusterState: Schema_optionalKey(ClusterState),
    JobType: Schema_optionalKey(JobType),
    SnowballType: Schema_optionalKey(SnowballType),
    CreationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Resources: Schema_optionalKey(JobResource),
    AddressId: Schema_optionalKey(AddressId),
    ShippingOption: Schema_optionalKey(ShippingOption),
    Notification: Schema_optionalKey(Notification),
    ForwardingAddressId: Schema_optionalKey(AddressId),
    TaxDocuments: Schema_optionalKey(TaxDocuments),
    OnDeviceServiceConfiguration: Schema_optionalKey(
      OnDeviceServiceConfiguration,
    ),
  }).annotate({ identifier: "ClusterMetadata" }),
);

export type ClusterMetadata = typeof ClusterMetadata.Type;

export const JobMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(String1),
    JobState: Schema_optionalKey(JobState),
    JobType: Schema_optionalKey(JobType),
    SnowballType: Schema_optionalKey(SnowballType),
    CreationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Resources: Schema_optionalKey(JobResource),
    Description: Schema_optionalKey(String1),
    KmsKeyARN: Schema_optionalKey(KmsKeyARN),
    RoleARN: Schema_optionalKey(RoleARN),
    AddressId: Schema_optionalKey(AddressId),
    ShippingDetails: Schema_optionalKey(ShippingDetails),
    SnowballCapacityPreference: Schema_optionalKey(SnowballCapacity),
    Notification: Schema_optionalKey(Notification),
    DataTransferProgress: Schema_optionalKey(DataTransfer),
    JobLogInfo: Schema_optionalKey(JobLogs),
    ClusterId: Schema_optionalKey(String1),
    ForwardingAddressId: Schema_optionalKey(AddressId),
    TaxDocuments: Schema_optionalKey(TaxDocuments),
    DeviceConfiguration: Schema_optionalKey(DeviceConfiguration),
    RemoteManagement: Schema_optionalKey(RemoteManagement),
    LongTermPricingId: Schema_optionalKey(LongTermPricingId),
    OnDeviceServiceConfiguration: Schema_optionalKey(
      OnDeviceServiceConfiguration,
    ),
    ImpactLevel: Schema_optionalKey(ImpactLevel),
    PickupDetails: Schema_optionalKey(PickupDetails),
    SnowballId: Schema_optionalKey(String1),
  }).annotate({ identifier: "JobMetadata" }),
);

export type JobMetadata = typeof JobMetadata.Type;

export const DescribeClusterResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterMetadata: Schema_optionalKey(ClusterMetadata),
  }),
);

export type DescribeClusterResult = typeof DescribeClusterResult.Type;

export const DescribeJobResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobMetadata: Schema_optionalKey(JobMetadata),
    SubJobMetadata: Schema_optionalKey(Schema_Array(JobMetadata)),
  }),
);

export type DescribeJobResult = typeof DescribeJobResult.Type;
