// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w[\\w\\-]*\\w$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9-]{1,52}[a-z0-9]$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\w!#$%&.'*+\\/=?^_\\x60{|}~\\-]{1,64}@[a-zA-Z0-9\\-]{1,63}(\\.[a-zA-Z0-9\\-]{1,63}){0,8}(\\.[a-zA-Z]{2,63})$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\-]{1,63}(\\.[a-zA-Z0-9\\-]{1,63}){0,8}(\\.[a-zA-Z]{2,63})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[^:]*):([a-zA-Z0-9-]+):([a-z0-9-]+):([0-9]+):([a-zA-Z]+)\\/([a-zA-Z0-9-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9]{20}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9]{1,3}\\.){3}[0-9]{1,3}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([A-F0-9]{1,4}:){7}[A-F0-9]{1,4}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w/!.*')(-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(DELETE|GET|HEAD|POST|PUT)$", "u")),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(Schema_String),
    docs: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
    tip: optionalKey(Schema_String),
  }),
);

export type InvalidInputException = {
  readonly code?: typeof Schema_String.Type;
  readonly docs?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly tip?: typeof Schema_String.Type;
};

export const OperationFailureException = InvalidInputException;

export type OperationFailureException = {
  readonly code?: typeof Schema_String.Type;
  readonly docs?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly tip?: typeof Schema_String.Type;
};

export const UnauthenticatedException = InvalidInputException;

export type UnauthenticatedException = {
  readonly code?: typeof Schema_String.Type;
  readonly docs?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly tip?: typeof Schema_String.Type;
};

export const AccessDeniedException = InvalidInputException;

export type AccessDeniedException = {
  readonly code?: typeof Schema_String.Type;
  readonly docs?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly tip?: typeof Schema_String.Type;
};

export const NotFoundException = InvalidInputException;

export type NotFoundException = {
  readonly code?: typeof Schema_String.Type;
  readonly docs?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly tip?: typeof Schema_String.Type;
};

export const AccountSetupInProgressException = InvalidInputException;

export type AccountSetupInProgressException = {
  readonly code?: typeof Schema_String.Type;
  readonly docs?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly tip?: typeof Schema_String.Type;
};

export const RegionSetupInProgressException = InvalidInputException;

export type RegionSetupInProgressException = {
  readonly code?: typeof Schema_String.Type;
  readonly docs?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly tip?: typeof Schema_String.Type;
};

export const ServiceException = InvalidInputException;

export type ServiceException = {
  readonly code?: typeof Schema_String.Type;
  readonly docs?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly tip?: typeof Schema_String.Type;
};

export const CheckSubdomainAvailabilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subdomainName: Schema_String,
      reserve: optionalKey(Schema_Boolean),
    }),
  );

export type CheckSubdomainAvailabilityRequest = {
  readonly subdomainName: typeof Schema_String.Type;
  readonly reserve?: typeof Schema_Boolean.Type;
};

export const CheckSubdomainAvailabilityResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      available: optionalKey(Schema_Boolean),
      reservationExpiresAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      subdomainName: optionalKey(Schema_String),
    }),
  );

export type CheckSubdomainAvailabilityResult = {
  readonly available?: typeof Schema_Boolean.Type;
  readonly reservationExpiresAt?: typeof Schema_Number.Type;
  readonly subdomainName?: typeof Schema_String.Type;
};

export const CreateContainerServiceRegistryLoginRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type CreateContainerServiceRegistryLoginRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const DeleteCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateName: Schema_String,
  }),
);

export type DeleteCertificateRequest = {
  readonly certificateName: typeof Schema_String.Type;
};

export const DeleteDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String,
  }),
);

export type DeleteDomainRequest = {
  readonly domainName: typeof Schema_String.Type;
};

export const DeleteSubdomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subdomainName: Schema_String,
  }),
);

export type DeleteSubdomainRequest = {
  readonly subdomainName: typeof Schema_String.Type;
};

export const DownloadDefaultKeyPairRequest =
  CreateContainerServiceRegistryLoginRequest;

export type DownloadDefaultKeyPairRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const DownloadDefaultKeyPairResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      publicKeyBase64: optionalKey(Schema_String),
      privateKeyBase64: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DownloadDefaultKeyPairResult = {
  readonly publicKeyBase64?: typeof Schema_String.Type;
  readonly privateKeyBase64?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const GetActiveNamesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pageToken: optionalKey(Schema_String),
  }),
);

export type GetActiveNamesRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetActiveNamesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeNames: optionalKey(Schema_Array(Schema_String)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetActiveNamesResult = {
  readonly activeNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetBucketBundlesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includeInactive: optionalKey(Schema_Boolean),
  }),
);

export type GetBucketBundlesRequest = {
  readonly includeInactive?: typeof Schema_Boolean.Type;
};

export const GetCloudFormationStackRecordsRequest = GetActiveNamesRequest;

export type GetCloudFormationStackRecordsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetContainerAPIMetadataRequest =
  CreateContainerServiceRegistryLoginRequest;

export type GetContainerAPIMetadataRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetContainerServicePowersRequest =
  CreateContainerServiceRegistryLoginRequest;

export type GetContainerServicePowersRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetDiskSnapshotsRequest = GetActiveNamesRequest;

export type GetDiskSnapshotsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetDisksRequest = GetActiveNamesRequest;

export type GetDisksRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetDistributionBundlesRequest =
  CreateContainerServiceRegistryLoginRequest;

export type GetDistributionBundlesRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetDistributionLatestCacheResetResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(Schema_String),
      createTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetDistributionLatestCacheResetResult = {
  readonly status?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
};

export const GetDomainRequest = DeleteDomainRequest;

export type GetDomainRequest = {
  readonly domainName: typeof Schema_String.Type;
};

export const GetDomainsRequest = GetActiveNamesRequest;

export type GetDomainsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetExportSnapshotRecordsRequest = GetActiveNamesRequest;

export type GetExportSnapshotRecordsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetInstanceSnapshotsRequest = GetActiveNamesRequest;

export type GetInstanceSnapshotsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pageToken: optionalKey(Schema_String),
    includeHealthStatus: optionalKey(Schema_Boolean),
  }),
);

export type GetInstancesRequest = {
  readonly pageToken?: typeof Schema_String.Type;
  readonly includeHealthStatus?: typeof Schema_Boolean.Type;
};

export const GetKeyPairsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pageToken: optionalKey(Schema_String),
    includeDefaultKeyPair: optionalKey(Schema_Boolean),
  }),
);

export type GetKeyPairsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
  readonly includeDefaultKeyPair?: typeof Schema_Boolean.Type;
};

export const GetLoadBalancerTlsPoliciesRequest = GetActiveNamesRequest;

export type GetLoadBalancerTlsPoliciesRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetLoadBalancersRequest = GetActiveNamesRequest;

export type GetLoadBalancersRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetOperationsRequest = GetActiveNamesRequest;

export type GetOperationsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetProfileRequest = CreateContainerServiceRegistryLoginRequest;

export type GetProfileRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetRegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includeAvailabilityZones: optionalKey(Schema_Boolean),
    includeRelationalDatabaseAvailabilityZones: optionalKey(Schema_Boolean),
  }),
);

export type GetRegionsRequest = {
  readonly includeAvailabilityZones?: typeof Schema_Boolean.Type;
  readonly includeRelationalDatabaseAvailabilityZones?: typeof Schema_Boolean.Type;
};

export const GetRelationalDatabaseBlueprintsRequest = GetActiveNamesRequest;

export type GetRelationalDatabaseBlueprintsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseBundlesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pageToken: optionalKey(Schema_String),
      includeInactive: optionalKey(Schema_Boolean),
    }),
  );

export type GetRelationalDatabaseBundlesRequest = {
  readonly pageToken?: typeof Schema_String.Type;
  readonly includeInactive?: typeof Schema_Boolean.Type;
};

export const GetRelationalDatabaseLogStreamsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logStreams: optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type GetRelationalDatabaseLogStreamsResult = {
  readonly logStreams?: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetRelationalDatabaseMasterUserPasswordResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      masterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetRelationalDatabaseMasterUserPasswordResult = {
  readonly masterUserPassword?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const GetRelationalDatabaseSnapshotsRequest = GetActiveNamesRequest;

export type GetRelationalDatabaseSnapshotsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabasesRequest = GetActiveNamesRequest;

export type GetRelationalDatabasesRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetStaticIpsRequest = GetActiveNamesRequest;

export type GetStaticIpsRequest = {
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetSubdomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subdomainName: optionalKey(Schema_String),
    pageToken: optionalKey(Schema_String),
  }),
);

export type GetSubdomainsRequest = {
  readonly subdomainName?: typeof Schema_String.Type;
  readonly pageToken?: typeof Schema_String.Type;
};

export const IsVpcPeeredRequest = CreateContainerServiceRegistryLoginRequest;

export type IsVpcPeeredRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const IsVpcPeeredResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isPeered: optionalKey(Schema_Boolean),
  }),
);

export type IsVpcPeeredResult = {
  readonly isPeered?: typeof Schema_Boolean.Type;
};

export const PeerVpcRequest = CreateContainerServiceRegistryLoginRequest;

export type PeerVpcRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const UnpeerVpcRequest = CreateContainerServiceRegistryLoginRequest;

export type UnpeerVpcRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "ResourceName" })),
);

export type ResourceName = typeof Schema_String.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof Schema_String.Type;

export const RegionName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("us-east-1"),
    Literal("us-east-2"),
    Literal("us-west-1"),
    Literal("us-west-2"),
    Literal("eu-west-1"),
    Literal("eu-west-2"),
    Literal("eu-west-3"),
    Literal("eu-central-1"),
    Literal("eu-north-1"),
    Literal("eu-south-2"),
    Literal("ca-central-1"),
    Literal("ap-east-1"),
    Literal("ap-south-1"),
    Literal("ap-southeast-1"),
    Literal("ap-southeast-2"),
    Literal("ap-northeast-1"),
    Literal("ap-northeast-2"),
    Literal("ap-southeast-3"),
    Literal("ap-southeast-5"),
    Literal("sa-east-1"),
  ]).annotate({ identifier: "RegionName" }),
);

export type RegionName =
  | "us-east-1"
  | "us-east-2"
  | "us-west-1"
  | "us-west-2"
  | "eu-west-1"
  | "eu-west-2"
  | "eu-west-3"
  | "eu-central-1"
  | "eu-north-1"
  | "eu-south-2"
  | "ca-central-1"
  | "ap-east-1"
  | "ap-south-1"
  | "ap-southeast-1"
  | "ap-southeast-2"
  | "ap-northeast-1"
  | "ap-northeast-2"
  | "ap-southeast-3"
  | "ap-southeast-5"
  | "sa-east-1";

export const BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(54),
    schemaPattern_3.annotate({ identifier: "BucketName" }),
  ),
);

export type BucketName = typeof Schema_String.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(Schema_String),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly key?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const ContactProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Email"), Literal("SMS")]).annotate({
    identifier: "ContactProtocol",
  }),
);

export type ContactProtocol = "Email" | "SMS";

export const StringMax256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "StringMax256" }),
  ),
);

export type StringMax256 = typeof Schema_String.Type;

export const ContainerServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_4.annotate({ identifier: "ContainerServiceName" }),
  ),
);

export type ContainerServiceName = typeof Schema_String.Type;

export const ContainerServicePowerName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("nano"),
    Literal("micro"),
    Literal("small"),
    Literal("medium"),
    Literal("large"),
    Literal("xlarge"),
  ]).annotate({ identifier: "ContainerServicePowerName" }),
);

export type ContainerServicePowerName =
  | "nano"
  | "micro"
  | "small"
  | "medium"
  | "large"
  | "xlarge";

export const ContainerServicePublicDomains = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ContainerServicePublicDomains",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ContainerServicePublicDomains = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const ContainerServiceRegistryLogin = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      username: optionalKey(Schema_String),
      password: optionalKey(Schema_String.annotate({ format: "password" })),
      expiresAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      registry: optionalKey(Schema_String),
    }).annotate({ identifier: "ContainerServiceRegistryLogin" }),
);

export type ContainerServiceRegistryLogin = {
  readonly username?: typeof Schema_String.Type;
  readonly password?: typeof Schema_String.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly registry?: typeof Schema_String.Type;
};

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("dualstack"), Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "IpAddressType",
  }),
);

export type IpAddressType = "dualstack" | "ipv4" | "ipv6";

export const ViewerMinimumTlsProtocolVersionEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("TLSv1.1_2016"),
      Literal("TLSv1.2_2018"),
      Literal("TLSv1.2_2019"),
      Literal("TLSv1.2_2021"),
    ]).annotate({ identifier: "ViewerMinimumTlsProtocolVersionEnum" }),
  );

export type ViewerMinimumTlsProtocolVersionEnum =
  | "TLSv1.1_2016"
  | "TLSv1.2_2018"
  | "TLSv1.2_2019"
  | "TLSv1.2_2021";

export const DistributionCustomErrorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      errorCode: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      responseCode: optionalKey(Schema_String),
      responsePagePath: optionalKey(Schema_String),
      errorCachingMinTTL: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
    }).annotate({ identifier: "DistributionCustomErrorResponse" }),
);

export type DistributionCustomErrorResponse = {
  readonly errorCode?: typeof Schema_Number.Type;
  readonly responseCode?: typeof Schema_String.Type;
  readonly responsePagePath?: typeof Schema_String.Type;
  readonly errorCachingMinTTL?: typeof Schema_Number.Type;
};

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("startExpired"),
    Literal("notStarted"),
    Literal("started"),
    Literal("starting"),
    Literal("stopped"),
    Literal("stopping"),
    Literal("settingUpInstance"),
    Literal("failedInstanceCreation"),
    Literal("failedStartingGUISession"),
    Literal("failedStoppingGUISession"),
  ]).annotate({ identifier: "Status" }),
);

export type Status =
  | "startExpired"
  | "notStarted"
  | "started"
  | "starting"
  | "stopped"
  | "stopping"
  | "settingUpInstance"
  | "failedInstanceCreation"
  | "failedStartingGUISession"
  | "failedStoppingGUISession";

export const AutoSnapshotDate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "AutoSnapshotDate" }),
  ),
);

export type AutoSnapshotDate = typeof Schema_String.Type;

export const AddOnType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AutoSnapshot"), Literal("StopInstanceOnIdle")]).annotate({
    identifier: "AddOnType",
  }),
);

export type AddOnType = "AutoSnapshot" | "StopInstanceOnIdle";

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ContainerService"),
    Literal("Instance"),
    Literal("StaticIp"),
    Literal("KeyPair"),
    Literal("InstanceSnapshot"),
    Literal("Domain"),
    Literal("PeeredVpc"),
    Literal("LoadBalancer"),
    Literal("LoadBalancerTlsCertificate"),
    Literal("Disk"),
    Literal("DiskSnapshot"),
    Literal("RelationalDatabase"),
    Literal("RelationalDatabaseSnapshot"),
    Literal("ExportSnapshotRecord"),
    Literal("CloudFormationStackRecord"),
    Literal("Alarm"),
    Literal("ContactMethod"),
    Literal("Distribution"),
    Literal("Certificate"),
    Literal("Bucket"),
    Literal("Subdomain"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType =
  | "ContainerService"
  | "Instance"
  | "StaticIp"
  | "KeyPair"
  | "InstanceSnapshot"
  | "Domain"
  | "PeeredVpc"
  | "LoadBalancer"
  | "LoadBalancerTlsCertificate"
  | "Disk"
  | "DiskSnapshot"
  | "RelationalDatabase"
  | "RelationalDatabaseSnapshot"
  | "ExportSnapshotRecord"
  | "CloudFormationStackRecord"
  | "Alarm"
  | "ContactMethod"
  | "Distribution"
  | "Certificate"
  | "Bucket"
  | "Subdomain";

export const AppCategory = /* @__PURE__ */ initializeSchema(() =>
  Literal("LfR").annotate({ identifier: "AppCategory" }),
);

export type AppCategory = "LfR";

export const BucketMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BucketSizeBytes"), Literal("NumberOfObjects")]).annotate({
    identifier: "BucketMetricName",
  }),
);

export type BucketMetricName = "BucketSizeBytes" | "NumberOfObjects";

export const MetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Minimum"),
    Literal("Maximum"),
    Literal("Sum"),
    Literal("Average"),
    Literal("SampleCount"),
  ]).annotate({ identifier: "MetricStatistic" }),
);

export type MetricStatistic =
  | "Minimum"
  | "Maximum"
  | "Sum"
  | "Average"
  | "SampleCount";

export const MetricUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Seconds"),
    Literal("Microseconds"),
    Literal("Milliseconds"),
    Literal("Bytes"),
    Literal("Kilobytes"),
    Literal("Megabytes"),
    Literal("Gigabytes"),
    Literal("Terabytes"),
    Literal("Bits"),
    Literal("Kilobits"),
    Literal("Megabits"),
    Literal("Gigabits"),
    Literal("Terabits"),
    Literal("Percent"),
    Literal("Count"),
    Literal("Bytes/Second"),
    Literal("Kilobytes/Second"),
    Literal("Megabytes/Second"),
    Literal("Gigabytes/Second"),
    Literal("Terabytes/Second"),
    Literal("Bits/Second"),
    Literal("Kilobits/Second"),
    Literal("Megabits/Second"),
    Literal("Gigabits/Second"),
    Literal("Terabits/Second"),
    Literal("Count/Second"),
    Literal("None"),
  ]).annotate({ identifier: "MetricUnit" }),
);

export type MetricUnit =
  | "Seconds"
  | "Microseconds"
  | "Milliseconds"
  | "Bytes"
  | "Kilobytes"
  | "Megabytes"
  | "Gigabytes"
  | "Terabytes"
  | "Bits"
  | "Kilobits"
  | "Megabits"
  | "Gigabits"
  | "Terabits"
  | "Percent"
  | "Count"
  | "Bytes/Second"
  | "Kilobytes/Second"
  | "Megabytes/Second"
  | "Gigabytes/Second"
  | "Terabytes/Second"
  | "Bits/Second"
  | "Kilobits/Second"
  | "Megabits/Second"
  | "Gigabits/Second"
  | "Terabits/Second"
  | "Count/Second"
  | "None";

export const CertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_VALIDATION"),
    Literal("ISSUED"),
    Literal("INACTIVE"),
    Literal("EXPIRED"),
    Literal("VALIDATION_TIMED_OUT"),
    Literal("REVOKED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "CertificateStatus" }),
);

export type CertificateStatus =
  | "PENDING_VALIDATION"
  | "ISSUED"
  | "INACTIVE"
  | "EXPIRED"
  | "VALIDATION_TIMED_OUT"
  | "REVOKED"
  | "FAILED";

export const ContainerServiceMetadataEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ContainerServiceMetadataEntry",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ContainerServiceMetadataEntry = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ContainerImage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(Schema_String),
    digest: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ContainerImage" }),
);

export type ContainerImage = {
  readonly image?: typeof Schema_String.Type;
  readonly digest?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const ContainerServiceLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "ContainerServiceLogEvent" }),
);

export type ContainerServiceLogEvent = {
  readonly createdAt?: typeof Schema_Number.Type;
  readonly message?: typeof Schema_String.Type;
};

export const ContainerServiceMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CPUUtilization"), Literal("MemoryUtilization")]).annotate({
    identifier: "ContainerServiceMetricName",
  }),
);

export type ContainerServiceMetricName = "CPUUtilization" | "MemoryUtilization";

export const ContainerServicePower = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    powerId: optionalKey(Schema_String),
    price: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    cpuCount: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ramSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    name: optionalKey(Schema_String),
    isActive: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ContainerServicePower" }),
);

export type ContainerServicePower = {
  readonly powerId?: typeof Schema_String.Type;
  readonly price?: typeof Schema_Number.Type;
  readonly cpuCount?: typeof Schema_Number.Type;
  readonly ramSizeInGb?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
};

export const DistributionBundle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundleId: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    price: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    transferPerMonthInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isActive: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DistributionBundle" }),
);

export type DistributionBundle = {
  readonly bundleId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly price?: typeof Schema_Number.Type;
  readonly transferPerMonthInGb?: typeof Schema_Number.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
};

export const DistributionMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Requests"),
    Literal("BytesDownloaded"),
    Literal("BytesUploaded"),
    Literal("TotalErrorRate"),
    Literal("Http4xxErrorRate"),
    Literal("Http5xxErrorRate"),
    Literal("WafAllowedRequests"),
    Literal("WafBlockedRequests"),
  ]).annotate({ identifier: "DistributionMetricName" }),
);

export type DistributionMetricName =
  | "Requests"
  | "BytesDownloaded"
  | "BytesUploaded"
  | "TotalErrorRate"
  | "Http4xxErrorRate"
  | "Http5xxErrorRate"
  | "WafAllowedRequests"
  | "WafBlockedRequests";

export const InstanceAccessProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ssh"), Literal("rdp")]).annotate({
    identifier: "InstanceAccessProtocol",
  }),
);

export type InstanceAccessProtocol = "ssh" | "rdp";

export const InstanceMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CPUUtilization"),
    Literal("NetworkIn"),
    Literal("NetworkOut"),
    Literal("StatusCheckFailed"),
    Literal("StatusCheckFailed_Instance"),
    Literal("StatusCheckFailed_System"),
    Literal("BurstCapacityTime"),
    Literal("BurstCapacityPercentage"),
    Literal("MetadataNoToken"),
    Literal("DiskReadOps"),
    Literal("DiskWriteOps"),
    Literal("DiskReadBytes"),
    Literal("DiskWriteBytes"),
    Literal("DiskTotalReadTime"),
    Literal("DiskTotalWriteTime"),
    Literal("DiskQueueLength"),
  ]).annotate({ identifier: "InstanceMetricName" }),
);

export type InstanceMetricName =
  | "CPUUtilization"
  | "NetworkIn"
  | "NetworkOut"
  | "StatusCheckFailed"
  | "StatusCheckFailed_Instance"
  | "StatusCheckFailed_System"
  | "BurstCapacityTime"
  | "BurstCapacityPercentage"
  | "MetadataNoToken"
  | "DiskReadOps"
  | "DiskWriteOps"
  | "DiskReadBytes"
  | "DiskWriteBytes"
  | "DiskTotalReadTime"
  | "DiskTotalWriteTime"
  | "DiskQueueLength";

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    name: optionalKey(Schema_String),
  }).annotate({ identifier: "InstanceState" }),
);

export type InstanceState = {
  readonly code?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
};

export const LoadBalancerMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ClientTLSNegotiationErrorCount"),
    Literal("HealthyHostCount"),
    Literal("UnhealthyHostCount"),
    Literal("HTTPCode_LB_4XX_Count"),
    Literal("HTTPCode_LB_5XX_Count"),
    Literal("HTTPCode_Instance_2XX_Count"),
    Literal("HTTPCode_Instance_3XX_Count"),
    Literal("HTTPCode_Instance_4XX_Count"),
    Literal("HTTPCode_Instance_5XX_Count"),
    Literal("InstanceResponseTime"),
    Literal("RejectedConnectionCount"),
    Literal("RequestCount"),
  ]).annotate({ identifier: "LoadBalancerMetricName" }),
);

export type LoadBalancerMetricName =
  | "ClientTLSNegotiationErrorCount"
  | "HealthyHostCount"
  | "UnhealthyHostCount"
  | "HTTPCode_LB_4XX_Count"
  | "HTTPCode_LB_5XX_Count"
  | "HTTPCode_Instance_2XX_Count"
  | "HTTPCode_Instance_3XX_Count"
  | "HTTPCode_Instance_4XX_Count"
  | "HTTPCode_Instance_5XX_Count"
  | "InstanceResponseTime"
  | "RejectedConnectionCount"
  | "RequestCount";

export const ProfileType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Lightsailor"), Literal("LightsailPartner")]).annotate({
    identifier: "ProfileType",
  }),
);

export type ProfileType = "Lightsailor" | "LightsailPartner";

export const RelationalDatabaseBundle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundleId: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    price: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ramSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    diskSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    transferPerMonthInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    cpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isEncrypted: optionalKey(Schema_Boolean),
    isActive: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "RelationalDatabaseBundle" }),
);

export type RelationalDatabaseBundle = {
  readonly bundleId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly price?: typeof Schema_Number.Type;
  readonly ramSizeInGb?: typeof Schema_Number.Type;
  readonly diskSizeInGb?: typeof Schema_Number.Type;
  readonly transferPerMonthInGb?: typeof Schema_Number.Type;
  readonly cpuCount?: typeof Schema_Number.Type;
  readonly isEncrypted?: typeof Schema_Boolean.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
};

export const LogEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "LogEvent" }),
);

export type LogEvent = {
  readonly createdAt?: typeof Schema_Number.Type;
  readonly message?: typeof Schema_String.Type;
};

export const RelationalDatabasePasswordVersion =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("CURRENT"),
      Literal("PREVIOUS"),
      Literal("PENDING"),
    ]).annotate({ identifier: "RelationalDatabasePasswordVersion" }),
  );

export type RelationalDatabasePasswordVersion =
  | "CURRENT"
  | "PREVIOUS"
  | "PENDING";

export const RelationalDatabaseMetricName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CPUUtilization"),
      Literal("DatabaseConnections"),
      Literal("DiskQueueDepth"),
      Literal("FreeStorageSpace"),
      Literal("NetworkReceiveThroughput"),
      Literal("NetworkTransmitThroughput"),
      Literal("FreeableMemory"),
      Literal("SwapUsage"),
    ]).annotate({ identifier: "RelationalDatabaseMetricName" }),
);

export type RelationalDatabaseMetricName =
  | "CPUUtilization"
  | "DatabaseConnections"
  | "DiskQueueDepth"
  | "FreeStorageSpace"
  | "NetworkReceiveThroughput"
  | "NetworkTransmitThroughput"
  | "FreeableMemory"
  | "SwapUsage";

export const RelationalDatabaseParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      allowedValues: optionalKey(Schema_String),
      applyMethod: optionalKey(Schema_String),
      applyType: optionalKey(Schema_String),
      dataType: optionalKey(Schema_String),
      description: optionalKey(Schema_String),
      isModifiable: optionalKey(Schema_Boolean),
      parameterName: optionalKey(Schema_String),
      parameterValue: optionalKey(Schema_String),
    }).annotate({ identifier: "RelationalDatabaseParameter" }),
);

export type RelationalDatabaseParameter = {
  readonly allowedValues?: typeof Schema_String.Type;
  readonly applyMethod?: typeof Schema_String.Type;
  readonly applyType?: typeof Schema_String.Type;
  readonly dataType?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly isModifiable?: typeof Schema_Boolean.Type;
  readonly parameterName?: typeof Schema_String.Type;
  readonly parameterValue?: typeof Schema_String.Type;
};

