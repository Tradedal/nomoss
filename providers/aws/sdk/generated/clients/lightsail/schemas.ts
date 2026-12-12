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
  isPropertyNames as Schema_isPropertyNames,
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
  Schema_isPattern(new globalThis.RegExp("^\\w[\\w\\-]*\\w$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][a-z0-9-]{1,52}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\w!#$%&.'*+\\/=?^_\\x60{|}~\\-]{1,64}@[a-zA-Z0-9\\-]{1,63}(\\.[a-zA-Z0-9\\-]{1,63}){0,8}(\\.[a-zA-Z]{2,63})$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\-]{1,63}(\\.[a-zA-Z0-9\\-]{1,63}){0,8}(\\.[a-zA-Z]{2,63})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[^:]*):([a-zA-Z0-9-]+):([a-z0-9-]+):([0-9]+):([a-zA-Z]+)\\/([a-zA-Z0-9-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9]{20}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9]{1,3}\\.){3}[0-9]{1,3}$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([A-F0-9]{1,4}:){7}[A-F0-9]{1,4}$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w/!.*')(-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(DELETE|GET|HEAD|POST|PUT)$", "u")),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(Schema_String),
    docs: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
    tip: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const OperationFailureException = InvalidInputException;

export type OperationFailureException = typeof OperationFailureException.Type;

export const UnauthenticatedException = InvalidInputException;

export type UnauthenticatedException = typeof UnauthenticatedException.Type;

export const AccessDeniedException = InvalidInputException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const NotFoundException = InvalidInputException;

export type NotFoundException = typeof NotFoundException.Type;

export const AccountSetupInProgressException = InvalidInputException;

export type AccountSetupInProgressException =
  typeof AccountSetupInProgressException.Type;

export const RegionSetupInProgressException = InvalidInputException;

export type RegionSetupInProgressException =
  typeof RegionSetupInProgressException.Type;

export const ServiceException = InvalidInputException;

export type ServiceException = typeof ServiceException.Type;

export const CreateContainerServiceRegistryLoginRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type CreateContainerServiceRegistryLoginRequest =
  typeof CreateContainerServiceRegistryLoginRequest.Type;

export const DeleteCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateName: Schema_String,
  }),
);

export type DeleteCertificateRequest = typeof DeleteCertificateRequest.Type;

export const DeleteDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_String,
  }),
);

export type DeleteDomainRequest = typeof DeleteDomainRequest.Type;

export const DownloadDefaultKeyPairRequest =
  CreateContainerServiceRegistryLoginRequest;

export type DownloadDefaultKeyPairRequest =
  typeof DownloadDefaultKeyPairRequest.Type;

export const DownloadDefaultKeyPairResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      publicKeyBase64: Schema_optionalKey(Schema_String),
      privateKeyBase64: Schema_optionalKey(Schema_String),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DownloadDefaultKeyPairResult =
  typeof DownloadDefaultKeyPairResult.Type;

export const GetActiveNamesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetActiveNamesRequest = typeof GetActiveNamesRequest.Type;

export const GetActiveNamesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeNames: Schema_optionalKey(Schema_Array(Schema_String)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetActiveNamesResult = typeof GetActiveNamesResult.Type;

export const GetBucketBundlesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    includeInactive: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetBucketBundlesRequest = typeof GetBucketBundlesRequest.Type;

export const GetCloudFormationStackRecordsRequest = GetActiveNamesRequest;

export type GetCloudFormationStackRecordsRequest =
  typeof GetCloudFormationStackRecordsRequest.Type;

export const GetContainerAPIMetadataRequest =
  CreateContainerServiceRegistryLoginRequest;

export type GetContainerAPIMetadataRequest =
  typeof GetContainerAPIMetadataRequest.Type;

export const GetContainerServicePowersRequest =
  CreateContainerServiceRegistryLoginRequest;

export type GetContainerServicePowersRequest =
  typeof GetContainerServicePowersRequest.Type;

export const GetDiskSnapshotsRequest = GetActiveNamesRequest;

export type GetDiskSnapshotsRequest = typeof GetDiskSnapshotsRequest.Type;

export const GetDisksRequest = GetActiveNamesRequest;

export type GetDisksRequest = typeof GetDisksRequest.Type;

export const GetDistributionBundlesRequest =
  CreateContainerServiceRegistryLoginRequest;

export type GetDistributionBundlesRequest =
  typeof GetDistributionBundlesRequest.Type;

export const GetDistributionLatestCacheResetResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(Schema_String),
      createTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetDistributionLatestCacheResetResult =
  typeof GetDistributionLatestCacheResetResult.Type;

export const GetDomainRequest = DeleteDomainRequest;

export type GetDomainRequest = typeof GetDomainRequest.Type;

export const GetDomainsRequest = GetActiveNamesRequest;

export type GetDomainsRequest = typeof GetDomainsRequest.Type;

export const GetExportSnapshotRecordsRequest = GetActiveNamesRequest;

export type GetExportSnapshotRecordsRequest =
  typeof GetExportSnapshotRecordsRequest.Type;

export const GetInstanceSnapshotsRequest = GetActiveNamesRequest;

export type GetInstanceSnapshotsRequest =
  typeof GetInstanceSnapshotsRequest.Type;

export const GetInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pageToken: Schema_optionalKey(Schema_String),
    includeHealthStatus: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetInstancesRequest = typeof GetInstancesRequest.Type;

export const GetKeyPairsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pageToken: Schema_optionalKey(Schema_String),
    includeDefaultKeyPair: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetKeyPairsRequest = typeof GetKeyPairsRequest.Type;

export const GetLoadBalancerTlsPoliciesRequest = GetActiveNamesRequest;

export type GetLoadBalancerTlsPoliciesRequest =
  typeof GetLoadBalancerTlsPoliciesRequest.Type;

export const GetLoadBalancersRequest = GetActiveNamesRequest;

export type GetLoadBalancersRequest = typeof GetLoadBalancersRequest.Type;

export const GetOperationsRequest = GetActiveNamesRequest;

export type GetOperationsRequest = typeof GetOperationsRequest.Type;

export const GetProfileRequest = CreateContainerServiceRegistryLoginRequest;

export type GetProfileRequest = typeof GetProfileRequest.Type;

export const GetRegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    includeAvailabilityZones: Schema_optionalKey(Schema_Boolean),
    includeRelationalDatabaseAvailabilityZones:
      Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetRegionsRequest = typeof GetRegionsRequest.Type;

export const GetRelationalDatabaseBlueprintsRequest = GetActiveNamesRequest;

export type GetRelationalDatabaseBlueprintsRequest =
  typeof GetRelationalDatabaseBlueprintsRequest.Type;

export const GetRelationalDatabaseBundlesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pageToken: Schema_optionalKey(Schema_String),
      includeInactive: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type GetRelationalDatabaseBundlesRequest =
  typeof GetRelationalDatabaseBundlesRequest.Type;

export const GetRelationalDatabaseLogStreamsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logStreams: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type GetRelationalDatabaseLogStreamsResult =
  typeof GetRelationalDatabaseLogStreamsResult.Type;

export const GetRelationalDatabaseMasterUserPasswordResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      masterUserPassword: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetRelationalDatabaseMasterUserPasswordResult =
  typeof GetRelationalDatabaseMasterUserPasswordResult.Type;

export const GetRelationalDatabaseSnapshotsRequest = GetActiveNamesRequest;

export type GetRelationalDatabaseSnapshotsRequest =
  typeof GetRelationalDatabaseSnapshotsRequest.Type;

export const GetRelationalDatabasesRequest = GetActiveNamesRequest;

export type GetRelationalDatabasesRequest =
  typeof GetRelationalDatabasesRequest.Type;

export const GetStaticIpsRequest = GetActiveNamesRequest;

export type GetStaticIpsRequest = typeof GetStaticIpsRequest.Type;

export const IsVpcPeeredRequest = CreateContainerServiceRegistryLoginRequest;

export type IsVpcPeeredRequest = typeof IsVpcPeeredRequest.Type;

export const IsVpcPeeredResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isPeered: Schema_optionalKey(Schema_Boolean),
  }),
);

export type IsVpcPeeredResult = typeof IsVpcPeeredResult.Type;

export const PeerVpcRequest = CreateContainerServiceRegistryLoginRequest;

export type PeerVpcRequest = typeof PeerVpcRequest.Type;

export const UnpeerVpcRequest = CreateContainerServiceRegistryLoginRequest;

export type UnpeerVpcRequest = typeof UnpeerVpcRequest.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "ResourceName" })),
);

export type ResourceName = typeof ResourceName.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const RegionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("us-east-1"),
    Schema_Literal("us-east-2"),
    Schema_Literal("us-west-1"),
    Schema_Literal("us-west-2"),
    Schema_Literal("eu-west-1"),
    Schema_Literal("eu-west-2"),
    Schema_Literal("eu-west-3"),
    Schema_Literal("eu-central-1"),
    Schema_Literal("eu-north-1"),
    Schema_Literal("eu-south-2"),
    Schema_Literal("ca-central-1"),
    Schema_Literal("ap-east-1"),
    Schema_Literal("ap-south-1"),
    Schema_Literal("ap-southeast-1"),
    Schema_Literal("ap-southeast-2"),
    Schema_Literal("ap-northeast-1"),
    Schema_Literal("ap-northeast-2"),
    Schema_Literal("ap-southeast-3"),
    Schema_Literal("ap-southeast-5"),
    Schema_Literal("sa-east-1"),
  ]).annotate({ identifier: "RegionName" }),
);

export type RegionName = typeof RegionName.Type;

export const BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(54),
    schemaPattern_3.annotate({ identifier: "BucketName" }),
  ),
);

export type BucketName = typeof BucketName.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(Schema_String),
    value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ContactProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Email"), Schema_Literal("SMS")]).annotate({
    identifier: "ContactProtocol",
  }),
);

export type ContactProtocol = typeof ContactProtocol.Type;

export const StringMax256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "StringMax256" }),
  ),
);

export type StringMax256 = typeof StringMax256.Type;

export const ContainerServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_4.annotate({ identifier: "ContainerServiceName" }),
  ),
);

export type ContainerServiceName = typeof ContainerServiceName.Type;

export const ContainerServicePowerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("nano"),
    Schema_Literal("micro"),
    Schema_Literal("small"),
    Schema_Literal("medium"),
    Schema_Literal("large"),
    Schema_Literal("xlarge"),
  ]).annotate({ identifier: "ContainerServicePowerName" }),
);

export type ContainerServicePowerName = typeof ContainerServicePowerName.Type;

export const ContainerServicePublicDomains = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ContainerServicePublicDomains",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ContainerServicePublicDomains =
  typeof ContainerServicePublicDomains.Type;

export const ContainerServiceRegistryLogin = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      username: Schema_optionalKey(Schema_String),
      password: Schema_optionalKey(Schema_String),
      expiresAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      registry: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ContainerServiceRegistryLogin" }),
);

export type ContainerServiceRegistryLogin =
  typeof ContainerServiceRegistryLogin.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("dualstack"),
    Schema_Literal("ipv4"),
    Schema_Literal("ipv6"),
  ]).annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const ViewerMinimumTlsProtocolVersionEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("TLSv1.1_2016"),
      Schema_Literal("TLSv1.2_2018"),
      Schema_Literal("TLSv1.2_2019"),
      Schema_Literal("TLSv1.2_2021"),
    ]).annotate({ identifier: "ViewerMinimumTlsProtocolVersionEnum" }),
  );

export type ViewerMinimumTlsProtocolVersionEnum =
  typeof ViewerMinimumTlsProtocolVersionEnum.Type;

export const DistributionCustomErrorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      errorCode: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      responseCode: Schema_optionalKey(Schema_String),
      responsePagePath: Schema_optionalKey(Schema_String),
      errorCachingMinTTL: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "DistributionCustomErrorResponse" }),
);

export type DistributionCustomErrorResponse =
  typeof DistributionCustomErrorResponse.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("startExpired"),
    Schema_Literal("notStarted"),
    Schema_Literal("started"),
    Schema_Literal("starting"),
    Schema_Literal("stopped"),
    Schema_Literal("stopping"),
    Schema_Literal("settingUpInstance"),
    Schema_Literal("failedInstanceCreation"),
    Schema_Literal("failedStartingGUISession"),
    Schema_Literal("failedStoppingGUISession"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const AutoSnapshotDate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "AutoSnapshotDate" }),
  ),
);

export type AutoSnapshotDate = typeof AutoSnapshotDate.Type;

export const AddOnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AutoSnapshot"),
    Schema_Literal("StopInstanceOnIdle"),
  ]).annotate({ identifier: "AddOnType" }),
);

export type AddOnType = typeof AddOnType.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ContainerService"),
    Schema_Literal("Instance"),
    Schema_Literal("StaticIp"),
    Schema_Literal("KeyPair"),
    Schema_Literal("InstanceSnapshot"),
    Schema_Literal("Domain"),
    Schema_Literal("PeeredVpc"),
    Schema_Literal("LoadBalancer"),
    Schema_Literal("LoadBalancerTlsCertificate"),
    Schema_Literal("Disk"),
    Schema_Literal("DiskSnapshot"),
    Schema_Literal("RelationalDatabase"),
    Schema_Literal("RelationalDatabaseSnapshot"),
    Schema_Literal("ExportSnapshotRecord"),
    Schema_Literal("CloudFormationStackRecord"),
    Schema_Literal("Alarm"),
    Schema_Literal("ContactMethod"),
    Schema_Literal("Distribution"),
    Schema_Literal("Certificate"),
    Schema_Literal("Bucket"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const AppCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("LfR").annotate({ identifier: "AppCategory" }),
);

export type AppCategory = typeof AppCategory.Type;

export const BucketMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BucketSizeBytes"),
    Schema_Literal("NumberOfObjects"),
  ]).annotate({ identifier: "BucketMetricName" }),
);

export type BucketMetricName = typeof BucketMetricName.Type;

export const MetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Minimum"),
    Schema_Literal("Maximum"),
    Schema_Literal("Sum"),
    Schema_Literal("Average"),
    Schema_Literal("SampleCount"),
  ]).annotate({ identifier: "MetricStatistic" }),
);

export type MetricStatistic = typeof MetricStatistic.Type;

export const MetricUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Seconds"),
    Schema_Literal("Microseconds"),
    Schema_Literal("Milliseconds"),
    Schema_Literal("Bytes"),
    Schema_Literal("Kilobytes"),
    Schema_Literal("Megabytes"),
    Schema_Literal("Gigabytes"),
    Schema_Literal("Terabytes"),
    Schema_Literal("Bits"),
    Schema_Literal("Kilobits"),
    Schema_Literal("Megabits"),
    Schema_Literal("Gigabits"),
    Schema_Literal("Terabits"),
    Schema_Literal("Percent"),
    Schema_Literal("Count"),
    Schema_Literal("Bytes/Second"),
    Schema_Literal("Kilobytes/Second"),
    Schema_Literal("Megabytes/Second"),
    Schema_Literal("Gigabytes/Second"),
    Schema_Literal("Terabytes/Second"),
    Schema_Literal("Bits/Second"),
    Schema_Literal("Kilobits/Second"),
    Schema_Literal("Megabits/Second"),
    Schema_Literal("Gigabits/Second"),
    Schema_Literal("Terabits/Second"),
    Schema_Literal("Count/Second"),
    Schema_Literal("None"),
  ]).annotate({ identifier: "MetricUnit" }),
);

export type MetricUnit = typeof MetricUnit.Type;

export const CertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_VALIDATION"),
    Schema_Literal("ISSUED"),
    Schema_Literal("INACTIVE"),
    Schema_Literal("EXPIRED"),
    Schema_Literal("VALIDATION_TIMED_OUT"),
    Schema_Literal("REVOKED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "CertificateStatus" }),
);

export type CertificateStatus = typeof CertificateStatus.Type;

export const ContainerServiceMetadataEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ContainerServiceMetadataEntry",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ContainerServiceMetadataEntry =
  typeof ContainerServiceMetadataEntry.Type;

export const ContainerImage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_optionalKey(Schema_String),
    digest: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ContainerImage" }),
);

export type ContainerImage = typeof ContainerImage.Type;

export const ContainerServiceLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ContainerServiceLogEvent" }),
);

export type ContainerServiceLogEvent = typeof ContainerServiceLogEvent.Type;

export const ContainerServiceMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CPUUtilization"),
    Schema_Literal("MemoryUtilization"),
  ]).annotate({ identifier: "ContainerServiceMetricName" }),
);

export type ContainerServiceMetricName = typeof ContainerServiceMetricName.Type;

export const ContainerServicePower = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    powerId: Schema_optionalKey(Schema_String),
    price: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    cpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ramSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    name: Schema_optionalKey(Schema_String),
    isActive: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ContainerServicePower" }),
);

export type ContainerServicePower = typeof ContainerServicePower.Type;

export const DistributionBundle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundleId: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(Schema_String),
    price: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    transferPerMonthInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isActive: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DistributionBundle" }),
);

export type DistributionBundle = typeof DistributionBundle.Type;

export const DistributionMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Requests"),
    Schema_Literal("BytesDownloaded"),
    Schema_Literal("BytesUploaded"),
    Schema_Literal("TotalErrorRate"),
    Schema_Literal("Http4xxErrorRate"),
    Schema_Literal("Http5xxErrorRate"),
    Schema_Literal("WafAllowedRequests"),
    Schema_Literal("WafBlockedRequests"),
  ]).annotate({ identifier: "DistributionMetricName" }),
);

export type DistributionMetricName = typeof DistributionMetricName.Type;

export const InstanceAccessProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ssh"), Schema_Literal("rdp")]).annotate({
    identifier: "InstanceAccessProtocol",
  }),
);

export type InstanceAccessProtocol = typeof InstanceAccessProtocol.Type;

export const InstanceMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CPUUtilization"),
    Schema_Literal("NetworkIn"),
    Schema_Literal("NetworkOut"),
    Schema_Literal("StatusCheckFailed"),
    Schema_Literal("StatusCheckFailed_Instance"),
    Schema_Literal("StatusCheckFailed_System"),
    Schema_Literal("BurstCapacityTime"),
    Schema_Literal("BurstCapacityPercentage"),
    Schema_Literal("MetadataNoToken"),
    Schema_Literal("DiskReadOps"),
    Schema_Literal("DiskWriteOps"),
    Schema_Literal("DiskReadBytes"),
    Schema_Literal("DiskWriteBytes"),
    Schema_Literal("DiskTotalReadTime"),
    Schema_Literal("DiskTotalWriteTime"),
    Schema_Literal("DiskQueueLength"),
  ]).annotate({ identifier: "InstanceMetricName" }),
);

export type InstanceMetricName = typeof InstanceMetricName.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "InstanceState" }),
);

export type InstanceState = typeof InstanceState.Type;

export const LoadBalancerMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ClientTLSNegotiationErrorCount"),
    Schema_Literal("HealthyHostCount"),
    Schema_Literal("UnhealthyHostCount"),
    Schema_Literal("HTTPCode_LB_4XX_Count"),
    Schema_Literal("HTTPCode_LB_5XX_Count"),
    Schema_Literal("HTTPCode_Instance_2XX_Count"),
    Schema_Literal("HTTPCode_Instance_3XX_Count"),
    Schema_Literal("HTTPCode_Instance_4XX_Count"),
    Schema_Literal("HTTPCode_Instance_5XX_Count"),
    Schema_Literal("InstanceResponseTime"),
    Schema_Literal("RejectedConnectionCount"),
    Schema_Literal("RequestCount"),
  ]).annotate({ identifier: "LoadBalancerMetricName" }),
);

export type LoadBalancerMetricName = typeof LoadBalancerMetricName.Type;

export const ProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Lightsailor"),
    Schema_Literal("LightsailPartner"),
  ]).annotate({ identifier: "ProfileType" }),
);

export type ProfileType = typeof ProfileType.Type;

export const RelationalDatabaseBundle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundleId: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(Schema_String),
    price: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ramSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    diskSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    transferPerMonthInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    cpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isEncrypted: Schema_optionalKey(Schema_Boolean),
    isActive: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "RelationalDatabaseBundle" }),
);