export const SetupHistoryPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(24),
    isMaxCodePoints(40),
    schemaPattern_6.annotate({ identifier: "SetupHistoryPageToken" }),
  ),
);

export type SetupHistoryPageToken = typeof Schema_String.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CPUUtilization"),
    Literal("NetworkIn"),
    Literal("NetworkOut"),
    Literal("StatusCheckFailed"),
    Literal("StatusCheckFailed_Instance"),
    Literal("StatusCheckFailed_System"),
    Literal("ClientTLSNegotiationErrorCount"),
    Literal("HealthyHostCount"),
    Literal("UnhealthyHostCount"),
    Literal("HTTPCode_LB_4XX_Count"),
    Literal("HTTPCode_LB_5XX_Count"),
    Literal("HTTPCode_Instance_2XX_Count"),
    Literal("HTTPCode_Instance_3XX_Count"),
    Literal("HTTPCode_Instance_4XX_Count"),
    Literal("HTTPCode_Instance_5XX_Count"),
    Literal("InstanceResponseTime"),
    Literal("RejectedConnectionCount"),
    Literal("RequestCount"),
    Literal("DatabaseConnections"),
    Literal("DiskQueueDepth"),
    Literal("FreeStorageSpace"),
    Literal("NetworkReceiveThroughput"),
    Literal("NetworkTransmitThroughput"),
    Literal("FreeableMemory"),
    Literal("SwapUsage"),
    Literal("BurstCapacityTime"),
    Literal("BurstCapacityPercentage"),
    Literal("DiskReadOps"),
    Literal("DiskWriteOps"),
    Literal("DiskReadBytes"),
    Literal("DiskWriteBytes"),
    Literal("DiskTotalReadTime"),
    Literal("DiskTotalWriteTime"),
    Literal("DiskQueueLength"),
  ]).annotate({ identifier: "MetricName" }),
);

export type MetricName =
  | "CPUUtilization"
  | "NetworkIn"
  | "NetworkOut"
  | "StatusCheckFailed"
  | "StatusCheckFailed_Instance"
  | "StatusCheckFailed_System"
  | "ClientTLSNegotiationErrorCount"
  | "HealthyHostCount"
  | "UnhealthyHostCount"
  | "HTTPCode_LB_4XX_Count"
  | "HTTPCode_LB_5XX_Count"
  | "HTTPCode_Instance_2XX_Count"
  | "HTTPCode_Instance_3XX_Count"
  | "HTTPCode_Instance_4XX_Count"
  | "HTTPCode_Instance_5XX_Count"
  | "InstanceResponseTime"
  | "RejectedConnectionCount"
  | "RequestCount"
  | "DatabaseConnections"
  | "DiskQueueDepth"
  | "FreeStorageSpace"
  | "NetworkReceiveThroughput"
  | "NetworkTransmitThroughput"
  | "FreeableMemory"
  | "SwapUsage"
  | "BurstCapacityTime"
  | "BurstCapacityPercentage"
  | "DiskReadOps"
  | "DiskWriteOps"
  | "DiskReadBytes"
  | "DiskWriteBytes"
  | "DiskTotalReadTime"
  | "DiskTotalWriteTime"
  | "DiskQueueLength";

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GreaterThanOrEqualToThreshold"),
    Literal("GreaterThanThreshold"),
    Literal("LessThanThreshold"),
    Literal("LessThanOrEqualToThreshold"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator =
  | "GreaterThanOrEqualToThreshold"
  | "GreaterThanThreshold"
  | "LessThanThreshold"
  | "LessThanOrEqualToThreshold";

export const TreatMissingData = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("breaching"),
    Literal("notBreaching"),
    Literal("ignore"),
    Literal("missing"),
  ]).annotate({ identifier: "TreatMissingData" }),
);

export type TreatMissingData =
  | "breaching"
  | "notBreaching"
  | "ignore"
  | "missing";

export const AlarmState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OK"),
    Literal("ALARM"),
    Literal("INSUFFICIENT_DATA"),
  ]).annotate({ identifier: "AlarmState" }),
);

export type AlarmState = "OK" | "ALARM" | "INSUFFICIENT_DATA";

export const ContainerLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(53),
    schemaPattern_4.annotate({ identifier: "ContainerLabel" }),
  ),
);

export type ContainerLabel = typeof Schema_String.Type;

export const ContactMethodVerificationProtocol =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("Email").annotate({
      identifier: "ContactMethodVerificationProtocol",
    }),
  );

export type ContactMethodVerificationProtocol = "Email";

export const ResourceBucketAccess = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("allow"), Literal("deny")]).annotate({
    identifier: "ResourceBucketAccess",
  }),
);

export type ResourceBucketAccess = "allow" | "deny";

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(6),
    isMaxCodePoints(254),
    schemaPattern_7.annotate({ identifier: "EmailAddress" }),
  ),
);

export type EmailAddress = typeof Schema_String.Type;

export const SetupDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(253),
    schemaPattern_8.annotate({ identifier: "SetupDomainName" }),
  ),
);

export type SetupDomainName = typeof Schema_String.Type;

export const CertificateProvider = /* @__PURE__ */ initializeSchema(() =>
  Literal("LetsEncrypt").annotate({ identifier: "CertificateProvider" }),
);

export type CertificateProvider = "LetsEncrypt";

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof Schema_String.Type;

export const HttpTokens = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("optional"), Literal("required")]).annotate({
    identifier: "HttpTokens",
  }),
);

export type HttpTokens = "optional" | "required";

export const HttpEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("disabled"), Literal("enabled")]).annotate({
    identifier: "HttpEndpoint",
  }),
);

export type HttpEndpoint = "disabled" | "enabled";

export const HttpProtocolIpv6 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("disabled"), Literal("enabled")]).annotate({
    identifier: "HttpProtocolIpv6",
  }),
);

export type HttpProtocolIpv6 = "disabled" | "enabled";

export const LoadBalancerAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HealthCheckPath"),
    Literal("SessionStickinessEnabled"),
    Literal("SessionStickiness_LB_CookieDurationSeconds"),
    Literal("HttpsRedirectionEnabled"),
    Literal("TlsPolicyName"),
  ]).annotate({ identifier: "LoadBalancerAttributeName" }),
);

export type LoadBalancerAttributeName =
  | "HealthCheckPath"
  | "SessionStickinessEnabled"
  | "SessionStickiness_LB_CookieDurationSeconds"
  | "HttpsRedirectionEnabled"
  | "TlsPolicyName";

export const SubdomainAssociationAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ASSOCIATE"),
    Literal("DISASSOCIATE"),
    Literal("TRANSFER"),
  ]).annotate({ identifier: "SubdomainAssociationAction" }),
);

export type SubdomainAssociationAction =
  | "ASSOCIATE"
  | "DISASSOCIATE"
  | "TRANSFER";

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DeleteKnownHostKeys"),
    Literal("DeleteInstance"),
    Literal("CreateInstance"),
    Literal("StopInstance"),
    Literal("StartInstance"),
    Literal("RebootInstance"),
    Literal("OpenInstancePublicPorts"),
    Literal("PutInstancePublicPorts"),
    Literal("CloseInstancePublicPorts"),
    Literal("AllocateStaticIp"),
    Literal("ReleaseStaticIp"),
    Literal("AttachStaticIp"),
    Literal("DetachStaticIp"),
    Literal("UpdateDomainEntry"),
    Literal("DeleteDomainEntry"),
    Literal("CreateDomain"),
    Literal("DeleteDomain"),
    Literal("CreateInstanceSnapshot"),
    Literal("DeleteInstanceSnapshot"),
    Literal("CreateInstancesFromSnapshot"),
    Literal("CreateLoadBalancer"),
    Literal("DeleteLoadBalancer"),
    Literal("AttachInstancesToLoadBalancer"),
    Literal("DetachInstancesFromLoadBalancer"),
    Literal("UpdateLoadBalancerAttribute"),
    Literal("CreateLoadBalancerTlsCertificate"),
    Literal("DeleteLoadBalancerTlsCertificate"),
    Literal("AttachLoadBalancerTlsCertificate"),
    Literal("CreateDisk"),
    Literal("DeleteDisk"),
    Literal("AttachDisk"),
    Literal("DetachDisk"),
    Literal("CreateDiskSnapshot"),
    Literal("DeleteDiskSnapshot"),
    Literal("CreateDiskFromSnapshot"),
    Literal("CreateRelationalDatabase"),
    Literal("UpdateRelationalDatabase"),
    Literal("DeleteRelationalDatabase"),
    Literal("CreateRelationalDatabaseFromSnapshot"),
    Literal("CreateRelationalDatabaseSnapshot"),
    Literal("DeleteRelationalDatabaseSnapshot"),
    Literal("UpdateRelationalDatabaseParameters"),
    Literal("StartRelationalDatabase"),
    Literal("RebootRelationalDatabase"),
    Literal("StopRelationalDatabase"),
    Literal("EnableAddOn"),
    Literal("DisableAddOn"),
    Literal("PutAlarm"),
    Literal("GetAlarms"),
    Literal("DeleteAlarm"),
    Literal("TestAlarm"),
    Literal("CreateContactMethod"),
    Literal("GetContactMethods"),
    Literal("SendContactMethodVerification"),
    Literal("DeleteContactMethod"),
    Literal("CreateDistribution"),
    Literal("UpdateDistribution"),
    Literal("DeleteDistribution"),
    Literal("ResetDistributionCache"),
    Literal("AttachCertificateToDistribution"),
    Literal("DetachCertificateFromDistribution"),
    Literal("UpdateDistributionBundle"),
    Literal("SetIpAddressType"),
    Literal("CreateCertificate"),
    Literal("DeleteCertificate"),
    Literal("CreateContainerService"),
    Literal("UpdateContainerService"),
    Literal("DeleteContainerService"),
    Literal("CreateContainerServiceDeployment"),
    Literal("CreateContainerServiceRegistryLogin"),
    Literal("RegisterContainerImage"),
    Literal("DeleteContainerImage"),
    Literal("CreateBucket"),
    Literal("DeleteBucket"),
    Literal("CreateBucketAccessKey"),
    Literal("DeleteBucketAccessKey"),
    Literal("UpdateBucketBundle"),
    Literal("UpdateBucket"),
    Literal("SetResourceAccessForBucket"),
    Literal("UpdateInstanceMetadataOptions"),
    Literal("StartGUISession"),
    Literal("StopGUISession"),
    Literal("SetupInstanceHttps"),
    Literal("GetProfile"),
    Literal("CreateSubdomain"),
    Literal("UpdateSubdomainAssociation"),
    Literal("DeleteSubdomain"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType =
  | "DeleteKnownHostKeys"
  | "DeleteInstance"
  | "CreateInstance"
  | "StopInstance"
  | "StartInstance"
  | "RebootInstance"
  | "OpenInstancePublicPorts"
  | "PutInstancePublicPorts"
  | "CloseInstancePublicPorts"
  | "AllocateStaticIp"
  | "ReleaseStaticIp"
  | "AttachStaticIp"
  | "DetachStaticIp"
  | "UpdateDomainEntry"
  | "DeleteDomainEntry"
  | "CreateDomain"
  | "DeleteDomain"
  | "CreateInstanceSnapshot"
  | "DeleteInstanceSnapshot"
  | "CreateInstancesFromSnapshot"
  | "CreateLoadBalancer"
  | "DeleteLoadBalancer"
  | "AttachInstancesToLoadBalancer"
  | "DetachInstancesFromLoadBalancer"
  | "UpdateLoadBalancerAttribute"
  | "CreateLoadBalancerTlsCertificate"
  | "DeleteLoadBalancerTlsCertificate"
  | "AttachLoadBalancerTlsCertificate"
  | "CreateDisk"
  | "DeleteDisk"
  | "AttachDisk"
  | "DetachDisk"
  | "CreateDiskSnapshot"
  | "DeleteDiskSnapshot"
  | "CreateDiskFromSnapshot"
  | "CreateRelationalDatabase"
  | "UpdateRelationalDatabase"
  | "DeleteRelationalDatabase"
  | "CreateRelationalDatabaseFromSnapshot"
  | "CreateRelationalDatabaseSnapshot"
  | "DeleteRelationalDatabaseSnapshot"
  | "UpdateRelationalDatabaseParameters"
  | "StartRelationalDatabase"
  | "RebootRelationalDatabase"
  | "StopRelationalDatabase"
  | "EnableAddOn"
  | "DisableAddOn"
  | "PutAlarm"
  | "GetAlarms"
  | "DeleteAlarm"
  | "TestAlarm"
  | "CreateContactMethod"
  | "GetContactMethods"
  | "SendContactMethodVerification"
  | "DeleteContactMethod"
  | "CreateDistribution"
  | "UpdateDistribution"
  | "DeleteDistribution"
  | "ResetDistributionCache"
  | "AttachCertificateToDistribution"
  | "DetachCertificateFromDistribution"
  | "UpdateDistributionBundle"
  | "SetIpAddressType"
  | "CreateCertificate"
  | "DeleteCertificate"
  | "CreateContainerService"
  | "UpdateContainerService"
  | "DeleteContainerService"
  | "CreateContainerServiceDeployment"
  | "CreateContainerServiceRegistryLogin"
  | "RegisterContainerImage"
  | "DeleteContainerImage"
  | "CreateBucket"
  | "DeleteBucket"
  | "CreateBucketAccessKey"
  | "DeleteBucketAccessKey"
  | "UpdateBucketBundle"
  | "UpdateBucket"
  | "SetResourceAccessForBucket"
  | "UpdateInstanceMetadataOptions"
  | "StartGUISession"
  | "StopGUISession"
  | "SetupInstanceHttps"
  | "GetProfile"
  | "CreateSubdomain"
  | "UpdateSubdomainAssociation"
  | "DeleteSubdomain";

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NotStarted"),
    Literal("Started"),
    Literal("Failed"),
    Literal("Completed"),
    Literal("Succeeded"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus =
  | "NotStarted"
  | "Started"
  | "Failed"
  | "Completed"
  | "Succeeded";

export const NetworkProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("tcp"),
    Literal("all"),
    Literal("udp"),
    Literal("icmp"),
    Literal("icmpv6"),
  ]).annotate({ identifier: "NetworkProtocol" }),
);

export type NetworkProtocol = "tcp" | "all" | "udp" | "icmp" | "icmpv6";

export const IAMAccessKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(20),
    isMaxCodePoints(20),
    schemaPattern_10.annotate({ identifier: "IAMAccessKeyId" }),
  ),
);

export type IAMAccessKeyId = typeof Schema_String.Type;

export const SensitiveNonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_2.annotate({ identifier: "SensitiveNonEmptyString" }),
  ),
);

export type SensitiveNonEmptyString = typeof Schema_String.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Active"), Literal("Inactive")]).annotate({
    identifier: "StatusType",
  }),
);

export type StatusType = "Active" | "Inactive";

export const AccessKeyLastUsed = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastUsedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    region: optionalKey(Schema_String),
    serviceName: optionalKey(Schema_String),
  }).annotate({ identifier: "AccessKeyLastUsed" }),
);

export type AccessKeyLastUsed = {
  readonly lastUsedDate?: typeof Schema_Number.Type;
  readonly region?: typeof Schema_String.Type;
  readonly serviceName?: typeof Schema_String.Type;
};

export const PortInfoSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DEFAULT"),
    Literal("INSTANCE"),
    Literal("NONE"),
    Literal("CLOSED"),
  ]).annotate({ identifier: "PortInfoSourceType" }),
);

export type PortInfoSourceType = "DEFAULT" | "INSTANCE" | "NONE" | "CLOSED";

export const ContainerServiceECRImagePullerRoleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      isActive: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ContainerServiceECRImagePullerRoleRequest" }),
  );

export type ContainerServiceECRImagePullerRoleRequest = {
  readonly isActive?: typeof Schema_Boolean.Type;
};

export const ContainerServiceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("READY"),
    Literal("RUNNING"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("DISABLED"),
    Literal("DEPLOYING"),
  ]).annotate({ identifier: "ContainerServiceState" }),
);

export type ContainerServiceState =
  | "PENDING"
  | "READY"
  | "RUNNING"
  | "UPDATING"
  | "DELETING"
  | "DISABLED"
  | "DEPLOYING";

export const ContainerServiceHealthCheckConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      healthyThreshold: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      unhealthyThreshold: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      timeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      intervalSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      path: optionalKey(Schema_String),
      successCodes: optionalKey(Schema_String),
    }).annotate({ identifier: "ContainerServiceHealthCheckConfig" }),
  );

export type ContainerServiceHealthCheckConfig = {
  readonly healthyThreshold?: typeof Schema_Number.Type;
  readonly unhealthyThreshold?: typeof Schema_Number.Type;
  readonly timeoutSeconds?: typeof Schema_Number.Type;
  readonly intervalSeconds?: typeof Schema_Number.Type;
  readonly path?: typeof Schema_String.Type;
  readonly successCodes?: typeof Schema_String.Type;
};

export const StopInstanceOnIdleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    threshold: optionalKey(Schema_String),
    duration: optionalKey(Schema_String),
  }).annotate({ identifier: "StopInstanceOnIdleRequest" }),
);

export type StopInstanceOnIdleRequest = {
  readonly threshold?: typeof Schema_String.Type;
  readonly duration?: typeof Schema_String.Type;
};

export const OriginProtocolPolicyEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("http-only"), Literal("https-only")]).annotate({
    identifier: "OriginProtocolPolicyEnum",
  }),
);

export type OriginProtocolPolicyEnum = "http-only" | "https-only";

export const OriginIpAddressTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6"), Literal("dualstack")]).annotate({
    identifier: "OriginIpAddressTypeEnum",
  }),
);

export type OriginIpAddressTypeEnum = "ipv4" | "ipv6" | "dualstack";

export const BehaviorEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("dont-cache"), Literal("cache")]).annotate({
    identifier: "BehaviorEnum",
  }),
);

export type BehaviorEnum = "dont-cache" | "cache";

export const QueryStringObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    option: optionalKey(Schema_Boolean),
    queryStringsAllowList: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "QueryStringObject" }),
);

export type QueryStringObject = {
  readonly option?: typeof Schema_Boolean.Type;
  readonly queryStringsAllowList?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DomainEntryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "DomainEntryOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DomainEntryOptions = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SubdomainState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATE_FAILED"),
    Literal("UNATTACHED"),
    Literal("ATTACHING"),
    Literal("ATTACHED"),
    Literal("DETACHING"),
    Literal("TRANSFERRING"),
    Literal("IMPLICIT"),
  ]).annotate({ identifier: "SubdomainState" }),
);

export type SubdomainState =
  | "CREATING"
  | "CREATE_FAILED"
  | "UNATTACHED"
  | "ATTACHING"
  | "ATTACHED"
  | "DETACHING"
  | "TRANSFERRING"
  | "IMPLICIT";

export const AutoSnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Success"),
    Literal("Failed"),
    Literal("InProgress"),
    Literal("NotFound"),
  ]).annotate({ identifier: "AutoSnapshotStatus" }),
);

export type AutoSnapshotStatus =
  | "Success"
  | "Failed"
  | "InProgress"
  | "NotFound";

export const AttachedDisk = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: optionalKey(Schema_String),
    sizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "AttachedDisk" }),
);

export type AttachedDisk = {
  readonly path?: typeof Schema_String.Type;
  readonly sizeInGb?: typeof Schema_Number.Type;
};

export const BlueprintType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("os"), Literal("app")]).annotate({
    identifier: "BlueprintType",
  }),
);

export type BlueprintType = "os" | "app";

export const InstancePlatform = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LINUX_UNIX"), Literal("WINDOWS")]).annotate({
    identifier: "InstancePlatform",
  }),
);

export type InstancePlatform = "LINUX_UNIX" | "WINDOWS";

export const AccountLevelBpaSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InSync"),
    Literal("Failed"),
    Literal("NeverSynced"),
    Literal("Defaulted"),
  ]).annotate({ identifier: "AccountLevelBpaSyncStatus" }),
);

export type AccountLevelBpaSyncStatus =
  | "InSync"
  | "Failed"
  | "NeverSynced"
  | "Defaulted";

export const BPAStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DEFAULTED_FOR_SLR_MISSING"),
    Literal("SYNC_ON_HOLD"),
    Literal("DEFAULTED_FOR_SLR_MISSING_ON_HOLD"),
    Literal("Unknown"),
  ]).annotate({ identifier: "BPAStatusMessage" }),
);

export type BPAStatusMessage =
  | "DEFAULTED_FOR_SLR_MISSING"
  | "SYNC_ON_HOLD"
  | "DEFAULTED_FOR_SLR_MISSING_ON_HOLD"
  | "Unknown";

export const RecordState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Started"), Literal("Succeeded"), Literal("Failed")]).annotate(
    { identifier: "RecordState" },
  ),
);

export type RecordState = "Started" | "Succeeded" | "Failed";

export const ContactMethodStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PendingVerification"),
    Literal("Valid"),
    Literal("Invalid"),
  ]).annotate({ identifier: "ContactMethodStatus" }),
);

export type ContactMethodStatus = "PendingVerification" | "Valid" | "Invalid";

export const ContainerServiceDeploymentState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ACTIVATING"),
      Literal("ACTIVE"),
      Literal("INACTIVE"),
      Literal("FAILED"),
    ]).annotate({ identifier: "ContainerServiceDeploymentState" }),
);

export type ContainerServiceDeploymentState =
  | "ACTIVATING"
  | "ACTIVE"
  | "INACTIVE"
  | "FAILED";

export const DiskState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("error"),
    Literal("available"),
    Literal("in-use"),
    Literal("unknown"),
  ]).annotate({ identifier: "DiskState" }),
);

export type DiskState =
  | "pending"
  | "error"
  | "available"
  | "in-use"
  | "unknown";

export const AutoMountStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Failed"),
    Literal("Pending"),
    Literal("Mounted"),
    Literal("NotMounted"),
  ]).annotate({ identifier: "AutoMountStatus" }),
);

export type AutoMountStatus = "Failed" | "Pending" | "Mounted" | "NotMounted";

export const DiskSnapshotState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("completed"),
    Literal("error"),
    Literal("unknown"),
  ]).annotate({ identifier: "DiskSnapshotState" }),
);

export type DiskSnapshotState = "pending" | "completed" | "error" | "unknown";

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "IpAddress" })),
);

export type IpAddress = typeof Schema_String.Type;

export const Ipv6Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "Ipv6Address" })),
);

export type Ipv6Address = typeof Schema_String.Type;

export const HostKeyAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(Schema_String),
    publicKey: optionalKey(Schema_String),
    witnessedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    fingerprintSHA1: optionalKey(Schema_String),
    fingerprintSHA256: optionalKey(Schema_String),
    notValidBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    notValidAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "HostKeyAttributes" }),
);

export type HostKeyAttributes = {
  readonly algorithm?: typeof Schema_String.Type;
  readonly publicKey?: typeof Schema_String.Type;
  readonly witnessedAt?: typeof Schema_Number.Type;
  readonly fingerprintSHA1?: typeof Schema_String.Type;
  readonly fingerprintSHA256?: typeof Schema_String.Type;
  readonly notValidBefore?: typeof Schema_Number.Type;
  readonly notValidAfter?: typeof Schema_Number.Type;
};

export const PortState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("open"), Literal("closed")]).annotate({
    identifier: "PortState",
  }),
);

export type PortState = "open" | "closed";

export const InstanceSnapshotState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("pending"), Literal("error"), Literal("available")]).annotate({
    identifier: "InstanceSnapshotState",
  }),
);

export type InstanceSnapshotState = "pending" | "error" | "available";

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("provisioning"),
    Literal("active_impaired"),
    Literal("failed"),
    Literal("unknown"),
  ]).annotate({ identifier: "LoadBalancerState" }),
);

export type LoadBalancerState =
  | "active"
  | "provisioning"
  | "active_impaired"
  | "failed"
  | "unknown";

export const LoadBalancerProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HTTP_HTTPS"), Literal("HTTP")]).annotate({
    identifier: "LoadBalancerProtocol",
  }),
);

export type LoadBalancerProtocol = "HTTP_HTTPS" | "HTTP";

export const LoadBalancerConfigurationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(
        Union([
          Literal("HealthCheckPath"),
          Literal("SessionStickinessEnabled"),
          Literal("SessionStickiness_LB_CookieDurationSeconds"),
          Literal("HttpsRedirectionEnabled"),
          Literal("TlsPolicyName"),
        ]),
      ).annotate({
        identifier: "LoadBalancerConfigurationOptions",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type LoadBalancerConfigurationOptions = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const LoadBalancerTlsCertificateStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PENDING_VALIDATION"),
      Literal("ISSUED"),
      Literal("INACTIVE"),
      Literal("EXPIRED"),
      Literal("VALIDATION_TIMED_OUT"),
      Literal("REVOKED"),
      Literal("FAILED"),
      Literal("UNKNOWN"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateStatus" }),
  );

export type LoadBalancerTlsCertificateStatus =
  | "PENDING_VALIDATION"
  | "ISSUED"
  | "INACTIVE"
  | "EXPIRED"
  | "VALIDATION_TIMED_OUT"
  | "REVOKED"
  | "FAILED"
  | "UNKNOWN";

export const LoadBalancerTlsCertificateFailureReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("NO_AVAILABLE_CONTACTS"),
      Literal("ADDITIONAL_VERIFICATION_REQUIRED"),
      Literal("DOMAIN_NOT_ALLOWED"),
      Literal("INVALID_PUBLIC_DOMAIN"),
      Literal("OTHER"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateFailureReason" }),
  );

export type LoadBalancerTlsCertificateFailureReason =
  | "NO_AVAILABLE_CONTACTS"
  | "ADDITIONAL_VERIFICATION_REQUIRED"
  | "DOMAIN_NOT_ALLOWED"
  | "INVALID_PUBLIC_DOMAIN"
  | "OTHER";

export const LoadBalancerTlsCertificateRevocationReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("UNSPECIFIED"),
      Literal("KEY_COMPROMISE"),
      Literal("CA_COMPROMISE"),
      Literal("AFFILIATION_CHANGED"),
      Literal("SUPERCEDED"),
      Literal("CESSATION_OF_OPERATION"),
      Literal("CERTIFICATE_HOLD"),
      Literal("REMOVE_FROM_CRL"),
      Literal("PRIVILEGE_WITHDRAWN"),
      Literal("A_A_COMPROMISE"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateRevocationReason" }),
  );

export type LoadBalancerTlsCertificateRevocationReason =
  | "UNSPECIFIED"
  | "KEY_COMPROMISE"
  | "CA_COMPROMISE"
  | "AFFILIATION_CHANGED"
  | "SUPERCEDED"
  | "CESSATION_OF_OPERATION"
  | "CERTIFICATE_HOLD"
  | "REMOVE_FROM_CRL"
  | "PRIVILEGE_WITHDRAWN"
  | "A_A_COMPROMISE";

export const TierName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Essential"),
    Literal("Growth"),
    Literal("Accelerate"),
    Literal("Premier"),
  ]).annotate({ identifier: "TierName" }),
);