export type RelationalDatabaseBundle = typeof RelationalDatabaseBundle.Type;

export const LogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LogEvent" }),
);

export type LogEvent = typeof LogEvent.Type;

export const RelationalDatabasePasswordVersion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("CURRENT"),
      Schema_Literal("PREVIOUS"),
      Schema_Literal("PENDING"),
    ]).annotate({ identifier: "RelationalDatabasePasswordVersion" }),
  );

export type RelationalDatabasePasswordVersion =
  typeof RelationalDatabasePasswordVersion.Type;

export const RelationalDatabaseMetricName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CPUUtilization"),
      Schema_Literal("DatabaseConnections"),
      Schema_Literal("DiskQueueDepth"),
      Schema_Literal("FreeStorageSpace"),
      Schema_Literal("NetworkReceiveThroughput"),
      Schema_Literal("NetworkTransmitThroughput"),
      Schema_Literal("FreeableMemory"),
      Schema_Literal("SwapUsage"),
    ]).annotate({ identifier: "RelationalDatabaseMetricName" }),
);

export type RelationalDatabaseMetricName =
  typeof RelationalDatabaseMetricName.Type;

export const RelationalDatabaseParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      allowedValues: Schema_optionalKey(Schema_String),
      applyMethod: Schema_optionalKey(Schema_String),
      applyType: Schema_optionalKey(Schema_String),
      dataType: Schema_optionalKey(Schema_String),
      description: Schema_optionalKey(Schema_String),
      isModifiable: Schema_optionalKey(Schema_Boolean),
      parameterName: Schema_optionalKey(Schema_String),
      parameterValue: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RelationalDatabaseParameter" }),
);

export type RelationalDatabaseParameter =
  typeof RelationalDatabaseParameter.Type;

export const SetupHistoryPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(24),
    Schema_isMaxCodePoints(40),
    schemaPattern_6.annotate({ identifier: "SetupHistoryPageToken" }),
  ),
);

export type SetupHistoryPageToken = typeof SetupHistoryPageToken.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CPUUtilization"),
    Schema_Literal("NetworkIn"),
    Schema_Literal("NetworkOut"),
    Schema_Literal("StatusCheckFailed"),
    Schema_Literal("StatusCheckFailed_Instance"),
    Schema_Literal("StatusCheckFailed_System"),
    Schema_Literal("ClientTLSNegotiationErrorCount"),
    Schema_Literal("HealthyHostCount"),
    Schema_Literal("UnhealthyHostCount"),
    Schema_Literal("HTTPCode_LB_4XX_Count"),
    Schema_Literal("HTTPCode_LB_5XX_Count"),
    Schema_Literal("HTTPCode_Instance_2XX_Count"),
    Schema_Literal("HTTPCode_Instance_3XX_Count"),
    Schema_Literal("HTTPCode_Instance_4XX_Count"),
    Schema_Literal("HTTPCode_Instance_5XX_Count"),
    Schema_Literal("InstanceResponseTime"),
    Schema_Literal("RejectedConnectionCount"),
    Schema_Literal("RequestCount"),
    Schema_Literal("DatabaseConnections"),
    Schema_Literal("DiskQueueDepth"),
    Schema_Literal("FreeStorageSpace"),
    Schema_Literal("NetworkReceiveThroughput"),
    Schema_Literal("NetworkTransmitThroughput"),
    Schema_Literal("FreeableMemory"),
    Schema_Literal("SwapUsage"),
    Schema_Literal("BurstCapacityTime"),
    Schema_Literal("BurstCapacityPercentage"),
    Schema_Literal("DiskReadOps"),
    Schema_Literal("DiskWriteOps"),
    Schema_Literal("DiskReadBytes"),
    Schema_Literal("DiskWriteBytes"),
    Schema_Literal("DiskTotalReadTime"),
    Schema_Literal("DiskTotalWriteTime"),
    Schema_Literal("DiskQueueLength"),
  ]).annotate({ identifier: "MetricName" }),
);

export type MetricName = typeof MetricName.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GreaterThanOrEqualToThreshold"),
    Schema_Literal("GreaterThanThreshold"),
    Schema_Literal("LessThanThreshold"),
    Schema_Literal("LessThanOrEqualToThreshold"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const TreatMissingData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("breaching"),
    Schema_Literal("notBreaching"),
    Schema_Literal("ignore"),
    Schema_Literal("missing"),
  ]).annotate({ identifier: "TreatMissingData" }),
);

export type TreatMissingData = typeof TreatMissingData.Type;

export const AlarmState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OK"),
    Schema_Literal("ALARM"),
    Schema_Literal("INSUFFICIENT_DATA"),
  ]).annotate({ identifier: "AlarmState" }),
);

export type AlarmState = typeof AlarmState.Type;

export const ContainerLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(53),
    schemaPattern_4.annotate({ identifier: "ContainerLabel" }),
  ),
);

export type ContainerLabel = typeof ContainerLabel.Type;

export const ContactMethodVerificationProtocol =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("Email").annotate({
      identifier: "ContactMethodVerificationProtocol",
    }),
  );

export type ContactMethodVerificationProtocol =
  typeof ContactMethodVerificationProtocol.Type;

export const ResourceBucketAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("allow"), Schema_Literal("deny")]).annotate({
    identifier: "ResourceBucketAccess",
  }),
);

export type ResourceBucketAccess = typeof ResourceBucketAccess.Type;

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(254),
    schemaPattern_7.annotate({ identifier: "EmailAddress" }),
  ),
);

export type EmailAddress = typeof EmailAddress.Type;

export const SetupDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(253),
    schemaPattern_8.annotate({ identifier: "SetupDomainName" }),
  ),
);

export type SetupDomainName = typeof SetupDomainName.Type;

export const CertificateProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("LetsEncrypt").annotate({ identifier: "CertificateProvider" }),
);

export type CertificateProvider = typeof CertificateProvider.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof ResourceArn.Type;

export const HttpTokens = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("optional"),
    Schema_Literal("required"),
  ]).annotate({ identifier: "HttpTokens" }),
);

export type HttpTokens = typeof HttpTokens.Type;

export const HttpEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("disabled"),
    Schema_Literal("enabled"),
  ]).annotate({ identifier: "HttpEndpoint" }),
);

export type HttpEndpoint = typeof HttpEndpoint.Type;

export const HttpProtocolIpv6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("disabled"),
    Schema_Literal("enabled"),
  ]).annotate({ identifier: "HttpProtocolIpv6" }),
);

export type HttpProtocolIpv6 = typeof HttpProtocolIpv6.Type;

export const LoadBalancerAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HealthCheckPath"),
    Schema_Literal("SessionStickinessEnabled"),
    Schema_Literal("SessionStickiness_LB_CookieDurationSeconds"),
    Schema_Literal("HttpsRedirectionEnabled"),
    Schema_Literal("TlsPolicyName"),
  ]).annotate({ identifier: "LoadBalancerAttributeName" }),
);

export type LoadBalancerAttributeName = typeof LoadBalancerAttributeName.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DeleteKnownHostKeys"),
    Schema_Literal("DeleteInstance"),
    Schema_Literal("CreateInstance"),
    Schema_Literal("StopInstance"),
    Schema_Literal("StartInstance"),
    Schema_Literal("RebootInstance"),
    Schema_Literal("OpenInstancePublicPorts"),
    Schema_Literal("PutInstancePublicPorts"),
    Schema_Literal("CloseInstancePublicPorts"),
    Schema_Literal("AllocateStaticIp"),
    Schema_Literal("ReleaseStaticIp"),
    Schema_Literal("AttachStaticIp"),
    Schema_Literal("DetachStaticIp"),
    Schema_Literal("UpdateDomainEntry"),
    Schema_Literal("DeleteDomainEntry"),
    Schema_Literal("CreateDomain"),
    Schema_Literal("DeleteDomain"),
    Schema_Literal("CreateInstanceSnapshot"),
    Schema_Literal("DeleteInstanceSnapshot"),
    Schema_Literal("CreateInstancesFromSnapshot"),
    Schema_Literal("CreateLoadBalancer"),
    Schema_Literal("DeleteLoadBalancer"),
    Schema_Literal("AttachInstancesToLoadBalancer"),
    Schema_Literal("DetachInstancesFromLoadBalancer"),
    Schema_Literal("UpdateLoadBalancerAttribute"),
    Schema_Literal("CreateLoadBalancerTlsCertificate"),
    Schema_Literal("DeleteLoadBalancerTlsCertificate"),
    Schema_Literal("AttachLoadBalancerTlsCertificate"),
    Schema_Literal("CreateDisk"),
    Schema_Literal("DeleteDisk"),
    Schema_Literal("AttachDisk"),
    Schema_Literal("DetachDisk"),
    Schema_Literal("CreateDiskSnapshot"),
    Schema_Literal("DeleteDiskSnapshot"),
    Schema_Literal("CreateDiskFromSnapshot"),
    Schema_Literal("CreateRelationalDatabase"),
    Schema_Literal("UpdateRelationalDatabase"),
    Schema_Literal("DeleteRelationalDatabase"),
    Schema_Literal("CreateRelationalDatabaseFromSnapshot"),
    Schema_Literal("CreateRelationalDatabaseSnapshot"),
    Schema_Literal("DeleteRelationalDatabaseSnapshot"),
    Schema_Literal("UpdateRelationalDatabaseParameters"),
    Schema_Literal("StartRelationalDatabase"),
    Schema_Literal("RebootRelationalDatabase"),
    Schema_Literal("StopRelationalDatabase"),
    Schema_Literal("EnableAddOn"),
    Schema_Literal("DisableAddOn"),
    Schema_Literal("PutAlarm"),
    Schema_Literal("GetAlarms"),
    Schema_Literal("DeleteAlarm"),
    Schema_Literal("TestAlarm"),
    Schema_Literal("CreateContactMethod"),
    Schema_Literal("GetContactMethods"),
    Schema_Literal("SendContactMethodVerification"),
    Schema_Literal("DeleteContactMethod"),
    Schema_Literal("CreateDistribution"),
    Schema_Literal("UpdateDistribution"),
    Schema_Literal("DeleteDistribution"),
    Schema_Literal("ResetDistributionCache"),
    Schema_Literal("AttachCertificateToDistribution"),
    Schema_Literal("DetachCertificateFromDistribution"),
    Schema_Literal("UpdateDistributionBundle"),
    Schema_Literal("SetIpAddressType"),
    Schema_Literal("CreateCertificate"),
    Schema_Literal("DeleteCertificate"),
    Schema_Literal("CreateContainerService"),
    Schema_Literal("UpdateContainerService"),
    Schema_Literal("DeleteContainerService"),
    Schema_Literal("CreateContainerServiceDeployment"),
    Schema_Literal("CreateContainerServiceRegistryLogin"),
    Schema_Literal("RegisterContainerImage"),
    Schema_Literal("DeleteContainerImage"),
    Schema_Literal("CreateBucket"),
    Schema_Literal("DeleteBucket"),
    Schema_Literal("CreateBucketAccessKey"),
    Schema_Literal("DeleteBucketAccessKey"),
    Schema_Literal("UpdateBucketBundle"),
    Schema_Literal("UpdateBucket"),
    Schema_Literal("SetResourceAccessForBucket"),
    Schema_Literal("UpdateInstanceMetadataOptions"),
    Schema_Literal("StartGUISession"),
    Schema_Literal("StopGUISession"),
    Schema_Literal("SetupInstanceHttps"),
    Schema_Literal("GetProfile"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NotStarted"),
    Schema_Literal("Started"),
    Schema_Literal("Failed"),
    Schema_Literal("Completed"),
    Schema_Literal("Succeeded"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const NetworkProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("tcp"),
    Schema_Literal("all"),
    Schema_Literal("udp"),
    Schema_Literal("icmp"),
    Schema_Literal("icmpv6"),
  ]).annotate({ identifier: "NetworkProtocol" }),
);

export type NetworkProtocol = typeof NetworkProtocol.Type;

export const IAMAccessKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(20),
    schemaPattern_10.annotate({ identifier: "IAMAccessKeyId" }),
  ),
);

export type IAMAccessKeyId = typeof IAMAccessKeyId.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Active"), Schema_Literal("Inactive")]).annotate(
    { identifier: "StatusType" },
  ),
);

export type StatusType = typeof StatusType.Type;

export const AccessKeyLastUsed = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastUsedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    region: Schema_optionalKey(Schema_String),
    serviceName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AccessKeyLastUsed" }),
);

export type AccessKeyLastUsed = typeof AccessKeyLastUsed.Type;

export const PortInfoSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULT"),
    Schema_Literal("INSTANCE"),
    Schema_Literal("NONE"),
    Schema_Literal("CLOSED"),
  ]).annotate({ identifier: "PortInfoSourceType" }),
);

export type PortInfoSourceType = typeof PortInfoSourceType.Type;

export const ContainerServiceECRImagePullerRoleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isActive: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ContainerServiceECRImagePullerRoleRequest" }),
  );

export type ContainerServiceECRImagePullerRoleRequest =
  typeof ContainerServiceECRImagePullerRoleRequest.Type;

export const ContainerServiceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("READY"),
    Schema_Literal("RUNNING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("DISABLED"),
    Schema_Literal("DEPLOYING"),
  ]).annotate({ identifier: "ContainerServiceState" }),
);

export type ContainerServiceState = typeof ContainerServiceState.Type;

export const ContainerServiceHealthCheckConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      healthyThreshold: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      unhealthyThreshold: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      timeoutSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      intervalSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      path: Schema_optionalKey(Schema_String),
      successCodes: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ContainerServiceHealthCheckConfig" }),
  );

export type ContainerServiceHealthCheckConfig =
  typeof ContainerServiceHealthCheckConfig.Type;

export const StopInstanceOnIdleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threshold: Schema_optionalKey(Schema_String),
    duration: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "StopInstanceOnIdleRequest" }),
);

export type StopInstanceOnIdleRequest = typeof StopInstanceOnIdleRequest.Type;

export const OriginProtocolPolicyEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("http-only"),
    Schema_Literal("https-only"),
  ]).annotate({ identifier: "OriginProtocolPolicyEnum" }),
);

export type OriginProtocolPolicyEnum = typeof OriginProtocolPolicyEnum.Type;

export const OriginIpAddressTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ipv4"),
    Schema_Literal("ipv6"),
    Schema_Literal("dualstack"),
  ]).annotate({ identifier: "OriginIpAddressTypeEnum" }),
);

export type OriginIpAddressTypeEnum = typeof OriginIpAddressTypeEnum.Type;

export const BehaviorEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("dont-cache"),
    Schema_Literal("cache"),
  ]).annotate({ identifier: "BehaviorEnum" }),
);

export type BehaviorEnum = typeof BehaviorEnum.Type;

export const QueryStringObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    option: Schema_optionalKey(Schema_Boolean),
    queryStringsAllowList: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "QueryStringObject" }),
);

export type QueryStringObject = typeof QueryStringObject.Type;

export const DomainEntryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DomainEntryOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DomainEntryOptions = typeof DomainEntryOptions.Type;

export const SensitiveNonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_2.annotate({ identifier: "SensitiveNonEmptyString" }),
  ),
);

export type SensitiveNonEmptyString = typeof SensitiveNonEmptyString.Type;

export const AutoSnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Success"),
    Schema_Literal("Failed"),
    Schema_Literal("InProgress"),
    Schema_Literal("NotFound"),
  ]).annotate({ identifier: "AutoSnapshotStatus" }),
);

export type AutoSnapshotStatus = typeof AutoSnapshotStatus.Type;

export const AttachedDisk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_optionalKey(Schema_String),
    sizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "AttachedDisk" }),
);

export type AttachedDisk = typeof AttachedDisk.Type;

export const BlueprintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("os"), Schema_Literal("app")]).annotate({
    identifier: "BlueprintType",
  }),
);

export type BlueprintType = typeof BlueprintType.Type;

export const InstancePlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LINUX_UNIX"),
    Schema_Literal("WINDOWS"),
  ]).annotate({ identifier: "InstancePlatform" }),
);

export type InstancePlatform = typeof InstancePlatform.Type;

export const AccountLevelBpaSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InSync"),
    Schema_Literal("Failed"),
    Schema_Literal("NeverSynced"),
    Schema_Literal("Defaulted"),
  ]).annotate({ identifier: "AccountLevelBpaSyncStatus" }),
);

export type AccountLevelBpaSyncStatus = typeof AccountLevelBpaSyncStatus.Type;

export const BPAStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULTED_FOR_SLR_MISSING"),
    Schema_Literal("SYNC_ON_HOLD"),
    Schema_Literal("DEFAULTED_FOR_SLR_MISSING_ON_HOLD"),
    Schema_Literal("Unknown"),
  ]).annotate({ identifier: "BPAStatusMessage" }),
);

export type BPAStatusMessage = typeof BPAStatusMessage.Type;

export const RecordState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Started"),
    Schema_Literal("Succeeded"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "RecordState" }),
);

export type RecordState = typeof RecordState.Type;

export const ContactMethodStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PendingVerification"),
    Schema_Literal("Valid"),
    Schema_Literal("Invalid"),
  ]).annotate({ identifier: "ContactMethodStatus" }),
);

export type ContactMethodStatus = typeof ContactMethodStatus.Type;

export const ContainerServiceDeploymentState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACTIVATING"),
      Schema_Literal("ACTIVE"),
      Schema_Literal("INACTIVE"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "ContainerServiceDeploymentState" }),
);

export type ContainerServiceDeploymentState =
  typeof ContainerServiceDeploymentState.Type;

export const DiskState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("pending"),
    Schema_Literal("error"),
    Schema_Literal("available"),
    Schema_Literal("in-use"),
    Schema_Literal("unknown"),
  ]).annotate({ identifier: "DiskState" }),
);

export type DiskState = typeof DiskState.Type;

export const AutoMountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Failed"),
    Schema_Literal("Pending"),
    Schema_Literal("Mounted"),
    Schema_Literal("NotMounted"),
  ]).annotate({ identifier: "AutoMountStatus" }),
);

export type AutoMountStatus = typeof AutoMountStatus.Type;

export const DiskSnapshotState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("pending"),
    Schema_Literal("completed"),
    Schema_Literal("error"),
    Schema_Literal("unknown"),
  ]).annotate({ identifier: "DiskSnapshotState" }),
);

export type DiskSnapshotState = typeof DiskSnapshotState.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "IpAddress" })),
);

export type IpAddress = typeof IpAddress.Type;

export const Ipv6Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "Ipv6Address" })),
);

export type Ipv6Address = typeof Ipv6Address.Type;

export const HostKeyAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    algorithm: Schema_optionalKey(Schema_String),
    publicKey: Schema_optionalKey(Schema_String),
    witnessedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    fingerprintSHA1: Schema_optionalKey(Schema_String),
    fingerprintSHA256: Schema_optionalKey(Schema_String),
    notValidBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    notValidAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "HostKeyAttributes" }),
);

export type HostKeyAttributes = typeof HostKeyAttributes.Type;

export const PortState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("open"), Schema_Literal("closed")]).annotate({
    identifier: "PortState",
  }),
);

export type PortState = typeof PortState.Type;

export const InstanceSnapshotState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("pending"),
    Schema_Literal("error"),
    Schema_Literal("available"),
  ]).annotate({ identifier: "InstanceSnapshotState" }),
);

export type InstanceSnapshotState = typeof InstanceSnapshotState.Type;

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("active"),
    Schema_Literal("provisioning"),
    Schema_Literal("active_impaired"),
    Schema_Literal("failed"),
    Schema_Literal("unknown"),
  ]).annotate({ identifier: "LoadBalancerState" }),
);

export type LoadBalancerState = typeof LoadBalancerState.Type;

export const LoadBalancerProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("HTTP_HTTPS"), Schema_Literal("HTTP")]).annotate(
    { identifier: "LoadBalancerProtocol" },
  ),
);

export type LoadBalancerProtocol = typeof LoadBalancerProtocol.Type;

export const LoadBalancerConfigurationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(
        Schema_Union([
          Schema_Literal("HealthCheckPath"),
          Schema_Literal("SessionStickinessEnabled"),
          Schema_Literal("SessionStickiness_LB_CookieDurationSeconds"),
          Schema_Literal("HttpsRedirectionEnabled"),
          Schema_Literal("TlsPolicyName"),
        ]),
      ).annotate({
        identifier: "LoadBalancerConfigurationOptions",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type LoadBalancerConfigurationOptions =
  typeof LoadBalancerConfigurationOptions.Type;

export const LoadBalancerTlsCertificateStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING_VALIDATION"),
      Schema_Literal("ISSUED"),
      Schema_Literal("INACTIVE"),
      Schema_Literal("EXPIRED"),
      Schema_Literal("VALIDATION_TIMED_OUT"),
      Schema_Literal("REVOKED"),
      Schema_Literal("FAILED"),
      Schema_Literal("UNKNOWN"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateStatus" }),
  );

export type LoadBalancerTlsCertificateStatus =
  typeof LoadBalancerTlsCertificateStatus.Type;

export const LoadBalancerTlsCertificateFailureReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("NO_AVAILABLE_CONTACTS"),
      Schema_Literal("ADDITIONAL_VERIFICATION_REQUIRED"),
      Schema_Literal("DOMAIN_NOT_ALLOWED"),
      Schema_Literal("INVALID_PUBLIC_DOMAIN"),
      Schema_Literal("OTHER"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateFailureReason" }),
  );

export type LoadBalancerTlsCertificateFailureReason =
  typeof LoadBalancerTlsCertificateFailureReason.Type;

export const LoadBalancerTlsCertificateRevocationReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("UNSPECIFIED"),
      Schema_Literal("KEY_COMPROMISE"),
      Schema_Literal("CA_COMPROMISE"),
      Schema_Literal("AFFILIATION_CHANGED"),
      Schema_Literal("SUPERCEDED"),
      Schema_Literal("CESSATION_OF_OPERATION"),
      Schema_Literal("CERTIFICATE_HOLD"),
      Schema_Literal("REMOVE_FROM_CRL"),
      Schema_Literal("PRIVILEGE_WITHDRAWN"),
      Schema_Literal("A_A_COMPROMISE"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateRevocationReason" }),
  );

export type LoadBalancerTlsCertificateRevocationReason =
  typeof LoadBalancerTlsCertificateRevocationReason.Type;

export const TierName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Essential"),
    Schema_Literal("Growth"),
    Schema_Literal("Accelerate"),
    Schema_Literal("Premier"),
  ]).annotate({ identifier: "TierName" }),
);

export type TierName = typeof TierName.Type;

export const PartnerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Active"),
    Schema_Literal("Suspended"),
  ]).annotate({ identifier: "PartnerStatus" }),
);

export type PartnerStatus = typeof PartnerStatus.Type;

export const RelationalDatabaseHardware = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    diskSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ramSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RelationalDatabaseHardware" }),
);

export type RelationalDatabaseHardware = typeof RelationalDatabaseHardware.Type;

export const PendingModifiedRelationalDatabaseValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      masterUserPassword: Schema_optionalKey(Schema_String),
      engineVersion: Schema_optionalKey(Schema_String),
      backupRetentionEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "PendingModifiedRelationalDatabaseValues" }),
  );

export type PendingModifiedRelationalDatabaseValues =
  typeof PendingModifiedRelationalDatabaseValues.Type;

export const RelationalDatabaseEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("mysql").annotate({ identifier: "RelationalDatabaseEngine" }),
);

export type RelationalDatabaseEngine = typeof RelationalDatabaseEngine.Type;

export const SetupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("succeeded"),
    Schema_Literal("failed"),
    Schema_Literal("inProgress"),
  ]).annotate({ identifier: "SetupStatus" }),
);

export type SetupStatus = typeof SetupStatus.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("public"), Schema_Literal("private")]).annotate({
    identifier: "AccessType",
  }),
);

export type AccessType = typeof AccessType.Type;

export const BucketAccessLogPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_13.annotate({ identifier: "BucketAccessLogPrefix" }),
  ),
);

export type BucketAccessLogPrefix = typeof BucketAccessLogPrefix.Type;

export const ContainerServiceStateDetailCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CREATING_SYSTEM_RESOURCES"),
      Schema_Literal("CREATING_NETWORK_INFRASTRUCTURE"),
      Schema_Literal("PROVISIONING_CERTIFICATE"),
      Schema_Literal("PROVISIONING_SERVICE"),
      Schema_Literal("CREATING_DEPLOYMENT"),
      Schema_Literal("EVALUATING_HEALTH_CHECK"),
      Schema_Literal("ACTIVATING_DEPLOYMENT"),
      Schema_Literal("CERTIFICATE_LIMIT_EXCEEDED"),
      Schema_Literal("UNKNOWN_ERROR"),
    ]).annotate({ identifier: "ContainerServiceStateDetailCode" }),
);

export type ContainerServiceStateDetailCode =
  typeof ContainerServiceStateDetailCode.Type;

export const ContainerServiceECRImagePullerRole =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isActive: Schema_optionalKey(Schema_Boolean),
      principalArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ContainerServiceECRImagePullerRole" }),
  );

export type ContainerServiceECRImagePullerRole =
  typeof ContainerServiceECRImagePullerRole.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Environment",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Environment = typeof Environment.Type;

export const TimeOfDay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "TimeOfDay" })),
);

export type TimeOfDay = typeof TimeOfDay.Type;

export const ForwardValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("none"),
    Schema_Literal("allow-list"),
    Schema_Literal("all"),
  ]).annotate({ identifier: "ForwardValues" }),
);

export type ForwardValues = typeof ForwardValues.Type;

export const HeaderEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Accept"),
    Schema_Literal("Accept-Charset"),
    Schema_Literal("Accept-Datetime"),
    Schema_Literal("Accept-Encoding"),
    Schema_Literal("Accept-Language"),
    Schema_Literal("Authorization"),
    Schema_Literal("CloudFront-Forwarded-Proto"),
    Schema_Literal("CloudFront-Is-Desktop-Viewer"),
    Schema_Literal("CloudFront-Is-Mobile-Viewer"),
    Schema_Literal("CloudFront-Is-SmartTV-Viewer"),
    Schema_Literal("CloudFront-Is-Tablet-Viewer"),
    Schema_Literal("CloudFront-Viewer-Country"),
    Schema_Literal("Host"),
    Schema_Literal("Origin"),
    Schema_Literal("Referer"),
  ]).annotate({ identifier: "HeaderEnum" }),
);

export type HeaderEnum = typeof HeaderEnum.Type;

export const WafPayloadTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("JSON"),
    Schema_Literal("FORM_ENCODED"),
  ]).annotate({ identifier: "WafPayloadTypeEnum" }),
);

export type WafPayloadTypeEnum = typeof WafPayloadTypeEnum.Type;

export const WafResponseInspection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    successCodes: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
    failureCodes: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
  }).annotate({ identifier: "WafResponseInspection" }),
);

export type WafResponseInspection = typeof WafResponseInspection.Type;

export const WafInspectionLevelEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("COMMON"), Schema_Literal("TARGETED")]).annotate(
    { identifier: "WafInspectionLevelEnum" },
  ),
);

export type WafInspectionLevelEnum = typeof WafInspectionLevelEnum.Type;

export const CloudFormationStackRecordSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("ExportSnapshotRecord").annotate({
      identifier: "CloudFormationStackRecordSourceType",
    }),
  );

export type CloudFormationStackRecordSourceType =
  typeof CloudFormationStackRecordSourceType.Type;

export const ExportSnapshotRecordSourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("InstanceSnapshot"),
      Schema_Literal("DiskSnapshot"),
    ]).annotate({ identifier: "ExportSnapshotRecordSourceType" }),
);

export type ExportSnapshotRecordSourceType =
  typeof ExportSnapshotRecordSourceType.Type;

export const DiskSnapshotInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DiskSnapshotInfo" }),
);

export type DiskSnapshotInfo = typeof DiskSnapshotInfo.Type;

export const MonthlyTransfer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gbPerMonthAllocated: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "MonthlyTransfer" }),
);

export type MonthlyTransfer = typeof MonthlyTransfer.Type;

export const InstanceMetadataState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("pending"), Schema_Literal("applied")]).annotate(
    { identifier: "InstanceMetadataState" },
  ),
);

export type InstanceMetadataState = typeof InstanceMetadataState.Type;

export const InstanceHealthStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ok"),
    Schema_Literal("impaired"),
    Schema_Literal("initializing"),
    Schema_Literal("insufficient-data"),
    Schema_Literal("not-applicable"),
  ]).annotate({ identifier: "InstanceHealthStatusValue" }),
);

export type InstanceHealthStatusValue = typeof InstanceHealthStatusValue.Type;

export const InstanceHealthState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("initial"),
    Schema_Literal("healthy"),
    Schema_Literal("unhealthy"),
    Schema_Literal("unused"),
    Schema_Literal("draining"),
    Schema_Literal("unavailable"),
  ]).annotate({ identifier: "InstanceHealthState" }),
);

export type InstanceHealthState = typeof InstanceHealthState.Type;

export const InstanceHealthReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Lb.RegistrationInProgress"),
    Schema_Literal("Lb.InitialHealthChecking"),
    Schema_Literal("Lb.InternalError"),
    Schema_Literal("Instance.ResponseCodeMismatch"),
    Schema_Literal("Instance.Timeout"),
    Schema_Literal("Instance.FailedHealthChecks"),
    Schema_Literal("Instance.NotRegistered"),
    Schema_Literal("Instance.NotInUse"),
    Schema_Literal("Instance.DeregistrationInProgress"),
    Schema_Literal("Instance.InvalidState"),
    Schema_Literal("Instance.IpUnusable"),
  ]).annotate({ identifier: "InstanceHealthReason" }),
);

export type InstanceHealthReason = typeof InstanceHealthReason.Type;

export const LoadBalancerTlsCertificateDomainStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING_VALIDATION"),
      Schema_Literal("FAILED"),
      Schema_Literal("SUCCESS"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateDomainStatus" }),
  );

export type LoadBalancerTlsCertificateDomainStatus =
  typeof LoadBalancerTlsCertificateDomainStatus.Type;

export const LoadBalancerTlsCertificateRenewalStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING_AUTO_RENEWAL"),
      Schema_Literal("PENDING_VALIDATION"),
      Schema_Literal("SUCCESS"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateRenewalStatus" }),
  );

export type LoadBalancerTlsCertificateRenewalStatus =
  typeof LoadBalancerTlsCertificateRenewalStatus.Type;

export const BucketCorsRuleId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "BucketCorsRuleId" }),
  ),
);

export type BucketCorsRuleId = typeof BucketCorsRuleId.Type;

export const BucketCorsAllowedMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "BucketCorsAllowedMethod" }),
  ),
);

export type BucketCorsAllowedMethod = typeof BucketCorsAllowedMethod.Type;

export const ResourceRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    type: Schema_optionalKey(Schema_String),
    value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceRecord" }),
);

export type ResourceRecord = typeof ResourceRecord.Type;

export const CertificateDomainValidationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING_VALIDATION"),
      Schema_Literal("FAILED"),
      Schema_Literal("SUCCESS"),
    ]).annotate({ identifier: "CertificateDomainValidationStatus" }),
  );

export type CertificateDomainValidationStatus =
  typeof CertificateDomainValidationStatus.Type;

export const RenewalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PendingAutoRenewal"),
    Schema_Literal("PendingValidation"),
    Schema_Literal("Success"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "RenewalStatus" }),
);

export type RenewalStatus = typeof RenewalStatus.Type;

export const ContainerServiceProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HTTP"),
    Schema_Literal("HTTPS"),
    Schema_Literal("TCP"),
    Schema_Literal("UDP"),
  ]).annotate({ identifier: "ContainerServiceProtocol" }),
);

export type ContainerServiceProtocol = typeof ContainerServiceProtocol.Type;

export const PricingUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GB"),
    Schema_Literal("Hrs"),
    Schema_Literal("GB-Mo"),
    Schema_Literal("Bundles"),
    Schema_Literal("Queries"),
  ]).annotate({ identifier: "PricingUnit" }),
);

export type PricingUnit = typeof PricingUnit.Type;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("USD").annotate({ identifier: "Currency" }),
);

export type Currency = typeof Currency.Type;

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    end: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = typeof TimePeriod.Type;

export const NameServersUpdateStateCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("PENDING"),
    Schema_Literal("FAILED"),
    Schema_Literal("STARTED"),
  ]).annotate({ identifier: "NameServersUpdateStateCode" }),
);

export type NameServersUpdateStateCode = typeof NameServersUpdateStateCode.Type;

export const R53HostedZoneDeletionStateCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("SUCCEEDED"),
      Schema_Literal("PENDING"),
      Schema_Literal("FAILED"),
      Schema_Literal("STARTED"),
    ]).annotate({ identifier: "R53HostedZoneDeletionStateCode" }),
);

export type R53HostedZoneDeletionStateCode =
  typeof R53HostedZoneDeletionStateCode.Type;

export const PortAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Public"), Schema_Literal("Private")]).annotate({
    identifier: "PortAccessType",
  }),
);

export type PortAccessType = typeof PortAccessType.Type;

export const AccessDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("inbound"),
    Schema_Literal("outbound"),
  ]).annotate({ identifier: "AccessDirection" }),
);

export type AccessDirection = typeof AccessDirection.Type;

export const InstanceHealthStatusDetailName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("reachability").annotate({
      identifier: "InstanceHealthStatusDetailName",
    }),
);

export type InstanceHealthStatusDetailName =
  typeof InstanceHealthStatusDetailName.Type;

export const InstanceHealthStatusDetailValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("passed"),
      Schema_Literal("failed"),
      Schema_Literal("insufficient-data"),
      Schema_Literal("initializing"),
    ]).annotate({ identifier: "InstanceHealthStatusDetailValue" }),
);

export type InstanceHealthStatusDetailValue =
  typeof InstanceHealthStatusDetailValue.Type;

export const LoadBalancerTlsCertificateDnsRecordCreationStateCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("SUCCEEDED"),
      Schema_Literal("STARTED"),
      Schema_Literal("FAILED"),
    ]).annotate({
      identifier: "LoadBalancerTlsCertificateDnsRecordCreationStateCode",
    }),
  );

export type LoadBalancerTlsCertificateDnsRecordCreationStateCode =
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateCode.Type;

export const DnsRecordCreationStateCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("STARTED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "DnsRecordCreationStateCode" }),
);

export type DnsRecordCreationStateCode = typeof DnsRecordCreationStateCode.Type;

export const AllocateStaticIpRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    staticIpName: ResourceName,
  }),
);

export type AllocateStaticIpRequest = typeof AllocateStaticIpRequest.Type;

export const AttachCertificateToDistributionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      distributionName: ResourceName,
      certificateName: ResourceName,
    }),
  );

export type AttachCertificateToDistributionRequest =
  typeof AttachCertificateToDistributionRequest.Type;

export const AttachInstancesToLoadBalancerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loadBalancerName: ResourceName,
      instanceNames: Schema_Array(ResourceName),
    }),
  );

export type AttachInstancesToLoadBalancerRequest =
  typeof AttachInstancesToLoadBalancerRequest.Type;

export const AttachLoadBalancerTlsCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loadBalancerName: ResourceName,
      certificateName: ResourceName,
    }),
  );

export type AttachLoadBalancerTlsCertificateRequest =
  typeof AttachLoadBalancerTlsCertificateRequest.Type;

export const AttachStaticIpRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    staticIpName: ResourceName,
    instanceName: ResourceName,
  }),
);

export type AttachStaticIpRequest = typeof AttachStaticIpRequest.Type;

export const CreateGUISessionAccessDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceName: ResourceName,
    }),
  );

export type CreateGUISessionAccessDetailsRequest =
  typeof CreateGUISessionAccessDetailsRequest.Type;

export const DeleteAlarmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmName: ResourceName,
  }),
);

export type DeleteAlarmRequest = typeof DeleteAlarmRequest.Type;

export const DeleteDiskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    diskName: ResourceName,
    forceDeleteAddOns: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteDiskRequest = typeof DeleteDiskRequest.Type;

export const DeleteDiskSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    diskSnapshotName: ResourceName,
  }),
);

export type DeleteDiskSnapshotRequest = typeof DeleteDiskSnapshotRequest.Type;

export const DeleteDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    distributionName: Schema_optionalKey(ResourceName),
  }),
);

export type DeleteDistributionRequest = typeof DeleteDistributionRequest.Type;

export const DeleteInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: ResourceName,
    forceDeleteAddOns: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteInstanceRequest = typeof DeleteInstanceRequest.Type;

export const DeleteInstanceSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceSnapshotName: ResourceName,
    }),
);

export type DeleteInstanceSnapshotRequest =
  typeof DeleteInstanceSnapshotRequest.Type;

export const DeleteKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyPairName: ResourceName,
    expectedFingerprint: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteKeyPairRequest = typeof DeleteKeyPairRequest.Type;

export const DeleteKnownHostKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: ResourceName,
  }),
);

export type DeleteKnownHostKeysRequest = typeof DeleteKnownHostKeysRequest.Type;

export const DeleteLoadBalancerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loadBalancerName: ResourceName,
  }),
);

export type DeleteLoadBalancerRequest = typeof DeleteLoadBalancerRequest.Type;

export const DeleteLoadBalancerTlsCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loadBalancerName: ResourceName,
      certificateName: ResourceName,
      force: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type DeleteLoadBalancerTlsCertificateRequest =
  typeof DeleteLoadBalancerTlsCertificateRequest.Type;

export const DeleteRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      skipFinalSnapshot: Schema_optionalKey(Schema_Boolean),
      finalRelationalDatabaseSnapshotName: Schema_optionalKey(ResourceName),
    }),
);

export type DeleteRelationalDatabaseRequest =
  typeof DeleteRelationalDatabaseRequest.Type;

export const DeleteRelationalDatabaseSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseSnapshotName: ResourceName,
    }),
  );

export type DeleteRelationalDatabaseSnapshotRequest =
  typeof DeleteRelationalDatabaseSnapshotRequest.Type;

export const DetachCertificateFromDistributionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      distributionName: ResourceName,
    }),
  );

export type DetachCertificateFromDistributionRequest =
  typeof DetachCertificateFromDistributionRequest.Type;

export const DetachDiskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    diskName: ResourceName,
  }),
);

export type DetachDiskRequest = typeof DetachDiskRequest.Type;

export const DetachInstancesFromLoadBalancerRequest =
  AttachInstancesToLoadBalancerRequest;

export type DetachInstancesFromLoadBalancerRequest =
  typeof DetachInstancesFromLoadBalancerRequest.Type;

export const DetachStaticIpRequest = AllocateStaticIpRequest;

export type DetachStaticIpRequest = typeof DetachStaticIpRequest.Type;

export const ExportSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceSnapshotName: ResourceName,
  }),
);

export type ExportSnapshotRequest = typeof ExportSnapshotRequest.Type;

export const GetAlarmsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmName: Schema_optionalKey(ResourceName),
    pageToken: Schema_optionalKey(Schema_String),
    monitoredResourceName: Schema_optionalKey(ResourceName),
  }),
);

export type GetAlarmsRequest = typeof GetAlarmsRequest.Type;

export const GetAutoSnapshotsRequest = CreateGUISessionAccessDetailsRequest;

export type GetAutoSnapshotsRequest = typeof GetAutoSnapshotsRequest.Type;

export const GetCostEstimateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: ResourceName,
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetCostEstimateRequest = typeof GetCostEstimateRequest.Type;

export const GetDiskRequest = DetachDiskRequest;

export type GetDiskRequest = typeof GetDiskRequest.Type;

export const GetDiskSnapshotRequest = DeleteDiskSnapshotRequest;

export type GetDiskSnapshotRequest = typeof GetDiskSnapshotRequest.Type;

export const GetDistributionLatestCacheResetRequest = DeleteDistributionRequest;

export type GetDistributionLatestCacheResetRequest =
  typeof GetDistributionLatestCacheResetRequest.Type;

export const GetDistributionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    distributionName: Schema_optionalKey(ResourceName),
    pageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDistributionsRequest = typeof GetDistributionsRequest.Type;