export type TierName = "Essential" | "Growth" | "Accelerate" | "Premier";

export const PartnerStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Active"), Literal("Suspended")]).annotate({
    identifier: "PartnerStatus",
  }),
);

export type PartnerStatus = "Active" | "Suspended";

export const RelationalDatabaseHardware = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    diskSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ramSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RelationalDatabaseHardware" }),
);

export type RelationalDatabaseHardware = {
  readonly cpuCount?: typeof Schema_Number.Type;
  readonly diskSizeInGb?: typeof Schema_Number.Type;
  readonly ramSizeInGb?: typeof Schema_Number.Type;
};

export const PendingModifiedRelationalDatabaseValues =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      masterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      engineVersion: optionalKey(Schema_String),
      backupRetentionEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "PendingModifiedRelationalDatabaseValues" }),
  );

export type PendingModifiedRelationalDatabaseValues = {
  readonly masterUserPassword?: typeof Schema_String.Type;
  readonly engineVersion?: typeof Schema_String.Type;
  readonly backupRetentionEnabled?: typeof Schema_Boolean.Type;
};

export const RelationalDatabaseEngine = /* @__PURE__ */ initializeSchema(() =>
  Literal("mysql").annotate({ identifier: "RelationalDatabaseEngine" }),
);

export type RelationalDatabaseEngine = "mysql";

export const SetupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("succeeded"),
    Literal("failed"),
    Literal("inProgress"),
  ]).annotate({ identifier: "SetupStatus" }),
);

export type SetupStatus = "succeeded" | "failed" | "inProgress";

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("public"), Literal("private")]).annotate({
    identifier: "AccessType",
  }),
);

export type AccessType = "public" | "private";

export const BucketAccessLogPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_13.annotate({ identifier: "BucketAccessLogPrefix" }),
  ),
);

export type BucketAccessLogPrefix = typeof Schema_String.Type;

export const ContainerServiceStateDetailCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CREATING_SYSTEM_RESOURCES"),
      Literal("CREATING_NETWORK_INFRASTRUCTURE"),
      Literal("PROVISIONING_CERTIFICATE"),
      Literal("PROVISIONING_SERVICE"),
      Literal("CREATING_DEPLOYMENT"),
      Literal("EVALUATING_HEALTH_CHECK"),
      Literal("ACTIVATING_DEPLOYMENT"),
      Literal("CERTIFICATE_LIMIT_EXCEEDED"),
      Literal("UNKNOWN_ERROR"),
    ]).annotate({ identifier: "ContainerServiceStateDetailCode" }),
);

export type ContainerServiceStateDetailCode =
  | "CREATING_SYSTEM_RESOURCES"
  | "CREATING_NETWORK_INFRASTRUCTURE"
  | "PROVISIONING_CERTIFICATE"
  | "PROVISIONING_SERVICE"
  | "CREATING_DEPLOYMENT"
  | "EVALUATING_HEALTH_CHECK"
  | "ACTIVATING_DEPLOYMENT"
  | "CERTIFICATE_LIMIT_EXCEEDED"
  | "UNKNOWN_ERROR";

export const ContainerServiceECRImagePullerRole =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      isActive: optionalKey(Schema_Boolean),
      principalArn: optionalKey(Schema_String),
    }).annotate({ identifier: "ContainerServiceECRImagePullerRole" }),
  );

export type ContainerServiceECRImagePullerRole = {
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly principalArn?: typeof Schema_String.Type;
};

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Environment",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Environment = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TimeOfDay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "TimeOfDay" })),
);

export type TimeOfDay = typeof Schema_String.Type;

export const ForwardValues = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("none"), Literal("allow-list"), Literal("all")]).annotate({
    identifier: "ForwardValues",
  }),
);

export type ForwardValues = "none" | "allow-list" | "all";

export const HeaderEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Accept"),
    Literal("Accept-Charset"),
    Literal("Accept-Datetime"),
    Literal("Accept-Encoding"),
    Literal("Accept-Language"),
    Literal("Authorization"),
    Literal("CloudFront-Forwarded-Proto"),
    Literal("CloudFront-Is-Desktop-Viewer"),
    Literal("CloudFront-Is-Mobile-Viewer"),
    Literal("CloudFront-Is-SmartTV-Viewer"),
    Literal("CloudFront-Is-Tablet-Viewer"),
    Literal("CloudFront-Viewer-Country"),
    Literal("Host"),
    Literal("Origin"),
    Literal("Referer"),
  ]).annotate({ identifier: "HeaderEnum" }),
);

export type HeaderEnum =
  | "Accept"
  | "Accept-Charset"
  | "Accept-Datetime"
  | "Accept-Encoding"
  | "Accept-Language"
  | "Authorization"
  | "CloudFront-Forwarded-Proto"
  | "CloudFront-Is-Desktop-Viewer"
  | "CloudFront-Is-Mobile-Viewer"
  | "CloudFront-Is-SmartTV-Viewer"
  | "CloudFront-Is-Tablet-Viewer"
  | "CloudFront-Viewer-Country"
  | "Host"
  | "Origin"
  | "Referer";

export const WafPayloadTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("JSON"), Literal("FORM_ENCODED")]).annotate({
    identifier: "WafPayloadTypeEnum",
  }),
);

export type WafPayloadTypeEnum = "JSON" | "FORM_ENCODED";

export const WafResponseInspection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    successCodes: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
    failureCodes: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
  }).annotate({ identifier: "WafResponseInspection" }),
);

export type WafResponseInspection = {
  readonly successCodes?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly failureCodes?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const WafInspectionLevelEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMMON"), Literal("TARGETED")]).annotate({
    identifier: "WafInspectionLevelEnum",
  }),
);

export type WafInspectionLevelEnum = "COMMON" | "TARGETED";

export const LightsailDistributionSubdomainStateEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("Creating"),
      Literal("Attaching"),
      Literal("Attached"),
      Literal("Error"),
    ]).annotate({ identifier: "LightsailDistributionSubdomainStateEnum" }),
  );

export type LightsailDistributionSubdomainStateEnum =
  | "Creating"
  | "Attaching"
  | "Attached"
  | "Error";

export const CloudFormationStackRecordSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("ExportSnapshotRecord").annotate({
      identifier: "CloudFormationStackRecordSourceType",
    }),
  );

export type CloudFormationStackRecordSourceType = "ExportSnapshotRecord";

export const ExportSnapshotRecordSourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("InstanceSnapshot"), Literal("DiskSnapshot")]).annotate({
      identifier: "ExportSnapshotRecordSourceType",
    }),
);

export type ExportSnapshotRecordSourceType =
  | "InstanceSnapshot"
  | "DiskSnapshot";

export const DiskSnapshotInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "DiskSnapshotInfo" }),
);

export type DiskSnapshotInfo = {
  readonly sizeInGb?: typeof Schema_Number.Type;
};

export const MonthlyTransfer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gbPerMonthAllocated: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "MonthlyTransfer" }),
);

export type MonthlyTransfer = {
  readonly gbPerMonthAllocated?: typeof Schema_Number.Type;
};

export const InstanceMetadataState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("pending"), Literal("applied")]).annotate({
    identifier: "InstanceMetadataState",
  }),
);

export type InstanceMetadataState = "pending" | "applied";

export const InstanceHealthStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ok"),
    Literal("impaired"),
    Literal("initializing"),
    Literal("insufficient-data"),
    Literal("not-applicable"),
  ]).annotate({ identifier: "InstanceHealthStatusValue" }),
);

export type InstanceHealthStatusValue =
  | "ok"
  | "impaired"
  | "initializing"
  | "insufficient-data"
  | "not-applicable";

export const InstanceHealthState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("initial"),
    Literal("healthy"),
    Literal("unhealthy"),
    Literal("unused"),
    Literal("draining"),
    Literal("unavailable"),
  ]).annotate({ identifier: "InstanceHealthState" }),
);

export type InstanceHealthState =
  | "initial"
  | "healthy"
  | "unhealthy"
  | "unused"
  | "draining"
  | "unavailable";

export const InstanceHealthReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Lb.RegistrationInProgress"),
    Literal("Lb.InitialHealthChecking"),
    Literal("Lb.InternalError"),
    Literal("Instance.ResponseCodeMismatch"),
    Literal("Instance.Timeout"),
    Literal("Instance.FailedHealthChecks"),
    Literal("Instance.NotRegistered"),
    Literal("Instance.NotInUse"),
    Literal("Instance.DeregistrationInProgress"),
    Literal("Instance.InvalidState"),
    Literal("Instance.IpUnusable"),
  ]).annotate({ identifier: "InstanceHealthReason" }),
);

export type InstanceHealthReason =
  | "Lb.RegistrationInProgress"
  | "Lb.InitialHealthChecking"
  | "Lb.InternalError"
  | "Instance.ResponseCodeMismatch"
  | "Instance.Timeout"
  | "Instance.FailedHealthChecks"
  | "Instance.NotRegistered"
  | "Instance.NotInUse"
  | "Instance.DeregistrationInProgress"
  | "Instance.InvalidState"
  | "Instance.IpUnusable";

export const LoadBalancerTlsCertificateDomainStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PENDING_VALIDATION"),
      Literal("FAILED"),
      Literal("SUCCESS"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateDomainStatus" }),
  );

export type LoadBalancerTlsCertificateDomainStatus =
  | "PENDING_VALIDATION"
  | "FAILED"
  | "SUCCESS";

export const LoadBalancerTlsCertificateRenewalStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PENDING_AUTO_RENEWAL"),
      Literal("PENDING_VALIDATION"),
      Literal("SUCCESS"),
      Literal("FAILED"),
    ]).annotate({ identifier: "LoadBalancerTlsCertificateRenewalStatus" }),
  );

export type LoadBalancerTlsCertificateRenewalStatus =
  | "PENDING_AUTO_RENEWAL"
  | "PENDING_VALIDATION"
  | "SUCCESS"
  | "FAILED";

export const BucketCorsRuleId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "BucketCorsRuleId" }),
  ),
);

export type BucketCorsRuleId = typeof Schema_String.Type;

export const BucketCorsAllowedMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "BucketCorsAllowedMethod" }),
  ),
);

export type BucketCorsAllowedMethod = typeof Schema_String.Type;

export const ResourceRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    type: optionalKey(Schema_String),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceRecord" }),
);

export type ResourceRecord = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const CertificateDomainValidationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PENDING_VALIDATION"),
      Literal("FAILED"),
      Literal("SUCCESS"),
    ]).annotate({ identifier: "CertificateDomainValidationStatus" }),
  );

export type CertificateDomainValidationStatus =
  | "PENDING_VALIDATION"
  | "FAILED"
  | "SUCCESS";

export const RenewalStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PendingAutoRenewal"),
    Literal("PendingValidation"),
    Literal("Success"),
    Literal("Failed"),
  ]).annotate({ identifier: "RenewalStatus" }),
);

export type RenewalStatus =
  | "PendingAutoRenewal"
  | "PendingValidation"
  | "Success"
  | "Failed";

export const ContainerServiceProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HTTP"),
    Literal("HTTPS"),
    Literal("TCP"),
    Literal("UDP"),
  ]).annotate({ identifier: "ContainerServiceProtocol" }),
);

export type ContainerServiceProtocol = "HTTP" | "HTTPS" | "TCP" | "UDP";

export const PricingUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GB"),
    Literal("Hrs"),
    Literal("GB-Mo"),
    Literal("Bundles"),
    Literal("Queries"),
  ]).annotate({ identifier: "PricingUnit" }),
);

export type PricingUnit = "GB" | "Hrs" | "GB-Mo" | "Bundles" | "Queries";

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Literal("USD").annotate({ identifier: "Currency" }),
);

export type Currency = "USD";

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    start: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    end: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = {
  readonly start?: typeof Schema_Number.Type;
  readonly end?: typeof Schema_Number.Type;
};

export const NameServersUpdateStateCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUCCEEDED"),
    Literal("PENDING"),
    Literal("FAILED"),
    Literal("STARTED"),
  ]).annotate({ identifier: "NameServersUpdateStateCode" }),
);

export type NameServersUpdateStateCode =
  | "SUCCEEDED"
  | "PENDING"
  | "FAILED"
  | "STARTED";

export const R53HostedZoneDeletionStateCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("SUCCEEDED"),
      Literal("PENDING"),
      Literal("FAILED"),
      Literal("STARTED"),
    ]).annotate({ identifier: "R53HostedZoneDeletionStateCode" }),
);

export type R53HostedZoneDeletionStateCode =
  | "SUCCEEDED"
  | "PENDING"
  | "FAILED"
  | "STARTED";

export const PortAccessType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Public"), Literal("Private")]).annotate({
    identifier: "PortAccessType",
  }),
);

export type PortAccessType = "Public" | "Private";

export const AccessDirection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("inbound"), Literal("outbound")]).annotate({
    identifier: "AccessDirection",
  }),
);

export type AccessDirection = "inbound" | "outbound";

export const InstanceHealthStatusDetailName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("reachability").annotate({
      identifier: "InstanceHealthStatusDetailName",
    }),
);

export type InstanceHealthStatusDetailName = "reachability";

export const InstanceHealthStatusDetailValue = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("passed"),
      Literal("failed"),
      Literal("insufficient-data"),
      Literal("initializing"),
    ]).annotate({ identifier: "InstanceHealthStatusDetailValue" }),
);

export type InstanceHealthStatusDetailValue =
  | "passed"
  | "failed"
  | "insufficient-data"
  | "initializing";

export const LoadBalancerTlsCertificateDnsRecordCreationStateCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("SUCCEEDED"),
      Literal("STARTED"),
      Literal("FAILED"),
    ]).annotate({
      identifier: "LoadBalancerTlsCertificateDnsRecordCreationStateCode",
    }),
  );

export type LoadBalancerTlsCertificateDnsRecordCreationStateCode =
  | "SUCCEEDED"
  | "STARTED"
  | "FAILED";

export const DnsRecordCreationStateCode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUCCEEDED"), Literal("STARTED"), Literal("FAILED")]).annotate(
    { identifier: "DnsRecordCreationStateCode" },
  ),
);

export type DnsRecordCreationStateCode = "SUCCEEDED" | "STARTED" | "FAILED";

export const AllocateStaticIpRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    staticIpName: ResourceName,
  }),
);

export type AllocateStaticIpRequest = {
  readonly staticIpName: ResourceName;
};

export const AttachCertificateToDistributionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      distributionName: ResourceName,
      certificateName: ResourceName,
    }),
  );

export type AttachCertificateToDistributionRequest = {
  readonly distributionName: ResourceName;
  readonly certificateName: ResourceName;
};

export const AttachInstancesToLoadBalancerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loadBalancerName: ResourceName,
      instanceNames: Schema_Array(ResourceName),
    }),
  );

export type AttachInstancesToLoadBalancerRequest = {
  readonly loadBalancerName: ResourceName;
  readonly instanceNames: ReadonlyArray<ResourceName>;
};

export const AttachLoadBalancerTlsCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loadBalancerName: ResourceName,
      certificateName: ResourceName,
    }),
  );

export type AttachLoadBalancerTlsCertificateRequest = {
  readonly loadBalancerName: ResourceName;
  readonly certificateName: ResourceName;
};

export const AttachStaticIpRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    staticIpName: ResourceName,
    instanceName: ResourceName,
  }),
);

export type AttachStaticIpRequest = {
  readonly staticIpName: ResourceName;
  readonly instanceName: ResourceName;
};

export const CreateGUISessionAccessDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceName: ResourceName,
    }),
  );

export type CreateGUISessionAccessDetailsRequest = {
  readonly resourceName: ResourceName;
};

export const DeleteAlarmRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmName: ResourceName,
  }),
);

export type DeleteAlarmRequest = {
  readonly alarmName: ResourceName;
};

export const DeleteDiskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    diskName: ResourceName,
    forceDeleteAddOns: optionalKey(Schema_Boolean),
  }),
);

export type DeleteDiskRequest = {
  readonly diskName: ResourceName;
  readonly forceDeleteAddOns?: typeof Schema_Boolean.Type;
};

export const DeleteDiskSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    diskSnapshotName: ResourceName,
  }),
);

export type DeleteDiskSnapshotRequest = {
  readonly diskSnapshotName: ResourceName;
};

export const DeleteDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    distributionName: optionalKey(ResourceName),
  }),
);

export type DeleteDistributionRequest = {
  readonly distributionName?: ResourceName;
};

export const DeleteInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: ResourceName,
    forceDeleteAddOns: optionalKey(Schema_Boolean),
  }),
);

export type DeleteInstanceRequest = {
  readonly instanceName: ResourceName;
  readonly forceDeleteAddOns?: typeof Schema_Boolean.Type;
};

export const DeleteInstanceSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceSnapshotName: ResourceName,
    }),
);

export type DeleteInstanceSnapshotRequest = {
  readonly instanceSnapshotName: ResourceName;
};

export const DeleteKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyPairName: ResourceName,
    expectedFingerprint: optionalKey(Schema_String),
  }),
);

export type DeleteKeyPairRequest = {
  readonly keyPairName: ResourceName;
  readonly expectedFingerprint?: typeof Schema_String.Type;
};

export const DeleteKnownHostKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: ResourceName,
  }),
);

export type DeleteKnownHostKeysRequest = {
  readonly instanceName: ResourceName;
};

export const DeleteLoadBalancerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loadBalancerName: ResourceName,
  }),
);

export type DeleteLoadBalancerRequest = {
  readonly loadBalancerName: ResourceName;
};

export const DeleteLoadBalancerTlsCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loadBalancerName: ResourceName,
      certificateName: ResourceName,
      force: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteLoadBalancerTlsCertificateRequest = {
  readonly loadBalancerName: ResourceName;
  readonly certificateName: ResourceName;
  readonly force?: typeof Schema_Boolean.Type;
};

export const DeleteRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relationalDatabaseName: ResourceName,
      skipFinalSnapshot: optionalKey(Schema_Boolean),
      finalRelationalDatabaseSnapshotName: optionalKey(ResourceName),
    }),
);

export type DeleteRelationalDatabaseRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly skipFinalSnapshot?: typeof Schema_Boolean.Type;
  readonly finalRelationalDatabaseSnapshotName?: ResourceName;
};

export const DeleteRelationalDatabaseSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseSnapshotName: ResourceName,
    }),
  );

export type DeleteRelationalDatabaseSnapshotRequest = {
  readonly relationalDatabaseSnapshotName: ResourceName;
};

export const DetachCertificateFromDistributionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      distributionName: ResourceName,
    }),
  );

export type DetachCertificateFromDistributionRequest = {
  readonly distributionName: ResourceName;
};

export const DetachDiskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    diskName: ResourceName,
  }),
);

export type DetachDiskRequest = {
  readonly diskName: ResourceName;
};

export const DetachInstancesFromLoadBalancerRequest =
  AttachInstancesToLoadBalancerRequest;

export type DetachInstancesFromLoadBalancerRequest = {
  readonly loadBalancerName: ResourceName;
  readonly instanceNames: ReadonlyArray<ResourceName>;
};

export const DetachStaticIpRequest = AllocateStaticIpRequest;

export type DetachStaticIpRequest = {
  readonly staticIpName: ResourceName;
};

export const ExportSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceSnapshotName: ResourceName,
  }),
);

export type ExportSnapshotRequest = {
  readonly sourceSnapshotName: ResourceName;
};

export const GetAlarmsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmName: optionalKey(ResourceName),
    pageToken: optionalKey(Schema_String),
    monitoredResourceName: optionalKey(ResourceName),
  }),
);

export type GetAlarmsRequest = {
  readonly alarmName?: ResourceName;
  readonly pageToken?: typeof Schema_String.Type;
  readonly monitoredResourceName?: ResourceName;
};

export const GetAutoSnapshotsRequest = CreateGUISessionAccessDetailsRequest;

export type GetAutoSnapshotsRequest = {
  readonly resourceName: ResourceName;
};

export const GetCostEstimateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceName: ResourceName,
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetCostEstimateRequest = {
  readonly resourceName: ResourceName;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
};

export const GetDiskRequest = DetachDiskRequest;

export type GetDiskRequest = {
  readonly diskName: ResourceName;
};

export const GetDiskSnapshotRequest = DeleteDiskSnapshotRequest;

export type GetDiskSnapshotRequest = {
  readonly diskSnapshotName: ResourceName;
};

export const GetDistributionLatestCacheResetRequest = DeleteDistributionRequest;

export type GetDistributionLatestCacheResetRequest = {
  readonly distributionName?: ResourceName;
};

export const GetDistributionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    distributionName: optionalKey(ResourceName),
    pageToken: optionalKey(Schema_String),
  }),
);

export type GetDistributionsRequest = {
  readonly distributionName?: ResourceName;
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: ResourceName,
    includeHealthStatus: optionalKey(Schema_Boolean),
  }),
);

export type GetInstanceRequest = {
  readonly instanceName: ResourceName;
  readonly includeHealthStatus?: typeof Schema_Boolean.Type;
};

export const GetInstancePortStatesRequest = DeleteKnownHostKeysRequest;

export type GetInstancePortStatesRequest = {
  readonly instanceName: ResourceName;
};

export const GetInstanceSnapshotRequest = DeleteInstanceSnapshotRequest;

export type GetInstanceSnapshotRequest = {
  readonly instanceSnapshotName: ResourceName;
};

export const GetInstanceStateRequest = DeleteKnownHostKeysRequest;

export type GetInstanceStateRequest = {
  readonly instanceName: ResourceName;
};

export const GetKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyPairName: ResourceName,
  }),
);

export type GetKeyPairRequest = {
  readonly keyPairName: ResourceName;
};

export const GetLoadBalancerRequest = DeleteLoadBalancerRequest;

export type GetLoadBalancerRequest = {
  readonly loadBalancerName: ResourceName;
};

export const GetLoadBalancerTlsCertificatesRequest = DeleteLoadBalancerRequest;

export type GetLoadBalancerTlsCertificatesRequest = {
  readonly loadBalancerName: ResourceName;
};

export const GetOperationsForResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceName: ResourceName,
      pageToken: optionalKey(Schema_String),
    }),
);

export type GetOperationsForResourceRequest = {
  readonly resourceName: ResourceName;
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relationalDatabaseName: ResourceName,
    }),
);

export type GetRelationalDatabaseRequest = {
  readonly relationalDatabaseName: ResourceName;
};

export const GetRelationalDatabaseEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseName: ResourceName,
      durationInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      pageToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseEventsRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly durationInMinutes?: typeof Schema_Number.Type;
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseLogEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseName: ResourceName,
      logStreamName: Schema_String,
      startTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      startFromHead: optionalKey(Schema_Boolean),
      pageToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseLogEventsRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly logStreamName: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly startFromHead?: typeof Schema_Boolean.Type;
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseLogStreamsRequest =
  GetRelationalDatabaseRequest;

export type GetRelationalDatabaseLogStreamsRequest = {
  readonly relationalDatabaseName: ResourceName;
};

export const GetRelationalDatabaseParametersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseName: ResourceName,
      pageToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseParametersRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseSnapshotRequest =
  DeleteRelationalDatabaseSnapshotRequest;

export type GetRelationalDatabaseSnapshotRequest = {
  readonly relationalDatabaseSnapshotName: ResourceName;
};

export const GetStaticIpRequest = AllocateStaticIpRequest;

export type GetStaticIpRequest = {
  readonly staticIpName: ResourceName;
};

export const ImportKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyPairName: ResourceName,
    publicKeyBase64: Schema_String,
  }),
);

export type ImportKeyPairRequest = {
  readonly keyPairName: ResourceName;
  readonly publicKeyBase64: typeof Schema_String.Type;
};

export const RebootInstanceRequest = DeleteKnownHostKeysRequest;

export type RebootInstanceRequest = {
  readonly instanceName: ResourceName;
};

export const RebootRelationalDatabaseRequest = GetRelationalDatabaseRequest;

export type RebootRelationalDatabaseRequest = {
  readonly relationalDatabaseName: ResourceName;
};

export const ReleaseStaticIpRequest = AllocateStaticIpRequest;

export type ReleaseStaticIpRequest = {
  readonly staticIpName: ResourceName;
};

export const ResetDistributionCacheRequest = DeleteDistributionRequest;

export type ResetDistributionCacheRequest = {
  readonly distributionName?: ResourceName;
};

export const StartGUISessionRequest = CreateGUISessionAccessDetailsRequest;

export type StartGUISessionRequest = {
  readonly resourceName: ResourceName;
};

export const StartRelationalDatabaseRequest = GetRelationalDatabaseRequest;

export type StartRelationalDatabaseRequest = {
  readonly relationalDatabaseName: ResourceName;
};

export const StopGUISessionRequest = CreateGUISessionAccessDetailsRequest;

export type StopGUISessionRequest = {
  readonly resourceName: ResourceName;
};

export const StopInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: ResourceName,
    force: optionalKey(Schema_Boolean),
  }),
);

export type StopInstanceRequest = {
  readonly instanceName: ResourceName;
  readonly force?: typeof Schema_Boolean.Type;
};

export const StopRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relationalDatabaseName: ResourceName,
      relationalDatabaseSnapshotName: optionalKey(ResourceName),
    }),
);

export type StopRelationalDatabaseRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly relationalDatabaseSnapshotName?: ResourceName;
};

export const UpdateDistributionBundleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      distributionName: optionalKey(ResourceName),
      bundleId: optionalKey(Schema_String),
    }),
);

export type UpdateDistributionBundleRequest = {
  readonly distributionName?: ResourceName;
  readonly bundleId?: typeof Schema_String.Type;
};

export const UpdateRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relationalDatabaseName: ResourceName,
      masterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      rotateMasterUserPassword: optionalKey(Schema_Boolean),
      preferredBackupWindow: optionalKey(Schema_String),
      preferredMaintenanceWindow: optionalKey(Schema_String),
      enableBackupRetention: optionalKey(Schema_Boolean),
      disableBackupRetention: optionalKey(Schema_Boolean),
      publiclyAccessible: optionalKey(Schema_Boolean),
      applyImmediately: optionalKey(Schema_Boolean),
      caCertificateIdentifier: optionalKey(Schema_String),
      relationalDatabaseBlueprintId: optionalKey(Schema_String),
    }),
);

export type UpdateRelationalDatabaseRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly masterUserPassword?: typeof Schema_String.Type;
  readonly rotateMasterUserPassword?: typeof Schema_Boolean.Type;
  readonly preferredBackupWindow?: typeof Schema_String.Type;
  readonly preferredMaintenanceWindow?: typeof Schema_String.Type;
  readonly enableBackupRetention?: typeof Schema_Boolean.Type;
  readonly disableBackupRetention?: typeof Schema_Boolean.Type;
  readonly publiclyAccessible?: typeof Schema_Boolean.Type;
  readonly applyImmediately?: typeof Schema_Boolean.Type;
  readonly caCertificateIdentifier?: typeof Schema_String.Type;
  readonly relationalDatabaseBlueprintId?: typeof Schema_String.Type;
};

export const LoadBalancerTlsPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    isDefault: optionalKey(Schema_Boolean),
    description: optionalKey(Schema_String),
    protocols: optionalKey(Schema_Array(Schema_String)),
    ciphers: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "LoadBalancerTlsPolicy" }),
);

export type LoadBalancerTlsPolicy = {
  readonly name?: ResourceName;
  readonly isDefault?: typeof Schema_Boolean.Type;
  readonly description?: typeof Schema_String.Type;
  readonly protocols?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ciphers?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RelationalDatabaseEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resource: optionalKey(ResourceName),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: optionalKey(Schema_String),
    eventCategories: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "RelationalDatabaseEvent" }),
);

export type RelationalDatabaseEvent = {
  readonly resource?: ResourceName;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly message?: typeof Schema_String.Type;
  readonly eventCategories?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PasswordData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ciphertext: optionalKey(Schema_String.annotate({ format: "password" })),
    keyPairName: optionalKey(ResourceName),
  }).annotate({ identifier: "PasswordData" }),
);

export type PasswordData = {
  readonly ciphertext?: typeof Schema_String.Type;
  readonly keyPairName?: ResourceName;
};

export const LoadBalancerTlsCertificateSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(ResourceName),
      isAttached: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LoadBalancerTlsCertificateSummary" }),
  );

export type LoadBalancerTlsCertificateSummary = {
  readonly name?: ResourceName;
  readonly isAttached?: typeof Schema_Boolean.Type;
};

export const AttachDiskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    diskName: ResourceName,
    instanceName: ResourceName,
    diskPath: NonEmptyString,
    autoMounting: optionalKey(Schema_Boolean),
  }),
);

export type AttachDiskRequest = {
  readonly diskName: ResourceName;
  readonly instanceName: ResourceName;
  readonly diskPath: NonEmptyString;
  readonly autoMounting?: typeof Schema_Boolean.Type;
};

export const GetOperationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operationId: NonEmptyString,
  }),
);

export type GetOperationRequest = {
  readonly operationId: NonEmptyString;
};

export const BucketBundle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundleId: optionalKey(NonEmptyString),
    name: optionalKey(NonEmptyString),
    price: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    storagePerMonthInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    transferPerMonthInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isActive: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "BucketBundle" }),
);

export type BucketBundle = {
  readonly bundleId?: NonEmptyString;
  readonly name?: NonEmptyString;
  readonly price?: typeof Schema_Number.Type;
  readonly storagePerMonthInGb?: typeof Schema_Number.Type;
  readonly transferPerMonthInGb?: typeof Schema_Number.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
};

export const InstanceAttributeUpdates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundleId: optionalKey(NonEmptyString),
  }).annotate({ identifier: "InstanceAttributeUpdates" }),
);

export type InstanceAttributeUpdates = {
  readonly bundleId?: NonEmptyString;
};

export const ResourceReceivingAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(NonEmptyString),
    resourceType: optionalKey(NonEmptyString),
  }).annotate({ identifier: "ResourceReceivingAccess" }),
);

export type ResourceReceivingAccess = {
  readonly name?: NonEmptyString;
  readonly resourceType?: NonEmptyString;
};

export const BucketState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(NonEmptyString),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "BucketState" }),
);

export type BucketState = {
  readonly code?: NonEmptyString;
  readonly message?: typeof Schema_String.Type;
};

export const DiskMap = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    originalDiskPath: optionalKey(NonEmptyString),
    newDiskName: optionalKey(ResourceName),
  }).annotate({ identifier: "DiskMap" }),
);

export type DiskMap = {
  readonly originalDiskPath?: NonEmptyString;
  readonly newDiskName?: ResourceName;
};

export const SubdomainAttachableResource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(NonEmptyString),
      name: optionalKey(ResourceName),
      attachedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "SubdomainAttachableResource" }),
);

export type SubdomainAttachableResource = {
  readonly arn?: NonEmptyString;
  readonly name?: ResourceName;
  readonly attachedAt?: typeof Schema_Number.Type;
};

export const DestinationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    service: optionalKey(NonEmptyString),
  }).annotate({ identifier: "DestinationInfo" }),
);

export type DestinationInfo = {
  readonly id?: NonEmptyString;
  readonly service?: NonEmptyString;
};

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    zoneName: optionalKey(NonEmptyString),
    state: optionalKey(NonEmptyString),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type AvailabilityZone = {
  readonly zoneName?: NonEmptyString;
  readonly state?: NonEmptyString;
};

export const RelationalDatabaseEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    address: optionalKey(NonEmptyString),
  }).annotate({ identifier: "RelationalDatabaseEndpoint" }),
);

export type RelationalDatabaseEndpoint = {
  readonly port?: typeof Schema_Number.Type;
  readonly address?: NonEmptyString;
};

export const PendingMaintenanceAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: optionalKey(NonEmptyString),
    description: optionalKey(NonEmptyString),
    currentApplyDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PendingMaintenanceAction" }),
);

export type PendingMaintenanceAction = {
  readonly action?: NonEmptyString;
  readonly description?: NonEmptyString;
  readonly currentApplyDate?: typeof Schema_Number.Type;
};

export const DiskInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    path: optionalKey(NonEmptyString),
    sizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isSystemDisk: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DiskInfo" }),
);

export type DiskInfo = {
  readonly name?: typeof Schema_String.Type;
  readonly path?: NonEmptyString;
  readonly sizeInGb?: typeof Schema_Number.Type;
  readonly isSystemDisk?: typeof Schema_Boolean.Type;
};

export const CopySnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceSnapshotName: optionalKey(ResourceName),
    sourceResourceName: optionalKey(Schema_String),
    restoreDate: optionalKey(Schema_String),
    useLatestRestorableAutoSnapshot: optionalKey(Schema_Boolean),
    targetSnapshotName: ResourceName,
    sourceRegion: RegionName,
  }),
);

export type CopySnapshotRequest = {
  readonly sourceSnapshotName?: ResourceName;
  readonly sourceResourceName?: typeof Schema_String.Type;
  readonly restoreDate?: typeof Schema_String.Type;
  readonly useLatestRestorableAutoSnapshot?: typeof Schema_Boolean.Type;
  readonly targetSnapshotName: ResourceName;
  readonly sourceRegion: RegionName;
};

export const ResourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZone: optionalKey(Schema_String),
    regionName: optionalKey(RegionName),
  }).annotate({ identifier: "ResourceLocation" }),
);

export type ResourceLocation = {
  readonly availabilityZone?: typeof Schema_String.Type;
  readonly regionName?: RegionName;
};

export const CreateBucketAccessKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bucketName: BucketName,
    }),
);

export type CreateBucketAccessKeyRequest = {
  readonly bucketName: BucketName;
};

export const DeleteBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: BucketName,
    forceDelete: optionalKey(Schema_Boolean),
  }),
);

export type DeleteBucketRequest = {
  readonly bucketName: BucketName;
  readonly forceDelete?: typeof Schema_Boolean.Type;
};

export const DeleteBucketAccessKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bucketName: BucketName,
      accessKeyId: NonEmptyString,
    }),
);

export type DeleteBucketAccessKeyRequest = {
  readonly bucketName: BucketName;
  readonly accessKeyId: NonEmptyString;
};

export const GetBucketAccessKeysRequest = CreateBucketAccessKeyRequest;

export type GetBucketAccessKeysRequest = {
  readonly bucketName: BucketName;
};

export const GetBucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: optionalKey(BucketName),
    pageToken: optionalKey(Schema_String),
    includeConnectedResources: optionalKey(Schema_Boolean),
    includeCors: optionalKey(Schema_Boolean),
  }),
);

export type GetBucketsRequest = {
  readonly bucketName?: BucketName;
  readonly pageToken?: typeof Schema_String.Type;
  readonly includeConnectedResources?: typeof Schema_Boolean.Type;
  readonly includeCors?: typeof Schema_Boolean.Type;
};

export const UpdateBucketBundleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: BucketName,
    bundleId: NonEmptyString,
  }),
);

export type UpdateBucketBundleRequest = {
  readonly bucketName: BucketName;
  readonly bundleId: NonEmptyString;
};

export const CreateBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: BucketName,
    bundleId: NonEmptyString,
    tags: optionalKey(Schema_Array(Tag)),
    enableObjectVersioning: optionalKey(Schema_Boolean),
  }),
);

export type CreateBucketRequest = {
  readonly bucketName: BucketName;
  readonly bundleId: NonEmptyString;
  readonly tags?: ReadonlyArray<Tag>;
  readonly enableObjectVersioning?: typeof Schema_Boolean.Type;
};

export const CreateCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateName: Schema_String,
    domainName: Schema_String,
    subjectAlternativeNames: optionalKey(Schema_Array(Schema_String)),
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateCertificateRequest = {
  readonly certificateName: typeof Schema_String.Type;
  readonly domainName: typeof Schema_String.Type;
  readonly subjectAlternativeNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateDiskSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    diskName: optionalKey(ResourceName),
    diskSnapshotName: ResourceName,
    instanceName: optionalKey(ResourceName),
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateDiskSnapshotRequest = {
  readonly diskName?: ResourceName;
  readonly diskSnapshotName: ResourceName;
  readonly instanceName?: ResourceName;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String,
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateDomainRequest = {
  readonly domainName: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateInstanceSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceSnapshotName: ResourceName,
      instanceName: ResourceName,
      tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateInstanceSnapshotRequest = {
  readonly instanceSnapshotName: ResourceName;
  readonly instanceName: ResourceName;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyPairName: ResourceName,
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateKeyPairRequest = {
  readonly keyPairName: ResourceName;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateLoadBalancerTlsCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loadBalancerName: ResourceName,
      certificateName: ResourceName,
      certificateDomainName: Schema_String,
      certificateAlternativeNames: optionalKey(Schema_Array(Schema_String)),
      tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateLoadBalancerTlsCertificateRequest = {
  readonly loadBalancerName: ResourceName;
  readonly certificateName: ResourceName;
  readonly certificateDomainName: typeof Schema_String.Type;
  readonly certificateAlternativeNames?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateRelationalDatabaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relationalDatabaseName: ResourceName,
      availabilityZone: optionalKey(Schema_String),
      relationalDatabaseBlueprintId: Schema_String,
      relationalDatabaseBundleId: Schema_String,
      masterDatabaseName: Schema_String,
      masterUsername: Schema_String,
      masterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      preferredBackupWindow: optionalKey(Schema_String),
      preferredMaintenanceWindow: optionalKey(Schema_String),
      publiclyAccessible: optionalKey(Schema_Boolean),
      tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateRelationalDatabaseRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly availabilityZone?: typeof Schema_String.Type;
  readonly relationalDatabaseBlueprintId: typeof Schema_String.Type;
  readonly relationalDatabaseBundleId: typeof Schema_String.Type;
  readonly masterDatabaseName: typeof Schema_String.Type;
  readonly masterUsername: typeof Schema_String.Type;
  readonly masterUserPassword?: typeof Schema_String.Type;
  readonly preferredBackupWindow?: typeof Schema_String.Type;
  readonly preferredMaintenanceWindow?: typeof Schema_String.Type;
  readonly publiclyAccessible?: typeof Schema_Boolean.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateRelationalDatabaseFromSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseName: ResourceName,
      availabilityZone: optionalKey(Schema_String),
      publiclyAccessible: optionalKey(Schema_Boolean),
      relationalDatabaseSnapshotName: optionalKey(ResourceName),
      relationalDatabaseBundleId: optionalKey(Schema_String),
      sourceRelationalDatabaseName: optionalKey(ResourceName),
      restoreTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      useLatestRestorableTime: optionalKey(Schema_Boolean),
      tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateRelationalDatabaseFromSnapshotRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly availabilityZone?: typeof Schema_String.Type;
  readonly publiclyAccessible?: typeof Schema_Boolean.Type;
  readonly relationalDatabaseSnapshotName?: ResourceName;
  readonly relationalDatabaseBundleId?: typeof Schema_String.Type;
  readonly sourceRelationalDatabaseName?: ResourceName;
  readonly restoreTime?: typeof Schema_Number.Type;
  readonly useLatestRestorableTime?: typeof Schema_Boolean.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateRelationalDatabaseSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseName: ResourceName,
      relationalDatabaseSnapshotName: ResourceName,
      tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateRelationalDatabaseSnapshotRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly relationalDatabaseSnapshotName: ResourceName;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateSubdomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subdomainName: Schema_String,
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateSubdomainRequest = {
  readonly subdomainName: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const DeleteContactMethodRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protocol: ContactProtocol,
  }),
);

export type DeleteContactMethodRequest = {
  readonly protocol: ContactProtocol;
};

export const GetContactMethodsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protocols: optionalKey(Schema_Array(ContactProtocol)),
  }),
);

export type GetContactMethodsRequest = {
  readonly protocols?: ReadonlyArray<ContactProtocol>;
};

export const CreateContactMethodRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protocol: ContactProtocol,
    contactEndpoint: StringMax256,
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateContactMethodRequest = {
  readonly protocol: ContactProtocol;
  readonly contactEndpoint: StringMax256;
  readonly tags?: ReadonlyArray<Tag>;
};

export const DeleteContainerImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceName: ContainerServiceName,
      image: Schema_String,
    }),
);

export type DeleteContainerImageRequest = {
  readonly serviceName: ContainerServiceName;
  readonly image: typeof Schema_String.Type;
};

export const DeleteContainerServiceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceName: ContainerServiceName,
    }),
);

export type DeleteContainerServiceRequest = {
  readonly serviceName: ContainerServiceName;
};

export const GetContainerImagesRequest = DeleteContainerServiceRequest;

export type GetContainerImagesRequest = {
  readonly serviceName: ContainerServiceName;
};

export const GetContainerLogRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceName: ContainerServiceName,
    containerName: Schema_String,
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    filterPattern: optionalKey(Schema_String),
    pageToken: optionalKey(Schema_String),
  }),
);

export type GetContainerLogRequest = {
  readonly serviceName: ContainerServiceName;
  readonly containerName: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly filterPattern?: typeof Schema_String.Type;
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetContainerServiceDeploymentsRequest =
  DeleteContainerServiceRequest;

export type GetContainerServiceDeploymentsRequest = {
  readonly serviceName: ContainerServiceName;
};

export const GetContainerServicesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceName: optionalKey(ContainerServiceName),
    }),
);

export type GetContainerServicesRequest = {
  readonly serviceName?: ContainerServiceName;
};

export const CreateContainerServiceRegistryLoginResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryLogin: optionalKey(ContainerServiceRegistryLogin),
    }),
  );

export type CreateContainerServiceRegistryLoginResult = {
  readonly registryLogin?: ContainerServiceRegistryLogin;
};

export const CreateLoadBalancerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loadBalancerName: ResourceName,
    instancePort: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    healthCheckPath: optionalKey(Schema_String),
    certificateName: optionalKey(ResourceName),
    certificateDomainName: optionalKey(Schema_String),
    certificateAlternativeNames: optionalKey(Schema_Array(Schema_String)),
    tags: optionalKey(Schema_Array(Tag)),
    ipAddressType: optionalKey(IpAddressType),
    tlsPolicyName: optionalKey(Schema_String),
  }),
);

export type CreateLoadBalancerRequest = {
  readonly loadBalancerName: ResourceName;
  readonly instancePort: typeof Schema_Number.Type;
  readonly healthCheckPath?: typeof Schema_String.Type;
  readonly certificateName?: ResourceName;
  readonly certificateDomainName?: typeof Schema_String.Type;
  readonly certificateAlternativeNames?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly tags?: ReadonlyArray<Tag>;
  readonly ipAddressType?: IpAddressType;
  readonly tlsPolicyName?: typeof Schema_String.Type;
};

export const DeleteAutoSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceName: ResourceName,
    date: AutoSnapshotDate,
  }),
);

export type DeleteAutoSnapshotRequest = {
  readonly resourceName: ResourceName;
  readonly date: AutoSnapshotDate;
};

export const DisableAddOnRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addOnType: AddOnType,
    resourceName: ResourceName,
  }),
);

export type DisableAddOnRequest = {
  readonly addOnType: AddOnType;
  readonly resourceName: ResourceName;
};

export const SetIpAddressTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: ResourceType,
    resourceName: ResourceName,
    ipAddressType: IpAddressType,
    acceptBundleUpdate: optionalKey(Schema_Boolean),
  }),
);

export type SetIpAddressTypeRequest = {
  readonly resourceType: ResourceType;
  readonly resourceName: ResourceName;
  readonly ipAddressType: IpAddressType;
  readonly acceptBundleUpdate?: typeof Schema_Boolean.Type;
};

export const GetBlueprintsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includeInactive: optionalKey(Schema_Boolean),
    pageToken: optionalKey(Schema_String),
    appCategory: optionalKey(AppCategory),
  }),
);

export type GetBlueprintsRequest = {
  readonly includeInactive?: typeof Schema_Boolean.Type;
  readonly pageToken?: typeof Schema_String.Type;
  readonly appCategory?: AppCategory;
};

export const GetBundlesRequest = GetBlueprintsRequest;

export type GetBundlesRequest = {
  readonly includeInactive?: typeof Schema_Boolean.Type;
  readonly pageToken?: typeof Schema_String.Type;
  readonly appCategory?: AppCategory;
};

export const GetBucketMetricDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: BucketName,
    metricName: BucketMetricName,
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    period: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    statistics: Schema_Array(MetricStatistic),
    unit: MetricUnit,
  }),
);

export type GetBucketMetricDataRequest = {
  readonly bucketName: BucketName;
  readonly metricName: BucketMetricName;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly period: typeof Schema_Number.Type;
  readonly statistics: ReadonlyArray<MetricStatistic>;
  readonly unit: MetricUnit;
};

export const MetricDatapoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    average: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    maximum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    minimum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    sampleCount: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    sum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    unit: optionalKey(MetricUnit),
  }).annotate({ identifier: "MetricDatapoint" }),
);

export type MetricDatapoint = {
  readonly average?: typeof Schema_Number.Type;
  readonly maximum?: typeof Schema_Number.Type;
  readonly minimum?: typeof Schema_Number.Type;
  readonly sampleCount?: typeof Schema_Number.Type;
  readonly sum?: typeof Schema_Number.Type;
  readonly timestamp?: typeof Schema_Number.Type;
  readonly unit?: MetricUnit;
};

export const GetCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateStatuses: optionalKey(Schema_Array(CertificateStatus)),
    includeCertificateDetails: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    certificateName: optionalKey(Schema_String),
    pageToken: optionalKey(Schema_String),
  }),
);

export type GetCertificatesRequest = {
  readonly certificateStatuses?: ReadonlyArray<CertificateStatus>;
  readonly includeCertificateDetails?: typeof Schema_Boolean.Type;
  readonly certificateName?: typeof Schema_String.Type;
  readonly pageToken?: typeof Schema_String.Type;
};

export const GetContainerAPIMetadataResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metadata: optionalKey(Schema_Array(ContainerServiceMetadataEntry)),
    }),
);

export type GetContainerAPIMetadataResult = {
  readonly metadata?: ReadonlyArray<ContainerServiceMetadataEntry>;
};

export const GetContainerImagesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerImages: optionalKey(Schema_Array(ContainerImage)),
  }),
);

export type GetContainerImagesResult = {
  readonly containerImages?: ReadonlyArray<ContainerImage>;
};

export const RegisterContainerImageResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      containerImage: optionalKey(ContainerImage),
    }),
);

export type RegisterContainerImageResult = {
  readonly containerImage?: ContainerImage;
};

export const GetContainerLogResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logEvents: optionalKey(Schema_Array(ContainerServiceLogEvent)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetContainerLogResult = {
  readonly logEvents?: ReadonlyArray<ContainerServiceLogEvent>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetContainerServiceMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceName: ContainerServiceName,
      metricName: ContainerServiceMetricName,
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      period: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
      statistics: Schema_Array(MetricStatistic),
    }),
  );

export type GetContainerServiceMetricDataRequest = {
  readonly serviceName: ContainerServiceName;
  readonly metricName: ContainerServiceMetricName;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly period: typeof Schema_Number.Type;
  readonly statistics: ReadonlyArray<MetricStatistic>;
};

export const GetContainerServicePowersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      powers: optionalKey(Schema_Array(ContainerServicePower)),
    }),
);

export type GetContainerServicePowersResult = {
  readonly powers?: ReadonlyArray<ContainerServicePower>;
};

export const GetDistributionBundlesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bundles: optionalKey(Schema_Array(DistributionBundle)),
    }),
);

export type GetDistributionBundlesResult = {
  readonly bundles?: ReadonlyArray<DistributionBundle>;
};

export const GetDistributionMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      distributionName: ResourceName,
      metricName: DistributionMetricName,
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      period: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
      unit: MetricUnit,
      statistics: Schema_Array(MetricStatistic),
    }),
  );

export type GetDistributionMetricDataRequest = {
  readonly distributionName: ResourceName;
  readonly metricName: DistributionMetricName;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly period: typeof Schema_Number.Type;
  readonly unit: MetricUnit;
  readonly statistics: ReadonlyArray<MetricStatistic>;
};

export const GetInstanceAccessDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceName: ResourceName,
      protocol: optionalKey(InstanceAccessProtocol),
    }),
);

export type GetInstanceAccessDetailsRequest = {
  readonly instanceName: ResourceName;
  readonly protocol?: InstanceAccessProtocol;
};

export const GetInstanceMetricDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceName: ResourceName,
      metricName: InstanceMetricName,
      period: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(86400).annotate({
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

export type GetInstanceMetricDataRequest = {
  readonly instanceName: ResourceName;
  readonly metricName: InstanceMetricName;
  readonly period: typeof Schema_Number.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly unit: MetricUnit;
  readonly statistics: ReadonlyArray<MetricStatistic>;
};

export const GetInstanceStateResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: optionalKey(InstanceState),
  }),
);

export type GetInstanceStateResult = {
  readonly state?: InstanceState;
};

export const GetLoadBalancerMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loadBalancerName: ResourceName,
      metricName: LoadBalancerMetricName,
      period: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(86400).annotate({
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

export type GetLoadBalancerMetricDataRequest = {
  readonly loadBalancerName: ResourceName;
  readonly metricName: LoadBalancerMetricName;
  readonly period: typeof Schema_Number.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly unit: MetricUnit;
  readonly statistics: ReadonlyArray<MetricStatistic>;
};

export const GetRelationalDatabaseBundlesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bundles: optionalKey(Schema_Array(RelationalDatabaseBundle)),
      nextPageToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseBundlesResult = {
  readonly bundles?: ReadonlyArray<RelationalDatabaseBundle>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseLogEventsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceLogEvents: optionalKey(Schema_Array(LogEvent)),
      nextBackwardToken: optionalKey(Schema_String),
      nextForwardToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseLogEventsResult = {
  readonly resourceLogEvents?: ReadonlyArray<LogEvent>;
  readonly nextBackwardToken?: typeof Schema_String.Type;
  readonly nextForwardToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseMasterUserPasswordRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseName: ResourceName,
      passwordVersion: optionalKey(RelationalDatabasePasswordVersion),
    }),
  );

export type GetRelationalDatabaseMasterUserPasswordRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly passwordVersion?: RelationalDatabasePasswordVersion;
};

export const GetRelationalDatabaseMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseName: ResourceName,
      metricName: RelationalDatabaseMetricName,
      period: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(86400).annotate({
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

export type GetRelationalDatabaseMetricDataRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly metricName: RelationalDatabaseMetricName;
  readonly period: typeof Schema_Number.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly unit: MetricUnit;
  readonly statistics: ReadonlyArray<MetricStatistic>;
};

export const GetRelationalDatabaseParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      parameters: optionalKey(Schema_Array(RelationalDatabaseParameter)),
      nextPageToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseParametersResult = {
  readonly parameters?: ReadonlyArray<RelationalDatabaseParameter>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const UpdateRelationalDatabaseParametersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseName: ResourceName,
      parameters: Schema_Array(RelationalDatabaseParameter),
    }),
  );

export type UpdateRelationalDatabaseParametersRequest = {
  readonly relationalDatabaseName: ResourceName;
  readonly parameters: ReadonlyArray<RelationalDatabaseParameter>;
};

export const GetSetupHistoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceName: ResourceName,
    pageToken: optionalKey(SetupHistoryPageToken),
  }),
);

export type GetSetupHistoryRequest = {
  readonly resourceName: ResourceName;
  readonly pageToken?: SetupHistoryPageToken;
};

export const PutAlarmRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmName: ResourceName,
    metricName: MetricName,
    monitoredResourceName: ResourceName,
    comparisonOperator: ComparisonOperator,
    threshold: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    evaluationPeriods: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    datapointsToAlarm: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    treatMissingData: optionalKey(TreatMissingData),
    contactProtocols: optionalKey(Schema_Array(ContactProtocol)),
    notificationTriggers: optionalKey(Schema_Array(AlarmState)),
    notificationEnabled: optionalKey(Schema_Boolean),
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type PutAlarmRequest = {
  readonly alarmName: ResourceName;
  readonly metricName: MetricName;
  readonly monitoredResourceName: ResourceName;
  readonly comparisonOperator: ComparisonOperator;
  readonly threshold: typeof Schema_Number.Type;
  readonly evaluationPeriods: typeof Schema_Number.Type;
  readonly datapointsToAlarm?: typeof Schema_Number.Type;
  readonly treatMissingData?: TreatMissingData;
  readonly contactProtocols?: ReadonlyArray<ContactProtocol>;
  readonly notificationTriggers?: ReadonlyArray<AlarmState>;
  readonly notificationEnabled?: typeof Schema_Boolean.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const TestAlarmRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmName: ResourceName,
    state: AlarmState,
  }),
);

export type TestAlarmRequest = {
  readonly alarmName: ResourceName;
  readonly state: AlarmState;
};

export const RegisterContainerImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceName: ContainerServiceName,
      label: ContainerLabel,
      digest: Schema_String,
    }),
);

export type RegisterContainerImageRequest = {
  readonly serviceName: ContainerServiceName;
  readonly label: ContainerLabel;
  readonly digest: typeof Schema_String.Type;
};

export const SendContactMethodVerificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      protocol: ContactMethodVerificationProtocol,
    }),
  );

export type SendContactMethodVerificationRequest = {
  readonly protocol: ContactMethodVerificationProtocol;
};

export const SetResourceAccessForBucketRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceName: ResourceName,
      bucketName: BucketName,
      access: ResourceBucketAccess,
    }),
  );

export type SetResourceAccessForBucketRequest = {
  readonly resourceName: ResourceName;
  readonly bucketName: BucketName;
  readonly access: ResourceBucketAccess;
};

export const SetupInstanceHttpsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: ResourceName,
    emailAddress: EmailAddress,
    domainNames: Schema_Array(SetupDomainName).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    certificateProvider: CertificateProvider,
  }),
);

export type SetupInstanceHttpsRequest = {
  readonly instanceName: ResourceName;
  readonly emailAddress: EmailAddress;
  readonly domainNames: ReadonlyArray<SetupDomainName>;
  readonly certificateProvider: CertificateProvider;
};

export const SetupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: optionalKey(ResourceName),
    domainNames: optionalKey(
      Schema_Array(SetupDomainName).check(isMinLength(1), isMaxLength(10)),
    ),
    certificateProvider: optionalKey(CertificateProvider),
  }).annotate({ identifier: "SetupRequest" }),
);

export type SetupRequest = {
  readonly instanceName?: ResourceName;
  readonly domainNames?: ReadonlyArray<SetupDomainName>;
  readonly certificateProvider?: CertificateProvider;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceName: ResourceName,
    resourceArn: optionalKey(ResourceArn),
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = {
  readonly resourceName: ResourceName;
  readonly resourceArn?: ResourceArn;
  readonly tags: ReadonlyArray<Tag>;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceName: ResourceName,
    resourceArn: optionalKey(ResourceArn),
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = {
  readonly resourceName: ResourceName;
  readonly resourceArn?: ResourceArn;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const MonitoredResourceInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(ResourceArn),
    name: optionalKey(ResourceName),
    resourceType: optionalKey(ResourceType),
  }).annotate({ identifier: "MonitoredResourceInfo" }),
);

export type MonitoredResourceInfo = {
  readonly arn?: ResourceArn;
  readonly name?: ResourceName;
  readonly resourceType?: ResourceType;
};

export const UpdateInstanceMetadataOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceName: ResourceName,
      httpTokens: optionalKey(HttpTokens),
      httpEndpoint: optionalKey(HttpEndpoint),
      httpPutResponseHopLimit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      httpProtocolIpv6: optionalKey(HttpProtocolIpv6),
    }),
  );

export type UpdateInstanceMetadataOptionsRequest = {
  readonly instanceName: ResourceName;
  readonly httpTokens?: HttpTokens;
  readonly httpEndpoint?: HttpEndpoint;
  readonly httpPutResponseHopLimit?: typeof Schema_Number.Type;
  readonly httpProtocolIpv6?: HttpProtocolIpv6;
};

export const UpdateLoadBalancerAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loadBalancerName: ResourceName,
      attributeName: LoadBalancerAttributeName,
      attributeValue: StringMax256,
    }),
  );

export type UpdateLoadBalancerAttributeRequest = {
  readonly loadBalancerName: ResourceName;
  readonly attributeName: LoadBalancerAttributeName;
  readonly attributeValue: StringMax256;
};

export const UpdateSubdomainAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subdomainName: Schema_String,
      action: SubdomainAssociationAction,
      targetResourceArn: optionalKey(Schema_String),
    }),
  );

export type UpdateSubdomainAssociationRequest = {
  readonly subdomainName: typeof Schema_String.Type;
  readonly action: SubdomainAssociationAction;
  readonly targetResourceArn?: typeof Schema_String.Type;
};

export const PortInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fromPort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    toPort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    protocol: optionalKey(NetworkProtocol),
    cidrs: optionalKey(Schema_Array(Schema_String)),
    ipv6Cidrs: optionalKey(Schema_Array(Schema_String)),
    cidrListAliases: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "PortInfo" }),
);

export type PortInfo = {
  readonly fromPort?: typeof Schema_Number.Type;
  readonly toPort?: typeof Schema_Number.Type;
  readonly protocol?: NetworkProtocol;
  readonly cidrs?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipv6Cidrs?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cidrListAliases?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(NonEmptyString),
    url: optionalKey(SensitiveNonEmptyString),
    isPrimary: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Session" }),
);

export type Session = {
  readonly name?: NonEmptyString;
  readonly url?: SensitiveNonEmptyString;
  readonly isPrimary?: typeof Schema_Boolean.Type;
};

export const AccessKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: optionalKey(IAMAccessKeyId),
    secretAccessKey: optionalKey(SensitiveNonEmptyString),
    status: optionalKey(StatusType),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUsed: optionalKey(AccessKeyLastUsed),
  }).annotate({ identifier: "AccessKey" }),
);

export type AccessKey = {
  readonly accessKeyId?: IAMAccessKeyId;
  readonly secretAccessKey?: SensitiveNonEmptyString;
  readonly status?: StatusType;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly lastUsed?: AccessKeyLastUsed;
};

export const InstanceEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceName: ResourceName,
    instanceType: NonEmptyString,
    portInfoSource: PortInfoSourceType,
    userData: optionalKey(Schema_String),
    availabilityZone: Schema_String,
  }).annotate({ identifier: "InstanceEntry" }),
);

export type InstanceEntry = {
  readonly sourceName: ResourceName;
  readonly instanceType: NonEmptyString;
  readonly portInfoSource: PortInfoSourceType;
  readonly userData?: typeof Schema_String.Type;
  readonly availabilityZone: typeof Schema_String.Type;
};

export const PrivateRegistryAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ecrImagePullerRole: optionalKey(
        ContainerServiceECRImagePullerRoleRequest,
      ),
    }).annotate({ identifier: "PrivateRegistryAccessRequest" }),
);

export type PrivateRegistryAccessRequest = {
  readonly ecrImagePullerRole?: ContainerServiceECRImagePullerRoleRequest;
};

export const EndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: Schema_String,
    containerPort: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    healthCheck: optionalKey(ContainerServiceHealthCheckConfig),
  }).annotate({ identifier: "EndpointRequest" }),
);

export type EndpointRequest = {
  readonly containerName: typeof Schema_String.Type;
  readonly containerPort: typeof Schema_Number.Type;
  readonly healthCheck?: ContainerServiceHealthCheckConfig;
};

export const ContainerServiceEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: optionalKey(Schema_String),
    containerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    healthCheck: optionalKey(ContainerServiceHealthCheckConfig),
  }).annotate({ identifier: "ContainerServiceEndpoint" }),
);

export type ContainerServiceEndpoint = {
  readonly containerName?: typeof Schema_String.Type;
  readonly containerPort?: typeof Schema_Number.Type;
  readonly healthCheck?: ContainerServiceHealthCheckConfig;
};

export const InputOrigin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    regionName: optionalKey(RegionName),
    protocolPolicy: optionalKey(OriginProtocolPolicyEnum),
    responseTimeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ipAddressType: optionalKey(OriginIpAddressTypeEnum),
  }).annotate({ identifier: "InputOrigin" }),
);

export type InputOrigin = {
  readonly name?: ResourceName;
  readonly regionName?: RegionName;
  readonly protocolPolicy?: OriginProtocolPolicyEnum;
  readonly responseTimeout?: typeof Schema_Number.Type;
  readonly ipAddressType?: OriginIpAddressTypeEnum;
};

export const Origin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    resourceType: optionalKey(ResourceType),
    regionName: optionalKey(RegionName),
    protocolPolicy: optionalKey(OriginProtocolPolicyEnum),
    responseTimeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ipAddressType: optionalKey(OriginIpAddressTypeEnum),
    isPrivateOriginAccessEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Origin" }),
);

export type Origin = {
  readonly name?: ResourceName;
  readonly resourceType?: ResourceType;
  readonly regionName?: RegionName;
  readonly protocolPolicy?: OriginProtocolPolicyEnum;
  readonly responseTimeout?: typeof Schema_Number.Type;
  readonly ipAddressType?: OriginIpAddressTypeEnum;
  readonly isPrivateOriginAccessEnabled?: typeof Schema_Boolean.Type;
};

export const CacheBehavior = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    behavior: optionalKey(BehaviorEnum),
  }).annotate({ identifier: "CacheBehavior" }),
);

export type CacheBehavior = {
  readonly behavior?: BehaviorEnum;
};

export const CacheBehaviorPerPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: optionalKey(Schema_String),
    behavior: optionalKey(BehaviorEnum),
  }).annotate({ identifier: "CacheBehaviorPerPath" }),
);

export type CacheBehaviorPerPath = {
  readonly path?: typeof Schema_String.Type;
  readonly behavior?: BehaviorEnum;
};

export const DomainEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    name: optionalKey(Schema_String),
    target: optionalKey(Schema_String),
    isAlias: optionalKey(Schema_Boolean),
    type: optionalKey(Schema_String),
    options: optionalKey(DomainEntryOptions),
  }).annotate({ identifier: "DomainEntry" }),
);

export type DomainEntry = {
  readonly id?: NonEmptyString;
  readonly name?: typeof Schema_String.Type;
  readonly target?: typeof Schema_String.Type;
  readonly isAlias?: typeof Schema_Boolean.Type;
  readonly type?: typeof Schema_String.Type;
  readonly options?: DomainEntryOptions;
};

export const AutoSnapshotDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    date: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(AutoSnapshotStatus),
    fromAttachedDisks: optionalKey(Schema_Array(AttachedDisk)),
  }).annotate({ identifier: "AutoSnapshotDetails" }),
);

export type AutoSnapshotDetails = {
  readonly date?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly status?: AutoSnapshotStatus;
  readonly fromAttachedDisks?: ReadonlyArray<AttachedDisk>;
};

export const Blueprint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blueprintId: optionalKey(NonEmptyString),
    name: optionalKey(ResourceName),
    group: optionalKey(NonEmptyString),
    type: optionalKey(BlueprintType),
    description: optionalKey(Schema_String),
    isActive: optionalKey(Schema_Boolean),
    minPower: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    version: optionalKey(Schema_String),
    versionCode: optionalKey(Schema_String),
    productUrl: optionalKey(Schema_String),
    licenseUrl: optionalKey(Schema_String),
    platform: optionalKey(InstancePlatform),
    appCategory: optionalKey(AppCategory),
  }).annotate({ identifier: "Blueprint" }),
);

export type Blueprint = {
  readonly blueprintId?: NonEmptyString;
  readonly name?: ResourceName;
  readonly group?: NonEmptyString;
  readonly type?: BlueprintType;
  readonly description?: typeof Schema_String.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly minPower?: typeof Schema_Number.Type;
  readonly version?: typeof Schema_String.Type;
  readonly versionCode?: typeof Schema_String.Type;
  readonly productUrl?: typeof Schema_String.Type;
  readonly licenseUrl?: typeof Schema_String.Type;
  readonly platform?: InstancePlatform;
  readonly appCategory?: AppCategory;
};

export const Bundle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    price: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    cpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    diskSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    bundleId: optionalKey(NonEmptyString),
    instanceType: optionalKey(Schema_String),
    isActive: optionalKey(Schema_Boolean),
    name: optionalKey(Schema_String),
    power: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ramSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    transferPerMonthInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    supportedPlatforms: optionalKey(Schema_Array(InstancePlatform)),
    supportedAppCategories: optionalKey(Schema_Array(AppCategory)),
    publicIpv4AddressCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "Bundle" }),
);

export type Bundle = {
  readonly price?: typeof Schema_Number.Type;
  readonly cpuCount?: typeof Schema_Number.Type;
  readonly diskSizeInGb?: typeof Schema_Number.Type;
  readonly bundleId?: NonEmptyString;
  readonly instanceType?: typeof Schema_String.Type;
  readonly isActive?: typeof Schema_Boolean.Type;
  readonly name?: typeof Schema_String.Type;
  readonly power?: typeof Schema_Number.Type;
  readonly ramSizeInGb?: typeof Schema_Number.Type;
  readonly transferPerMonthInGb?: typeof Schema_Number.Type;
  readonly supportedPlatforms?: ReadonlyArray<InstancePlatform>;
  readonly supportedAppCategories?: ReadonlyArray<AppCategory>;
  readonly publicIpv4AddressCount?: typeof Schema_Number.Type;
};

export const AccountLevelBpaSync = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(AccountLevelBpaSyncStatus),
    lastSyncedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: optionalKey(BPAStatusMessage),
    bpaImpactsLightsail: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AccountLevelBpaSync" }),
);

export type AccountLevelBpaSync = {
  readonly status?: AccountLevelBpaSyncStatus;
  readonly lastSyncedAt?: typeof Schema_Number.Type;
  readonly message?: BPAStatusMessage;
  readonly bpaImpactsLightsail?: typeof Schema_Boolean.Type;
};

export const InstancePortState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fromPort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    toPort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    protocol: optionalKey(NetworkProtocol),
    state: optionalKey(PortState),
    cidrs: optionalKey(Schema_Array(Schema_String)),
    ipv6Cidrs: optionalKey(Schema_Array(Schema_String)),
    cidrListAliases: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "InstancePortState" }),
);

export type InstancePortState = {
  readonly fromPort?: typeof Schema_Number.Type;
  readonly toPort?: typeof Schema_Number.Type;
  readonly protocol?: NetworkProtocol;
  readonly state?: PortState;
  readonly cidrs?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipv6Cidrs?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cidrListAliases?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PartnerInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enrolledAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tierName: optionalKey(TierName),
    status: PartnerStatus,
  }).annotate({ identifier: "PartnerInfo" }),
);

export type PartnerInfo = {
  readonly enrolledAt: typeof Schema_Number.Type;
  readonly tierName?: TierName;
  readonly status: PartnerStatus;
};

export const RelationalDatabaseBlueprint = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      blueprintId: optionalKey(Schema_String),
      engine: optionalKey(RelationalDatabaseEngine),
      engineVersion: optionalKey(Schema_String),
      engineDescription: optionalKey(Schema_String),
      engineVersionDescription: optionalKey(Schema_String),
      isEngineDefault: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "RelationalDatabaseBlueprint" }),
);

export type RelationalDatabaseBlueprint = {
  readonly blueprintId?: typeof Schema_String.Type;
  readonly engine?: RelationalDatabaseEngine;
  readonly engineVersion?: typeof Schema_String.Type;
  readonly engineDescription?: typeof Schema_String.Type;
  readonly engineVersionDescription?: typeof Schema_String.Type;
  readonly isEngineDefault?: typeof Schema_Boolean.Type;
};

export const SetupExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    command: optionalKey(Schema_String),
    dateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    name: optionalKey(NonEmptyString),
    status: optionalKey(SetupStatus),
    standardError: optionalKey(Schema_String),
    standardOutput: optionalKey(Schema_String),
    version: optionalKey(Schema_String),
  }).annotate({ identifier: "SetupExecutionDetails" }),
);

export type SetupExecutionDetails = {
  readonly command?: typeof Schema_String.Type;
  readonly dateTime?: typeof Schema_Number.Type;
  readonly name?: NonEmptyString;
  readonly status?: SetupStatus;
  readonly standardError?: typeof Schema_String.Type;
  readonly standardOutput?: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const AccessRules = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    getObject: optionalKey(AccessType),
    allowPublicOverrides: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AccessRules" }),
);

export type AccessRules = {
  readonly getObject?: AccessType;
  readonly allowPublicOverrides?: typeof Schema_Boolean.Type;
};

export const BucketAccessLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    destination: optionalKey(BucketName),
    prefix: optionalKey(BucketAccessLogPrefix),
  }).annotate({ identifier: "BucketAccessLogConfig" }),
);

export type BucketAccessLogConfig = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly destination?: BucketName;
  readonly prefix?: BucketAccessLogPrefix;
};

export const ContainerServiceStateDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      code: optionalKey(ContainerServiceStateDetailCode),
      message: optionalKey(Schema_String),
    }).annotate({ identifier: "ContainerServiceStateDetail" }),
);

export type ContainerServiceStateDetail = {
  readonly code?: ContainerServiceStateDetailCode;
  readonly message?: typeof Schema_String.Type;
};

export const PrivateRegistryAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ecrImagePullerRole: optionalKey(ContainerServiceECRImagePullerRole),
  }).annotate({ identifier: "PrivateRegistryAccess" }),
);

export type PrivateRegistryAccess = {
  readonly ecrImagePullerRole?: ContainerServiceECRImagePullerRole;
};

export const AutoSnapshotAddOnRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    snapshotTimeOfDay: optionalKey(TimeOfDay),
  }).annotate({ identifier: "AutoSnapshotAddOnRequest" }),
);

export type AutoSnapshotAddOnRequest = {
  readonly snapshotTimeOfDay?: TimeOfDay;
};

export const AddOn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    snapshotTimeOfDay: optionalKey(TimeOfDay),
    nextSnapshotTimeOfDay: optionalKey(TimeOfDay),
    threshold: optionalKey(Schema_String),
    duration: optionalKey(Schema_String),
  }).annotate({ identifier: "AddOn" }),
);

export type AddOn = {
  readonly name?: typeof Schema_String.Type;
  readonly status?: typeof Schema_String.Type;
  readonly snapshotTimeOfDay?: TimeOfDay;
  readonly nextSnapshotTimeOfDay?: TimeOfDay;
  readonly threshold?: typeof Schema_String.Type;
  readonly duration?: typeof Schema_String.Type;
};

export const CookieObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    option: optionalKey(ForwardValues),
    cookiesAllowList: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "CookieObject" }),
);

export type CookieObject = {
  readonly option?: ForwardValues;
  readonly cookiesAllowList?: ReadonlyArray<typeof Schema_String.Type>;
};

export const HeaderObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    option: optionalKey(ForwardValues),
    headersAllowList: optionalKey(Schema_Array(HeaderEnum)),
  }).annotate({ identifier: "HeaderObject" }),
);

export type HeaderObject = {
  readonly option?: ForwardValues;
  readonly headersAllowList?: ReadonlyArray<HeaderEnum>;
};

export const WafAtpConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loginPath: optionalKey(Schema_String),
    payloadType: optionalKey(WafPayloadTypeEnum),
    usernameField: optionalKey(Schema_String),
    passwordField: optionalKey(Schema_String),
    responseInspection: optionalKey(WafResponseInspection),
  }).annotate({ identifier: "WafAtpConfig" }),
);

export type WafAtpConfig = {
  readonly loginPath?: typeof Schema_String.Type;
  readonly payloadType?: WafPayloadTypeEnum;
  readonly usernameField?: typeof Schema_String.Type;
  readonly passwordField?: typeof Schema_String.Type;
  readonly responseInspection?: WafResponseInspection;
};

export const WafAcfpConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    payloadType: optionalKey(WafPayloadTypeEnum),
    creationPath: optionalKey(Schema_String),
    registrationPagePath: optionalKey(Schema_String),
    responseInspection: optionalKey(WafResponseInspection),
  }).annotate({ identifier: "WafAcfpConfig" }),
);

export type WafAcfpConfig = {
  readonly payloadType?: WafPayloadTypeEnum;
  readonly creationPath?: typeof Schema_String.Type;
  readonly registrationPagePath?: typeof Schema_String.Type;
  readonly responseInspection?: WafResponseInspection;
};

export const WafBotControlConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inspectionLevel: optionalKey(WafInspectionLevelEnum),
  }).annotate({ identifier: "WafBotControlConfig" }),
);

export type WafBotControlConfig = {
  readonly inspectionLevel?: WafInspectionLevelEnum;
};

export const LightsailDistributionSubdomain = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      state: LightsailDistributionSubdomainStateEnum,
      errorCode: optionalKey(Schema_String),
      errorDetails: optionalKey(Schema_String),
    }).annotate({ identifier: "LightsailDistributionSubdomain" }),
);

export type LightsailDistributionSubdomain = {
  readonly name: typeof Schema_String.Type;
  readonly state: LightsailDistributionSubdomainStateEnum;
  readonly errorCode?: typeof Schema_String.Type;
  readonly errorDetails?: typeof Schema_String.Type;
};

export const CloudFormationStackRecordSourceInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceType: optionalKey(CloudFormationStackRecordSourceType),
      name: optionalKey(NonEmptyString),
      arn: optionalKey(NonEmptyString),
    }).annotate({ identifier: "CloudFormationStackRecordSourceInfo" }),
  );

export type CloudFormationStackRecordSourceInfo = {
  readonly resourceType?: CloudFormationStackRecordSourceType;
  readonly name?: NonEmptyString;
  readonly arn?: NonEmptyString;
};

export const InstanceMetadataOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: optionalKey(InstanceMetadataState),
    httpTokens: optionalKey(HttpTokens),
    httpEndpoint: optionalKey(HttpEndpoint),
    httpPutResponseHopLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    httpProtocolIpv6: optionalKey(HttpProtocolIpv6),
  }).annotate({ identifier: "InstanceMetadataOptions" }),
);

export type InstanceMetadataOptions = {
  readonly state?: InstanceMetadataState;
  readonly httpTokens?: HttpTokens;
  readonly httpEndpoint?: HttpEndpoint;
  readonly httpPutResponseHopLimit?: typeof Schema_Number.Type;
  readonly httpProtocolIpv6?: HttpProtocolIpv6;
};

export const InstanceHealthSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: optionalKey(ResourceName),
    instanceHealth: optionalKey(InstanceHealthState),
    instanceHealthReason: optionalKey(InstanceHealthReason),
  }).annotate({ identifier: "InstanceHealthSummary" }),
);

export type InstanceHealthSummary = {
  readonly instanceName?: ResourceName;
  readonly instanceHealth?: InstanceHealthState;
  readonly instanceHealthReason?: InstanceHealthReason;
};

export const LoadBalancerTlsCertificateDomainValidationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainName: optionalKey(Schema_String),
      validationStatus: optionalKey(LoadBalancerTlsCertificateDomainStatus),
    }).annotate({
      identifier: "LoadBalancerTlsCertificateDomainValidationOption",
    }),
  );

export type LoadBalancerTlsCertificateDomainValidationOption = {
  readonly domainName?: typeof Schema_String.Type;
  readonly validationStatus?: LoadBalancerTlsCertificateDomainStatus;
};

export const BucketCorsRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(BucketCorsRuleId),
    allowedMethods: Schema_Array(BucketCorsAllowedMethod),
    allowedOrigins: Schema_Array(Schema_String),
    allowedHeaders: optionalKey(Schema_Array(Schema_String)),
    exposeHeaders: optionalKey(Schema_Array(Schema_String)),
    maxAgeSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "BucketCorsRule" }),
);

export type BucketCorsRule = {
  readonly id?: BucketCorsRuleId;
  readonly allowedMethods: ReadonlyArray<BucketCorsAllowedMethod>;
  readonly allowedOrigins: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedHeaders?: ReadonlyArray<typeof Schema_String.Type>;
  readonly exposeHeaders?: ReadonlyArray<typeof Schema_String.Type>;
  readonly maxAgeSeconds?: typeof Schema_Number.Type;
};

export const PortMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ContainerServiceProtocol).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "PortMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PortMap = Readonly<
  Record<typeof Schema_String.Type, ContainerServiceProtocol>
>;

export const EstimateByTime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usageCost: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    pricingUnit: optionalKey(PricingUnit),
    unit: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currency: optionalKey(Currency),
    timePeriod: optionalKey(TimePeriod),
  }).annotate({ identifier: "EstimateByTime" }),
);

export type EstimateByTime = {
  readonly usageCost?: typeof Schema_Number.Type;
  readonly pricingUnit?: PricingUnit;
  readonly unit?: typeof Schema_Number.Type;
  readonly currency?: Currency;
  readonly timePeriod?: TimePeriod;
};

export const NameServersUpdateState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(NameServersUpdateStateCode),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "NameServersUpdateState" }),
);

export type NameServersUpdateState = {
  readonly code?: NameServersUpdateStateCode;
  readonly message?: typeof Schema_String.Type;
};

export const R53HostedZoneDeletionState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(R53HostedZoneDeletionStateCode),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "R53HostedZoneDeletionState" }),
);

export type R53HostedZoneDeletionState = {
  readonly code?: R53HostedZoneDeletionStateCode;
  readonly message?: typeof Schema_String.Type;
};

export const InstancePortInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fromPort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    toPort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    protocol: optionalKey(NetworkProtocol),
    accessFrom: optionalKey(Schema_String),
    accessType: optionalKey(PortAccessType),
    commonName: optionalKey(Schema_String),
    accessDirection: optionalKey(AccessDirection),
    cidrs: optionalKey(Schema_Array(Schema_String)),
    ipv6Cidrs: optionalKey(Schema_Array(Schema_String)),
    cidrListAliases: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "InstancePortInfo" }),
);

export type InstancePortInfo = {
  readonly fromPort?: typeof Schema_Number.Type;
  readonly toPort?: typeof Schema_Number.Type;
  readonly protocol?: NetworkProtocol;
  readonly accessFrom?: typeof Schema_String.Type;
  readonly accessType?: PortAccessType;
  readonly commonName?: typeof Schema_String.Type;
  readonly accessDirection?: AccessDirection;
  readonly cidrs?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipv6Cidrs?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cidrListAliases?: ReadonlyArray<typeof Schema_String.Type>;
};

export const InstanceHealthStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(InstanceHealthStatusDetailName),
    status: optionalKey(InstanceHealthStatusDetailValue),
    impairedSince: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InstanceHealthStatusDetail" }),
);

export type InstanceHealthStatusDetail = {
  readonly name?: InstanceHealthStatusDetailName;
  readonly status?: InstanceHealthStatusDetailValue;
  readonly impairedSince?: typeof Schema_Number.Type;
};

export const LoadBalancerTlsCertificateDnsRecordCreationState =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      code: optionalKey(LoadBalancerTlsCertificateDnsRecordCreationStateCode),
      message: optionalKey(Schema_String),
    }).annotate({
      identifier: "LoadBalancerTlsCertificateDnsRecordCreationState",
    }),
  );