export const GetInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: ResourceName,
    includeHealthStatus: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetInstanceRequest = typeof GetInstanceRequest.Type;

export const GetInstancePortStatesRequest = DeleteKnownHostKeysRequest;

export type GetInstancePortStatesRequest =
  typeof GetInstancePortStatesRequest.Type;

export const GetInstanceSnapshotRequest = DeleteInstanceSnapshotRequest;

export type GetInstanceSnapshotRequest = typeof GetInstanceSnapshotRequest.Type;

export const GetInstanceStateRequest = DeleteKnownHostKeysRequest;

export type GetInstanceStateRequest = typeof GetInstanceStateRequest.Type;

export const GetKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyPairName: ResourceName,
  }),
);

export type GetKeyPairRequest = typeof GetKeyPairRequest.Type;

export const GetLoadBalancerRequest = DeleteLoadBalancerRequest;

export type GetLoadBalancerRequest = typeof GetLoadBalancerRequest.Type;

export const GetLoadBalancerTlsCertificatesRequest = DeleteLoadBalancerRequest;

export type GetLoadBalancerTlsCertificatesRequest =
  typeof GetLoadBalancerTlsCertificatesRequest.Type;

export const GetOperationsForResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceName: ResourceName,
      pageToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetOperationsForResourceRequest =
  typeof GetOperationsForResourceRequest.Type;

export const GetRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
    }),
);

export type GetRelationalDatabaseRequest =
  typeof GetRelationalDatabaseRequest.Type;

export const GetRelationalDatabaseEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      durationInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      pageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseEventsRequest =
  typeof GetRelationalDatabaseEventsRequest.Type;

export const GetRelationalDatabaseLogEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      logStreamName: Schema_String,
      startTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      startFromHead: Schema_optionalKey(Schema_Boolean),
      pageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseLogEventsRequest =
  typeof GetRelationalDatabaseLogEventsRequest.Type;

export const GetRelationalDatabaseLogStreamsRequest =
  GetRelationalDatabaseRequest;

export type GetRelationalDatabaseLogStreamsRequest =
  typeof GetRelationalDatabaseLogStreamsRequest.Type;

export const GetRelationalDatabaseParametersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      pageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseParametersRequest =
  typeof GetRelationalDatabaseParametersRequest.Type;

export const GetRelationalDatabaseSnapshotRequest =
  DeleteRelationalDatabaseSnapshotRequest;

export type GetRelationalDatabaseSnapshotRequest =
  typeof GetRelationalDatabaseSnapshotRequest.Type;

export const GetStaticIpRequest = AllocateStaticIpRequest;

export type GetStaticIpRequest = typeof GetStaticIpRequest.Type;

export const ImportKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyPairName: ResourceName,
    publicKeyBase64: Schema_String,
  }),
);

export type ImportKeyPairRequest = typeof ImportKeyPairRequest.Type;

export const RebootInstanceRequest = DeleteKnownHostKeysRequest;

export type RebootInstanceRequest = typeof RebootInstanceRequest.Type;

export const RebootRelationalDatabaseRequest = GetRelationalDatabaseRequest;

export type RebootRelationalDatabaseRequest =
  typeof RebootRelationalDatabaseRequest.Type;

export const ReleaseStaticIpRequest = AllocateStaticIpRequest;

export type ReleaseStaticIpRequest = typeof ReleaseStaticIpRequest.Type;

export const ResetDistributionCacheRequest = DeleteDistributionRequest;

export type ResetDistributionCacheRequest =
  typeof ResetDistributionCacheRequest.Type;

export const StartGUISessionRequest = CreateGUISessionAccessDetailsRequest;

export type StartGUISessionRequest = typeof StartGUISessionRequest.Type;

export const StartRelationalDatabaseRequest = GetRelationalDatabaseRequest;

export type StartRelationalDatabaseRequest =
  typeof StartRelationalDatabaseRequest.Type;

export const StopGUISessionRequest = CreateGUISessionAccessDetailsRequest;

export type StopGUISessionRequest = typeof StopGUISessionRequest.Type;

export const StopInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: ResourceName,
    force: Schema_optionalKey(Schema_Boolean),
  }),
);

export type StopInstanceRequest = typeof StopInstanceRequest.Type;

export const StopRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      relationalDatabaseSnapshotName: Schema_optionalKey(ResourceName),
    }),
);

export type StopRelationalDatabaseRequest =
  typeof StopRelationalDatabaseRequest.Type;

export const UpdateDistributionBundleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      distributionName: Schema_optionalKey(ResourceName),
      bundleId: Schema_optionalKey(Schema_String),
    }),
);

export type UpdateDistributionBundleRequest =
  typeof UpdateDistributionBundleRequest.Type;

export const UpdateRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      masterUserPassword: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      rotateMasterUserPassword: Schema_optionalKey(Schema_Boolean),
      preferredBackupWindow: Schema_optionalKey(Schema_String),
      preferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      enableBackupRetention: Schema_optionalKey(Schema_Boolean),
      disableBackupRetention: Schema_optionalKey(Schema_Boolean),
      publiclyAccessible: Schema_optionalKey(Schema_Boolean),
      applyImmediately: Schema_optionalKey(Schema_Boolean),
      caCertificateIdentifier: Schema_optionalKey(Schema_String),
      relationalDatabaseBlueprintId: Schema_optionalKey(Schema_String),
    }),
);

export type UpdateRelationalDatabaseRequest =
  typeof UpdateRelationalDatabaseRequest.Type;

export const LoadBalancerTlsPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    isDefault: Schema_optionalKey(Schema_Boolean),
    description: Schema_optionalKey(Schema_String),
    protocols: Schema_optionalKey(Schema_Array(Schema_String)),
    ciphers: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "LoadBalancerTlsPolicy" }),
);

export type LoadBalancerTlsPolicy = typeof LoadBalancerTlsPolicy.Type;

export const RelationalDatabaseEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resource: Schema_optionalKey(ResourceName),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: Schema_optionalKey(Schema_String),
    eventCategories: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "RelationalDatabaseEvent" }),
);

export type RelationalDatabaseEvent = typeof RelationalDatabaseEvent.Type;

export const PasswordData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ciphertext: Schema_optionalKey(Schema_String),
    keyPairName: Schema_optionalKey(ResourceName),
  }).annotate({ identifier: "PasswordData" }),
);

export type PasswordData = typeof PasswordData.Type;

export const LoadBalancerTlsCertificateSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(ResourceName),
      isAttached: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LoadBalancerTlsCertificateSummary" }),
  );

export type LoadBalancerTlsCertificateSummary =
  typeof LoadBalancerTlsCertificateSummary.Type;

export const AttachDiskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    diskName: ResourceName,
    instanceName: ResourceName,
    diskPath: NonEmptyString,
    autoMounting: Schema_optionalKey(Schema_Boolean),
  }),
);

export type AttachDiskRequest = typeof AttachDiskRequest.Type;

export const GetOperationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operationId: NonEmptyString,
  }),
);

export type GetOperationRequest = typeof GetOperationRequest.Type;

export const BucketBundle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundleId: Schema_optionalKey(NonEmptyString),
    name: Schema_optionalKey(NonEmptyString),
    price: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    storagePerMonthInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    transferPerMonthInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isActive: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "BucketBundle" }),
);

export type BucketBundle = typeof BucketBundle.Type;

export const InstanceAttributeUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundleId: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "InstanceAttributeUpdates" }),
);

export type InstanceAttributeUpdates = typeof InstanceAttributeUpdates.Type;

export const ResourceReceivingAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(NonEmptyString),
    resourceType: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "ResourceReceivingAccess" }),
);

export type ResourceReceivingAccess = typeof ResourceReceivingAccess.Type;

export const BucketState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(NonEmptyString),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BucketState" }),
);

export type BucketState = typeof BucketState.Type;

export const DiskMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    originalDiskPath: Schema_optionalKey(NonEmptyString),
    newDiskName: Schema_optionalKey(ResourceName),
  }).annotate({ identifier: "DiskMap" }),
);

export type DiskMap = typeof DiskMap.Type;

export const DestinationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(NonEmptyString),
    service: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "DestinationInfo" }),
);

export type DestinationInfo = typeof DestinationInfo.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    zoneName: Schema_optionalKey(NonEmptyString),
    state: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const RelationalDatabaseEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    address: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "RelationalDatabaseEndpoint" }),
);

export type RelationalDatabaseEndpoint = typeof RelationalDatabaseEndpoint.Type;

export const PendingMaintenanceAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(NonEmptyString),
    description: Schema_optionalKey(NonEmptyString),
    currentApplyDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PendingMaintenanceAction" }),
);

export type PendingMaintenanceAction = typeof PendingMaintenanceAction.Type;

export const DiskInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    path: Schema_optionalKey(NonEmptyString),
    sizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isSystemDisk: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DiskInfo" }),
);

export type DiskInfo = typeof DiskInfo.Type;

export const CopySnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceSnapshotName: Schema_optionalKey(ResourceName),
    sourceResourceName: Schema_optionalKey(Schema_String),
    restoreDate: Schema_optionalKey(Schema_String),
    useLatestRestorableAutoSnapshot: Schema_optionalKey(Schema_Boolean),
    targetSnapshotName: ResourceName,
    sourceRegion: RegionName,
  }),
);

export type CopySnapshotRequest = typeof CopySnapshotRequest.Type;

export const ResourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availabilityZone: Schema_optionalKey(Schema_String),
    regionName: Schema_optionalKey(RegionName),
  }).annotate({ identifier: "ResourceLocation" }),
);

export type ResourceLocation = typeof ResourceLocation.Type;

export const CreateBucketAccessKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketName: BucketName,
    }),
);

export type CreateBucketAccessKeyRequest =
  typeof CreateBucketAccessKeyRequest.Type;

export const DeleteBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: BucketName,
    forceDelete: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteBucketRequest = typeof DeleteBucketRequest.Type;

export const DeleteBucketAccessKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketName: BucketName,
      accessKeyId: NonEmptyString,
    }),
);

export type DeleteBucketAccessKeyRequest =
  typeof DeleteBucketAccessKeyRequest.Type;

export const GetBucketAccessKeysRequest = CreateBucketAccessKeyRequest;

export type GetBucketAccessKeysRequest = typeof GetBucketAccessKeysRequest.Type;

export const GetBucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_optionalKey(BucketName),
    pageToken: Schema_optionalKey(Schema_String),
    includeConnectedResources: Schema_optionalKey(Schema_Boolean),
    includeCors: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetBucketsRequest = typeof GetBucketsRequest.Type;

export const UpdateBucketBundleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: BucketName,
    bundleId: NonEmptyString,
  }),
);

export type UpdateBucketBundleRequest = typeof UpdateBucketBundleRequest.Type;

export const CreateBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: BucketName,
    bundleId: NonEmptyString,
    tags: Schema_optionalKey(Schema_Array(Tag)),
    enableObjectVersioning: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateBucketRequest = typeof CreateBucketRequest.Type;

export const CreateCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateName: Schema_String,
    domainName: Schema_String,
    subjectAlternativeNames: Schema_optionalKey(Schema_Array(Schema_String)),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateCertificateRequest = typeof CreateCertificateRequest.Type;

export const CreateDiskSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    diskName: Schema_optionalKey(ResourceName),
    diskSnapshotName: ResourceName,
    instanceName: Schema_optionalKey(ResourceName),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateDiskSnapshotRequest = typeof CreateDiskSnapshotRequest.Type;

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_String,
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateDomainRequest = typeof CreateDomainRequest.Type;

export const CreateInstanceSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceSnapshotName: ResourceName,
      instanceName: ResourceName,
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateInstanceSnapshotRequest =
  typeof CreateInstanceSnapshotRequest.Type;

export const CreateKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyPairName: ResourceName,
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateKeyPairRequest = typeof CreateKeyPairRequest.Type;

export const CreateLoadBalancerTlsCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loadBalancerName: ResourceName,
      certificateName: ResourceName,
      certificateDomainName: Schema_String,
      certificateAlternativeNames: Schema_optionalKey(
        Schema_Array(Schema_String),
      ),
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateLoadBalancerTlsCertificateRequest =
  typeof CreateLoadBalancerTlsCertificateRequest.Type;

export const CreateRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      availabilityZone: Schema_optionalKey(Schema_String),
      relationalDatabaseBlueprintId: Schema_String,
      relationalDatabaseBundleId: Schema_String,
      masterDatabaseName: Schema_String,
      masterUsername: Schema_String,
      masterUserPassword: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      preferredBackupWindow: Schema_optionalKey(Schema_String),
      preferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      publiclyAccessible: Schema_optionalKey(Schema_Boolean),
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateRelationalDatabaseRequest =
  typeof CreateRelationalDatabaseRequest.Type;

export const CreateRelationalDatabaseFromSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      availabilityZone: Schema_optionalKey(Schema_String),
      publiclyAccessible: Schema_optionalKey(Schema_Boolean),
      relationalDatabaseSnapshotName: Schema_optionalKey(ResourceName),
      relationalDatabaseBundleId: Schema_optionalKey(Schema_String),
      sourceRelationalDatabaseName: Schema_optionalKey(ResourceName),
      restoreTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      useLatestRestorableTime: Schema_optionalKey(Schema_Boolean),
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateRelationalDatabaseFromSnapshotRequest =
  typeof CreateRelationalDatabaseFromSnapshotRequest.Type;

export const CreateRelationalDatabaseSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      relationalDatabaseSnapshotName: ResourceName,
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateRelationalDatabaseSnapshotRequest =
  typeof CreateRelationalDatabaseSnapshotRequest.Type;

export const DeleteContactMethodRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    protocol: ContactProtocol,
  }),
);

export type DeleteContactMethodRequest = typeof DeleteContactMethodRequest.Type;

export const GetContactMethodsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    protocols: Schema_optionalKey(Schema_Array(ContactProtocol)),
  }),
);

export type GetContactMethodsRequest = typeof GetContactMethodsRequest.Type;

export const CreateContactMethodRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    protocol: ContactProtocol,
    contactEndpoint: StringMax256,
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateContactMethodRequest = typeof CreateContactMethodRequest.Type;

export const DeleteContainerImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: ContainerServiceName,
      image: Schema_String,
    }),
);

export type DeleteContainerImageRequest =
  typeof DeleteContainerImageRequest.Type;

export const DeleteContainerServiceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: ContainerServiceName,
    }),
);

export type DeleteContainerServiceRequest =
  typeof DeleteContainerServiceRequest.Type;

export const GetContainerImagesRequest = DeleteContainerServiceRequest;

export type GetContainerImagesRequest = typeof GetContainerImagesRequest.Type;

export const GetContainerLogRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: ContainerServiceName,
    containerName: Schema_String,
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    filterPattern: Schema_optionalKey(Schema_String),
    pageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetContainerLogRequest = typeof GetContainerLogRequest.Type;

export const GetContainerServiceDeploymentsRequest =
  DeleteContainerServiceRequest;

export type GetContainerServiceDeploymentsRequest =
  typeof GetContainerServiceDeploymentsRequest.Type;

export const GetContainerServicesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: Schema_optionalKey(ContainerServiceName),
    }),
);

export type GetContainerServicesRequest =
  typeof GetContainerServicesRequest.Type;

export const CreateContainerServiceRegistryLoginResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryLogin: Schema_optionalKey(ContainerServiceRegistryLogin),
    }),
  );

export type CreateContainerServiceRegistryLoginResult =
  typeof CreateContainerServiceRegistryLoginResult.Type;

export const CreateLoadBalancerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loadBalancerName: ResourceName,
    instancePort: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    healthCheckPath: Schema_optionalKey(Schema_String),
    certificateName: Schema_optionalKey(ResourceName),
    certificateDomainName: Schema_optionalKey(Schema_String),
    certificateAlternativeNames: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    ipAddressType: Schema_optionalKey(IpAddressType),
    tlsPolicyName: Schema_optionalKey(Schema_String),
  }),
);

export type CreateLoadBalancerRequest = typeof CreateLoadBalancerRequest.Type;

export const DeleteAutoSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: ResourceName,
    date: AutoSnapshotDate,
  }),
);

export type DeleteAutoSnapshotRequest = typeof DeleteAutoSnapshotRequest.Type;

export const DisableAddOnRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    addOnType: AddOnType,
    resourceName: ResourceName,
  }),
);

export type DisableAddOnRequest = typeof DisableAddOnRequest.Type;

export const SetIpAddressTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: ResourceType,
    resourceName: ResourceName,
    ipAddressType: IpAddressType,
    acceptBundleUpdate: Schema_optionalKey(Schema_Boolean),
  }),
);

export type SetIpAddressTypeRequest = typeof SetIpAddressTypeRequest.Type;

export const GetBlueprintsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    includeInactive: Schema_optionalKey(Schema_Boolean),
    pageToken: Schema_optionalKey(Schema_String),
    appCategory: Schema_optionalKey(AppCategory),
  }),
);

export type GetBlueprintsRequest = typeof GetBlueprintsRequest.Type;

export const GetBundlesRequest = GetBlueprintsRequest;

export type GetBundlesRequest = typeof GetBundlesRequest.Type;

export const GetBucketMetricDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: BucketName,
    metricName: BucketMetricName,
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    period: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    statistics: Schema_Array(MetricStatistic),
    unit: MetricUnit,
  }),
);

export type GetBucketMetricDataRequest = typeof GetBucketMetricDataRequest.Type;

export const MetricDatapoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    average: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    maximum: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    minimum: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    sampleCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    sum: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    unit: Schema_optionalKey(MetricUnit),
  }).annotate({ identifier: "MetricDatapoint" }),
);

export type MetricDatapoint = typeof MetricDatapoint.Type;

export const GetCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateStatuses: Schema_optionalKey(Schema_Array(CertificateStatus)),
    includeCertificateDetails: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    certificateName: Schema_optionalKey(Schema_String),
    pageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetCertificatesRequest = typeof GetCertificatesRequest.Type;

export const GetContainerAPIMetadataResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metadata: Schema_optionalKey(Schema_Array(ContainerServiceMetadataEntry)),
    }),
);

export type GetContainerAPIMetadataResult =
  typeof GetContainerAPIMetadataResult.Type;

export const GetContainerImagesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerImages: Schema_optionalKey(Schema_Array(ContainerImage)),
  }),
);

export type GetContainerImagesResult = typeof GetContainerImagesResult.Type;

export const RegisterContainerImageResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      containerImage: Schema_optionalKey(ContainerImage),
    }),
);

export type RegisterContainerImageResult =
  typeof RegisterContainerImageResult.Type;

export const GetContainerLogResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logEvents: Schema_optionalKey(Schema_Array(ContainerServiceLogEvent)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetContainerLogResult = typeof GetContainerLogResult.Type;

export const GetContainerServiceMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: ContainerServiceName,
      metricName: ContainerServiceMetricName,
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      period: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
      statistics: Schema_Array(MetricStatistic),
    }),
  );

export type GetContainerServiceMetricDataRequest =
  typeof GetContainerServiceMetricDataRequest.Type;

export const GetContainerServicePowersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      powers: Schema_optionalKey(Schema_Array(ContainerServicePower)),
    }),
);

export type GetContainerServicePowersResult =
  typeof GetContainerServicePowersResult.Type;

export const GetDistributionBundlesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bundles: Schema_optionalKey(Schema_Array(DistributionBundle)),
    }),
);

export type GetDistributionBundlesResult =
  typeof GetDistributionBundlesResult.Type;

export const GetDistributionMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      distributionName: ResourceName,
      metricName: DistributionMetricName,
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      period: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
      unit: MetricUnit,
      statistics: Schema_Array(MetricStatistic),
    }),
  );

export type GetDistributionMetricDataRequest =
  typeof GetDistributionMetricDataRequest.Type;

export const GetInstanceAccessDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceName: ResourceName,
      protocol: Schema_optionalKey(InstanceAccessProtocol),
    }),
);

export type GetInstanceAccessDetailsRequest =
  typeof GetInstanceAccessDetailsRequest.Type;

export const GetInstanceMetricDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceName: ResourceName,
      metricName: InstanceMetricName,
      period: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      unit: MetricUnit,
      statistics: Schema_Array(MetricStatistic),
    }),
);