export type LoadBalancerTlsCertificateDnsRecordCreationState = {
  readonly code?: LoadBalancerTlsCertificateDnsRecordCreationStateCode;
  readonly message?: typeof Schema_String.Type;
};

export const DnsRecordCreationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(DnsRecordCreationStateCode),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "DnsRecordCreationState" }),
);

export type DnsRecordCreationState = {
  readonly code?: DnsRecordCreationStateCode;
  readonly message?: typeof Schema_String.Type;
};

export const GetLoadBalancerTlsPoliciesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tlsPolicies: optionalKey(Schema_Array(LoadBalancerTlsPolicy)),
      nextPageToken: optionalKey(Schema_String),
    }),
  );

export type GetLoadBalancerTlsPoliciesResult = {
  readonly tlsPolicies?: ReadonlyArray<LoadBalancerTlsPolicy>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseEventsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseEvents: optionalKey(
        Schema_Array(RelationalDatabaseEvent),
      ),
      nextPageToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseEventsResult = {
  readonly relationalDatabaseEvents?: ReadonlyArray<RelationalDatabaseEvent>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const InstanceAccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certKey: optionalKey(Schema_String),
    expiresAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ipAddress: optionalKey(IpAddress),
    ipv6Addresses: optionalKey(Schema_Array(Ipv6Address)),
    password: optionalKey(Schema_String.annotate({ format: "password" })),
    passwordData: optionalKey(PasswordData),
    privateKey: optionalKey(Schema_String.annotate({ format: "password" })),
    protocol: optionalKey(InstanceAccessProtocol),
    instanceName: optionalKey(ResourceName),
    username: optionalKey(Schema_String),
    hostKeys: optionalKey(Schema_Array(HostKeyAttributes)),
  }).annotate({ identifier: "InstanceAccessDetails" }),
);

export type InstanceAccessDetails = {
  readonly certKey?: typeof Schema_String.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly ipAddress?: IpAddress;
  readonly ipv6Addresses?: ReadonlyArray<Ipv6Address>;
  readonly password?: typeof Schema_String.Type;
  readonly passwordData?: PasswordData;
  readonly privateKey?: typeof Schema_String.Type;
  readonly protocol?: InstanceAccessProtocol;
  readonly instanceName?: ResourceName;
  readonly username?: typeof Schema_String.Type;
  readonly hostKeys?: ReadonlyArray<HostKeyAttributes>;
};

export const GetBucketBundlesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundles: optionalKey(Schema_Array(BucketBundle)),
  }),
);

export type GetBucketBundlesResult = {
  readonly bundles?: ReadonlyArray<BucketBundle>;
};

export const StartInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: ResourceName,
    attributeUpdates: optionalKey(InstanceAttributeUpdates),
  }),
);

export type StartInstanceRequest = {
  readonly instanceName: ResourceName;
  readonly attributeUpdates?: InstanceAttributeUpdates;
};

export const AttachedDiskMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(DiskMap)).check(
    isPropertyNames(Schema_String.check(schemaPattern)).annotate({
      identifier: "AttachedDiskMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttachedDiskMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<DiskMap>>
>;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    continentCode: optionalKey(Schema_String),
    description: optionalKey(Schema_String),
    displayName: optionalKey(Schema_String),
    name: optionalKey(RegionName),
    availabilityZones: optionalKey(Schema_Array(AvailabilityZone)),
    relationalDatabaseAvailabilityZones: optionalKey(
      Schema_Array(AvailabilityZone),
    ),
  }).annotate({ identifier: "Region" }),
);

export type Region = {
  readonly continentCode?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly name?: RegionName;
  readonly availabilityZones?: ReadonlyArray<AvailabilityZone>;
  readonly relationalDatabaseAvailabilityZones?: ReadonlyArray<AvailabilityZone>;
};

export const InstanceSnapshotInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fromBundleId: optionalKey(NonEmptyString),
    fromBlueprintId: optionalKey(NonEmptyString),
    fromDiskInfo: optionalKey(Schema_Array(DiskInfo)),
  }).annotate({ identifier: "InstanceSnapshotInfo" }),
);

export type InstanceSnapshotInfo = {
  readonly fromBundleId?: NonEmptyString;
  readonly fromBlueprintId?: NonEmptyString;
  readonly fromDiskInfo?: ReadonlyArray<DiskInfo>;
};

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    resourceName: optionalKey(ResourceName),
    resourceType: optionalKey(ResourceType),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    isTerminal: optionalKey(Schema_Boolean),
    operationDetails: optionalKey(Schema_String),
    operationType: optionalKey(OperationType),
    status: optionalKey(OperationStatus),
    statusChangedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    errorCode: optionalKey(Schema_String),
    errorDetails: optionalKey(Schema_String),
  }).annotate({ identifier: "Operation" }),
);

export type Operation = {
  readonly id?: NonEmptyString;
  readonly resourceName?: ResourceName;
  readonly resourceType?: ResourceType;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly isTerminal?: typeof Schema_Boolean.Type;
  readonly operationDetails?: typeof Schema_String.Type;
  readonly operationType?: OperationType;
  readonly status?: OperationStatus;
  readonly statusChangedAt?: typeof Schema_Number.Type;
  readonly errorCode?: typeof Schema_String.Type;
  readonly errorDetails?: typeof Schema_String.Type;
};

export const KeyPair = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    fingerprint: optionalKey(Schema_String),
  }).annotate({ identifier: "KeyPair" }),
);

export type KeyPair = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly fingerprint?: typeof Schema_String.Type;
};

export const Subdomain: Codec<Subdomain> = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      subdomainName: optionalKey(Schema_String),
      arn: optionalKey(NonEmptyString),
      fqdn: optionalKey(Schema_String),
      depth: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      state: optionalKey(SubdomainState),
      attachedResource: optionalKey(SubdomainAttachableResource),
      attachingResource: optionalKey(SubdomainAttachableResource),
      location: optionalKey(ResourceLocation),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      parentFqdn: optionalKey(Schema_String),
      children: optionalKey(
        Schema_Array(suspend((): Codec<Subdomain> => Subdomain)),
      ),
      tags: optionalKey(Schema_Array(Tag)),
    }).annotate({ identifier: "Subdomain" }),
);

export type Subdomain = {
  readonly subdomainName?: typeof Schema_String.Type;
  readonly arn?: NonEmptyString;
  readonly fqdn?: typeof Schema_String.Type;
  readonly depth?: typeof Schema_Number.Type;
  readonly state?: SubdomainState;
  readonly attachedResource?: SubdomainAttachableResource;
  readonly attachingResource?: SubdomainAttachableResource;
  readonly location?: ResourceLocation;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly parentFqdn?: typeof Schema_String.Type;
  readonly children?: ReadonlyArray<Subdomain>;
  readonly tags?: ReadonlyArray<Tag>;
};

export const ContactMethod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contactEndpoint: optionalKey(NonEmptyString),
    status: optionalKey(ContactMethodStatus),
    protocol: optionalKey(ContactProtocol),
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    supportCode: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "ContactMethod" }),
);

export type ContactMethod = {
  readonly contactEndpoint?: NonEmptyString;
  readonly status?: ContactMethodStatus;
  readonly protocol?: ContactProtocol;
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly supportCode?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const DiskSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    sizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    state: optionalKey(DiskSnapshotState),
    progress: optionalKey(Schema_String),
    fromDiskName: optionalKey(ResourceName),
    fromDiskArn: optionalKey(NonEmptyString),
    fromInstanceName: optionalKey(ResourceName),
    fromInstanceArn: optionalKey(NonEmptyString),
    isFromAutoSnapshot: optionalKey(Schema_Boolean),
    fullSnapshotSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "DiskSnapshot" }),
);

export type DiskSnapshot = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly sizeInGb?: typeof Schema_Number.Type;
  readonly state?: DiskSnapshotState;
  readonly progress?: typeof Schema_String.Type;
  readonly fromDiskName?: ResourceName;
  readonly fromDiskArn?: NonEmptyString;
  readonly fromInstanceName?: ResourceName;
  readonly fromInstanceArn?: NonEmptyString;
  readonly isFromAutoSnapshot?: typeof Schema_Boolean.Type;
  readonly fullSnapshotSizeInBytes?: typeof Schema_Number.Type;
};

export const RelationalDatabase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    relationalDatabaseBlueprintId: optionalKey(NonEmptyString),
    relationalDatabaseBundleId: optionalKey(NonEmptyString),
    masterDatabaseName: optionalKey(Schema_String),
    hardware: optionalKey(RelationalDatabaseHardware),
    state: optionalKey(NonEmptyString),
    secondaryAvailabilityZone: optionalKey(Schema_String),
    backupRetentionEnabled: optionalKey(Schema_Boolean),
    pendingModifiedValues: optionalKey(PendingModifiedRelationalDatabaseValues),
    engine: optionalKey(NonEmptyString),
    engineVersion: optionalKey(NonEmptyString),
    latestRestorableTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    masterUsername: optionalKey(NonEmptyString),
    parameterApplyStatus: optionalKey(NonEmptyString),
    preferredBackupWindow: optionalKey(NonEmptyString),
    preferredMaintenanceWindow: optionalKey(NonEmptyString),
    publiclyAccessible: optionalKey(Schema_Boolean),
    masterEndpoint: optionalKey(RelationalDatabaseEndpoint),
    pendingMaintenanceActions: optionalKey(
      Schema_Array(PendingMaintenanceAction),
    ),
    caCertificateIdentifier: optionalKey(Schema_String),
  }).annotate({ identifier: "RelationalDatabase" }),
);

export type RelationalDatabase = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly relationalDatabaseBlueprintId?: NonEmptyString;
  readonly relationalDatabaseBundleId?: NonEmptyString;
  readonly masterDatabaseName?: typeof Schema_String.Type;
  readonly hardware?: RelationalDatabaseHardware;
  readonly state?: NonEmptyString;
  readonly secondaryAvailabilityZone?: typeof Schema_String.Type;
  readonly backupRetentionEnabled?: typeof Schema_Boolean.Type;
  readonly pendingModifiedValues?: PendingModifiedRelationalDatabaseValues;
  readonly engine?: NonEmptyString;
  readonly engineVersion?: NonEmptyString;
  readonly latestRestorableTime?: typeof Schema_Number.Type;
  readonly masterUsername?: NonEmptyString;
  readonly parameterApplyStatus?: NonEmptyString;
  readonly preferredBackupWindow?: NonEmptyString;
  readonly preferredMaintenanceWindow?: NonEmptyString;
  readonly publiclyAccessible?: typeof Schema_Boolean.Type;
  readonly masterEndpoint?: RelationalDatabaseEndpoint;
  readonly pendingMaintenanceActions?: ReadonlyArray<PendingMaintenanceAction>;
  readonly caCertificateIdentifier?: typeof Schema_String.Type;
};

export const RelationalDatabaseSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    engine: optionalKey(NonEmptyString),
    engineVersion: optionalKey(NonEmptyString),
    sizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    state: optionalKey(NonEmptyString),
    fromRelationalDatabaseName: optionalKey(NonEmptyString),
    fromRelationalDatabaseArn: optionalKey(NonEmptyString),
    fromRelationalDatabaseBundleId: optionalKey(Schema_String),
    fromRelationalDatabaseBlueprintId: optionalKey(Schema_String),
  }).annotate({ identifier: "RelationalDatabaseSnapshot" }),
);

export type RelationalDatabaseSnapshot = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly engine?: NonEmptyString;
  readonly engineVersion?: NonEmptyString;
  readonly sizeInGb?: typeof Schema_Number.Type;
  readonly state?: NonEmptyString;
  readonly fromRelationalDatabaseName?: NonEmptyString;
  readonly fromRelationalDatabaseArn?: NonEmptyString;
  readonly fromRelationalDatabaseBundleId?: typeof Schema_String.Type;
  readonly fromRelationalDatabaseBlueprintId?: typeof Schema_String.Type;
};

export const StaticIp = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    ipAddress: optionalKey(IpAddress),
    attachedTo: optionalKey(ResourceName),
    isAttached: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "StaticIp" }),
);

export type StaticIp = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly ipAddress?: IpAddress;
  readonly attachedTo?: ResourceName;
  readonly isAttached?: typeof Schema_Boolean.Type;
};

export const SetupHistoryResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
  }).annotate({ identifier: "SetupHistoryResource" }),
);

export type SetupHistoryResource = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
};

export const GetBucketMetricDataResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricName: optionalKey(BucketMetricName),
    metricData: optionalKey(Schema_Array(MetricDatapoint)),
  }),
);

export type GetBucketMetricDataResult = {
  readonly metricName?: BucketMetricName;
  readonly metricData?: ReadonlyArray<MetricDatapoint>;
};

export const GetContainerServiceMetricDataResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metricName: optionalKey(ContainerServiceMetricName),
      metricData: optionalKey(Schema_Array(MetricDatapoint)),
    }),
  );

export type GetContainerServiceMetricDataResult = {
  readonly metricName?: ContainerServiceMetricName;
  readonly metricData?: ReadonlyArray<MetricDatapoint>;
};

export const GetDistributionMetricDataResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metricName: optionalKey(DistributionMetricName),
      metricData: optionalKey(Schema_Array(MetricDatapoint)),
    }),
);

export type GetDistributionMetricDataResult = {
  readonly metricName?: DistributionMetricName;
  readonly metricData?: ReadonlyArray<MetricDatapoint>;
};

export const GetInstanceMetricDataResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metricName: optionalKey(InstanceMetricName),
      metricData: optionalKey(Schema_Array(MetricDatapoint)),
    }),
);

export type GetInstanceMetricDataResult = {
  readonly metricName?: InstanceMetricName;
  readonly metricData?: ReadonlyArray<MetricDatapoint>;
};

export const GetLoadBalancerMetricDataResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metricName: optionalKey(LoadBalancerMetricName),
      metricData: optionalKey(Schema_Array(MetricDatapoint)),
    }),
);

export type GetLoadBalancerMetricDataResult = {
  readonly metricName?: LoadBalancerMetricName;
  readonly metricData?: ReadonlyArray<MetricDatapoint>;
};

export const GetRelationalDatabaseMetricDataResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metricName: optionalKey(RelationalDatabaseMetricName),
      metricData: optionalKey(Schema_Array(MetricDatapoint)),
    }),
  );

export type GetRelationalDatabaseMetricDataResult = {
  readonly metricName?: RelationalDatabaseMetricName;
  readonly metricData?: ReadonlyArray<MetricDatapoint>;
};

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    supportCode: optionalKey(Schema_String),
    monitoredResourceInfo: optionalKey(MonitoredResourceInfo),
    comparisonOperator: optionalKey(ComparisonOperator),
    evaluationPeriods: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    period: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    threshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    datapointsToAlarm: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    treatMissingData: optionalKey(TreatMissingData),
    statistic: optionalKey(MetricStatistic),
    metricName: optionalKey(MetricName),
    state: optionalKey(AlarmState),
    unit: optionalKey(MetricUnit),
    contactProtocols: optionalKey(Schema_Array(ContactProtocol)),
    notificationTriggers: optionalKey(Schema_Array(AlarmState)),
    notificationEnabled: optionalKey(Schema_Boolean),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "Alarm" }),
);

export type Alarm = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly supportCode?: typeof Schema_String.Type;
  readonly monitoredResourceInfo?: MonitoredResourceInfo;
  readonly comparisonOperator?: ComparisonOperator;
  readonly evaluationPeriods?: typeof Schema_Number.Type;
  readonly period?: typeof Schema_Number.Type;
  readonly threshold?: typeof Schema_Number.Type;
  readonly datapointsToAlarm?: typeof Schema_Number.Type;
  readonly treatMissingData?: TreatMissingData;
  readonly statistic?: MetricStatistic;
  readonly metricName?: MetricName;
  readonly state?: AlarmState;
  readonly unit?: MetricUnit;
  readonly contactProtocols?: ReadonlyArray<ContactProtocol>;
  readonly notificationTriggers?: ReadonlyArray<AlarmState>;
  readonly notificationEnabled?: typeof Schema_Boolean.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CloseInstancePublicPortsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      portInfo: PortInfo,
      instanceName: ResourceName,
    }),
);

export type CloseInstancePublicPortsRequest = {
  readonly portInfo: PortInfo;
  readonly instanceName: ResourceName;
};

export const OpenInstancePublicPortsRequest = CloseInstancePublicPortsRequest;

export type OpenInstancePublicPortsRequest = {
  readonly portInfo: PortInfo;
  readonly instanceName: ResourceName;
};

export const PutInstancePublicPortsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      portInfos: Schema_Array(PortInfo),
      instanceName: ResourceName,
    }),
);

export type PutInstancePublicPortsRequest = {
  readonly portInfos: ReadonlyArray<PortInfo>;
  readonly instanceName: ResourceName;
};

export const CreateGUISessionAccessDetailsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceName: optionalKey(ResourceName),
      status: optionalKey(Status),
      percentageComplete: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      failureReason: optionalKey(Schema_String),
      sessions: optionalKey(Schema_Array(Session)),
    }),
  );

export type CreateGUISessionAccessDetailsResult = {
  readonly resourceName?: ResourceName;
  readonly status?: Status;
  readonly percentageComplete?: typeof Schema_Number.Type;
  readonly failureReason?: typeof Schema_String.Type;
  readonly sessions?: ReadonlyArray<Session>;
};

export const GetBucketAccessKeysResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeys: optionalKey(Schema_Array(AccessKey)),
  }),
);

export type GetBucketAccessKeysResult = {
  readonly accessKeys?: ReadonlyArray<AccessKey>;
};

export const CreateCloudFormationStackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instances: Schema_Array(InstanceEntry),
    }),
  );

export type CreateCloudFormationStackRequest = {
  readonly instances: ReadonlyArray<InstanceEntry>;
};

export const UpdateContainerServiceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceName: ContainerServiceName,
      power: optionalKey(ContainerServicePowerName),
      scale: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      isDisabled: optionalKey(Schema_Boolean),
      publicDomainNames: optionalKey(ContainerServicePublicDomains),
      privateRegistryAccess: optionalKey(PrivateRegistryAccessRequest),
    }),
);

export type UpdateContainerServiceRequest = {
  readonly serviceName: ContainerServiceName;
  readonly power?: ContainerServicePowerName;
  readonly scale?: typeof Schema_Number.Type;
  readonly isDisabled?: typeof Schema_Boolean.Type;
  readonly publicDomainNames?: ContainerServicePublicDomains;
  readonly privateRegistryAccess?: PrivateRegistryAccessRequest;
};

export const CreateDomainEntryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String,
    domainEntry: DomainEntry,
  }),
);

export type CreateDomainEntryRequest = {
  readonly domainName: typeof Schema_String.Type;
  readonly domainEntry: DomainEntry;
};

export const DeleteDomainEntryRequest = CreateDomainEntryRequest;

export type DeleteDomainEntryRequest = {
  readonly domainName: typeof Schema_String.Type;
  readonly domainEntry: DomainEntry;
};

export const UpdateDomainEntryRequest = CreateDomainEntryRequest;

export type UpdateDomainEntryRequest = {
  readonly domainName: typeof Schema_String.Type;
  readonly domainEntry: DomainEntry;
};

export const GetAutoSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceName: optionalKey(ResourceName),
    resourceType: optionalKey(ResourceType),
    autoSnapshots: optionalKey(Schema_Array(AutoSnapshotDetails)),
  }),
);

export type GetAutoSnapshotsResult = {
  readonly resourceName?: ResourceName;
  readonly resourceType?: ResourceType;
  readonly autoSnapshots?: ReadonlyArray<AutoSnapshotDetails>;
};

export const GetBlueprintsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blueprints: optionalKey(Schema_Array(Blueprint)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetBlueprintsResult = {
  readonly blueprints?: ReadonlyArray<Blueprint>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetBundlesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundles: optionalKey(Schema_Array(Bundle)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetBundlesResult = {
  readonly bundles?: ReadonlyArray<Bundle>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetInstancePortStatesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      portStates: optionalKey(Schema_Array(InstancePortState)),
    }),
);

export type GetInstancePortStatesResult = {
  readonly portStates?: ReadonlyArray<InstancePortState>;
};

export const GetProfileResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileType: ProfileType,
    partner: optionalKey(PartnerInfo),
  }),
);

export type GetProfileResult = {
  readonly profileType: ProfileType;
  readonly partner?: PartnerInfo;
};

export const GetRelationalDatabaseBlueprintsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      blueprints: optionalKey(Schema_Array(RelationalDatabaseBlueprint)),
      nextPageToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseBlueprintsResult = {
  readonly blueprints?: ReadonlyArray<RelationalDatabaseBlueprint>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const AddOnRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addOnType: AddOnType,
    autoSnapshotAddOnRequest: optionalKey(AutoSnapshotAddOnRequest),
    stopInstanceOnIdleRequest: optionalKey(StopInstanceOnIdleRequest),
  }).annotate({ identifier: "AddOnRequest" }),
);

export type AddOnRequest = {
  readonly addOnType: AddOnType;
  readonly autoSnapshotAddOnRequest?: AutoSnapshotAddOnRequest;
  readonly stopInstanceOnIdleRequest?: StopInstanceOnIdleRequest;
};

export const Disk = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    addOns: optionalKey(Schema_Array(AddOn)),
    sizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isSystemDisk: optionalKey(Schema_Boolean),
    iops: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    path: optionalKey(Schema_String),
    state: optionalKey(DiskState),
    attachedTo: optionalKey(ResourceName),
    isAttached: optionalKey(Schema_Boolean),
    attachmentState: optionalKey(Schema_String),
    gbInUse: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    autoMountStatus: optionalKey(AutoMountStatus),
  }).annotate({ identifier: "Disk" }),
);

export type Disk = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly addOns?: ReadonlyArray<AddOn>;
  readonly sizeInGb?: typeof Schema_Number.Type;
  readonly isSystemDisk?: typeof Schema_Boolean.Type;
  readonly iops?: typeof Schema_Number.Type;
  readonly path?: typeof Schema_String.Type;
  readonly state?: DiskState;
  readonly attachedTo?: ResourceName;
  readonly isAttached?: typeof Schema_Boolean.Type;
  readonly attachmentState?: typeof Schema_String.Type;
  readonly gbInUse?: typeof Schema_Number.Type;
  readonly autoMountStatus?: AutoMountStatus;
};

export const CacheSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultTTL: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    minimumTTL: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    maximumTTL: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    allowedHTTPMethods: optionalKey(NonEmptyString),
    cachedHTTPMethods: optionalKey(NonEmptyString),
    forwardedCookies: optionalKey(CookieObject),
    forwardedHeaders: optionalKey(HeaderObject),
    forwardedQueryStrings: optionalKey(QueryStringObject),
  }).annotate({ identifier: "CacheSettings" }),
);

export type CacheSettings = {
  readonly defaultTTL?: typeof Schema_Number.Type;
  readonly minimumTTL?: typeof Schema_Number.Type;
  readonly maximumTTL?: typeof Schema_Number.Type;
  readonly allowedHTTPMethods?: NonEmptyString;
  readonly cachedHTTPMethods?: NonEmptyString;
  readonly forwardedCookies?: CookieObject;
  readonly forwardedHeaders?: HeaderObject;
  readonly forwardedQueryStrings?: QueryStringObject;
};

export const WafRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    atpConfig: optionalKey(WafAtpConfig),
    acfpConfig: optionalKey(WafAcfpConfig),
    botControlConfig: optionalKey(WafBotControlConfig),
  }).annotate({ identifier: "WafRule" }),
);

export type WafRule = {
  readonly name: typeof Schema_String.Type;
  readonly atpConfig?: WafAtpConfig;
  readonly acfpConfig?: WafAcfpConfig;
  readonly botControlConfig?: WafBotControlConfig;
};

export const CloudFormationStackRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    state: optionalKey(RecordState),
    sourceInfo: optionalKey(Schema_Array(CloudFormationStackRecordSourceInfo)),
    destinationInfo: optionalKey(DestinationInfo),
  }).annotate({ identifier: "CloudFormationStackRecord" }),
);

export type CloudFormationStackRecord = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly state?: RecordState;
  readonly sourceInfo?: ReadonlyArray<CloudFormationStackRecordSourceInfo>;
  readonly destinationInfo?: DestinationInfo;
};

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    dnsName: optionalKey(NonEmptyString),
    state: optionalKey(LoadBalancerState),
    protocol: optionalKey(LoadBalancerProtocol),
    publicPorts: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    healthCheckPath: optionalKey(NonEmptyString),
    instancePort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    instanceHealthSummary: optionalKey(Schema_Array(InstanceHealthSummary)),
    tlsCertificateSummaries: optionalKey(
      Schema_Array(LoadBalancerTlsCertificateSummary),
    ),
    configurationOptions: optionalKey(LoadBalancerConfigurationOptions),
    ipAddressType: optionalKey(IpAddressType),
    httpsRedirectionEnabled: optionalKey(Schema_Boolean),
    tlsPolicyName: optionalKey(ResourceName),
  }).annotate({ identifier: "LoadBalancer" }),
);

export type LoadBalancer = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly dnsName?: NonEmptyString;
  readonly state?: LoadBalancerState;
  readonly protocol?: LoadBalancerProtocol;
  readonly publicPorts?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly healthCheckPath?: NonEmptyString;
  readonly instancePort?: typeof Schema_Number.Type;
  readonly instanceHealthSummary?: ReadonlyArray<InstanceHealthSummary>;
  readonly tlsCertificateSummaries?: ReadonlyArray<LoadBalancerTlsCertificateSummary>;
  readonly configurationOptions?: LoadBalancerConfigurationOptions;
  readonly ipAddressType?: IpAddressType;
  readonly httpsRedirectionEnabled?: typeof Schema_Boolean.Type;
  readonly tlsPolicyName?: ResourceName;
};

export const LoadBalancerTlsCertificateRenewalSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      renewalStatus: optionalKey(LoadBalancerTlsCertificateRenewalStatus),
      domainValidationOptions: optionalKey(
        Schema_Array(LoadBalancerTlsCertificateDomainValidationOption),
      ),
    }).annotate({ identifier: "LoadBalancerTlsCertificateRenewalSummary" }),
  );

export type LoadBalancerTlsCertificateRenewalSummary = {
  readonly renewalStatus?: LoadBalancerTlsCertificateRenewalStatus;
  readonly domainValidationOptions?: ReadonlyArray<LoadBalancerTlsCertificateDomainValidationOption>;
};

export const BucketCorsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rules: optionalKey(
      Schema_Array(BucketCorsRule).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "BucketCorsConfig" }),
);

export type BucketCorsConfig = {
  readonly rules?: ReadonlyArray<BucketCorsRule>;
};

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(Schema_String),
    command: optionalKey(Schema_Array(Schema_String)),
    environment: optionalKey(Environment),
    ports: optionalKey(PortMap),
  }).annotate({ identifier: "Container" }),
);

export type Container = {
  readonly image?: typeof Schema_String.Type;
  readonly command?: ReadonlyArray<typeof Schema_String.Type>;
  readonly environment?: Environment;
  readonly ports?: PortMap;
};

export const CostEstimate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usageType: optionalKey(NonEmptyString),
    resultsByTime: optionalKey(Schema_Array(EstimateByTime)),
  }).annotate({ identifier: "CostEstimate" }),
);

export type CostEstimate = {
  readonly usageType?: NonEmptyString;
  readonly resultsByTime?: ReadonlyArray<EstimateByTime>;
};

export const RegisteredDomainDelegationInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nameServersUpdateState: optionalKey(NameServersUpdateState),
      r53HostedZoneDeletionState: optionalKey(R53HostedZoneDeletionState),
    }).annotate({ identifier: "RegisteredDomainDelegationInfo" }),
);

export type RegisteredDomainDelegationInfo = {
  readonly nameServersUpdateState?: NameServersUpdateState;
  readonly r53HostedZoneDeletionState?: R53HostedZoneDeletionState;
};

export const InstanceNetworking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    monthlyTransfer: optionalKey(MonthlyTransfer),
    ports: optionalKey(Schema_Array(InstancePortInfo)),
  }).annotate({ identifier: "InstanceNetworking" }),
);

export type InstanceNetworking = {
  readonly monthlyTransfer?: MonthlyTransfer;
  readonly ports?: ReadonlyArray<InstancePortInfo>;
};

export const InstanceHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(InstanceHealthStatusValue),
    details: optionalKey(Schema_Array(InstanceHealthStatusDetail)),
  }).annotate({ identifier: "InstanceHealthStatus" }),
);

export type InstanceHealthStatus = {
  readonly status?: InstanceHealthStatusValue;
  readonly details?: ReadonlyArray<InstanceHealthStatusDetail>;
};

export const LoadBalancerTlsCertificateDomainValidationRecord =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(NonEmptyString),
      type: optionalKey(NonEmptyString),
      value: optionalKey(NonEmptyString),
      validationStatus: optionalKey(LoadBalancerTlsCertificateDomainStatus),
      domainName: optionalKey(Schema_String),
      dnsRecordCreationState: optionalKey(
        LoadBalancerTlsCertificateDnsRecordCreationState,
      ),
    }).annotate({
      identifier: "LoadBalancerTlsCertificateDomainValidationRecord",
    }),
  );

export type LoadBalancerTlsCertificateDomainValidationRecord = {
  readonly name?: NonEmptyString;
  readonly type?: NonEmptyString;
  readonly value?: NonEmptyString;
  readonly validationStatus?: LoadBalancerTlsCertificateDomainStatus;
  readonly domainName?: typeof Schema_String.Type;
  readonly dnsRecordCreationState?: LoadBalancerTlsCertificateDnsRecordCreationState;
};

export const DomainValidationRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: optionalKey(Schema_String),
    resourceRecord: optionalKey(ResourceRecord),
    dnsRecordCreationState: optionalKey(DnsRecordCreationState),
    validationStatus: optionalKey(CertificateDomainValidationStatus),
  }).annotate({ identifier: "DomainValidationRecord" }),
);

export type DomainValidationRecord = {
  readonly domainName?: typeof Schema_String.Type;
  readonly resourceRecord?: ResourceRecord;
  readonly dnsRecordCreationState?: DnsRecordCreationState;
  readonly validationStatus?: CertificateDomainValidationStatus;
};

export const GetInstanceAccessDetailsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accessDetails: optionalKey(InstanceAccessDetails),
    }),
);

export type GetInstanceAccessDetailsResult = {
  readonly accessDetails?: InstanceAccessDetails;
};

export const GetRegionsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    regions: optionalKey(Schema_Array(Region)),
  }),
);

export type GetRegionsResult = {
  readonly regions?: ReadonlyArray<Region>;
};

export const ExportSnapshotRecordSourceInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceType: optionalKey(ExportSnapshotRecordSourceType),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      name: optionalKey(NonEmptyString),
      arn: optionalKey(NonEmptyString),
      fromResourceName: optionalKey(NonEmptyString),
      fromResourceArn: optionalKey(NonEmptyString),
      instanceSnapshotInfo: optionalKey(InstanceSnapshotInfo),
      diskSnapshotInfo: optionalKey(DiskSnapshotInfo),
    }).annotate({ identifier: "ExportSnapshotRecordSourceInfo" }),
);

export type ExportSnapshotRecordSourceInfo = {
  readonly resourceType?: ExportSnapshotRecordSourceType;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly name?: NonEmptyString;
  readonly arn?: NonEmptyString;
  readonly fromResourceName?: NonEmptyString;
  readonly fromResourceArn?: NonEmptyString;
  readonly instanceSnapshotInfo?: InstanceSnapshotInfo;
  readonly diskSnapshotInfo?: DiskSnapshotInfo;
};

export const AllocateStaticIpResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operations: optionalKey(Schema_Array(Operation)),
  }),
);

export type AllocateStaticIpResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const AttachCertificateToDistributionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      operation: optionalKey(Operation),
    }),
  );

export type AttachCertificateToDistributionResult = {
  readonly operation?: Operation;
};

export const AttachDiskResult = AllocateStaticIpResult;

export type AttachDiskResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const AttachInstancesToLoadBalancerResult = AllocateStaticIpResult;

export type AttachInstancesToLoadBalancerResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const AttachLoadBalancerTlsCertificateResult = AllocateStaticIpResult;

export type AttachLoadBalancerTlsCertificateResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const AttachStaticIpResult = AllocateStaticIpResult;

export type AttachStaticIpResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CloseInstancePublicPortsResult =
  AttachCertificateToDistributionResult;

export type CloseInstancePublicPortsResult = {
  readonly operation?: Operation;
};

export const CopySnapshotResult = AllocateStaticIpResult;

export type CopySnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateBucketAccessKeyResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accessKey: optionalKey(AccessKey),
      operations: optionalKey(Schema_Array(Operation)),
    }),
);

export type CreateBucketAccessKeyResult = {
  readonly accessKey?: AccessKey;
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateCloudFormationStackResult = AllocateStaticIpResult;

export type CreateCloudFormationStackResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateContactMethodResult = AllocateStaticIpResult;

export type CreateContactMethodResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateDiskResult = AllocateStaticIpResult;

export type CreateDiskResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateDiskFromSnapshotResult = AllocateStaticIpResult;

export type CreateDiskFromSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateDiskSnapshotResult = AllocateStaticIpResult;

export type CreateDiskSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateDomainResult = AttachCertificateToDistributionResult;

export type CreateDomainResult = {
  readonly operation?: Operation;
};

export const CreateDomainEntryResult = AttachCertificateToDistributionResult;

export type CreateDomainEntryResult = {
  readonly operation?: Operation;
};

export const CreateInstanceSnapshotResult = AllocateStaticIpResult;

export type CreateInstanceSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateInstancesResult = AllocateStaticIpResult;

export type CreateInstancesResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateInstancesFromSnapshotResult = AllocateStaticIpResult;

export type CreateInstancesFromSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateLoadBalancerResult = AllocateStaticIpResult;

export type CreateLoadBalancerResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateLoadBalancerTlsCertificateResult = AllocateStaticIpResult;

export type CreateLoadBalancerTlsCertificateResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateRelationalDatabaseResult = AllocateStaticIpResult;

export type CreateRelationalDatabaseResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateRelationalDatabaseFromSnapshotResult =
  AllocateStaticIpResult;

export type CreateRelationalDatabaseFromSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateRelationalDatabaseSnapshotResult = AllocateStaticIpResult;

export type CreateRelationalDatabaseSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteAlarmResult = AllocateStaticIpResult;

export type DeleteAlarmResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteAutoSnapshotResult = AllocateStaticIpResult;

export type DeleteAutoSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteBucketResult = AllocateStaticIpResult;

export type DeleteBucketResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteBucketAccessKeyResult = AllocateStaticIpResult;

export type DeleteBucketAccessKeyResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteCertificateResult = AllocateStaticIpResult;

export type DeleteCertificateResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteContactMethodResult = AllocateStaticIpResult;

export type DeleteContactMethodResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteDiskResult = AllocateStaticIpResult;

export type DeleteDiskResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteDiskSnapshotResult = AllocateStaticIpResult;

export type DeleteDiskSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteDistributionResult = AttachCertificateToDistributionResult;

export type DeleteDistributionResult = {
  readonly operation?: Operation;
};

export const DeleteDomainResult = AttachCertificateToDistributionResult;

export type DeleteDomainResult = {
  readonly operation?: Operation;
};

export const DeleteDomainEntryResult = AttachCertificateToDistributionResult;

export type DeleteDomainEntryResult = {
  readonly operation?: Operation;
};

export const DeleteInstanceResult = AllocateStaticIpResult;

export type DeleteInstanceResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteInstanceSnapshotResult = AllocateStaticIpResult;

export type DeleteInstanceSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteKeyPairResult = AttachCertificateToDistributionResult;

export type DeleteKeyPairResult = {
  readonly operation?: Operation;
};

export const DeleteKnownHostKeysResult = AllocateStaticIpResult;

export type DeleteKnownHostKeysResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteLoadBalancerResult = AllocateStaticIpResult;

export type DeleteLoadBalancerResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteLoadBalancerTlsCertificateResult = AllocateStaticIpResult;

export type DeleteLoadBalancerTlsCertificateResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteRelationalDatabaseResult = AllocateStaticIpResult;

export type DeleteRelationalDatabaseResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DeleteRelationalDatabaseSnapshotResult = AllocateStaticIpResult;

export type DeleteRelationalDatabaseSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DetachCertificateFromDistributionResult =
  AttachCertificateToDistributionResult;

export type DetachCertificateFromDistributionResult = {
  readonly operation?: Operation;
};

export const DetachDiskResult = AllocateStaticIpResult;

export type DetachDiskResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DetachInstancesFromLoadBalancerResult = AllocateStaticIpResult;

export type DetachInstancesFromLoadBalancerResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DetachStaticIpResult = AllocateStaticIpResult;

export type DetachStaticIpResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const DisableAddOnResult = AllocateStaticIpResult;

export type DisableAddOnResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const EnableAddOnResult = AllocateStaticIpResult;

export type EnableAddOnResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const ExportSnapshotResult = AllocateStaticIpResult;

export type ExportSnapshotResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const GetOperationResult = AttachCertificateToDistributionResult;

export type GetOperationResult = {
  readonly operation?: Operation;
};

export const GetOperationsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operations: optionalKey(Schema_Array(Operation)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetOperationsResult = {
  readonly operations?: ReadonlyArray<Operation>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetOperationsForResourceResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      operations: optionalKey(Schema_Array(Operation)),
      nextPageCount: optionalKey(Schema_String),
      nextPageToken: optionalKey(Schema_String),
    }),
);

export type GetOperationsForResourceResult = {
  readonly operations?: ReadonlyArray<Operation>;
  readonly nextPageCount?: typeof Schema_String.Type;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const ImportKeyPairResult = AttachCertificateToDistributionResult;

export type ImportKeyPairResult = {
  readonly operation?: Operation;
};

export const OpenInstancePublicPortsResult =
  AttachCertificateToDistributionResult;

export type OpenInstancePublicPortsResult = {
  readonly operation?: Operation;
};

export const PeerVpcResult = AttachCertificateToDistributionResult;

export type PeerVpcResult = {
  readonly operation?: Operation;
};

export const PutAlarmResult = AllocateStaticIpResult;

export type PutAlarmResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const PutInstancePublicPortsResult =
  AttachCertificateToDistributionResult;

export type PutInstancePublicPortsResult = {
  readonly operation?: Operation;
};

export const RebootInstanceResult = AllocateStaticIpResult;

export type RebootInstanceResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const RebootRelationalDatabaseResult = AllocateStaticIpResult;

export type RebootRelationalDatabaseResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const ReleaseStaticIpResult = AllocateStaticIpResult;

export type ReleaseStaticIpResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const ResetDistributionCacheResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(Schema_String),
      createTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      operation: optionalKey(Operation),
    }),
);

export type ResetDistributionCacheResult = {
  readonly status?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly operation?: Operation;
};

export const SendContactMethodVerificationResult = AllocateStaticIpResult;

export type SendContactMethodVerificationResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const SetIpAddressTypeResult = AllocateStaticIpResult;

export type SetIpAddressTypeResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const SetResourceAccessForBucketResult = AllocateStaticIpResult;

export type SetResourceAccessForBucketResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const SetupInstanceHttpsResult = AllocateStaticIpResult;

export type SetupInstanceHttpsResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const StartGUISessionResult = AllocateStaticIpResult;

export type StartGUISessionResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const StartInstanceResult = AllocateStaticIpResult;

export type StartInstanceResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const StartRelationalDatabaseResult = AllocateStaticIpResult;

export type StartRelationalDatabaseResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const StopGUISessionResult = AllocateStaticIpResult;

export type StopGUISessionResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const StopInstanceResult = AllocateStaticIpResult;

export type StopInstanceResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const StopRelationalDatabaseResult = AllocateStaticIpResult;

export type StopRelationalDatabaseResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const TagResourceResult = AllocateStaticIpResult;

export type TagResourceResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const TestAlarmResult = AllocateStaticIpResult;

export type TestAlarmResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const UnpeerVpcResult = AttachCertificateToDistributionResult;

export type UnpeerVpcResult = {
  readonly operation?: Operation;
};

export const UntagResourceResult = AllocateStaticIpResult;

export type UntagResourceResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const UpdateBucketBundleResult = AllocateStaticIpResult;

export type UpdateBucketBundleResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const UpdateDistributionResult = AttachCertificateToDistributionResult;

export type UpdateDistributionResult = {
  readonly operation?: Operation;
};

export const UpdateDistributionBundleResult =
  AttachCertificateToDistributionResult;

export type UpdateDistributionBundleResult = {
  readonly operation?: Operation;
};

export const UpdateDomainEntryResult = AllocateStaticIpResult;

export type UpdateDomainEntryResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const UpdateInstanceMetadataOptionsResult =
  AttachCertificateToDistributionResult;

export type UpdateInstanceMetadataOptionsResult = {
  readonly operation?: Operation;
};

export const UpdateLoadBalancerAttributeResult = AllocateStaticIpResult;

export type UpdateLoadBalancerAttributeResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const UpdateRelationalDatabaseResult = AllocateStaticIpResult;

export type UpdateRelationalDatabaseResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const UpdateRelationalDatabaseParametersResult = AllocateStaticIpResult;

export type UpdateRelationalDatabaseParametersResult = {
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateKeyPairResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyPair: optionalKey(KeyPair),
    publicKeyBase64: optionalKey(Schema_String),
    privateKeyBase64: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    operation: optionalKey(Operation),
  }),
);

export type CreateKeyPairResult = {
  readonly keyPair?: KeyPair;
  readonly publicKeyBase64?: typeof Schema_String.Type;
  readonly privateKeyBase64?: typeof Schema_String.Type;
  readonly operation?: Operation;
};

export const GetKeyPairResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyPair: optionalKey(KeyPair),
  }),
);

export type GetKeyPairResult = {
  readonly keyPair?: KeyPair;
};

export const GetKeyPairsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyPairs: optionalKey(Schema_Array(KeyPair)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetKeyPairsResult = {
  readonly keyPairs?: ReadonlyArray<KeyPair>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const CreateSubdomainResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subdomain: optionalKey(Subdomain),
    operation: optionalKey(Operation),
  }),
);

export type CreateSubdomainResult = {
  readonly subdomain?: Subdomain;
  readonly operation?: Operation;
};

export const DeleteSubdomainResult = CreateSubdomainResult;

export type DeleteSubdomainResult = {
  readonly subdomain?: Subdomain;
  readonly operation?: Operation;
};

export const GetSubdomainsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subdomains: optionalKey(Schema_Array(Subdomain)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetSubdomainsResult = {
  readonly subdomains?: ReadonlyArray<Subdomain>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const UpdateSubdomainAssociationResult = CreateSubdomainResult;

export type UpdateSubdomainAssociationResult = {
  readonly subdomain?: Subdomain;
  readonly operation?: Operation;
};

export const GetContactMethodsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contactMethods: optionalKey(Schema_Array(ContactMethod)),
  }),
);

export type GetContactMethodsResult = {
  readonly contactMethods?: ReadonlyArray<ContactMethod>;
};

export const GetDiskSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    diskSnapshot: optionalKey(DiskSnapshot),
  }),
);

export type GetDiskSnapshotResult = {
  readonly diskSnapshot?: DiskSnapshot;
};

export const GetDiskSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    diskSnapshots: optionalKey(Schema_Array(DiskSnapshot)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetDiskSnapshotsResult = {
  readonly diskSnapshots?: ReadonlyArray<DiskSnapshot>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relationalDatabase: optionalKey(RelationalDatabase),
    }),
);

export type GetRelationalDatabaseResult = {
  readonly relationalDatabase?: RelationalDatabase;
};

export const GetRelationalDatabasesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relationalDatabases: optionalKey(Schema_Array(RelationalDatabase)),
      nextPageToken: optionalKey(Schema_String),
    }),
);

export type GetRelationalDatabasesResult = {
  readonly relationalDatabases?: ReadonlyArray<RelationalDatabase>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetRelationalDatabaseSnapshotResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseSnapshot: optionalKey(RelationalDatabaseSnapshot),
    }),
  );

export type GetRelationalDatabaseSnapshotResult = {
  readonly relationalDatabaseSnapshot?: RelationalDatabaseSnapshot;
};

export const GetRelationalDatabaseSnapshotsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseSnapshots: optionalKey(
        Schema_Array(RelationalDatabaseSnapshot),
      ),
      nextPageToken: optionalKey(Schema_String),
    }),
  );

export type GetRelationalDatabaseSnapshotsResult = {
  readonly relationalDatabaseSnapshots?: ReadonlyArray<RelationalDatabaseSnapshot>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetStaticIpResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    staticIp: optionalKey(StaticIp),
  }),
);

export type GetStaticIpResult = {
  readonly staticIp?: StaticIp;
};

export const GetStaticIpsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    staticIps: optionalKey(Schema_Array(StaticIp)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetStaticIpsResult = {
  readonly staticIps?: ReadonlyArray<StaticIp>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const SetupHistory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operationId: optionalKey(NonEmptyString),
    request: optionalKey(SetupRequest),
    resource: optionalKey(SetupHistoryResource),
    executionDetails: optionalKey(Schema_Array(SetupExecutionDetails)),
    status: optionalKey(SetupStatus),
  }).annotate({ identifier: "SetupHistory" }),
);

export type SetupHistory = {
  readonly operationId?: NonEmptyString;
  readonly request?: SetupRequest;
  readonly resource?: SetupHistoryResource;
  readonly executionDetails?: ReadonlyArray<SetupExecutionDetails>;
  readonly status?: SetupStatus;
};

export const GetAlarmsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarms: optionalKey(Schema_Array(Alarm)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetAlarmsResult = {
  readonly alarms?: ReadonlyArray<Alarm>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const CreateDiskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    diskName: ResourceName,
    availabilityZone: NonEmptyString,
    sizeInGb: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    tags: optionalKey(Schema_Array(Tag)),
    addOns: optionalKey(Schema_Array(AddOnRequest)),
  }),
);

export type CreateDiskRequest = {
  readonly diskName: ResourceName;
  readonly availabilityZone: NonEmptyString;
  readonly sizeInGb: typeof Schema_Number.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly addOns?: ReadonlyArray<AddOnRequest>;
};

export const CreateDiskFromSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      diskName: ResourceName,
      diskSnapshotName: optionalKey(ResourceName),
      availabilityZone: NonEmptyString,
      sizeInGb: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      tags: optionalKey(Schema_Array(Tag)),
      addOns: optionalKey(Schema_Array(AddOnRequest)),
      sourceDiskName: optionalKey(Schema_String),
      restoreDate: optionalKey(Schema_String),
      useLatestRestorableAutoSnapshot: optionalKey(Schema_Boolean),
    }),
);

export type CreateDiskFromSnapshotRequest = {
  readonly diskName: ResourceName;
  readonly diskSnapshotName?: ResourceName;
  readonly availabilityZone: NonEmptyString;
  readonly sizeInGb: typeof Schema_Number.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly addOns?: ReadonlyArray<AddOnRequest>;
  readonly sourceDiskName?: typeof Schema_String.Type;
  readonly restoreDate?: typeof Schema_String.Type;
  readonly useLatestRestorableAutoSnapshot?: typeof Schema_Boolean.Type;
};

export const CreateInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceNames: Schema_Array(Schema_String),
    availabilityZone: Schema_String,
    customImageName: optionalKey(Schema_String.check(schemaPattern)),
    blueprintId: NonEmptyString,
    bundleId: NonEmptyString,
    userData: optionalKey(Schema_String),
    keyPairName: optionalKey(ResourceName),
    tags: optionalKey(Schema_Array(Tag)),
    addOns: optionalKey(Schema_Array(AddOnRequest)),
    ipAddressType: optionalKey(IpAddressType),
  }),
);

export type CreateInstancesRequest = {
  readonly instanceNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly availabilityZone: typeof Schema_String.Type;
  readonly customImageName?: typeof Schema_String.Type;
  readonly blueprintId: NonEmptyString;
  readonly bundleId: NonEmptyString;
  readonly userData?: typeof Schema_String.Type;
  readonly keyPairName?: ResourceName;
  readonly tags?: ReadonlyArray<Tag>;
  readonly addOns?: ReadonlyArray<AddOnRequest>;
  readonly ipAddressType?: IpAddressType;
};

export const CreateInstancesFromSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceNames: Schema_Array(Schema_String),
      attachedDiskMapping: optionalKey(AttachedDiskMap),
      availabilityZone: Schema_String,
      instanceSnapshotName: optionalKey(ResourceName),
      bundleId: NonEmptyString,
      userData: optionalKey(Schema_String),
      keyPairName: optionalKey(ResourceName),
      tags: optionalKey(Schema_Array(Tag)),
      addOns: optionalKey(Schema_Array(AddOnRequest)),
      ipAddressType: optionalKey(IpAddressType),
      sourceInstanceName: optionalKey(Schema_String),
      restoreDate: optionalKey(Schema_String),
      useLatestRestorableAutoSnapshot: optionalKey(Schema_Boolean),
    }),
  );

export type CreateInstancesFromSnapshotRequest = {
  readonly instanceNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly attachedDiskMapping?: AttachedDiskMap;
  readonly availabilityZone: typeof Schema_String.Type;
  readonly instanceSnapshotName?: ResourceName;
  readonly bundleId: NonEmptyString;
  readonly userData?: typeof Schema_String.Type;
  readonly keyPairName?: ResourceName;
  readonly tags?: ReadonlyArray<Tag>;
  readonly addOns?: ReadonlyArray<AddOnRequest>;
  readonly ipAddressType?: IpAddressType;
  readonly sourceInstanceName?: typeof Schema_String.Type;
  readonly restoreDate?: typeof Schema_String.Type;
  readonly useLatestRestorableAutoSnapshot?: typeof Schema_Boolean.Type;
};

export const EnableAddOnRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceName: ResourceName,
    addOnRequest: AddOnRequest,
  }),
);

export type EnableAddOnRequest = {
  readonly resourceName: ResourceName;
  readonly addOnRequest: AddOnRequest;
};

export const GetDiskResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    disk: optionalKey(Disk),
  }),
);

export type GetDiskResult = {
  readonly disk?: Disk;
};

export const GetDisksResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    disks: optionalKey(Schema_Array(Disk)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetDisksResult = {
  readonly disks?: ReadonlyArray<Disk>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const InstanceSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    state: optionalKey(InstanceSnapshotState),
    progress: optionalKey(Schema_String),
    fromAttachedDisks: optionalKey(Schema_Array(Disk)),
    fromInstanceName: optionalKey(ResourceName),
    fromInstanceArn: optionalKey(NonEmptyString),
    fromBlueprintId: optionalKey(Schema_String),
    fromBundleId: optionalKey(Schema_String),
    isFromAutoSnapshot: optionalKey(Schema_Boolean),
    sizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    fullSnapshotSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "InstanceSnapshot" }),
);

export type InstanceSnapshot = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly state?: InstanceSnapshotState;
  readonly progress?: typeof Schema_String.Type;
  readonly fromAttachedDisks?: ReadonlyArray<Disk>;
  readonly fromInstanceName?: ResourceName;
  readonly fromInstanceArn?: NonEmptyString;
  readonly fromBlueprintId?: typeof Schema_String.Type;
  readonly fromBundleId?: typeof Schema_String.Type;
  readonly isFromAutoSnapshot?: typeof Schema_Boolean.Type;
  readonly sizeInGb?: typeof Schema_Number.Type;
  readonly fullSnapshotSizeInBytes?: typeof Schema_Number.Type;
};

export const InstanceHardware = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    disks: optionalKey(Schema_Array(Disk)),
    ramSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InstanceHardware" }),
);

export type InstanceHardware = {
  readonly cpuCount?: typeof Schema_Number.Type;
  readonly disks?: ReadonlyArray<Disk>;
  readonly ramSizeInGb?: typeof Schema_Number.Type;
};

export const CreateDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    distributionName: ResourceName,
    origin: InputOrigin,
    defaultCacheBehavior: CacheBehavior,
    cacheBehaviorSettings: optionalKey(CacheSettings),
    cacheBehaviors: optionalKey(Schema_Array(CacheBehaviorPerPath)),
    bundleId: Schema_String,
    ipAddressType: optionalKey(IpAddressType),
    tags: optionalKey(Schema_Array(Tag)),
    certificateName: optionalKey(ResourceName),
    viewerMinimumTlsProtocolVersion: optionalKey(
      ViewerMinimumTlsProtocolVersionEnum,
    ),
    enablePrivateOriginAccess: optionalKey(Schema_Boolean),
    defaultRootObject: optionalKey(Schema_String),
    customErrorResponses: optionalKey(
      Schema_Array(DistributionCustomErrorResponse),
    ),
    enableWaf: optionalKey(Schema_Boolean),
    wafRules: optionalKey(Schema_Array(WafRule)),
    subdomainName: optionalKey(Schema_String),
  }),
);