export type GetInstanceMetricDataRequest =
  typeof GetInstanceMetricDataRequest.Type;

export const GetInstanceStateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(InstanceState),
  }),
);

export type GetInstanceStateResult = typeof GetInstanceStateResult.Type;

export const GetLoadBalancerMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loadBalancerName: ResourceName,
      metricName: LoadBalancerMetricName,
      period: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      unit: MetricUnit,
      statistics: Schema_Array(MetricStatistic),
    }),
  );

export type GetLoadBalancerMetricDataRequest =
  typeof GetLoadBalancerMetricDataRequest.Type;

export const GetRelationalDatabaseBundlesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundles: Schema_optionalKey(Schema_Array(RelationalDatabaseBundle)),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseBundlesResult =
  typeof GetRelationalDatabaseBundlesResult.Type;

export const GetRelationalDatabaseLogEventsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceLogEvents: Schema_optionalKey(Schema_Array(LogEvent)),
      nextBackwardToken: Schema_optionalKey(Schema_String),
      nextForwardToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseLogEventsResult =
  typeof GetRelationalDatabaseLogEventsResult.Type;

export const GetRelationalDatabaseMasterUserPasswordRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      passwordVersion: Schema_optionalKey(RelationalDatabasePasswordVersion),
    }),
  );

export type GetRelationalDatabaseMasterUserPasswordRequest =
  typeof GetRelationalDatabaseMasterUserPasswordRequest.Type;

export const GetRelationalDatabaseMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      metricName: RelationalDatabaseMetricName,
      period: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      unit: MetricUnit,
      statistics: Schema_Array(MetricStatistic),
    }),
  );

export type GetRelationalDatabaseMetricDataRequest =
  typeof GetRelationalDatabaseMetricDataRequest.Type;

export const GetRelationalDatabaseParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      parameters: Schema_optionalKey(Schema_Array(RelationalDatabaseParameter)),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseParametersResult =
  typeof GetRelationalDatabaseParametersResult.Type;

export const UpdateRelationalDatabaseParametersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseName: ResourceName,
      parameters: Schema_Array(RelationalDatabaseParameter),
    }),
  );

export type UpdateRelationalDatabaseParametersRequest =
  typeof UpdateRelationalDatabaseParametersRequest.Type;

export const GetSetupHistoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: ResourceName,
    pageToken: Schema_optionalKey(SetupHistoryPageToken),
  }),
);

export type GetSetupHistoryRequest = typeof GetSetupHistoryRequest.Type;

export const PutAlarmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmName: ResourceName,
    metricName: MetricName,
    monitoredResourceName: ResourceName,
    comparisonOperator: ComparisonOperator,
    threshold: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    evaluationPeriods: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    datapointsToAlarm: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    treatMissingData: Schema_optionalKey(TreatMissingData),
    contactProtocols: Schema_optionalKey(Schema_Array(ContactProtocol)),
    notificationTriggers: Schema_optionalKey(Schema_Array(AlarmState)),
    notificationEnabled: Schema_optionalKey(Schema_Boolean),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type PutAlarmRequest = typeof PutAlarmRequest.Type;

export const TestAlarmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmName: ResourceName,
    state: AlarmState,
  }),
);

export type TestAlarmRequest = typeof TestAlarmRequest.Type;

export const RegisterContainerImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: ContainerServiceName,
      label: ContainerLabel,
      digest: Schema_String,
    }),
);

export type RegisterContainerImageRequest =
  typeof RegisterContainerImageRequest.Type;

export const SendContactMethodVerificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      protocol: ContactMethodVerificationProtocol,
    }),
  );

export type SendContactMethodVerificationRequest =
  typeof SendContactMethodVerificationRequest.Type;

export const SetResourceAccessForBucketRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceName: ResourceName,
      bucketName: BucketName,
      access: ResourceBucketAccess,
    }),
  );

export type SetResourceAccessForBucketRequest =
  typeof SetResourceAccessForBucketRequest.Type;

export const SetupInstanceHttpsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: ResourceName,
    emailAddress: EmailAddress,
    domainNames: Schema_Array(SetupDomainName).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    certificateProvider: CertificateProvider,
  }),
);

export type SetupInstanceHttpsRequest = typeof SetupInstanceHttpsRequest.Type;

export const SetupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: Schema_optionalKey(ResourceName),
    domainNames: Schema_optionalKey(
      Schema_Array(SetupDomainName).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    certificateProvider: Schema_optionalKey(CertificateProvider),
  }).annotate({ identifier: "SetupRequest" }),
);

export type SetupRequest = typeof SetupRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: ResourceName,
    resourceArn: Schema_optionalKey(ResourceArn),
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: ResourceName,
    resourceArn: Schema_optionalKey(ResourceArn),
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const MonitoredResourceInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(ResourceArn),
    name: Schema_optionalKey(ResourceName),
    resourceType: Schema_optionalKey(ResourceType),
  }).annotate({ identifier: "MonitoredResourceInfo" }),
);

export type MonitoredResourceInfo = typeof MonitoredResourceInfo.Type;

export const UpdateInstanceMetadataOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceName: ResourceName,
      httpTokens: Schema_optionalKey(HttpTokens),
      httpEndpoint: Schema_optionalKey(HttpEndpoint),
      httpPutResponseHopLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      httpProtocolIpv6: Schema_optionalKey(HttpProtocolIpv6),
    }),
  );

export type UpdateInstanceMetadataOptionsRequest =
  typeof UpdateInstanceMetadataOptionsRequest.Type;

export const UpdateLoadBalancerAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loadBalancerName: ResourceName,
      attributeName: LoadBalancerAttributeName,
      attributeValue: StringMax256,
    }),
  );

export type UpdateLoadBalancerAttributeRequest =
  typeof UpdateLoadBalancerAttributeRequest.Type;

export const PortInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fromPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    toPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    protocol: Schema_optionalKey(NetworkProtocol),
    cidrs: Schema_optionalKey(Schema_Array(Schema_String)),
    ipv6Cidrs: Schema_optionalKey(Schema_Array(Schema_String)),
    cidrListAliases: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "PortInfo" }),
);

export type PortInfo = typeof PortInfo.Type;

export const AccessKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessKeyId: Schema_optionalKey(IAMAccessKeyId),
    secretAccessKey: Schema_optionalKey(NonEmptyString),
    status: Schema_optionalKey(StatusType),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUsed: Schema_optionalKey(AccessKeyLastUsed),
  }).annotate({ identifier: "AccessKey" }),
);

export type AccessKey = typeof AccessKey.Type;

export const InstanceEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceName: ResourceName,
    instanceType: NonEmptyString,
    portInfoSource: PortInfoSourceType,
    userData: Schema_optionalKey(Schema_String),
    availabilityZone: Schema_String,
  }).annotate({ identifier: "InstanceEntry" }),
);

export type InstanceEntry = typeof InstanceEntry.Type;

export const PrivateRegistryAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ecrImagePullerRole: Schema_optionalKey(
        ContainerServiceECRImagePullerRoleRequest,
      ),
    }).annotate({ identifier: "PrivateRegistryAccessRequest" }),
);

export type PrivateRegistryAccessRequest =
  typeof PrivateRegistryAccessRequest.Type;

export const EndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerName: Schema_String,
    containerPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    healthCheck: Schema_optionalKey(ContainerServiceHealthCheckConfig),
  }).annotate({ identifier: "EndpointRequest" }),
);

export type EndpointRequest = typeof EndpointRequest.Type;

export const ContainerServiceEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerName: Schema_optionalKey(Schema_String),
    containerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    healthCheck: Schema_optionalKey(ContainerServiceHealthCheckConfig),
  }).annotate({ identifier: "ContainerServiceEndpoint" }),
);

export type ContainerServiceEndpoint = typeof ContainerServiceEndpoint.Type;

export const InputOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    regionName: Schema_optionalKey(RegionName),
    protocolPolicy: Schema_optionalKey(OriginProtocolPolicyEnum),
    responseTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ipAddressType: Schema_optionalKey(OriginIpAddressTypeEnum),
  }).annotate({ identifier: "InputOrigin" }),
);

export type InputOrigin = typeof InputOrigin.Type;

export const Origin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    resourceType: Schema_optionalKey(ResourceType),
    regionName: Schema_optionalKey(RegionName),
    protocolPolicy: Schema_optionalKey(OriginProtocolPolicyEnum),
    responseTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ipAddressType: Schema_optionalKey(OriginIpAddressTypeEnum),
    isPrivateOriginAccessEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Origin" }),
);

export type Origin = typeof Origin.Type;

export const CacheBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    behavior: Schema_optionalKey(BehaviorEnum),
  }).annotate({ identifier: "CacheBehavior" }),
);

export type CacheBehavior = typeof CacheBehavior.Type;

export const CacheBehaviorPerPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_optionalKey(Schema_String),
    behavior: Schema_optionalKey(BehaviorEnum),
  }).annotate({ identifier: "CacheBehaviorPerPath" }),
);

export type CacheBehaviorPerPath = typeof CacheBehaviorPerPath.Type;

export const DomainEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(NonEmptyString),
    name: Schema_optionalKey(Schema_String),
    target: Schema_optionalKey(Schema_String),
    isAlias: Schema_optionalKey(Schema_Boolean),
    type: Schema_optionalKey(Schema_String),
    options: Schema_optionalKey(DomainEntryOptions),
  }).annotate({ identifier: "DomainEntry" }),
);

export type DomainEntry = typeof DomainEntry.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(NonEmptyString),
    url: Schema_optionalKey(SensitiveNonEmptyString),
    isPrimary: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const AutoSnapshotDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    date: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(AutoSnapshotStatus),
    fromAttachedDisks: Schema_optionalKey(Schema_Array(AttachedDisk)),
  }).annotate({ identifier: "AutoSnapshotDetails" }),
);

export type AutoSnapshotDetails = typeof AutoSnapshotDetails.Type;

export const Blueprint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintId: Schema_optionalKey(NonEmptyString),
    name: Schema_optionalKey(ResourceName),
    group: Schema_optionalKey(NonEmptyString),
    type: Schema_optionalKey(BlueprintType),
    description: Schema_optionalKey(Schema_String),
    isActive: Schema_optionalKey(Schema_Boolean),
    minPower: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    version: Schema_optionalKey(Schema_String),
    versionCode: Schema_optionalKey(Schema_String),
    productUrl: Schema_optionalKey(Schema_String),
    licenseUrl: Schema_optionalKey(Schema_String),
    platform: Schema_optionalKey(InstancePlatform),
    appCategory: Schema_optionalKey(AppCategory),
  }).annotate({ identifier: "Blueprint" }),
);

export type Blueprint = typeof Blueprint.Type;

export const Bundle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    price: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    cpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    diskSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    bundleId: Schema_optionalKey(NonEmptyString),
    instanceType: Schema_optionalKey(Schema_String),
    isActive: Schema_optionalKey(Schema_Boolean),
    name: Schema_optionalKey(Schema_String),
    power: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ramSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    transferPerMonthInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    supportedPlatforms: Schema_optionalKey(Schema_Array(InstancePlatform)),
    supportedAppCategories: Schema_optionalKey(Schema_Array(AppCategory)),
    publicIpv4AddressCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "Bundle" }),
);

export type Bundle = typeof Bundle.Type;

export const AccountLevelBpaSync = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(AccountLevelBpaSyncStatus),
    lastSyncedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: Schema_optionalKey(BPAStatusMessage),
    bpaImpactsLightsail: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AccountLevelBpaSync" }),
);

export type AccountLevelBpaSync = typeof AccountLevelBpaSync.Type;

export const InstancePortState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fromPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    toPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    protocol: Schema_optionalKey(NetworkProtocol),
    state: Schema_optionalKey(PortState),
    cidrs: Schema_optionalKey(Schema_Array(Schema_String)),
    ipv6Cidrs: Schema_optionalKey(Schema_Array(Schema_String)),
    cidrListAliases: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "InstancePortState" }),
);

export type InstancePortState = typeof InstancePortState.Type;

export const PartnerInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enrolledAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tierName: Schema_optionalKey(TierName),
    status: PartnerStatus,
  }).annotate({ identifier: "PartnerInfo" }),
);

export type PartnerInfo = typeof PartnerInfo.Type;

export const RelationalDatabaseBlueprint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      blueprintId: Schema_optionalKey(Schema_String),
      engine: Schema_optionalKey(RelationalDatabaseEngine),
      engineVersion: Schema_optionalKey(Schema_String),
      engineDescription: Schema_optionalKey(Schema_String),
      engineVersionDescription: Schema_optionalKey(Schema_String),
      isEngineDefault: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "RelationalDatabaseBlueprint" }),
);

export type RelationalDatabaseBlueprint =
  typeof RelationalDatabaseBlueprint.Type;

export const SetupExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    command: Schema_optionalKey(Schema_String),
    dateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    name: Schema_optionalKey(NonEmptyString),
    status: Schema_optionalKey(SetupStatus),
    standardError: Schema_optionalKey(Schema_String),
    standardOutput: Schema_optionalKey(Schema_String),
    version: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SetupExecutionDetails" }),
);

export type SetupExecutionDetails = typeof SetupExecutionDetails.Type;

export const AccessRules = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    getObject: Schema_optionalKey(AccessType),
    allowPublicOverrides: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AccessRules" }),
);

export type AccessRules = typeof AccessRules.Type;

export const BucketAccessLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    destination: Schema_optionalKey(BucketName),
    prefix: Schema_optionalKey(BucketAccessLogPrefix),
  }).annotate({ identifier: "BucketAccessLogConfig" }),
);

export type BucketAccessLogConfig = typeof BucketAccessLogConfig.Type;

export const ContainerServiceStateDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      code: Schema_optionalKey(ContainerServiceStateDetailCode),
      message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ContainerServiceStateDetail" }),
);

export type ContainerServiceStateDetail =
  typeof ContainerServiceStateDetail.Type;

export const PrivateRegistryAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ecrImagePullerRole: Schema_optionalKey(ContainerServiceECRImagePullerRole),
  }).annotate({ identifier: "PrivateRegistryAccess" }),
);

export type PrivateRegistryAccess = typeof PrivateRegistryAccess.Type;

export const AutoSnapshotAddOnRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotTimeOfDay: Schema_optionalKey(TimeOfDay),
  }).annotate({ identifier: "AutoSnapshotAddOnRequest" }),
);

export type AutoSnapshotAddOnRequest = typeof AutoSnapshotAddOnRequest.Type;

export const AddOn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(Schema_String),
    snapshotTimeOfDay: Schema_optionalKey(TimeOfDay),
    nextSnapshotTimeOfDay: Schema_optionalKey(TimeOfDay),
    threshold: Schema_optionalKey(Schema_String),
    duration: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AddOn" }),
);

export type AddOn = typeof AddOn.Type;

export const CookieObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    option: Schema_optionalKey(ForwardValues),
    cookiesAllowList: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "CookieObject" }),
);

export type CookieObject = typeof CookieObject.Type;

export const HeaderObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    option: Schema_optionalKey(ForwardValues),
    headersAllowList: Schema_optionalKey(Schema_Array(HeaderEnum)),
  }).annotate({ identifier: "HeaderObject" }),
);

export type HeaderObject = typeof HeaderObject.Type;

export const WafAtpConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loginPath: Schema_optionalKey(Schema_String),
    payloadType: Schema_optionalKey(WafPayloadTypeEnum),
    usernameField: Schema_optionalKey(Schema_String),
    passwordField: Schema_optionalKey(Schema_String),
    responseInspection: Schema_optionalKey(WafResponseInspection),
  }).annotate({ identifier: "WafAtpConfig" }),
);

export type WafAtpConfig = typeof WafAtpConfig.Type;

export const WafAcfpConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    payloadType: Schema_optionalKey(WafPayloadTypeEnum),
    creationPath: Schema_optionalKey(Schema_String),
    registrationPagePath: Schema_optionalKey(Schema_String),
    responseInspection: Schema_optionalKey(WafResponseInspection),
  }).annotate({ identifier: "WafAcfpConfig" }),
);

export type WafAcfpConfig = typeof WafAcfpConfig.Type;

export const WafBotControlConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inspectionLevel: Schema_optionalKey(WafInspectionLevelEnum),
  }).annotate({ identifier: "WafBotControlConfig" }),
);

export type WafBotControlConfig = typeof WafBotControlConfig.Type;

export const CloudFormationStackRecordSourceInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceType: Schema_optionalKey(CloudFormationStackRecordSourceType),
      name: Schema_optionalKey(NonEmptyString),
      arn: Schema_optionalKey(NonEmptyString),
    }).annotate({ identifier: "CloudFormationStackRecordSourceInfo" }),
  );

export type CloudFormationStackRecordSourceInfo =
  typeof CloudFormationStackRecordSourceInfo.Type;

export const InstanceMetadataOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(InstanceMetadataState),
    httpTokens: Schema_optionalKey(HttpTokens),
    httpEndpoint: Schema_optionalKey(HttpEndpoint),
    httpPutResponseHopLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    httpProtocolIpv6: Schema_optionalKey(HttpProtocolIpv6),
  }).annotate({ identifier: "InstanceMetadataOptions" }),
);

export type InstanceMetadataOptions = typeof InstanceMetadataOptions.Type;

export const InstanceHealthSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: Schema_optionalKey(ResourceName),
    instanceHealth: Schema_optionalKey(InstanceHealthState),
    instanceHealthReason: Schema_optionalKey(InstanceHealthReason),
  }).annotate({ identifier: "InstanceHealthSummary" }),
);

export type InstanceHealthSummary = typeof InstanceHealthSummary.Type;

export const LoadBalancerTlsCertificateDomainValidationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainName: Schema_optionalKey(Schema_String),
      validationStatus: Schema_optionalKey(
        LoadBalancerTlsCertificateDomainStatus,
      ),
    }).annotate({
      identifier: "LoadBalancerTlsCertificateDomainValidationOption",
    }),
  );

export type LoadBalancerTlsCertificateDomainValidationOption =
  typeof LoadBalancerTlsCertificateDomainValidationOption.Type;

export const BucketCorsRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(BucketCorsRuleId),
    allowedMethods: Schema_Array(BucketCorsAllowedMethod),
    allowedOrigins: Schema_Array(Schema_String),
    allowedHeaders: Schema_optionalKey(Schema_Array(Schema_String)),
    exposeHeaders: Schema_optionalKey(Schema_Array(Schema_String)),
    maxAgeSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "BucketCorsRule" }),
);

export type BucketCorsRule = typeof BucketCorsRule.Type;

export const PortMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ContainerServiceProtocol).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "PortMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PortMap = typeof PortMap.Type;

export const EstimateByTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usageCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    pricingUnit: Schema_optionalKey(PricingUnit),
    unit: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currency: Schema_optionalKey(Currency),
    timePeriod: Schema_optionalKey(TimePeriod),
  }).annotate({ identifier: "EstimateByTime" }),
);

export type EstimateByTime = typeof EstimateByTime.Type;

export const NameServersUpdateState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(NameServersUpdateStateCode),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "NameServersUpdateState" }),
);

export type NameServersUpdateState = typeof NameServersUpdateState.Type;

export const R53HostedZoneDeletionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(R53HostedZoneDeletionStateCode),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "R53HostedZoneDeletionState" }),
);

export type R53HostedZoneDeletionState = typeof R53HostedZoneDeletionState.Type;

export const InstancePortInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fromPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    toPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    protocol: Schema_optionalKey(NetworkProtocol),
    accessFrom: Schema_optionalKey(Schema_String),
    accessType: Schema_optionalKey(PortAccessType),
    commonName: Schema_optionalKey(Schema_String),
    accessDirection: Schema_optionalKey(AccessDirection),
    cidrs: Schema_optionalKey(Schema_Array(Schema_String)),
    ipv6Cidrs: Schema_optionalKey(Schema_Array(Schema_String)),
    cidrListAliases: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "InstancePortInfo" }),
);

export type InstancePortInfo = typeof InstancePortInfo.Type;

export const InstanceHealthStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(InstanceHealthStatusDetailName),
    status: Schema_optionalKey(InstanceHealthStatusDetailValue),
    impairedSince: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InstanceHealthStatusDetail" }),
);