export type CreateDistributionRequest = {
  readonly distributionName: ResourceName;
  readonly origin: InputOrigin;
  readonly defaultCacheBehavior: CacheBehavior;
  readonly cacheBehaviorSettings?: CacheSettings;
  readonly cacheBehaviors?: ReadonlyArray<CacheBehaviorPerPath>;
  readonly bundleId: typeof Schema_String.Type;
  readonly ipAddressType?: IpAddressType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly certificateName?: ResourceName;
  readonly viewerMinimumTlsProtocolVersion?: ViewerMinimumTlsProtocolVersionEnum;
  readonly enablePrivateOriginAccess?: typeof Schema_Boolean.Type;
  readonly defaultRootObject?: typeof Schema_String.Type;
  readonly customErrorResponses?: ReadonlyArray<DistributionCustomErrorResponse>;
  readonly enableWaf?: typeof Schema_Boolean.Type;
  readonly wafRules?: ReadonlyArray<WafRule>;
  readonly subdomainName?: typeof Schema_String.Type;
};

export const UpdateDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    distributionName: ResourceName,
    origin: optionalKey(InputOrigin),
    defaultCacheBehavior: optionalKey(CacheBehavior),
    cacheBehaviorSettings: optionalKey(CacheSettings),
    cacheBehaviors: optionalKey(Schema_Array(CacheBehaviorPerPath)),
    isEnabled: optionalKey(Schema_Boolean),
    viewerMinimumTlsProtocolVersion: optionalKey(
      ViewerMinimumTlsProtocolVersionEnum,
    ),
    certificateName: optionalKey(ResourceName),
    useDefaultCertificate: optionalKey(Schema_Boolean),
    enablePrivateOriginAccess: optionalKey(Schema_Boolean),
    defaultRootObject: optionalKey(Schema_String),
    customErrorResponses: optionalKey(
      Schema_Array(DistributionCustomErrorResponse),
    ),
    enableWaf: optionalKey(Schema_Boolean),
    wafRules: optionalKey(Schema_Array(WafRule)),
  }),
);

export type UpdateDistributionRequest = {
  readonly distributionName: ResourceName;
  readonly origin?: InputOrigin;
  readonly defaultCacheBehavior?: CacheBehavior;
  readonly cacheBehaviorSettings?: CacheSettings;
  readonly cacheBehaviors?: ReadonlyArray<CacheBehaviorPerPath>;
  readonly isEnabled?: typeof Schema_Boolean.Type;
  readonly viewerMinimumTlsProtocolVersion?: ViewerMinimumTlsProtocolVersionEnum;
  readonly certificateName?: ResourceName;
  readonly useDefaultCertificate?: typeof Schema_Boolean.Type;
  readonly enablePrivateOriginAccess?: typeof Schema_Boolean.Type;
  readonly defaultRootObject?: typeof Schema_String.Type;
  readonly customErrorResponses?: ReadonlyArray<DistributionCustomErrorResponse>;
  readonly enableWaf?: typeof Schema_Boolean.Type;
  readonly wafRules?: ReadonlyArray<WafRule>;
};

export const WafConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isWafEnabled: optionalKey(Schema_Boolean),
    wafRules: optionalKey(Schema_Array(WafRule)),
  }).annotate({ identifier: "WafConfig" }),
);

export type WafConfig = {
  readonly isWafEnabled?: typeof Schema_Boolean.Type;
  readonly wafRules?: ReadonlyArray<WafRule>;
};

export const GetCloudFormationStackRecordsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudFormationStackRecords: optionalKey(
        Schema_Array(CloudFormationStackRecord),
      ),
      nextPageToken: optionalKey(Schema_String),
    }),
  );

export type GetCloudFormationStackRecordsResult = {
  readonly cloudFormationStackRecords?: ReadonlyArray<CloudFormationStackRecord>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetLoadBalancerResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loadBalancer: optionalKey(LoadBalancer),
  }),
);

export type GetLoadBalancerResult = {
  readonly loadBalancer?: LoadBalancer;
};

export const GetLoadBalancersResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loadBalancers: optionalKey(Schema_Array(LoadBalancer)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetLoadBalancersResult = {
  readonly loadBalancers?: ReadonlyArray<LoadBalancer>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const UpdateBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: BucketName,
    accessRules: optionalKey(AccessRules),
    versioning: optionalKey(NonEmptyString),
    readonlyAccessAccounts: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(0), isMaxLength(10)),
    ),
    accessLogConfig: optionalKey(BucketAccessLogConfig),
    cors: optionalKey(BucketCorsConfig),
  }),
);

export type UpdateBucketRequest = {
  readonly bucketName: BucketName;
  readonly accessRules?: AccessRules;
  readonly versioning?: NonEmptyString;
  readonly readonlyAccessAccounts?: ReadonlyArray<NonEmptyString>;
  readonly accessLogConfig?: BucketAccessLogConfig;
  readonly cors?: BucketCorsConfig;
};

export const Bucket = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(NonEmptyString),
    accessRules: optionalKey(AccessRules),
    arn: optionalKey(NonEmptyString),
    bundleId: optionalKey(NonEmptyString),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    url: optionalKey(NonEmptyString),
    location: optionalKey(ResourceLocation),
    name: optionalKey(BucketName),
    supportCode: optionalKey(NonEmptyString),
    tags: optionalKey(Schema_Array(Tag)),
    objectVersioning: optionalKey(NonEmptyString),
    ableToUpdateBundle: optionalKey(Schema_Boolean),
    readonlyAccessAccounts: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(0), isMaxLength(10)),
    ),
    resourcesReceivingAccess: optionalKey(
      Schema_Array(ResourceReceivingAccess),
    ),
    state: optionalKey(BucketState),
    accessLogConfig: optionalKey(BucketAccessLogConfig),
    cors: optionalKey(BucketCorsConfig),
  }).annotate({ identifier: "Bucket" }),
);

export type Bucket = {
  readonly resourceType?: NonEmptyString;
  readonly accessRules?: AccessRules;
  readonly arn?: NonEmptyString;
  readonly bundleId?: NonEmptyString;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly url?: NonEmptyString;
  readonly location?: ResourceLocation;
  readonly name?: BucketName;
  readonly supportCode?: NonEmptyString;
  readonly tags?: ReadonlyArray<Tag>;
  readonly objectVersioning?: NonEmptyString;
  readonly ableToUpdateBundle?: typeof Schema_Boolean.Type;
  readonly readonlyAccessAccounts?: ReadonlyArray<NonEmptyString>;
  readonly resourcesReceivingAccess?: ReadonlyArray<ResourceReceivingAccess>;
  readonly state?: BucketState;
  readonly accessLogConfig?: BucketAccessLogConfig;
  readonly cors?: BucketCorsConfig;
};

export const ContainerMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Container).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(53), schemaPattern_4),
    ).annotate({
      identifier: "ContainerMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContainerMap = Readonly<
  Record<typeof Schema_String.Type, Container>
>;

export const ResourceBudgetEstimate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceName: optionalKey(ResourceName),
    resourceType: optionalKey(ResourceType),
    costEstimates: optionalKey(Schema_Array(CostEstimate)),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourceBudgetEstimate" }),
);

export type ResourceBudgetEstimate = {
  readonly resourceName?: ResourceName;
  readonly resourceType?: ResourceType;
  readonly costEstimates?: ReadonlyArray<CostEstimate>;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
};

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    domainEntries: optionalKey(Schema_Array(DomainEntry)),
    registeredDomainDelegationInfo: optionalKey(RegisteredDomainDelegationInfo),
  }).annotate({ identifier: "Domain" }),
);

export type Domain = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly domainEntries?: ReadonlyArray<DomainEntry>;
  readonly registeredDomainDelegationInfo?: RegisteredDomainDelegationInfo;
};

export const LoadBalancerTlsCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    loadBalancerName: optionalKey(ResourceName),
    isAttached: optionalKey(Schema_Boolean),
    status: optionalKey(LoadBalancerTlsCertificateStatus),
    domainName: optionalKey(Schema_String),
    domainValidationRecords: optionalKey(
      Schema_Array(LoadBalancerTlsCertificateDomainValidationRecord),
    ),
    failureReason: optionalKey(LoadBalancerTlsCertificateFailureReason),
    issuedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    issuer: optionalKey(NonEmptyString),
    keyAlgorithm: optionalKey(NonEmptyString),
    notAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    notBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    renewalSummary: optionalKey(LoadBalancerTlsCertificateRenewalSummary),
    revocationReason: optionalKey(LoadBalancerTlsCertificateRevocationReason),
    revokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    serial: optionalKey(NonEmptyString),
    signatureAlgorithm: optionalKey(NonEmptyString),
    subject: optionalKey(NonEmptyString),
    subjectAlternativeNames: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "LoadBalancerTlsCertificate" }),
);

export type LoadBalancerTlsCertificate = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly loadBalancerName?: ResourceName;
  readonly isAttached?: typeof Schema_Boolean.Type;
  readonly status?: LoadBalancerTlsCertificateStatus;
  readonly domainName?: typeof Schema_String.Type;
  readonly domainValidationRecords?: ReadonlyArray<LoadBalancerTlsCertificateDomainValidationRecord>;
  readonly failureReason?: LoadBalancerTlsCertificateFailureReason;
  readonly issuedAt?: typeof Schema_Number.Type;
  readonly issuer?: NonEmptyString;
  readonly keyAlgorithm?: NonEmptyString;
  readonly notAfter?: typeof Schema_Number.Type;
  readonly notBefore?: typeof Schema_Number.Type;
  readonly renewalSummary?: LoadBalancerTlsCertificateRenewalSummary;
  readonly revocationReason?: LoadBalancerTlsCertificateRevocationReason;
  readonly revokedAt?: typeof Schema_Number.Type;
  readonly serial?: NonEmptyString;
  readonly signatureAlgorithm?: NonEmptyString;
  readonly subject?: NonEmptyString;
  readonly subjectAlternativeNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RenewalSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainValidationRecords: optionalKey(Schema_Array(DomainValidationRecord)),
    renewalStatus: optionalKey(RenewalStatus),
    renewalStatusReason: optionalKey(Schema_String),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RenewalSummary" }),
);

export type RenewalSummary = {
  readonly domainValidationRecords?: ReadonlyArray<DomainValidationRecord>;
  readonly renewalStatus?: RenewalStatus;
  readonly renewalStatusReason?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const ExportSnapshotRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    state: optionalKey(RecordState),
    sourceInfo: optionalKey(ExportSnapshotRecordSourceInfo),
    destinationInfo: optionalKey(DestinationInfo),
  }).annotate({ identifier: "ExportSnapshotRecord" }),
);

export type ExportSnapshotRecord = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly state?: RecordState;
  readonly sourceInfo?: ExportSnapshotRecordSourceInfo;
  readonly destinationInfo?: DestinationInfo;
};

export const GetSetupHistoryResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    setupHistory: optionalKey(Schema_Array(SetupHistory)),
    nextPageToken: optionalKey(SetupHistoryPageToken),
  }),
);

export type GetSetupHistoryResult = {
  readonly setupHistory?: ReadonlyArray<SetupHistory>;
  readonly nextPageToken?: SetupHistoryPageToken;
};

export const GetInstanceSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceSnapshot: optionalKey(InstanceSnapshot),
  }),
);

export type GetInstanceSnapshotResult = {
  readonly instanceSnapshot?: InstanceSnapshot;
};

export const GetInstanceSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceSnapshots: optionalKey(Schema_Array(InstanceSnapshot)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetInstanceSnapshotsResult = {
  readonly instanceSnapshots?: ReadonlyArray<InstanceSnapshot>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    blueprintId: optionalKey(NonEmptyString),
    blueprintName: optionalKey(NonEmptyString),
    bundleId: optionalKey(NonEmptyString),
    addOns: optionalKey(Schema_Array(AddOn)),
    isStaticIp: optionalKey(Schema_Boolean),
    privateIpAddress: optionalKey(IpAddress),
    publicIpAddress: optionalKey(IpAddress),
    ipv6Addresses: optionalKey(Schema_Array(Ipv6Address)),
    ipAddressType: optionalKey(IpAddressType),
    hardware: optionalKey(InstanceHardware),
    networking: optionalKey(InstanceNetworking),
    state: optionalKey(InstanceState),
    username: optionalKey(NonEmptyString),
    sshKeyName: optionalKey(ResourceName),
    metadataOptions: optionalKey(InstanceMetadataOptions),
    instanceStatus: optionalKey(InstanceHealthStatus),
    systemStatus: optionalKey(InstanceHealthStatus),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly blueprintId?: NonEmptyString;
  readonly blueprintName?: NonEmptyString;
  readonly bundleId?: NonEmptyString;
  readonly addOns?: ReadonlyArray<AddOn>;
  readonly isStaticIp?: typeof Schema_Boolean.Type;
  readonly privateIpAddress?: IpAddress;
  readonly publicIpAddress?: IpAddress;
  readonly ipv6Addresses?: ReadonlyArray<Ipv6Address>;
  readonly ipAddressType?: IpAddressType;
  readonly hardware?: InstanceHardware;
  readonly networking?: InstanceNetworking;
  readonly state?: InstanceState;
  readonly username?: NonEmptyString;
  readonly sshKeyName?: ResourceName;
  readonly metadataOptions?: InstanceMetadataOptions;
  readonly instanceStatus?: InstanceHealthStatus;
  readonly systemStatus?: InstanceHealthStatus;
};

export const LightsailDistribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ResourceName),
    arn: optionalKey(NonEmptyString),
    supportCode: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    alternativeDomainNames: optionalKey(Schema_Array(Schema_String)),
    status: optionalKey(Schema_String),
    isEnabled: optionalKey(Schema_Boolean),
    domainName: optionalKey(Schema_String),
    bundleId: optionalKey(Schema_String),
    certificateName: optionalKey(ResourceName),
    origin: optionalKey(Origin),
    originPublicDNS: optionalKey(Schema_String),
    defaultCacheBehavior: optionalKey(CacheBehavior),
    cacheBehaviorSettings: optionalKey(CacheSettings),
    cacheBehaviors: optionalKey(Schema_Array(CacheBehaviorPerPath)),
    ableToUpdateBundle: optionalKey(Schema_Boolean),
    ipAddressType: optionalKey(IpAddressType),
    tags: optionalKey(Schema_Array(Tag)),
    viewerMinimumTlsProtocolVersion: optionalKey(Schema_String),
    defaultRootObject: optionalKey(Schema_String),
    customErrorResponses: optionalKey(
      Schema_Array(DistributionCustomErrorResponse),
    ),
    waf: optionalKey(WafConfig),
    subdomain: optionalKey(LightsailDistributionSubdomain),
  }).annotate({ identifier: "LightsailDistribution" }),
);

export type LightsailDistribution = {
  readonly name?: ResourceName;
  readonly arn?: NonEmptyString;
  readonly supportCode?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly alternativeDomainNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly status?: typeof Schema_String.Type;
  readonly isEnabled?: typeof Schema_Boolean.Type;
  readonly domainName?: typeof Schema_String.Type;
  readonly bundleId?: typeof Schema_String.Type;
  readonly certificateName?: ResourceName;
  readonly origin?: Origin;
  readonly originPublicDNS?: typeof Schema_String.Type;
  readonly defaultCacheBehavior?: CacheBehavior;
  readonly cacheBehaviorSettings?: CacheSettings;
  readonly cacheBehaviors?: ReadonlyArray<CacheBehaviorPerPath>;
  readonly ableToUpdateBundle?: typeof Schema_Boolean.Type;
  readonly ipAddressType?: IpAddressType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly viewerMinimumTlsProtocolVersion?: typeof Schema_String.Type;
  readonly defaultRootObject?: typeof Schema_String.Type;
  readonly customErrorResponses?: ReadonlyArray<DistributionCustomErrorResponse>;
  readonly waf?: WafConfig;
  readonly subdomain?: LightsailDistributionSubdomain;
};

export const CreateBucketResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: optionalKey(Bucket),
    operations: optionalKey(Schema_Array(Operation)),
  }),
);

export type CreateBucketResult = {
  readonly bucket?: Bucket;
  readonly operations?: ReadonlyArray<Operation>;
};

export const GetBucketsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    buckets: optionalKey(Schema_Array(Bucket)),
    nextPageToken: optionalKey(Schema_String),
    accountLevelBpaSync: optionalKey(AccountLevelBpaSync),
  }),
);

export type GetBucketsResult = {
  readonly buckets?: ReadonlyArray<Bucket>;
  readonly nextPageToken?: typeof Schema_String.Type;
  readonly accountLevelBpaSync?: AccountLevelBpaSync;
};

export const UpdateBucketResult = CreateBucketResult;

export type UpdateBucketResult = {
  readonly bucket?: Bucket;
  readonly operations?: ReadonlyArray<Operation>;
};

export const CreateContainerServiceDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceName: ContainerServiceName,
      containers: optionalKey(ContainerMap),
      publicEndpoint: optionalKey(EndpointRequest),
    }),
  );

export type CreateContainerServiceDeploymentRequest = {
  readonly serviceName: ContainerServiceName;
  readonly containers?: ContainerMap;
  readonly publicEndpoint?: EndpointRequest;
};

export const ContainerServiceDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      containers: optionalKey(ContainerMap),
      publicEndpoint: optionalKey(EndpointRequest),
    }).annotate({ identifier: "ContainerServiceDeploymentRequest" }),
  );

export type ContainerServiceDeploymentRequest = {
  readonly containers?: ContainerMap;
  readonly publicEndpoint?: EndpointRequest;
};

export const ContainerServiceDeployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    state: optionalKey(ContainerServiceDeploymentState),
    containers: optionalKey(ContainerMap),
    publicEndpoint: optionalKey(ContainerServiceEndpoint),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ContainerServiceDeployment" }),
);

export type ContainerServiceDeployment = {
  readonly version?: typeof Schema_Number.Type;
  readonly state?: ContainerServiceDeploymentState;
  readonly containers?: ContainerMap;
  readonly publicEndpoint?: ContainerServiceEndpoint;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const GetCostEstimateResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourcesBudgetEstimate: optionalKey(Schema_Array(ResourceBudgetEstimate)),
  }),
);

export type GetCostEstimateResult = {
  readonly resourcesBudgetEstimate?: ReadonlyArray<ResourceBudgetEstimate>;
};

export const GetDomainResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domain: optionalKey(Domain),
  }),
);

export type GetDomainResult = {
  readonly domain?: Domain;
};

export const GetDomainsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domains: optionalKey(Schema_Array(Domain)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetDomainsResult = {
  readonly domains?: ReadonlyArray<Domain>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetLoadBalancerTlsCertificatesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tlsCertificates: optionalKey(Schema_Array(LoadBalancerTlsCertificate)),
    }),
  );

export type GetLoadBalancerTlsCertificatesResult = {
  readonly tlsCertificates?: ReadonlyArray<LoadBalancerTlsCertificate>;
};

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(NonEmptyString),
    name: optionalKey(Schema_String),
    domainName: optionalKey(Schema_String),
    status: optionalKey(CertificateStatus),
    serialNumber: optionalKey(Schema_String),
    subjectAlternativeNames: optionalKey(Schema_Array(Schema_String)),
    domainValidationRecords: optionalKey(Schema_Array(DomainValidationRecord)),
    requestFailureReason: optionalKey(Schema_String),
    inUseResourceCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    keyAlgorithm: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    issuedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    issuerCA: optionalKey(Schema_String),
    notBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    notAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    eligibleToRenew: optionalKey(Schema_String),
    renewalSummary: optionalKey(RenewalSummary),
    revokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    revocationReason: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag)),
    supportCode: optionalKey(Schema_String),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = {
  readonly arn?: NonEmptyString;
  readonly name?: typeof Schema_String.Type;
  readonly domainName?: typeof Schema_String.Type;
  readonly status?: CertificateStatus;
  readonly serialNumber?: typeof Schema_String.Type;
  readonly subjectAlternativeNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainValidationRecords?: ReadonlyArray<DomainValidationRecord>;
  readonly requestFailureReason?: typeof Schema_String.Type;
  readonly inUseResourceCount?: typeof Schema_Number.Type;
  readonly keyAlgorithm?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly issuedAt?: typeof Schema_Number.Type;
  readonly issuerCA?: typeof Schema_String.Type;
  readonly notBefore?: typeof Schema_Number.Type;
  readonly notAfter?: typeof Schema_Number.Type;
  readonly eligibleToRenew?: typeof Schema_String.Type;
  readonly renewalSummary?: RenewalSummary;
  readonly revokedAt?: typeof Schema_Number.Type;
  readonly revocationReason?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly supportCode?: typeof Schema_String.Type;
};

export const GetExportSnapshotRecordsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      exportSnapshotRecords: optionalKey(Schema_Array(ExportSnapshotRecord)),
      nextPageToken: optionalKey(Schema_String),
    }),
);

export type GetExportSnapshotRecordsResult = {
  readonly exportSnapshotRecords?: ReadonlyArray<ExportSnapshotRecord>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const GetInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instance: optionalKey(Instance),
  }),
);

export type GetInstanceResult = {
  readonly instance?: Instance;
};

export const GetInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instances: optionalKey(Schema_Array(Instance)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetInstancesResult = {
  readonly instances?: ReadonlyArray<Instance>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const CreateDistributionResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    distribution: optionalKey(LightsailDistribution),
    operation: optionalKey(Operation),
  }),
);

export type CreateDistributionResult = {
  readonly distribution?: LightsailDistribution;
  readonly operation?: Operation;
};

export const GetDistributionsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    distributions: optionalKey(Schema_Array(LightsailDistribution)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetDistributionsResult = {
  readonly distributions?: ReadonlyArray<LightsailDistribution>;
  readonly nextPageToken?: typeof Schema_String.Type;
};

export const CreateContainerServiceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceName: ContainerServiceName,
      power: ContainerServicePowerName,
      scale: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
      tags: optionalKey(Schema_Array(Tag)),
      publicDomainNames: optionalKey(ContainerServicePublicDomains),
      deployment: optionalKey(ContainerServiceDeploymentRequest),
      privateRegistryAccess: optionalKey(PrivateRegistryAccessRequest),
    }),
);

export type CreateContainerServiceRequest = {
  readonly serviceName: ContainerServiceName;
  readonly power: ContainerServicePowerName;
  readonly scale: typeof Schema_Number.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly publicDomainNames?: ContainerServicePublicDomains;
  readonly deployment?: ContainerServiceDeploymentRequest;
  readonly privateRegistryAccess?: PrivateRegistryAccessRequest;
};

export const GetContainerServiceDeploymentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deployments: optionalKey(Schema_Array(ContainerServiceDeployment)),
    }),
  );

export type GetContainerServiceDeploymentsResult = {
  readonly deployments?: ReadonlyArray<ContainerServiceDeployment>;
};

export const ContainerService = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerServiceName: optionalKey(ContainerServiceName),
    arn: optionalKey(NonEmptyString),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    location: optionalKey(ResourceLocation),
    resourceType: optionalKey(ResourceType),
    tags: optionalKey(Schema_Array(Tag)),
    power: optionalKey(ContainerServicePowerName),
    powerId: optionalKey(Schema_String),
    state: optionalKey(ContainerServiceState),
    stateDetail: optionalKey(ContainerServiceStateDetail),
    scale: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    currentDeployment: optionalKey(ContainerServiceDeployment),
    nextDeployment: optionalKey(ContainerServiceDeployment),
    isDisabled: optionalKey(Schema_Boolean),
    principalArn: optionalKey(Schema_String),
    privateDomainName: optionalKey(Schema_String),
    publicDomainNames: optionalKey(ContainerServicePublicDomains),
    url: optionalKey(Schema_String),
    privateRegistryAccess: optionalKey(PrivateRegistryAccess),
  }).annotate({ identifier: "ContainerService" }),
);

export type ContainerService = {
  readonly containerServiceName?: ContainerServiceName;
  readonly arn?: NonEmptyString;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly location?: ResourceLocation;
  readonly resourceType?: ResourceType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly power?: ContainerServicePowerName;
  readonly powerId?: typeof Schema_String.Type;
  readonly state?: ContainerServiceState;
  readonly stateDetail?: ContainerServiceStateDetail;
  readonly scale?: typeof Schema_Number.Type;
  readonly currentDeployment?: ContainerServiceDeployment;
  readonly nextDeployment?: ContainerServiceDeployment;
  readonly isDisabled?: typeof Schema_Boolean.Type;
  readonly principalArn?: typeof Schema_String.Type;
  readonly privateDomainName?: typeof Schema_String.Type;
  readonly publicDomainNames?: ContainerServicePublicDomains;
  readonly url?: typeof Schema_String.Type;
  readonly privateRegistryAccess?: PrivateRegistryAccess;
};

export const CertificateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateArn: optionalKey(NonEmptyString),
    certificateName: optionalKey(Schema_String),
    domainName: optionalKey(Schema_String),
    certificateDetail: optionalKey(Certificate),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "CertificateSummary" }),
);

export type CertificateSummary = {
  readonly certificateArn?: NonEmptyString;
  readonly certificateName?: typeof Schema_String.Type;
  readonly domainName?: typeof Schema_String.Type;
  readonly certificateDetail?: Certificate;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateContainerServiceResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      containerService: optionalKey(ContainerService),
    }),
);

export type CreateContainerServiceResult = {
  readonly containerService?: ContainerService;
};

export const CreateContainerServiceDeploymentResult =
  CreateContainerServiceResult;

export type CreateContainerServiceDeploymentResult = {
  readonly containerService?: ContainerService;
};

export const ContainerServicesListResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      containerServices: optionalKey(Schema_Array(ContainerService)),
    }),
);

export type ContainerServicesListResult = {
  readonly containerServices?: ReadonlyArray<ContainerService>;
};

export const UpdateContainerServiceResult = CreateContainerServiceResult;

export type UpdateContainerServiceResult = {
  readonly containerService?: ContainerService;
};

export const CreateCertificateResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificate: optionalKey(CertificateSummary),
    operations: optionalKey(Schema_Array(Operation)),
  }),
);

export type CreateCertificateResult = {
  readonly certificate?: CertificateSummary;
  readonly operations?: ReadonlyArray<Operation>;
};

export const GetCertificatesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificates: optionalKey(Schema_Array(CertificateSummary)),
    nextPageToken: optionalKey(Schema_String),
  }),
);

export type GetCertificatesResult = {
  readonly certificates?: ReadonlyArray<CertificateSummary>;
  readonly nextPageToken?: typeof Schema_String.Type;
};