export type InstanceHealthStatusDetail = typeof InstanceHealthStatusDetail.Type;

export const LoadBalancerTlsCertificateDnsRecordCreationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      code: Schema_optionalKey(
        LoadBalancerTlsCertificateDnsRecordCreationStateCode,
      ),
      message: Schema_optionalKey(Schema_String),
    }).annotate({
      identifier: "LoadBalancerTlsCertificateDnsRecordCreationState",
    }),
  );

export type LoadBalancerTlsCertificateDnsRecordCreationState =
  typeof LoadBalancerTlsCertificateDnsRecordCreationState.Type;

export const DnsRecordCreationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(DnsRecordCreationStateCode),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DnsRecordCreationState" }),
);

export type DnsRecordCreationState = typeof DnsRecordCreationState.Type;

export const GetLoadBalancerTlsPoliciesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tlsPolicies: Schema_optionalKey(Schema_Array(LoadBalancerTlsPolicy)),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetLoadBalancerTlsPoliciesResult =
  typeof GetLoadBalancerTlsPoliciesResult.Type;

export const GetRelationalDatabaseEventsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseEvents: Schema_optionalKey(
        Schema_Array(RelationalDatabaseEvent),
      ),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseEventsResult =
  typeof GetRelationalDatabaseEventsResult.Type;

export const InstanceAccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certKey: Schema_optionalKey(Schema_String),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ipAddress: Schema_optionalKey(IpAddress),
    ipv6Addresses: Schema_optionalKey(Schema_Array(Ipv6Address)),
    password: Schema_optionalKey(Schema_String),
    passwordData: Schema_optionalKey(PasswordData),
    privateKey: Schema_optionalKey(Schema_String),
    protocol: Schema_optionalKey(InstanceAccessProtocol),
    instanceName: Schema_optionalKey(ResourceName),
    username: Schema_optionalKey(Schema_String),
    hostKeys: Schema_optionalKey(Schema_Array(HostKeyAttributes)),
  }).annotate({ identifier: "InstanceAccessDetails" }),
);

export type InstanceAccessDetails = typeof InstanceAccessDetails.Type;

export const GetBucketBundlesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundles: Schema_optionalKey(Schema_Array(BucketBundle)),
  }),
);

export type GetBucketBundlesResult = typeof GetBucketBundlesResult.Type;

export const StartInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: ResourceName,
    attributeUpdates: Schema_optionalKey(InstanceAttributeUpdates),
  }),
);

export type StartInstanceRequest = typeof StartInstanceRequest.Type;

export const AttachedDiskMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(DiskMap)).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern)).annotate({
      identifier: "AttachedDiskMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttachedDiskMap = typeof AttachedDiskMap.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    continentCode: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Schema_String),
    displayName: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(RegionName),
    availabilityZones: Schema_optionalKey(Schema_Array(AvailabilityZone)),
    relationalDatabaseAvailabilityZones: Schema_optionalKey(
      Schema_Array(AvailabilityZone),
    ),
  }).annotate({ identifier: "Region" }),
);

export type Region = typeof Region.Type;

export const InstanceSnapshotInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fromBundleId: Schema_optionalKey(NonEmptyString),
    fromBlueprintId: Schema_optionalKey(NonEmptyString),
    fromDiskInfo: Schema_optionalKey(Schema_Array(DiskInfo)),
  }).annotate({ identifier: "InstanceSnapshotInfo" }),
);

export type InstanceSnapshotInfo = typeof InstanceSnapshotInfo.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(NonEmptyString),
    resourceName: Schema_optionalKey(ResourceName),
    resourceType: Schema_optionalKey(ResourceType),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    isTerminal: Schema_optionalKey(Schema_Boolean),
    operationDetails: Schema_optionalKey(Schema_String),
    operationType: Schema_optionalKey(OperationType),
    status: Schema_optionalKey(OperationStatus),
    statusChangedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    errorCode: Schema_optionalKey(Schema_String),
    errorDetails: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const KeyPair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    fingerprint: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "KeyPair" }),
);

export type KeyPair = typeof KeyPair.Type;

export const ContactMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contactEndpoint: Schema_optionalKey(NonEmptyString),
    status: Schema_optionalKey(ContactMethodStatus),
    protocol: Schema_optionalKey(ContactProtocol),
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    supportCode: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "ContactMethod" }),
);

export type ContactMethod = typeof ContactMethod.Type;

export const DiskSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    sizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    state: Schema_optionalKey(DiskSnapshotState),
    progress: Schema_optionalKey(Schema_String),
    fromDiskName: Schema_optionalKey(ResourceName),
    fromDiskArn: Schema_optionalKey(NonEmptyString),
    fromInstanceName: Schema_optionalKey(ResourceName),
    fromInstanceArn: Schema_optionalKey(NonEmptyString),
    isFromAutoSnapshot: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DiskSnapshot" }),
);

export type DiskSnapshot = typeof DiskSnapshot.Type;

export const RelationalDatabase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    relationalDatabaseBlueprintId: Schema_optionalKey(NonEmptyString),
    relationalDatabaseBundleId: Schema_optionalKey(NonEmptyString),
    masterDatabaseName: Schema_optionalKey(Schema_String),
    hardware: Schema_optionalKey(RelationalDatabaseHardware),
    state: Schema_optionalKey(NonEmptyString),
    secondaryAvailabilityZone: Schema_optionalKey(Schema_String),
    backupRetentionEnabled: Schema_optionalKey(Schema_Boolean),
    pendingModifiedValues: Schema_optionalKey(
      PendingModifiedRelationalDatabaseValues,
    ),
    engine: Schema_optionalKey(NonEmptyString),
    engineVersion: Schema_optionalKey(NonEmptyString),
    latestRestorableTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    masterUsername: Schema_optionalKey(NonEmptyString),
    parameterApplyStatus: Schema_optionalKey(NonEmptyString),
    preferredBackupWindow: Schema_optionalKey(NonEmptyString),
    preferredMaintenanceWindow: Schema_optionalKey(NonEmptyString),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    masterEndpoint: Schema_optionalKey(RelationalDatabaseEndpoint),
    pendingMaintenanceActions: Schema_optionalKey(
      Schema_Array(PendingMaintenanceAction),
    ),
    caCertificateIdentifier: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RelationalDatabase" }),
);

export type RelationalDatabase = typeof RelationalDatabase.Type;

export const RelationalDatabaseSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    engine: Schema_optionalKey(NonEmptyString),
    engineVersion: Schema_optionalKey(NonEmptyString),
    sizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    state: Schema_optionalKey(NonEmptyString),
    fromRelationalDatabaseName: Schema_optionalKey(NonEmptyString),
    fromRelationalDatabaseArn: Schema_optionalKey(NonEmptyString),
    fromRelationalDatabaseBundleId: Schema_optionalKey(Schema_String),
    fromRelationalDatabaseBlueprintId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RelationalDatabaseSnapshot" }),
);

export type RelationalDatabaseSnapshot = typeof RelationalDatabaseSnapshot.Type;

export const StaticIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    ipAddress: Schema_optionalKey(IpAddress),
    attachedTo: Schema_optionalKey(ResourceName),
    isAttached: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "StaticIp" }),
);

export type StaticIp = typeof StaticIp.Type;

export const SetupHistoryResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
  }).annotate({ identifier: "SetupHistoryResource" }),
);

export type SetupHistoryResource = typeof SetupHistoryResource.Type;

export const GetBucketMetricDataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_optionalKey(BucketMetricName),
    metricData: Schema_optionalKey(Schema_Array(MetricDatapoint)),
  }),
);

export type GetBucketMetricDataResult = typeof GetBucketMetricDataResult.Type;

export const GetContainerServiceMetricDataResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricName: Schema_optionalKey(ContainerServiceMetricName),
      metricData: Schema_optionalKey(Schema_Array(MetricDatapoint)),
    }),
  );

export type GetContainerServiceMetricDataResult =
  typeof GetContainerServiceMetricDataResult.Type;

export const GetDistributionMetricDataResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metricName: Schema_optionalKey(DistributionMetricName),
      metricData: Schema_optionalKey(Schema_Array(MetricDatapoint)),
    }),
);

export type GetDistributionMetricDataResult =
  typeof GetDistributionMetricDataResult.Type;

export const GetInstanceMetricDataResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metricName: Schema_optionalKey(InstanceMetricName),
      metricData: Schema_optionalKey(Schema_Array(MetricDatapoint)),
    }),
);

export type GetInstanceMetricDataResult =
  typeof GetInstanceMetricDataResult.Type;

export const GetLoadBalancerMetricDataResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metricName: Schema_optionalKey(LoadBalancerMetricName),
      metricData: Schema_optionalKey(Schema_Array(MetricDatapoint)),
    }),
);

export type GetLoadBalancerMetricDataResult =
  typeof GetLoadBalancerMetricDataResult.Type;

export const GetRelationalDatabaseMetricDataResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricName: Schema_optionalKey(RelationalDatabaseMetricName),
      metricData: Schema_optionalKey(Schema_Array(MetricDatapoint)),
    }),
  );

export type GetRelationalDatabaseMetricDataResult =
  typeof GetRelationalDatabaseMetricDataResult.Type;

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    supportCode: Schema_optionalKey(Schema_String),
    monitoredResourceInfo: Schema_optionalKey(MonitoredResourceInfo),
    comparisonOperator: Schema_optionalKey(ComparisonOperator),
    evaluationPeriods: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    period: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    datapointsToAlarm: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    treatMissingData: Schema_optionalKey(TreatMissingData),
    statistic: Schema_optionalKey(MetricStatistic),
    metricName: Schema_optionalKey(MetricName),
    state: Schema_optionalKey(AlarmState),
    unit: Schema_optionalKey(MetricUnit),
    contactProtocols: Schema_optionalKey(Schema_Array(ContactProtocol)),
    notificationTriggers: Schema_optionalKey(Schema_Array(AlarmState)),
    notificationEnabled: Schema_optionalKey(Schema_Boolean),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "Alarm" }),
);

export type Alarm = typeof Alarm.Type;

export const CloseInstancePublicPortsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portInfo: PortInfo,
      instanceName: ResourceName,
    }),
);

export type CloseInstancePublicPortsRequest =
  typeof CloseInstancePublicPortsRequest.Type;

export const OpenInstancePublicPortsRequest = CloseInstancePublicPortsRequest;

export type OpenInstancePublicPortsRequest =
  typeof OpenInstancePublicPortsRequest.Type;

export const PutInstancePublicPortsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portInfos: Schema_Array(PortInfo),
      instanceName: ResourceName,
    }),
);

export type PutInstancePublicPortsRequest =
  typeof PutInstancePublicPortsRequest.Type;

export const GetBucketAccessKeysResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessKeys: Schema_optionalKey(Schema_Array(AccessKey)),
  }),
);

export type GetBucketAccessKeysResult = typeof GetBucketAccessKeysResult.Type;

export const CreateCloudFormationStackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instances: Schema_Array(InstanceEntry),
    }),
  );

export type CreateCloudFormationStackRequest =
  typeof CreateCloudFormationStackRequest.Type;

export const UpdateContainerServiceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: ContainerServiceName,
      power: Schema_optionalKey(ContainerServicePowerName),
      scale: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      isDisabled: Schema_optionalKey(Schema_Boolean),
      publicDomainNames: Schema_optionalKey(ContainerServicePublicDomains),
      privateRegistryAccess: Schema_optionalKey(PrivateRegistryAccessRequest),
    }),
);

export type UpdateContainerServiceRequest =
  typeof UpdateContainerServiceRequest.Type;

export const CreateDomainEntryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_String,
    domainEntry: DomainEntry,
  }),
);

export type CreateDomainEntryRequest = typeof CreateDomainEntryRequest.Type;

export const DeleteDomainEntryRequest = CreateDomainEntryRequest;

export type DeleteDomainEntryRequest = typeof DeleteDomainEntryRequest.Type;

export const UpdateDomainEntryRequest = CreateDomainEntryRequest;

export type UpdateDomainEntryRequest = typeof UpdateDomainEntryRequest.Type;

export const CreateGUISessionAccessDetailsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceName: Schema_optionalKey(ResourceName),
      status: Schema_optionalKey(Status),
      percentageComplete: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      failureReason: Schema_optionalKey(Schema_String),
      sessions: Schema_optionalKey(Schema_Array(Session)),
    }),
  );

export type CreateGUISessionAccessDetailsResult =
  typeof CreateGUISessionAccessDetailsResult.Type;

export const GetAutoSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: Schema_optionalKey(ResourceName),
    resourceType: Schema_optionalKey(ResourceType),
    autoSnapshots: Schema_optionalKey(Schema_Array(AutoSnapshotDetails)),
  }),
);

export type GetAutoSnapshotsResult = typeof GetAutoSnapshotsResult.Type;

export const GetBlueprintsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprints: Schema_optionalKey(Schema_Array(Blueprint)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetBlueprintsResult = typeof GetBlueprintsResult.Type;

export const GetBundlesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundles: Schema_optionalKey(Schema_Array(Bundle)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetBundlesResult = typeof GetBundlesResult.Type;

export const GetInstancePortStatesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portStates: Schema_optionalKey(Schema_Array(InstancePortState)),
    }),
);

export type GetInstancePortStatesResult =
  typeof GetInstancePortStatesResult.Type;

export const GetProfileResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileType: ProfileType,
    partner: Schema_optionalKey(PartnerInfo),
  }),
);

export type GetProfileResult = typeof GetProfileResult.Type;

export const GetRelationalDatabaseBlueprintsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      blueprints: Schema_optionalKey(Schema_Array(RelationalDatabaseBlueprint)),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseBlueprintsResult =
  typeof GetRelationalDatabaseBlueprintsResult.Type;

export const AddOnRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    addOnType: AddOnType,
    autoSnapshotAddOnRequest: Schema_optionalKey(AutoSnapshotAddOnRequest),
    stopInstanceOnIdleRequest: Schema_optionalKey(StopInstanceOnIdleRequest),
  }).annotate({ identifier: "AddOnRequest" }),
);

export type AddOnRequest = typeof AddOnRequest.Type;

export const Disk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    addOns: Schema_optionalKey(Schema_Array(AddOn)),
    sizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isSystemDisk: Schema_optionalKey(Schema_Boolean),
    iops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    path: Schema_optionalKey(Schema_String),
    state: Schema_optionalKey(DiskState),
    attachedTo: Schema_optionalKey(ResourceName),
    isAttached: Schema_optionalKey(Schema_Boolean),
    attachmentState: Schema_optionalKey(Schema_String),
    gbInUse: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    autoMountStatus: Schema_optionalKey(AutoMountStatus),
  }).annotate({ identifier: "Disk" }),
);

export type Disk = typeof Disk.Type;

export const CacheSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultTTL: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    minimumTTL: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    maximumTTL: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    allowedHTTPMethods: Schema_optionalKey(NonEmptyString),
    cachedHTTPMethods: Schema_optionalKey(NonEmptyString),
    forwardedCookies: Schema_optionalKey(CookieObject),
    forwardedHeaders: Schema_optionalKey(HeaderObject),
    forwardedQueryStrings: Schema_optionalKey(QueryStringObject),
  }).annotate({ identifier: "CacheSettings" }),
);

export type CacheSettings = typeof CacheSettings.Type;

export const WafRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    atpConfig: Schema_optionalKey(WafAtpConfig),
    acfpConfig: Schema_optionalKey(WafAcfpConfig),
    botControlConfig: Schema_optionalKey(WafBotControlConfig),
  }).annotate({ identifier: "WafRule" }),
);

export type WafRule = typeof WafRule.Type;

export const CloudFormationStackRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    state: Schema_optionalKey(RecordState),
    sourceInfo: Schema_optionalKey(
      Schema_Array(CloudFormationStackRecordSourceInfo),
    ),
    destinationInfo: Schema_optionalKey(DestinationInfo),
  }).annotate({ identifier: "CloudFormationStackRecord" }),
);

export type CloudFormationStackRecord = typeof CloudFormationStackRecord.Type;

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    dnsName: Schema_optionalKey(NonEmptyString),
    state: Schema_optionalKey(LoadBalancerState),
    protocol: Schema_optionalKey(LoadBalancerProtocol),
    publicPorts: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    healthCheckPath: Schema_optionalKey(NonEmptyString),
    instancePort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    instanceHealthSummary: Schema_optionalKey(
      Schema_Array(InstanceHealthSummary),
    ),
    tlsCertificateSummaries: Schema_optionalKey(
      Schema_Array(LoadBalancerTlsCertificateSummary),
    ),
    configurationOptions: Schema_optionalKey(LoadBalancerConfigurationOptions),
    ipAddressType: Schema_optionalKey(IpAddressType),
    httpsRedirectionEnabled: Schema_optionalKey(Schema_Boolean),
    tlsPolicyName: Schema_optionalKey(ResourceName),
  }).annotate({ identifier: "LoadBalancer" }),
);

export type LoadBalancer = typeof LoadBalancer.Type;

export const LoadBalancerTlsCertificateRenewalSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      renewalStatus: Schema_optionalKey(
        LoadBalancerTlsCertificateRenewalStatus,
      ),
      domainValidationOptions: Schema_optionalKey(
        Schema_Array(LoadBalancerTlsCertificateDomainValidationOption),
      ),
    }).annotate({ identifier: "LoadBalancerTlsCertificateRenewalSummary" }),
  );

export type LoadBalancerTlsCertificateRenewalSummary =
  typeof LoadBalancerTlsCertificateRenewalSummary.Type;

export const BucketCorsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rules: Schema_optionalKey(
      Schema_Array(BucketCorsRule).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "BucketCorsConfig" }),
);

export type BucketCorsConfig = typeof BucketCorsConfig.Type;

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_optionalKey(Schema_String),
    command: Schema_optionalKey(Schema_Array(Schema_String)),
    environment: Schema_optionalKey(Environment),
    ports: Schema_optionalKey(PortMap),
  }).annotate({ identifier: "Container" }),
);

export type Container = typeof Container.Type;

export const CostEstimate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usageType: Schema_optionalKey(NonEmptyString),
    resultsByTime: Schema_optionalKey(Schema_Array(EstimateByTime)),
  }).annotate({ identifier: "CostEstimate" }),
);

export type CostEstimate = typeof CostEstimate.Type;

export const RegisteredDomainDelegationInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nameServersUpdateState: Schema_optionalKey(NameServersUpdateState),
      r53HostedZoneDeletionState: Schema_optionalKey(
        R53HostedZoneDeletionState,
      ),
    }).annotate({ identifier: "RegisteredDomainDelegationInfo" }),
);

export type RegisteredDomainDelegationInfo =
  typeof RegisteredDomainDelegationInfo.Type;

export const InstanceNetworking = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monthlyTransfer: Schema_optionalKey(MonthlyTransfer),
    ports: Schema_optionalKey(Schema_Array(InstancePortInfo)),
  }).annotate({ identifier: "InstanceNetworking" }),
);

export type InstanceNetworking = typeof InstanceNetworking.Type;

export const InstanceHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(InstanceHealthStatusValue),
    details: Schema_optionalKey(Schema_Array(InstanceHealthStatusDetail)),
  }).annotate({ identifier: "InstanceHealthStatus" }),
);

export type InstanceHealthStatus = typeof InstanceHealthStatus.Type;

export const LoadBalancerTlsCertificateDomainValidationRecord =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(NonEmptyString),
      type: Schema_optionalKey(NonEmptyString),
      value: Schema_optionalKey(NonEmptyString),
      validationStatus: Schema_optionalKey(
        LoadBalancerTlsCertificateDomainStatus,
      ),
      domainName: Schema_optionalKey(Schema_String),
      dnsRecordCreationState: Schema_optionalKey(
        LoadBalancerTlsCertificateDnsRecordCreationState,
      ),
    }).annotate({
      identifier: "LoadBalancerTlsCertificateDomainValidationRecord",
    }),
  );

export type LoadBalancerTlsCertificateDomainValidationRecord =
  typeof LoadBalancerTlsCertificateDomainValidationRecord.Type;

export const DomainValidationRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_optionalKey(Schema_String),
    resourceRecord: Schema_optionalKey(ResourceRecord),
    dnsRecordCreationState: Schema_optionalKey(DnsRecordCreationState),
    validationStatus: Schema_optionalKey(CertificateDomainValidationStatus),
  }).annotate({ identifier: "DomainValidationRecord" }),
);

export type DomainValidationRecord = typeof DomainValidationRecord.Type;

export const GetInstanceAccessDetailsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessDetails: Schema_optionalKey(InstanceAccessDetails),
    }),
);

export type GetInstanceAccessDetailsResult =
  typeof GetInstanceAccessDetailsResult.Type;

export const GetRegionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    regions: Schema_optionalKey(Schema_Array(Region)),
  }),
);

export type GetRegionsResult = typeof GetRegionsResult.Type;

export const ExportSnapshotRecordSourceInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceType: Schema_optionalKey(ExportSnapshotRecordSourceType),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      name: Schema_optionalKey(NonEmptyString),
      arn: Schema_optionalKey(NonEmptyString),
      fromResourceName: Schema_optionalKey(NonEmptyString),
      fromResourceArn: Schema_optionalKey(NonEmptyString),
      instanceSnapshotInfo: Schema_optionalKey(InstanceSnapshotInfo),
      diskSnapshotInfo: Schema_optionalKey(DiskSnapshotInfo),
    }).annotate({ identifier: "ExportSnapshotRecordSourceInfo" }),
);

export type ExportSnapshotRecordSourceInfo =
  typeof ExportSnapshotRecordSourceInfo.Type;

export const AllocateStaticIpResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operations: Schema_optionalKey(Schema_Array(Operation)),
  }),
);

export type AllocateStaticIpResult = typeof AllocateStaticIpResult.Type;

export const AttachCertificateToDistributionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      operation: Schema_optionalKey(Operation),
    }),
  );

export type AttachCertificateToDistributionResult =
  typeof AttachCertificateToDistributionResult.Type;

export const AttachDiskResult = AllocateStaticIpResult;

export type AttachDiskResult = typeof AttachDiskResult.Type;

export const AttachInstancesToLoadBalancerResult = AllocateStaticIpResult;

export type AttachInstancesToLoadBalancerResult =
  typeof AttachInstancesToLoadBalancerResult.Type;

export const AttachLoadBalancerTlsCertificateResult = AllocateStaticIpResult;

export type AttachLoadBalancerTlsCertificateResult =
  typeof AttachLoadBalancerTlsCertificateResult.Type;

export const AttachStaticIpResult = AllocateStaticIpResult;

export type AttachStaticIpResult = typeof AttachStaticIpResult.Type;

export const CloseInstancePublicPortsResult =
  AttachCertificateToDistributionResult;

export type CloseInstancePublicPortsResult =
  typeof CloseInstancePublicPortsResult.Type;

export const CopySnapshotResult = AllocateStaticIpResult;

export type CopySnapshotResult = typeof CopySnapshotResult.Type;

export const CreateBucketAccessKeyResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessKey: Schema_optionalKey(AccessKey),
      operations: Schema_optionalKey(Schema_Array(Operation)),
    }),
);

export type CreateBucketAccessKeyResult =
  typeof CreateBucketAccessKeyResult.Type;

export const CreateCloudFormationStackResult = AllocateStaticIpResult;

export type CreateCloudFormationStackResult =
  typeof CreateCloudFormationStackResult.Type;

export const CreateContactMethodResult = AllocateStaticIpResult;

export type CreateContactMethodResult = typeof CreateContactMethodResult.Type;

export const CreateDiskResult = AllocateStaticIpResult;

export type CreateDiskResult = typeof CreateDiskResult.Type;

export const CreateDiskFromSnapshotResult = AllocateStaticIpResult;

export type CreateDiskFromSnapshotResult =
  typeof CreateDiskFromSnapshotResult.Type;

export const CreateDiskSnapshotResult = AllocateStaticIpResult;

export type CreateDiskSnapshotResult = typeof CreateDiskSnapshotResult.Type;

export const CreateDomainResult = AttachCertificateToDistributionResult;

export type CreateDomainResult = typeof CreateDomainResult.Type;

export const CreateDomainEntryResult = AttachCertificateToDistributionResult;

export type CreateDomainEntryResult = typeof CreateDomainEntryResult.Type;

export const CreateInstanceSnapshotResult = AllocateStaticIpResult;

export type CreateInstanceSnapshotResult =
  typeof CreateInstanceSnapshotResult.Type;

export const CreateInstancesResult = AllocateStaticIpResult;

export type CreateInstancesResult = typeof CreateInstancesResult.Type;

export const CreateInstancesFromSnapshotResult = AllocateStaticIpResult;

export type CreateInstancesFromSnapshotResult =
  typeof CreateInstancesFromSnapshotResult.Type;

export const CreateLoadBalancerResult = AllocateStaticIpResult;

export type CreateLoadBalancerResult = typeof CreateLoadBalancerResult.Type;

export const CreateLoadBalancerTlsCertificateResult = AllocateStaticIpResult;

export type CreateLoadBalancerTlsCertificateResult =
  typeof CreateLoadBalancerTlsCertificateResult.Type;

export const CreateRelationalDatabaseResult = AllocateStaticIpResult;

export type CreateRelationalDatabaseResult =
  typeof CreateRelationalDatabaseResult.Type;

export const CreateRelationalDatabaseFromSnapshotResult =
  AllocateStaticIpResult;

export type CreateRelationalDatabaseFromSnapshotResult =
  typeof CreateRelationalDatabaseFromSnapshotResult.Type;

export const CreateRelationalDatabaseSnapshotResult = AllocateStaticIpResult;

export type CreateRelationalDatabaseSnapshotResult =
  typeof CreateRelationalDatabaseSnapshotResult.Type;

export const DeleteAlarmResult = AllocateStaticIpResult;

export type DeleteAlarmResult = typeof DeleteAlarmResult.Type;

export const DeleteAutoSnapshotResult = AllocateStaticIpResult;

export type DeleteAutoSnapshotResult = typeof DeleteAutoSnapshotResult.Type;

export const DeleteBucketResult = AllocateStaticIpResult;

export type DeleteBucketResult = typeof DeleteBucketResult.Type;

export const DeleteBucketAccessKeyResult = AllocateStaticIpResult;

export type DeleteBucketAccessKeyResult =
  typeof DeleteBucketAccessKeyResult.Type;

export const DeleteCertificateResult = AllocateStaticIpResult;

export type DeleteCertificateResult = typeof DeleteCertificateResult.Type;

export const DeleteContactMethodResult = AllocateStaticIpResult;

export type DeleteContactMethodResult = typeof DeleteContactMethodResult.Type;

export const DeleteDiskResult = AllocateStaticIpResult;

export type DeleteDiskResult = typeof DeleteDiskResult.Type;

export const DeleteDiskSnapshotResult = AllocateStaticIpResult;

export type DeleteDiskSnapshotResult = typeof DeleteDiskSnapshotResult.Type;

export const DeleteDistributionResult = AttachCertificateToDistributionResult;

export type DeleteDistributionResult = typeof DeleteDistributionResult.Type;

export const DeleteDomainResult = AttachCertificateToDistributionResult;

export type DeleteDomainResult = typeof DeleteDomainResult.Type;

export const DeleteDomainEntryResult = AttachCertificateToDistributionResult;

export type DeleteDomainEntryResult = typeof DeleteDomainEntryResult.Type;

export const DeleteInstanceResult = AllocateStaticIpResult;

export type DeleteInstanceResult = typeof DeleteInstanceResult.Type;

export const DeleteInstanceSnapshotResult = AllocateStaticIpResult;

export type DeleteInstanceSnapshotResult =
  typeof DeleteInstanceSnapshotResult.Type;

export const DeleteKeyPairResult = AttachCertificateToDistributionResult;

export type DeleteKeyPairResult = typeof DeleteKeyPairResult.Type;

export const DeleteKnownHostKeysResult = AllocateStaticIpResult;

export type DeleteKnownHostKeysResult = typeof DeleteKnownHostKeysResult.Type;

export const DeleteLoadBalancerResult = AllocateStaticIpResult;

export type DeleteLoadBalancerResult = typeof DeleteLoadBalancerResult.Type;

export const DeleteLoadBalancerTlsCertificateResult = AllocateStaticIpResult;

export type DeleteLoadBalancerTlsCertificateResult =
  typeof DeleteLoadBalancerTlsCertificateResult.Type;

export const DeleteRelationalDatabaseResult = AllocateStaticIpResult;

export type DeleteRelationalDatabaseResult =
  typeof DeleteRelationalDatabaseResult.Type;

export const DeleteRelationalDatabaseSnapshotResult = AllocateStaticIpResult;

export type DeleteRelationalDatabaseSnapshotResult =
  typeof DeleteRelationalDatabaseSnapshotResult.Type;

export const DetachCertificateFromDistributionResult =
  AttachCertificateToDistributionResult;

export type DetachCertificateFromDistributionResult =
  typeof DetachCertificateFromDistributionResult.Type;

export const DetachDiskResult = AllocateStaticIpResult;

export type DetachDiskResult = typeof DetachDiskResult.Type;

export const DetachInstancesFromLoadBalancerResult = AllocateStaticIpResult;

export type DetachInstancesFromLoadBalancerResult =
  typeof DetachInstancesFromLoadBalancerResult.Type;

export const DetachStaticIpResult = AllocateStaticIpResult;

export type DetachStaticIpResult = typeof DetachStaticIpResult.Type;

export const DisableAddOnResult = AllocateStaticIpResult;

export type DisableAddOnResult = typeof DisableAddOnResult.Type;

export const EnableAddOnResult = AllocateStaticIpResult;

export type EnableAddOnResult = typeof EnableAddOnResult.Type;

export const ExportSnapshotResult = AllocateStaticIpResult;

export type ExportSnapshotResult = typeof ExportSnapshotResult.Type;

export const GetOperationResult = AttachCertificateToDistributionResult;

export type GetOperationResult = typeof GetOperationResult.Type;

export const GetOperationsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operations: Schema_optionalKey(Schema_Array(Operation)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetOperationsResult = typeof GetOperationsResult.Type;

export const GetOperationsForResourceResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      operations: Schema_optionalKey(Schema_Array(Operation)),
      nextPageCount: Schema_optionalKey(Schema_String),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetOperationsForResourceResult =
  typeof GetOperationsForResourceResult.Type;

export const ImportKeyPairResult = AttachCertificateToDistributionResult;

export type ImportKeyPairResult = typeof ImportKeyPairResult.Type;

export const OpenInstancePublicPortsResult =
  AttachCertificateToDistributionResult;

export type OpenInstancePublicPortsResult =
  typeof OpenInstancePublicPortsResult.Type;

export const PeerVpcResult = AttachCertificateToDistributionResult;

export type PeerVpcResult = typeof PeerVpcResult.Type;

export const PutAlarmResult = AllocateStaticIpResult;

export type PutAlarmResult = typeof PutAlarmResult.Type;

export const PutInstancePublicPortsResult =
  AttachCertificateToDistributionResult;

export type PutInstancePublicPortsResult =
  typeof PutInstancePublicPortsResult.Type;

export const RebootInstanceResult = AllocateStaticIpResult;

export type RebootInstanceResult = typeof RebootInstanceResult.Type;

export const RebootRelationalDatabaseResult = AllocateStaticIpResult;

export type RebootRelationalDatabaseResult =
  typeof RebootRelationalDatabaseResult.Type;

export const ReleaseStaticIpResult = AllocateStaticIpResult;

export type ReleaseStaticIpResult = typeof ReleaseStaticIpResult.Type;

export const ResetDistributionCacheResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(Schema_String),
      createTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      operation: Schema_optionalKey(Operation),
    }),
);

export type ResetDistributionCacheResult =
  typeof ResetDistributionCacheResult.Type;

export const SendContactMethodVerificationResult = AllocateStaticIpResult;

export type SendContactMethodVerificationResult =
  typeof SendContactMethodVerificationResult.Type;

export const SetIpAddressTypeResult = AllocateStaticIpResult;

export type SetIpAddressTypeResult = typeof SetIpAddressTypeResult.Type;

export const SetResourceAccessForBucketResult = AllocateStaticIpResult;

export type SetResourceAccessForBucketResult =
  typeof SetResourceAccessForBucketResult.Type;

export const SetupInstanceHttpsResult = AllocateStaticIpResult;

export type SetupInstanceHttpsResult = typeof SetupInstanceHttpsResult.Type;

export const StartGUISessionResult = AllocateStaticIpResult;

export type StartGUISessionResult = typeof StartGUISessionResult.Type;

export const StartInstanceResult = AllocateStaticIpResult;

export type StartInstanceResult = typeof StartInstanceResult.Type;

export const StartRelationalDatabaseResult = AllocateStaticIpResult;

export type StartRelationalDatabaseResult =
  typeof StartRelationalDatabaseResult.Type;

export const StopGUISessionResult = AllocateStaticIpResult;

export type StopGUISessionResult = typeof StopGUISessionResult.Type;

export const StopInstanceResult = AllocateStaticIpResult;

export type StopInstanceResult = typeof StopInstanceResult.Type;

export const StopRelationalDatabaseResult = AllocateStaticIpResult;

export type StopRelationalDatabaseResult =
  typeof StopRelationalDatabaseResult.Type;

export const TagResourceResult = AllocateStaticIpResult;

export type TagResourceResult = typeof TagResourceResult.Type;

export const TestAlarmResult = AllocateStaticIpResult;

export type TestAlarmResult = typeof TestAlarmResult.Type;

export const UnpeerVpcResult = AttachCertificateToDistributionResult;

export type UnpeerVpcResult = typeof UnpeerVpcResult.Type;

export const UntagResourceResult = AllocateStaticIpResult;

export type UntagResourceResult = typeof UntagResourceResult.Type;

export const UpdateBucketBundleResult = AllocateStaticIpResult;

export type UpdateBucketBundleResult = typeof UpdateBucketBundleResult.Type;

export const UpdateDistributionResult = AttachCertificateToDistributionResult;

export type UpdateDistributionResult = typeof UpdateDistributionResult.Type;

export const UpdateDistributionBundleResult =
  AttachCertificateToDistributionResult;

export type UpdateDistributionBundleResult =
  typeof UpdateDistributionBundleResult.Type;

export const UpdateDomainEntryResult = AllocateStaticIpResult;

export type UpdateDomainEntryResult = typeof UpdateDomainEntryResult.Type;

export const UpdateInstanceMetadataOptionsResult =
  AttachCertificateToDistributionResult;

export type UpdateInstanceMetadataOptionsResult =
  typeof UpdateInstanceMetadataOptionsResult.Type;

export const UpdateLoadBalancerAttributeResult = AllocateStaticIpResult;

export type UpdateLoadBalancerAttributeResult =
  typeof UpdateLoadBalancerAttributeResult.Type;

export const UpdateRelationalDatabaseResult = AllocateStaticIpResult;

export type UpdateRelationalDatabaseResult =
  typeof UpdateRelationalDatabaseResult.Type;

export const UpdateRelationalDatabaseParametersResult = AllocateStaticIpResult;

export type UpdateRelationalDatabaseParametersResult =
  typeof UpdateRelationalDatabaseParametersResult.Type;

export const CreateKeyPairResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyPair: Schema_optionalKey(KeyPair),
    publicKeyBase64: Schema_optionalKey(Schema_String),
    privateKeyBase64: Schema_optionalKey(Schema_String),
    operation: Schema_optionalKey(Operation),
  }),
);

export type CreateKeyPairResult = typeof CreateKeyPairResult.Type;

export const GetKeyPairResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyPair: Schema_optionalKey(KeyPair),
  }),
);

export type GetKeyPairResult = typeof GetKeyPairResult.Type;

export const GetKeyPairsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyPairs: Schema_optionalKey(Schema_Array(KeyPair)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetKeyPairsResult = typeof GetKeyPairsResult.Type;

export const GetContactMethodsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contactMethods: Schema_optionalKey(Schema_Array(ContactMethod)),
  }),
);

export type GetContactMethodsResult = typeof GetContactMethodsResult.Type;

export const GetDiskSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    diskSnapshot: Schema_optionalKey(DiskSnapshot),
  }),
);

export type GetDiskSnapshotResult = typeof GetDiskSnapshotResult.Type;

export const GetDiskSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    diskSnapshots: Schema_optionalKey(Schema_Array(DiskSnapshot)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDiskSnapshotsResult = typeof GetDiskSnapshotsResult.Type;

export const GetRelationalDatabaseResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relationalDatabase: Schema_optionalKey(RelationalDatabase),
    }),
);

export type GetRelationalDatabaseResult =
  typeof GetRelationalDatabaseResult.Type;

export const GetRelationalDatabasesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relationalDatabases: Schema_optionalKey(Schema_Array(RelationalDatabase)),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetRelationalDatabasesResult =
  typeof GetRelationalDatabasesResult.Type;

export const GetRelationalDatabaseSnapshotResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseSnapshot: Schema_optionalKey(
        RelationalDatabaseSnapshot,
      ),
    }),
  );

export type GetRelationalDatabaseSnapshotResult =
  typeof GetRelationalDatabaseSnapshotResult.Type;

export const GetRelationalDatabaseSnapshotsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relationalDatabaseSnapshots: Schema_optionalKey(
        Schema_Array(RelationalDatabaseSnapshot),
      ),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseSnapshotsResult =
  typeof GetRelationalDatabaseSnapshotsResult.Type;

export const GetStaticIpResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    staticIp: Schema_optionalKey(StaticIp),
  }),
);

export type GetStaticIpResult = typeof GetStaticIpResult.Type;

export const GetStaticIpsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    staticIps: Schema_optionalKey(Schema_Array(StaticIp)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetStaticIpsResult = typeof GetStaticIpsResult.Type;

export const SetupHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operationId: Schema_optionalKey(NonEmptyString),
    request: Schema_optionalKey(SetupRequest),
    resource: Schema_optionalKey(SetupHistoryResource),
    executionDetails: Schema_optionalKey(Schema_Array(SetupExecutionDetails)),
    status: Schema_optionalKey(SetupStatus),
  }).annotate({ identifier: "SetupHistory" }),
);

export type SetupHistory = typeof SetupHistory.Type;

export const GetAlarmsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarms: Schema_optionalKey(Schema_Array(Alarm)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetAlarmsResult = typeof GetAlarmsResult.Type;

export const CreateDiskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    diskName: ResourceName,
    availabilityZone: NonEmptyString,
    sizeInGb: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    addOns: Schema_optionalKey(Schema_Array(AddOnRequest)),
  }),
);

export type CreateDiskRequest = typeof CreateDiskRequest.Type;

export const CreateDiskFromSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      diskName: ResourceName,
      diskSnapshotName: Schema_optionalKey(ResourceName),
      availabilityZone: NonEmptyString,
      sizeInGb: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      tags: Schema_optionalKey(Schema_Array(Tag)),
      addOns: Schema_optionalKey(Schema_Array(AddOnRequest)),
      sourceDiskName: Schema_optionalKey(Schema_String),
      restoreDate: Schema_optionalKey(Schema_String),
      useLatestRestorableAutoSnapshot: Schema_optionalKey(Schema_Boolean),
    }),
);

export type CreateDiskFromSnapshotRequest =
  typeof CreateDiskFromSnapshotRequest.Type;

export const CreateInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceNames: Schema_Array(Schema_String),
    availabilityZone: Schema_String,
    customImageName: Schema_optionalKey(Schema_String.check(schemaPattern)),
    blueprintId: NonEmptyString,
    bundleId: NonEmptyString,
    userData: Schema_optionalKey(Schema_String),
    keyPairName: Schema_optionalKey(ResourceName),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    addOns: Schema_optionalKey(Schema_Array(AddOnRequest)),
    ipAddressType: Schema_optionalKey(IpAddressType),
  }),
);

export type CreateInstancesRequest = typeof CreateInstancesRequest.Type;

export const CreateInstancesFromSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceNames: Schema_Array(Schema_String),
      attachedDiskMapping: Schema_optionalKey(AttachedDiskMap),
      availabilityZone: Schema_String,
      instanceSnapshotName: Schema_optionalKey(ResourceName),
      bundleId: NonEmptyString,
      userData: Schema_optionalKey(Schema_String),
      keyPairName: Schema_optionalKey(ResourceName),
      tags: Schema_optionalKey(Schema_Array(Tag)),
      addOns: Schema_optionalKey(Schema_Array(AddOnRequest)),
      ipAddressType: Schema_optionalKey(IpAddressType),
      sourceInstanceName: Schema_optionalKey(Schema_String),
      restoreDate: Schema_optionalKey(Schema_String),
      useLatestRestorableAutoSnapshot: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type CreateInstancesFromSnapshotRequest =
  typeof CreateInstancesFromSnapshotRequest.Type;

export const EnableAddOnRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: ResourceName,
    addOnRequest: AddOnRequest,
  }),
);

export type EnableAddOnRequest = typeof EnableAddOnRequest.Type;

export const GetDiskResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    disk: Schema_optionalKey(Disk),
  }),
);

export type GetDiskResult = typeof GetDiskResult.Type;

export const GetDisksResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    disks: Schema_optionalKey(Schema_Array(Disk)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDisksResult = typeof GetDisksResult.Type;

export const InstanceSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    state: Schema_optionalKey(InstanceSnapshotState),
    progress: Schema_optionalKey(Schema_String),
    fromAttachedDisks: Schema_optionalKey(Schema_Array(Disk)),
    fromInstanceName: Schema_optionalKey(ResourceName),
    fromInstanceArn: Schema_optionalKey(NonEmptyString),
    fromBlueprintId: Schema_optionalKey(Schema_String),
    fromBundleId: Schema_optionalKey(Schema_String),
    isFromAutoSnapshot: Schema_optionalKey(Schema_Boolean),
    sizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "InstanceSnapshot" }),
);

export type InstanceSnapshot = typeof InstanceSnapshot.Type;

export const InstanceHardware = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    disks: Schema_optionalKey(Schema_Array(Disk)),
    ramSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InstanceHardware" }),
);

export type InstanceHardware = typeof InstanceHardware.Type;

export const CreateDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    distributionName: ResourceName,
    origin: InputOrigin,
    defaultCacheBehavior: CacheBehavior,
    cacheBehaviorSettings: Schema_optionalKey(CacheSettings),
    cacheBehaviors: Schema_optionalKey(Schema_Array(CacheBehaviorPerPath)),
    bundleId: Schema_String,
    ipAddressType: Schema_optionalKey(IpAddressType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    certificateName: Schema_optionalKey(ResourceName),
    viewerMinimumTlsProtocolVersion: Schema_optionalKey(
      ViewerMinimumTlsProtocolVersionEnum,
    ),
    enablePrivateOriginAccess: Schema_optionalKey(Schema_Boolean),
    defaultRootObject: Schema_optionalKey(Schema_String),
    customErrorResponses: Schema_optionalKey(
      Schema_Array(DistributionCustomErrorResponse),
    ),
    enableWaf: Schema_optionalKey(Schema_Boolean),
    wafRules: Schema_optionalKey(Schema_Array(WafRule)),
  }),
);

export type CreateDistributionRequest = typeof CreateDistributionRequest.Type;

export const UpdateDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    distributionName: ResourceName,
    origin: Schema_optionalKey(InputOrigin),
    defaultCacheBehavior: Schema_optionalKey(CacheBehavior),
    cacheBehaviorSettings: Schema_optionalKey(CacheSettings),
    cacheBehaviors: Schema_optionalKey(Schema_Array(CacheBehaviorPerPath)),
    isEnabled: Schema_optionalKey(Schema_Boolean),
    viewerMinimumTlsProtocolVersion: Schema_optionalKey(
      ViewerMinimumTlsProtocolVersionEnum,
    ),
    certificateName: Schema_optionalKey(ResourceName),
    useDefaultCertificate: Schema_optionalKey(Schema_Boolean),
    enablePrivateOriginAccess: Schema_optionalKey(Schema_Boolean),
    defaultRootObject: Schema_optionalKey(Schema_String),
    customErrorResponses: Schema_optionalKey(
      Schema_Array(DistributionCustomErrorResponse),
    ),
    enableWaf: Schema_optionalKey(Schema_Boolean),
    wafRules: Schema_optionalKey(Schema_Array(WafRule)),
  }),
);

export type UpdateDistributionRequest = typeof UpdateDistributionRequest.Type;

export const WafConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isWafEnabled: Schema_optionalKey(Schema_Boolean),
    wafRules: Schema_optionalKey(Schema_Array(WafRule)),
  }).annotate({ identifier: "WafConfig" }),
);

export type WafConfig = typeof WafConfig.Type;

export const GetCloudFormationStackRecordsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudFormationStackRecords: Schema_optionalKey(
        Schema_Array(CloudFormationStackRecord),
      ),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetCloudFormationStackRecordsResult =
  typeof GetCloudFormationStackRecordsResult.Type;

export const GetLoadBalancerResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loadBalancer: Schema_optionalKey(LoadBalancer),
  }),
);

export type GetLoadBalancerResult = typeof GetLoadBalancerResult.Type;

export const GetLoadBalancersResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loadBalancers: Schema_optionalKey(Schema_Array(LoadBalancer)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetLoadBalancersResult = typeof GetLoadBalancersResult.Type;

export const UpdateBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: BucketName,
    accessRules: Schema_optionalKey(AccessRules),
    versioning: Schema_optionalKey(NonEmptyString),
    readonlyAccessAccounts: Schema_optionalKey(
      Schema_Array(NonEmptyString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    accessLogConfig: Schema_optionalKey(BucketAccessLogConfig),
    cors: Schema_optionalKey(BucketCorsConfig),
  }),
);

export type UpdateBucketRequest = typeof UpdateBucketRequest.Type;

export const Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(NonEmptyString),
    accessRules: Schema_optionalKey(AccessRules),
    arn: Schema_optionalKey(NonEmptyString),
    bundleId: Schema_optionalKey(NonEmptyString),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    url: Schema_optionalKey(NonEmptyString),
    location: Schema_optionalKey(ResourceLocation),
    name: Schema_optionalKey(BucketName),
    supportCode: Schema_optionalKey(NonEmptyString),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    objectVersioning: Schema_optionalKey(NonEmptyString),
    ableToUpdateBundle: Schema_optionalKey(Schema_Boolean),
    readonlyAccessAccounts: Schema_optionalKey(
      Schema_Array(NonEmptyString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    resourcesReceivingAccess: Schema_optionalKey(
      Schema_Array(ResourceReceivingAccess),
    ),
    state: Schema_optionalKey(BucketState),
    accessLogConfig: Schema_optionalKey(BucketAccessLogConfig),
    cors: Schema_optionalKey(BucketCorsConfig),
  }).annotate({ identifier: "Bucket" }),
);

export type Bucket = typeof Bucket.Type;

export const ContainerMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Container).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(53),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "ContainerMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContainerMap = typeof ContainerMap.Type;

export const ResourceBudgetEstimate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: Schema_optionalKey(ResourceName),
    resourceType: Schema_optionalKey(ResourceType),
    costEstimates: Schema_optionalKey(Schema_Array(CostEstimate)),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourceBudgetEstimate" }),
);

export type ResourceBudgetEstimate = typeof ResourceBudgetEstimate.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    domainEntries: Schema_optionalKey(Schema_Array(DomainEntry)),
    registeredDomainDelegationInfo: Schema_optionalKey(
      RegisteredDomainDelegationInfo,
    ),
  }).annotate({ identifier: "Domain" }),
);

export type Domain = typeof Domain.Type;

export const LoadBalancerTlsCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    loadBalancerName: Schema_optionalKey(ResourceName),
    isAttached: Schema_optionalKey(Schema_Boolean),
    status: Schema_optionalKey(LoadBalancerTlsCertificateStatus),
    domainName: Schema_optionalKey(Schema_String),
    domainValidationRecords: Schema_optionalKey(
      Schema_Array(LoadBalancerTlsCertificateDomainValidationRecord),
    ),
    failureReason: Schema_optionalKey(LoadBalancerTlsCertificateFailureReason),
    issuedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    issuer: Schema_optionalKey(NonEmptyString),
    keyAlgorithm: Schema_optionalKey(NonEmptyString),
    notAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    notBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    renewalSummary: Schema_optionalKey(
      LoadBalancerTlsCertificateRenewalSummary,
    ),
    revocationReason: Schema_optionalKey(
      LoadBalancerTlsCertificateRevocationReason,
    ),
    revokedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    serial: Schema_optionalKey(NonEmptyString),
    signatureAlgorithm: Schema_optionalKey(NonEmptyString),
    subject: Schema_optionalKey(NonEmptyString),
    subjectAlternativeNames: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "LoadBalancerTlsCertificate" }),
);

export type LoadBalancerTlsCertificate = typeof LoadBalancerTlsCertificate.Type;

export const RenewalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainValidationRecords: Schema_optionalKey(
      Schema_Array(DomainValidationRecord),
    ),
    renewalStatus: Schema_optionalKey(RenewalStatus),
    renewalStatusReason: Schema_optionalKey(Schema_String),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RenewalSummary" }),
);

export type RenewalSummary = typeof RenewalSummary.Type;

export const ExportSnapshotRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    state: Schema_optionalKey(RecordState),
    sourceInfo: Schema_optionalKey(ExportSnapshotRecordSourceInfo),
    destinationInfo: Schema_optionalKey(DestinationInfo),
  }).annotate({ identifier: "ExportSnapshotRecord" }),
);

export type ExportSnapshotRecord = typeof ExportSnapshotRecord.Type;

export const GetSetupHistoryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    setupHistory: Schema_optionalKey(Schema_Array(SetupHistory)),
    nextPageToken: Schema_optionalKey(SetupHistoryPageToken),
  }),
);

export type GetSetupHistoryResult = typeof GetSetupHistoryResult.Type;

export const GetInstanceSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceSnapshot: Schema_optionalKey(InstanceSnapshot),
  }),
);

export type GetInstanceSnapshotResult = typeof GetInstanceSnapshotResult.Type;

export const GetInstanceSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceSnapshots: Schema_optionalKey(Schema_Array(InstanceSnapshot)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetInstanceSnapshotsResult = typeof GetInstanceSnapshotsResult.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    blueprintId: Schema_optionalKey(NonEmptyString),
    blueprintName: Schema_optionalKey(NonEmptyString),
    bundleId: Schema_optionalKey(NonEmptyString),
    addOns: Schema_optionalKey(Schema_Array(AddOn)),
    isStaticIp: Schema_optionalKey(Schema_Boolean),
    privateIpAddress: Schema_optionalKey(IpAddress),
    publicIpAddress: Schema_optionalKey(IpAddress),
    ipv6Addresses: Schema_optionalKey(Schema_Array(Ipv6Address)),
    ipAddressType: Schema_optionalKey(IpAddressType),
    hardware: Schema_optionalKey(InstanceHardware),
    networking: Schema_optionalKey(InstanceNetworking),
    state: Schema_optionalKey(InstanceState),
    username: Schema_optionalKey(NonEmptyString),
    sshKeyName: Schema_optionalKey(ResourceName),
    metadataOptions: Schema_optionalKey(InstanceMetadataOptions),
    instanceStatus: Schema_optionalKey(InstanceHealthStatus),
    systemStatus: Schema_optionalKey(InstanceHealthStatus),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const LightsailDistribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(NonEmptyString),
    supportCode: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    alternativeDomainNames: Schema_optionalKey(Schema_Array(Schema_String)),
    status: Schema_optionalKey(Schema_String),
    isEnabled: Schema_optionalKey(Schema_Boolean),
    domainName: Schema_optionalKey(Schema_String),
    bundleId: Schema_optionalKey(Schema_String),
    certificateName: Schema_optionalKey(ResourceName),
    origin: Schema_optionalKey(Origin),
    originPublicDNS: Schema_optionalKey(Schema_String),
    defaultCacheBehavior: Schema_optionalKey(CacheBehavior),
    cacheBehaviorSettings: Schema_optionalKey(CacheSettings),
    cacheBehaviors: Schema_optionalKey(Schema_Array(CacheBehaviorPerPath)),
    ableToUpdateBundle: Schema_optionalKey(Schema_Boolean),
    ipAddressType: Schema_optionalKey(IpAddressType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    viewerMinimumTlsProtocolVersion: Schema_optionalKey(Schema_String),
    defaultRootObject: Schema_optionalKey(Schema_String),
    customErrorResponses: Schema_optionalKey(
      Schema_Array(DistributionCustomErrorResponse),
    ),
    waf: Schema_optionalKey(WafConfig),
  }).annotate({ identifier: "LightsailDistribution" }),
);

export type LightsailDistribution = typeof LightsailDistribution.Type;

export const CreateBucketResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(Bucket),
    operations: Schema_optionalKey(Schema_Array(Operation)),
  }),
);

export type CreateBucketResult = typeof CreateBucketResult.Type;

export const GetBucketsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    buckets: Schema_optionalKey(Schema_Array(Bucket)),
    nextPageToken: Schema_optionalKey(Schema_String),
    accountLevelBpaSync: Schema_optionalKey(AccountLevelBpaSync),
  }),
);

export type GetBucketsResult = typeof GetBucketsResult.Type;

export const UpdateBucketResult = CreateBucketResult;

export type UpdateBucketResult = typeof UpdateBucketResult.Type;

export const CreateContainerServiceDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: ContainerServiceName,
      containers: Schema_optionalKey(ContainerMap),
      publicEndpoint: Schema_optionalKey(EndpointRequest),
    }),
  );

export type CreateContainerServiceDeploymentRequest =
  typeof CreateContainerServiceDeploymentRequest.Type;

export const ContainerServiceDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      containers: Schema_optionalKey(ContainerMap),
      publicEndpoint: Schema_optionalKey(EndpointRequest),
    }).annotate({ identifier: "ContainerServiceDeploymentRequest" }),
  );

export type ContainerServiceDeploymentRequest =
  typeof ContainerServiceDeploymentRequest.Type;

export const ContainerServiceDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    state: Schema_optionalKey(ContainerServiceDeploymentState),
    containers: Schema_optionalKey(ContainerMap),
    publicEndpoint: Schema_optionalKey(ContainerServiceEndpoint),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ContainerServiceDeployment" }),
);

export type ContainerServiceDeployment = typeof ContainerServiceDeployment.Type;

export const GetCostEstimateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourcesBudgetEstimate: Schema_optionalKey(
      Schema_Array(ResourceBudgetEstimate),
    ),
  }),
);

export type GetCostEstimateResult = typeof GetCostEstimateResult.Type;

export const GetDomainResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_optionalKey(Domain),
  }),
);

export type GetDomainResult = typeof GetDomainResult.Type;

export const GetDomainsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domains: Schema_optionalKey(Schema_Array(Domain)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDomainsResult = typeof GetDomainsResult.Type;

export const GetLoadBalancerTlsCertificatesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tlsCertificates: Schema_optionalKey(
        Schema_Array(LoadBalancerTlsCertificate),
      ),
    }),
  );

export type GetLoadBalancerTlsCertificatesResult =
  typeof GetLoadBalancerTlsCertificatesResult.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(NonEmptyString),
    name: Schema_optionalKey(Schema_String),
    domainName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(CertificateStatus),
    serialNumber: Schema_optionalKey(Schema_String),
    subjectAlternativeNames: Schema_optionalKey(Schema_Array(Schema_String)),
    domainValidationRecords: Schema_optionalKey(
      Schema_Array(DomainValidationRecord),
    ),
    requestFailureReason: Schema_optionalKey(Schema_String),
    inUseResourceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    keyAlgorithm: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    issuedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    issuerCA: Schema_optionalKey(Schema_String),
    notBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    notAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    eligibleToRenew: Schema_optionalKey(Schema_String),
    renewalSummary: Schema_optionalKey(RenewalSummary),
    revokedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    revocationReason: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    supportCode: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = typeof Certificate.Type;

export const GetExportSnapshotRecordsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportSnapshotRecords: Schema_optionalKey(
        Schema_Array(ExportSnapshotRecord),
      ),
      nextPageToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetExportSnapshotRecordsResult =
  typeof GetExportSnapshotRecordsResult.Type;

export const GetInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instance: Schema_optionalKey(Instance),
  }),
);

export type GetInstanceResult = typeof GetInstanceResult.Type;

export const GetInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instances: Schema_optionalKey(Schema_Array(Instance)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetInstancesResult = typeof GetInstancesResult.Type;

export const CreateDistributionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    distribution: Schema_optionalKey(LightsailDistribution),
    operation: Schema_optionalKey(Operation),
  }),
);

export type CreateDistributionResult = typeof CreateDistributionResult.Type;

export const GetDistributionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    distributions: Schema_optionalKey(Schema_Array(LightsailDistribution)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDistributionsResult = typeof GetDistributionsResult.Type;

export const CreateContainerServiceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: ContainerServiceName,
      power: ContainerServicePowerName,
      scale: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
      tags: Schema_optionalKey(Schema_Array(Tag)),
      publicDomainNames: Schema_optionalKey(ContainerServicePublicDomains),
      deployment: Schema_optionalKey(ContainerServiceDeploymentRequest),
      privateRegistryAccess: Schema_optionalKey(PrivateRegistryAccessRequest),
    }),
);

export type CreateContainerServiceRequest =
  typeof CreateContainerServiceRequest.Type;

export const GetContainerServiceDeploymentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deployments: Schema_optionalKey(Schema_Array(ContainerServiceDeployment)),
    }),
  );

export type GetContainerServiceDeploymentsResult =
  typeof GetContainerServiceDeploymentsResult.Type;

export const ContainerService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerServiceName: Schema_optionalKey(ContainerServiceName),
    arn: Schema_optionalKey(NonEmptyString),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: Schema_optionalKey(ResourceLocation),
    resourceType: Schema_optionalKey(ResourceType),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    power: Schema_optionalKey(ContainerServicePowerName),
    powerId: Schema_optionalKey(Schema_String),
    state: Schema_optionalKey(ContainerServiceState),
    stateDetail: Schema_optionalKey(ContainerServiceStateDetail),
    scale: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    currentDeployment: Schema_optionalKey(ContainerServiceDeployment),
    nextDeployment: Schema_optionalKey(ContainerServiceDeployment),
    isDisabled: Schema_optionalKey(Schema_Boolean),
    principalArn: Schema_optionalKey(Schema_String),
    privateDomainName: Schema_optionalKey(Schema_String),
    publicDomainNames: Schema_optionalKey(ContainerServicePublicDomains),
    url: Schema_optionalKey(Schema_String),
    privateRegistryAccess: Schema_optionalKey(PrivateRegistryAccess),
  }).annotate({ identifier: "ContainerService" }),
);

export type ContainerService = typeof ContainerService.Type;

export const CertificateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(NonEmptyString),
    certificateName: Schema_optionalKey(Schema_String),
    domainName: Schema_optionalKey(Schema_String),
    certificateDetail: Schema_optionalKey(Certificate),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "CertificateSummary" }),
);

export type CertificateSummary = typeof CertificateSummary.Type;

export const CreateContainerServiceResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      containerService: Schema_optionalKey(ContainerService),
    }),
);

export type CreateContainerServiceResult =
  typeof CreateContainerServiceResult.Type;

export const CreateContainerServiceDeploymentResult =
  CreateContainerServiceResult;

export type CreateContainerServiceDeploymentResult =
  typeof CreateContainerServiceDeploymentResult.Type;

export const ContainerServicesListResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      containerServices: Schema_optionalKey(Schema_Array(ContainerService)),
    }),
);

export type ContainerServicesListResult =
  typeof ContainerServicesListResult.Type;

export const UpdateContainerServiceResult = CreateContainerServiceResult;

export type UpdateContainerServiceResult =
  typeof UpdateContainerServiceResult.Type;

export const CreateCertificateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificate: Schema_optionalKey(CertificateSummary),
    operations: Schema_optionalKey(Schema_Array(Operation)),
  }),
);

export type CreateCertificateResult = typeof CreateCertificateResult.Type;

export const GetCertificatesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificates: Schema_optionalKey(Schema_Array(CertificateSummary)),
    nextPageToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetCertificatesResult = typeof GetCertificatesResult.Type;
