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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("(\\d{12})", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(ipv4|dualstack)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:glue:[a-z0-9-]+:\\d+:(database|catalog)[a-z0-9-:]*(?:\\/[A-Za-z0-9-_]{1,255})*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9_-]*[a-z]+[a-z0-9_-]*$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(all|sys_[a-z0-9_]+)$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:\\-]+$", "u")),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InsufficientCapacityException = ValidationException;

export type InsufficientCapacityException =
  typeof InsufficientCapacityException.Type;

export const Ipv6CidrBlockNotFoundException = ValidationException;

export type Ipv6CidrBlockNotFoundException =
  typeof Ipv6CidrBlockNotFoundException.Type;

export const DeleteEndpointAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpointName: Schema_String,
    }),
);

export type DeleteEndpointAccessRequest =
  typeof DeleteEndpointAccessRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String,
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotName: Schema_String,
  }),
);

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequest.Type;

export const DeleteSnapshotCopyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      snapshotCopyConfigurationId: Schema_String,
    }),
  );

export type DeleteSnapshotCopyConfigurationRequest =
  typeof DeleteSnapshotCopyConfigurationRequest.Type;

export const DeleteUsageLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usageLimitId: Schema_String,
  }),
);

export type DeleteUsageLimitRequest = typeof DeleteUsageLimitRequest.Type;

export const GetCredentialsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbUser: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
    dbPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    expiration: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    nextRefreshTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetCredentialsResponse = typeof GetCredentialsResponse.Type;

export const GetEndpointAccessRequest = DeleteEndpointAccessRequest;

export type GetEndpointAccessRequest = typeof GetEndpointAccessRequest.Type;

export const GetIdentityCenterAuthTokenResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      token: Schema_optionalKey(Schema_String),
      expirationTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ format: "password" }),
  );

export type GetIdentityCenterAuthTokenResponse =
  typeof GetIdentityCenterAuthTokenResponse.Type;

export const DryRunException = ValidationException;

export type DryRunException = typeof DryRunException.Type;

export const GetRecoveryPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPointId: Schema_String,
  }),
);

export type GetRecoveryPointRequest = typeof GetRecoveryPointRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotName: Schema_optionalKey(Schema_String),
    ownerAccount: Schema_optionalKey(Schema_String),
    snapshotArn: Schema_optionalKey(Schema_String),
  }),
);

export type GetSnapshotRequest = typeof GetSnapshotRequest.Type;

export const GetTableRestoreStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tableRestoreRequestId: Schema_String,
    }),
);

export type GetTableRestoreStatusRequest =
  typeof GetTableRestoreStatusRequest.Type;

export const GetUsageLimitRequest = DeleteUsageLimitRequest;

export type GetUsageLimitRequest = typeof GetUsageLimitRequest.Type;

export const InvalidPaginationException = ValidationException;

export type InvalidPaginationException = typeof InvalidPaginationException.Type;

export const ListNamespacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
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

export type ListNamespacesRequest = typeof ListNamespacesRequest.Type;

export const ListSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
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
    namespaceName: Schema_optionalKey(Schema_String),
    namespaceArn: Schema_optionalKey(Schema_String),
    ownerAccount: Schema_optionalKey(Schema_String),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListSnapshotsRequest = typeof ListSnapshotsRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    policy: Schema_String,
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const RestoreTableFromRecoveryPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaceName: Schema_String,
      workgroupName: Schema_String,
      recoveryPointId: Schema_String,
      sourceDatabaseName: Schema_String,
      sourceSchemaName: Schema_optionalKey(Schema_String),
      sourceTableName: Schema_String,
      targetDatabaseName: Schema_optionalKey(Schema_String),
      targetSchemaName: Schema_optionalKey(Schema_String),
      newTableName: Schema_String,
      activateCaseSensitiveIdentifier: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type RestoreTableFromRecoveryPointRequest =
  typeof RestoreTableFromRecoveryPointRequest.Type;

export const RestoreTableFromSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      namespaceName: Schema_String,
      workgroupName: Schema_String,
      snapshotName: Schema_String,
      sourceDatabaseName: Schema_String,
      sourceSchemaName: Schema_optionalKey(Schema_String),
      sourceTableName: Schema_String,
      targetDatabaseName: Schema_optionalKey(Schema_String),
      targetSchemaName: Schema_optionalKey(Schema_String),
      newTableName: Schema_String,
      activateCaseSensitiveIdentifier: Schema_optionalKey(Schema_Boolean),
    }),
);

export type RestoreTableFromSnapshotRequest =
  typeof RestoreTableFromSnapshotRequest.Type;

export const UpdateEndpointAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpointName: Schema_String,
      vpcSecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
);

export type UpdateEndpointAccessRequest =
  typeof UpdateEndpointAccessRequest.Type;

export const UpdateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotName: Schema_String,
    retentionPeriod: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type UpdateSnapshotRequest = typeof UpdateSnapshotRequest.Type;

export const UpdateSnapshotCopyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      snapshotCopyConfigurationId: Schema_String,
      snapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type UpdateSnapshotCopyConfigurationRequest =
  typeof UpdateSnapshotCopyConfigurationRequest.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const WorkgroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "WorkgroupName" }),
  ),
);

export type WorkgroupName = typeof WorkgroupName.Type;

export const CustomDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(253),
    schemaPattern_2.annotate({ identifier: "CustomDomainName" }),
  ),
);

export type CustomDomainName = typeof CustomDomainName.Type;

export const CustomDomainCertificateArnString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3.annotate({
        identifier: "CustomDomainCertificateArnString",
      }),
    ),
  );

export type CustomDomainCertificateArnString =
  typeof CustomDomainCertificateArnString.Type;

export const OwnerAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(12),
    schemaPattern_4.annotate({ identifier: "OwnerAccount" }),
  ),
);

export type OwnerAccount = typeof OwnerAccount.Type;

export const NamespaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "NamespaceName" }),
  ),
);

export type NamespaceName = typeof NamespaceName.Type;

export const LogExport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("useractivitylog"),
    Schema_Literal("userlog"),
    Schema_Literal("connectionlog"),
  ]).annotate({ identifier: "LogExport" }),
);

export type LogExport = typeof LogExport.Type;

export const RedshiftIdcApplicationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "RedshiftIdcApplicationArn",
    }),
  ),
);

export type RedshiftIdcApplicationArn = typeof RedshiftIdcApplicationArn.Type;

export const OfferingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "OfferingId" }),
  ),
);

export type OfferingId = typeof OfferingId.Type;

export const ScheduledActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(60),
    schemaPattern.annotate({ identifier: "ScheduledActionName" }),
  ),
);

export type ScheduledActionName = typeof ScheduledActionName.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        at: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "at" }),
      Schema_Struct({
        cron: Schema_String,
      }).annotate({ title: "cron" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const UsageLimitUsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("serverless-compute"),
    Schema_Literal("cross-region-datasharing"),
  ]).annotate({ identifier: "UsageLimitUsageType" }),
);

export type UsageLimitUsageType = typeof UsageLimitUsageType.Type;

export const UsageLimitPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("daily"),
    Schema_Literal("weekly"),
    Schema_Literal("monthly"),
  ]).annotate({ identifier: "UsageLimitPeriod" }),
);

export type UsageLimitPeriod = typeof UsageLimitPeriod.Type;

export const UsageLimitBreachAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("log"),
    Schema_Literal("emit-metric"),
    Schema_Literal("deactivate"),
  ]).annotate({ identifier: "UsageLimitBreachAction" }),
);

export type UsageLimitBreachAction = typeof UsageLimitBreachAction.Type;

export const ConfigParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parameterKey: Schema_optionalKey(Schema_String),
    parameterValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ConfigParameter" }),
);

export type ConfigParameter = typeof ConfigParameter.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "IpAddressType" }),
  ),
);

export type IpAddressType = typeof IpAddressType.Type;

export const TrackName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "TrackName" }),
  ),
);

export type TrackName = typeof TrackName.Type;

export const ReservationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ReservationId" }),
  ),
);

export type ReservationId = typeof ReservationId.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(Schema_String),
    policy: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const TableRestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tableRestoreRequestId: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
    requestTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    namespaceName: Schema_optionalKey(Schema_String),
    workgroupName: Schema_optionalKey(Schema_String),
    snapshotName: Schema_optionalKey(Schema_String),
    progressInMegaBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    totalDataInMegaBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    sourceDatabaseName: Schema_optionalKey(Schema_String),
    sourceSchemaName: Schema_optionalKey(Schema_String),
    sourceTableName: Schema_optionalKey(Schema_String),
    targetDatabaseName: Schema_optionalKey(Schema_String),
    targetSchemaName: Schema_optionalKey(Schema_String),
    newTableName: Schema_optionalKey(Schema_String),
    recoveryPointId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TableRestoreStatus" }),
);

export type TableRestoreStatus = typeof TableRestoreStatus.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const SourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "SourceArn" })),
);

export type SourceArn = typeof SourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LakehouseRegistration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Register"),
    Schema_Literal("Deregister"),
  ]).annotate({ identifier: "LakehouseRegistration" }),
);

export type LakehouseRegistration = typeof LakehouseRegistration.Type;

export const CatalogNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "CatalogNameString" }),
  ),
);

export type CatalogNameString = typeof CatalogNameString.Type;

export const LakehouseIdcRegistration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Associate"),
    Schema_Literal("Disassociate"),
  ]).annotate({ identifier: "LakehouseIdcRegistration" }),
);

export type LakehouseIdcRegistration = typeof LakehouseIdcRegistration.Type;

export const LogDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("s3table"),
    Schema_Literal("cloudwatch"),
  ]).annotate({ identifier: "LogDestinationType" }),
);

export type LogDestinationType = typeof LogDestinationType.Type;

export const S3TableAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Enable"), Schema_Literal("Disable")]).annotate({
    identifier: "S3TableAction",
  }),
);

export type S3TableAction = typeof S3TableAction.Type;

export const S3TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "S3TableName" }),
  ),
);

export type S3TableName = typeof S3TableName.Type;

export const S3TableGranularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("namespace"),
    Schema_Literal("account"),
  ]).annotate({ identifier: "S3TableGranularity" }),
);

export type S3TableGranularity = typeof S3TableGranularity.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("CREATING"),
    Schema_Literal("DELETED"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("FAILED"),
    Schema_Literal("COPYING"),
  ]).annotate({ identifier: "SnapshotStatus" }),
);

export type SnapshotStatus = typeof SnapshotStatus.Type;

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcSecurityGroupId: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "VpcSecurityGroupMembership" }),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

export const NamespaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("MODIFYING"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "NamespaceStatus" }),
);

export type NamespaceStatus = typeof NamespaceStatus.Type;

export const ReservationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ReservationArn" }),
  ),
);

export type ReservationArn = typeof ReservationArn.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16).annotate({ identifier: "Status" }),
  ),
);

export type Status = typeof Status.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("DISABLED")]).annotate(
    { identifier: "State" },
  ),
);

export type State = typeof State.Type;

export const PerformanceTargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "PerformanceTargetStatus" }),
);

export type PerformanceTargetStatus = typeof PerformanceTargetStatus.Type;

export const WorkgroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("MODIFYING"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "WorkgroupStatus" }),
);

export type WorkgroupStatus = typeof WorkgroupStatus.Type;

export const OfferingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALL_UPFRONT"),
    Schema_Literal("NO_UPFRONT"),
  ]).annotate({ identifier: "OfferingType" }),
);

export type OfferingType = typeof OfferingType.Type;

export const ManagedWorkgroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "ManagedWorkgroupName" }),
  ),
);

export type ManagedWorkgroupName = typeof ManagedWorkgroupName.Type;

export const ManagedWorkgroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("MODIFYING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("NOT_AVAILABLE"),
  ]).annotate({ identifier: "ManagedWorkgroupStatus" }),
);

export type ManagedWorkgroupStatus = typeof ManagedWorkgroupStatus.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkInterfaceId: Schema_optionalKey(Schema_String),
    subnetId: Schema_optionalKey(Schema_String),
    privateIpAddress: Schema_optionalKey(Schema_String),
    availabilityZone: Schema_optionalKey(Schema_String),
    ipv6Address: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const S3TableLastIngestionTimeMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "S3TableLastIngestionTimeMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type S3TableLastIngestionTimeMap =
  typeof S3TableLastIngestionTimeMap.Type;

export const SnapshotNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(235).annotate({ identifier: "SnapshotNamePrefix" }),
  ),
);

export type SnapshotNamePrefix = typeof SnapshotNamePrefix.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    resourceName: Schema_optionalKey(AmazonResourceName),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceName: Schema_optionalKey(AmazonResourceName),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DeleteWorkgroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workgroupName: WorkgroupName,
  }),
);

export type DeleteWorkgroupRequest = typeof DeleteWorkgroupRequest.Type;

export const GetIdentityCenterAuthTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workgroupNames: Schema_Array(WorkgroupName).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }),
  );

export type GetIdentityCenterAuthTokenRequest =
  typeof GetIdentityCenterAuthTokenRequest.Type;

export const GetWorkgroupRequest = DeleteWorkgroupRequest;

export type GetWorkgroupRequest = typeof GetWorkgroupRequest.Type;

export const DeleteCustomDomainAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workgroupName: WorkgroupName,
      customDomainName: CustomDomainName,
    }),
  );

export type DeleteCustomDomainAssociationRequest =
  typeof DeleteCustomDomainAssociationRequest.Type;

export const GetCredentialsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbName: Schema_optionalKey(Schema_String),
    durationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    workgroupName: Schema_optionalKey(WorkgroupName),
    customDomainName: Schema_optionalKey(CustomDomainName),
  }),
);

export type GetCredentialsRequest = typeof GetCredentialsRequest.Type;

export const GetCustomDomainAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customDomainName: CustomDomainName,
      workgroupName: WorkgroupName,
    }),
  );

export type GetCustomDomainAssociationRequest =
  typeof GetCustomDomainAssociationRequest.Type;

export const CreateCustomDomainAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workgroupName: WorkgroupName,
      customDomainName: CustomDomainName,
      customDomainCertificateArn: CustomDomainCertificateArnString,
    }),
  );

export type CreateCustomDomainAssociationRequest =
  typeof CreateCustomDomainAssociationRequest.Type;

export const CreateCustomDomainAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customDomainName: Schema_optionalKey(CustomDomainName),
      workgroupName: Schema_optionalKey(WorkgroupName),
      customDomainCertificateArn: Schema_optionalKey(
        CustomDomainCertificateArnString,
      ),
      customDomainCertificateExpiryTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  );

export type CreateCustomDomainAssociationResponse =
  typeof CreateCustomDomainAssociationResponse.Type;

export const GetCustomDomainAssociationResponse =
  CreateCustomDomainAssociationResponse;

export type GetCustomDomainAssociationResponse =
  typeof GetCustomDomainAssociationResponse.Type;

export const UpdateCustomDomainAssociationRequest =
  CreateCustomDomainAssociationRequest;

export type UpdateCustomDomainAssociationRequest =
  typeof UpdateCustomDomainAssociationRequest.Type;

export const UpdateCustomDomainAssociationResponse =
  CreateCustomDomainAssociationResponse;

export type UpdateCustomDomainAssociationResponse =
  typeof UpdateCustomDomainAssociationResponse.Type;

export const Association = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customDomainCertificateArn: Schema_optionalKey(
      CustomDomainCertificateArnString,
    ),
    customDomainCertificateExpiryTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    customDomainName: Schema_optionalKey(CustomDomainName),
    workgroupName: Schema_optionalKey(WorkgroupName),
  }).annotate({ identifier: "Association" }),
);

export type Association = typeof Association.Type;

export const CreateEndpointAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpointName: Schema_String,
      subnetIds: Schema_Array(Schema_String),
      workgroupName: Schema_String,
      vpcSecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
      ownerAccount: Schema_optionalKey(OwnerAccount),
    }),
);

export type CreateEndpointAccessRequest =
  typeof CreateEndpointAccessRequest.Type;

export const ListEndpointAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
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
    workgroupName: Schema_optionalKey(Schema_String),
    vpcId: Schema_optionalKey(Schema_String),
    ownerAccount: Schema_optionalKey(OwnerAccount),
  }),
);

export type ListEndpointAccessRequest = typeof ListEndpointAccessRequest.Type;

export const ListWorkgroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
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
    ownerAccount: Schema_optionalKey(OwnerAccount),
  }),
);

export type ListWorkgroupsRequest = typeof ListWorkgroupsRequest.Type;

export const CreateSnapshotCopyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaceName: NamespaceName,
      destinationRegion: Schema_String,
      snapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      destinationKmsKeyId: Schema_optionalKey(Schema_String),
    }),
  );

export type CreateSnapshotCopyConfigurationRequest =
  typeof CreateSnapshotCopyConfigurationRequest.Type;

export const DeleteNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: NamespaceName,
    finalSnapshotName: Schema_optionalKey(Schema_String),
    finalSnapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequest.Type;

export const GetNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: NamespaceName,
  }),
);

export type GetNamespaceRequest = typeof GetNamespaceRequest.Type;

export const ListRecoveryPointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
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
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    namespaceName: Schema_optionalKey(NamespaceName),
    namespaceArn: Schema_optionalKey(Schema_String),
  }),
);

export type ListRecoveryPointsRequest = typeof ListRecoveryPointsRequest.Type;

export const RestoreFromRecoveryPointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recoveryPointId: Schema_String,
      namespaceName: NamespaceName,
      workgroupName: WorkgroupName,
      maintainIntegration: Schema_optionalKey(Schema_Boolean),
    }),
);

export type RestoreFromRecoveryPointRequest =
  typeof RestoreFromRecoveryPointRequest.Type;

export const RestoreFromSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: NamespaceName,
    workgroupName: WorkgroupName,
    snapshotName: Schema_optionalKey(Schema_String),
    snapshotArn: Schema_optionalKey(Schema_String),
    ownerAccount: Schema_optionalKey(Schema_String),
    manageAdminPassword: Schema_optionalKey(Schema_Boolean),
    adminPasswordSecretKmsKeyId: Schema_optionalKey(Schema_String),
    maintainIntegration: Schema_optionalKey(Schema_Boolean),
  }),
);

export type RestoreFromSnapshotRequest = typeof RestoreFromSnapshotRequest.Type;

export const UpdateLakehouseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaceName: Schema_optionalKey(NamespaceName),
      lakehouseIdcApplicationArn: Schema_optionalKey(Schema_String),
      lakehouseRegistrationStatus: Schema_optionalKey(Schema_String),
      catalogArn: Schema_optionalKey(Schema_String),
    }),
  );

export type UpdateLakehouseConfigurationResponse =
  typeof UpdateLakehouseConfigurationResponse.Type;

export const SnapshotCopyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotCopyConfigurationId: Schema_optionalKey(Schema_String),
    snapshotCopyConfigurationArn: Schema_optionalKey(Schema_String),
    namespaceName: Schema_optionalKey(NamespaceName),
    destinationRegion: Schema_optionalKey(Schema_String),
    snapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    destinationKmsKeyId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SnapshotCopyConfiguration" }),
);

export type SnapshotCopyConfiguration = typeof SnapshotCopyConfiguration.Type;

export const RecoveryPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPointId: Schema_optionalKey(Schema_String),
    recoveryPointCreateTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    totalSizeInMegaBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    namespaceName: Schema_optionalKey(NamespaceName),
    workgroupName: Schema_optionalKey(WorkgroupName),
    namespaceArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RecoveryPoint" }),
);

export type RecoveryPoint = typeof RecoveryPoint.Type;

export const CreateReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacity: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
    ),
    offeringId: OfferingId,
    clientToken: Schema_optionalKey(Schema_String),
  }),
);

export type CreateReservationRequest = typeof CreateReservationRequest.Type;

export const GetReservationOfferingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      offeringId: OfferingId,
    }),
);

export type GetReservationOfferingRequest =
  typeof GetReservationOfferingRequest.Type;

export const DeleteScheduledActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scheduledActionName: ScheduledActionName,
    }),
);

export type DeleteScheduledActionRequest =
  typeof DeleteScheduledActionRequest.Type;

export const GetScheduledActionRequest = DeleteScheduledActionRequest;

export type GetScheduledActionRequest = typeof GetScheduledActionRequest.Type;

export const ScheduledActionAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: Schema_optionalKey(NamespaceName),
    scheduledActionName: Schema_optionalKey(ScheduledActionName),
  }).annotate({ identifier: "ScheduledActionAssociation" }),
);

export type ScheduledActionAssociation = typeof ScheduledActionAssociation.Type;

export const CreateUsageLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    usageType: UsageLimitUsageType,
    amount: Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    period: Schema_optionalKey(UsageLimitPeriod),
    breachAction: Schema_optionalKey(UsageLimitBreachAction),
  }),
);

export type CreateUsageLimitRequest = typeof CreateUsageLimitRequest.Type;

export const UpdateUsageLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usageLimitId: Schema_String,
    amount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    breachAction: Schema_optionalKey(UsageLimitBreachAction),
  }),
);

export type UpdateUsageLimitRequest = typeof UpdateUsageLimitRequest.Type;

export const UsageLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usageLimitId: Schema_optionalKey(Schema_String),
    usageLimitArn: Schema_optionalKey(Schema_String),
    resourceArn: Schema_optionalKey(Schema_String),
    usageType: Schema_optionalKey(UsageLimitUsageType),
    amount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    period: Schema_optionalKey(UsageLimitPeriod),
    breachAction: Schema_optionalKey(UsageLimitBreachAction),
  }).annotate({ identifier: "UsageLimit" }),
);

export type UsageLimit = typeof UsageLimit.Type;

export const GetTrackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trackName: TrackName,
  }),
);

export type GetTrackRequest = typeof GetTrackRequest.Type;

export const UpdateTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trackName: Schema_optionalKey(TrackName),
    workgroupVersion: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UpdateTarget" }),
);

export type UpdateTarget = typeof UpdateTarget.Type;

export const GetReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reservationId: ReservationId,
  }),
);

export type GetReservationRequest = typeof GetReservationRequest.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourcePolicy: Schema_optionalKey(ResourcePolicy),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const PutResourcePolicyResponse = GetResourcePolicyResponse;

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const GetTableRestoreStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tableRestoreStatus: Schema_optionalKey(TableRestoreStatus),
    }),
);

export type GetTableRestoreStatusResponse =
  typeof GetTableRestoreStatusResponse.Type;

export const RestoreTableFromRecoveryPointResponse =
  GetTableRestoreStatusResponse;

export type RestoreTableFromRecoveryPointResponse =
  typeof RestoreTableFromRecoveryPointResponse.Type;

export const RestoreTableFromSnapshotResponse = GetTableRestoreStatusResponse;

export type RestoreTableFromSnapshotResponse =
  typeof RestoreTableFromSnapshotResponse.Type;

export const ListCustomDomainAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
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
      customDomainName: Schema_optionalKey(CustomDomainName),
      customDomainCertificateArn: Schema_optionalKey(
        CustomDomainCertificateArnString,
      ),
    }),
  );

export type ListCustomDomainAssociationsRequest =
  typeof ListCustomDomainAssociationsRequest.Type;

export const ListReservationOfferingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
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

export type ListReservationOfferingsRequest =
  typeof ListReservationOfferingsRequest.Type;

export const ListReservationsRequest = ListReservationOfferingsRequest;

export type ListReservationsRequest = typeof ListReservationsRequest.Type;

export const ListScheduledActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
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
      namespaceName: Schema_optionalKey(NamespaceName),
    }),
);

export type ListScheduledActionsRequest =
  typeof ListScheduledActionsRequest.Type;

export const ListSnapshotCopyConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaceName: Schema_optionalKey(NamespaceName),
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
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

export type ListSnapshotCopyConfigurationsRequest =
  typeof ListSnapshotCopyConfigurationsRequest.Type;

export const ListTableRestoreStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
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
      namespaceName: Schema_optionalKey(Schema_String),
      workgroupName: Schema_optionalKey(Schema_String),
    }),
);

export type ListTableRestoreStatusRequest =
  typeof ListTableRestoreStatusRequest.Type;

export const ListTableRestoreStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      tableRestoreStatuses: Schema_optionalKey(
        Schema_Array(TableRestoreStatus),
      ),
    }),
);

export type ListTableRestoreStatusResponse =
  typeof ListTableRestoreStatusResponse.Type;

export const ListTracksRequest = ListReservationOfferingsRequest;

export type ListTracksRequest = typeof ListTracksRequest.Type;

export const ListUsageLimitsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(Schema_String),
    usageType: Schema_optionalKey(UsageLimitUsageType),
    nextToken: Schema_optionalKey(PaginationToken),
    maxResults: Schema_optionalKey(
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

export type ListUsageLimitsRequest = typeof ListUsageLimitsRequest.Type;

export const ListManagedWorkgroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceArn: Schema_optionalKey(SourceArn),
      nextToken: Schema_optionalKey(PaginationToken),
      maxResults: Schema_optionalKey(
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

export type ListManagedWorkgroupsRequest =
  typeof ListManagedWorkgroupsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateLakehouseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaceName: NamespaceName,
      lakehouseRegistration: Schema_optionalKey(LakehouseRegistration),
      catalogName: Schema_optionalKey(CatalogNameString),
      lakehouseIdcRegistration: Schema_optionalKey(LakehouseIdcRegistration),
      lakehouseIdcApplicationArn: Schema_optionalKey(Schema_String),
      dryRun: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateLakehouseConfigurationRequest =
  typeof UpdateLakehouseConfigurationRequest.Type;

export const UpdateNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: NamespaceName,
    adminUserPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    adminUsername: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    kmsKeyId: Schema_optionalKey(Schema_String),
    defaultIamRoleArn: Schema_optionalKey(Schema_String),
    iamRoles: Schema_optionalKey(Schema_Array(Schema_String)),
    logExports: Schema_optionalKey(
      Schema_Array(LogExport).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(16),
      ),
    ),
    manageAdminPassword: Schema_optionalKey(Schema_Boolean),
    adminPasswordSecretKmsKeyId: Schema_optionalKey(Schema_String),
    logDestinationType: Schema_optionalKey(LogDestinationType),
    s3TableAction: Schema_optionalKey(S3TableAction),
    s3TableNames: Schema_optionalKey(
      Schema_Array(S3TableName).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(256),
      ),
    ),
    s3TableKmsKeyId: Schema_optionalKey(Schema_String),
    s3TableGranularity: Schema_optionalKey(S3TableGranularity),
  }),
);

export type UpdateNamespaceRequest = typeof UpdateNamespaceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: Schema_optionalKey(Schema_String),
    namespaceArn: Schema_optionalKey(Schema_String),
    snapshotName: Schema_optionalKey(Schema_String),
    snapshotCreateTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    adminUsername: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(SnapshotStatus),
    kmsKeyId: Schema_optionalKey(Schema_String),
    ownerAccount: Schema_optionalKey(Schema_String),
    totalBackupSizeInMegaBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    actualIncrementalBackupSizeInMegaBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    backupProgressInMegaBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentBackupRateInMegaBytesPerSecond: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedSecondsToCompletion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    elapsedTimeInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    snapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    snapshotRemainingDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    snapshotRetentionStartTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    snapshotArn: Schema_optionalKey(Schema_String),
    accountsWithRestoreAccess: Schema_optionalKey(Schema_Array(Schema_String)),
    accountsWithProvisionedRestoreAccess: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    adminPasswordSecretArn: Schema_optionalKey(Schema_String),
    adminPasswordSecretKmsKeyId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = typeof Snapshot.Type;

export const PerformanceTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(PerformanceTargetStatus),
    level: Schema_optionalKey(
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
  }).annotate({ identifier: "PerformanceTarget" }),
);

export type PerformanceTarget = typeof PerformanceTarget.Type;

export const ReservationOffering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offeringId: Schema_optionalKey(OfferingId),
    duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    upfrontCharge: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    hourlyCharge: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    currencyCode: Schema_optionalKey(Schema_String),
    offeringType: Schema_optionalKey(OfferingType),
  }).annotate({ identifier: "ReservationOffering" }),
);

export type ReservationOffering = typeof ReservationOffering.Type;

export const ManagedWorkgroupListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    managedWorkgroupName: Schema_optionalKey(ManagedWorkgroupName),
    managedWorkgroupId: Schema_optionalKey(Schema_String),
    sourceArn: Schema_optionalKey(SourceArn),
    status: Schema_optionalKey(ManagedWorkgroupStatus),
    creationDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "ManagedWorkgroupListItem" }),
);

export type ManagedWorkgroupListItem = typeof ManagedWorkgroupListItem.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcEndpointId: Schema_optionalKey(Schema_String),
    vpcId: Schema_optionalKey(Schema_String),
    networkInterfaces: Schema_optionalKey(Schema_Array(NetworkInterface)),
  }).annotate({ identifier: "VpcEndpoint" }),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const S3TablePublishStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Tables: Schema_optionalKey(
      Schema_Array(S3TableName).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(256),
      ),
    ),
    s3TableNamespace: Schema_optionalKey(Schema_String),
    s3TableGranularity: Schema_optionalKey(S3TableGranularity),
    enabledAll: Schema_optionalKey(Schema_Boolean),
    lastIngestionTimes: Schema_optionalKey(S3TableLastIngestionTimeMap),
  }).annotate({ identifier: "S3TablePublishStatus" }),
);

export type S3TablePublishStatus = typeof S3TablePublishStatus.Type;

export const ListCustomDomainAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      associations: Schema_optionalKey(Schema_Array(Association)),
    }),
  );

export type ListCustomDomainAssociationsResponse =
  typeof ListCustomDomainAssociationsResponse.Type;

export const CreateSnapshotCopyConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      snapshotCopyConfiguration: SnapshotCopyConfiguration,
    }),
  );

export type CreateSnapshotCopyConfigurationResponse =
  typeof CreateSnapshotCopyConfigurationResponse.Type;

export const DeleteSnapshotCopyConfigurationResponse =
  CreateSnapshotCopyConfigurationResponse;

export type DeleteSnapshotCopyConfigurationResponse =
  typeof DeleteSnapshotCopyConfigurationResponse.Type;

export const ListSnapshotCopyConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      snapshotCopyConfigurations: Schema_Array(SnapshotCopyConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type ListSnapshotCopyConfigurationsResponse =
  typeof ListSnapshotCopyConfigurationsResponse.Type;

export const UpdateSnapshotCopyConfigurationResponse =
  CreateSnapshotCopyConfigurationResponse;

export type UpdateSnapshotCopyConfigurationResponse =
  typeof UpdateSnapshotCopyConfigurationResponse.Type;

export const GetRecoveryPointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPoint: Schema_optionalKey(RecoveryPoint),
  }),
);

export type GetRecoveryPointResponse = typeof GetRecoveryPointResponse.Type;

export const ListRecoveryPointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPoints: Schema_optionalKey(Schema_Array(RecoveryPoint)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListRecoveryPointsResponse = typeof ListRecoveryPointsResponse.Type;

export const ListScheduledActionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      scheduledActions: Schema_optionalKey(
        Schema_Array(ScheduledActionAssociation),
      ),
    }),
);

export type ListScheduledActionsResponse =
  typeof ListScheduledActionsResponse.Type;

export const CreateUsageLimitResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usageLimit: Schema_optionalKey(UsageLimit),
  }),
);

export type CreateUsageLimitResponse = typeof CreateUsageLimitResponse.Type;

export const DeleteUsageLimitResponse = CreateUsageLimitResponse;

export type DeleteUsageLimitResponse = typeof DeleteUsageLimitResponse.Type;

export const GetUsageLimitResponse = CreateUsageLimitResponse;

export type GetUsageLimitResponse = typeof GetUsageLimitResponse.Type;

export const ListUsageLimitsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usageLimits: Schema_optionalKey(
      Schema_Array(UsageLimit).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListUsageLimitsResponse = typeof ListUsageLimitsResponse.Type;

export const UpdateUsageLimitResponse = CreateUsageLimitResponse;

export type UpdateUsageLimitResponse = typeof UpdateUsageLimitResponse.Type;

export const ServerlessTrack = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trackName: Schema_optionalKey(TrackName),
    workgroupVersion: Schema_optionalKey(Schema_String),
    updateTargets: Schema_optionalKey(Schema_Array(UpdateTarget)),
  }).annotate({ identifier: "ServerlessTrack" }),
);

export type ServerlessTrack = typeof ServerlessTrack.Type;

export const ConvertRecoveryPointToSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPointId: Schema_String,
      snapshotName: Schema_String,
      retentionPeriod: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
  );

export type ConvertRecoveryPointToSnapshotRequest =
  typeof ConvertRecoveryPointToSnapshotRequest.Type;

export const CreateNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: NamespaceName,
    adminUsername: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    adminUserPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    dbName: Schema_optionalKey(Schema_String),
    kmsKeyId: Schema_optionalKey(Schema_String),
    defaultIamRoleArn: Schema_optionalKey(Schema_String),
    iamRoles: Schema_optionalKey(Schema_Array(Schema_String)),
    logExports: Schema_optionalKey(
      Schema_Array(LogExport).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(16),
      ),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    manageAdminPassword: Schema_optionalKey(Schema_Boolean),
    adminPasswordSecretKmsKeyId: Schema_optionalKey(Schema_String),
    redshiftIdcApplicationArn: Schema_optionalKey(RedshiftIdcApplicationArn),
  }),
);

export type CreateNamespaceRequest = typeof CreateNamespaceRequest.Type;

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: Schema_String,
    snapshotName: Schema_String,
    retentionPeriod: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateSnapshotRequest = typeof CreateSnapshotRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateSnapshotScheduleActionParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaceName: NamespaceName,
      snapshotNamePrefix: SnapshotNamePrefix,
      retentionPeriod: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }).annotate({ identifier: "CreateSnapshotScheduleActionParameters" }),
  );

export type CreateSnapshotScheduleActionParameters =
  typeof CreateSnapshotScheduleActionParameters.Type;

export const ConvertRecoveryPointToSnapshotResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      snapshot: Schema_optionalKey(Snapshot),
    }),
  );

export type ConvertRecoveryPointToSnapshotResponse =
  typeof ConvertRecoveryPointToSnapshotResponse.Type;

export const CreateSnapshotResponse = ConvertRecoveryPointToSnapshotResponse;

export type CreateSnapshotResponse = typeof CreateSnapshotResponse.Type;

export const DeleteSnapshotResponse = ConvertRecoveryPointToSnapshotResponse;

export type DeleteSnapshotResponse = typeof DeleteSnapshotResponse.Type;

export const GetSnapshotResponse = ConvertRecoveryPointToSnapshotResponse;

export type GetSnapshotResponse = typeof GetSnapshotResponse.Type;

export const ListSnapshotsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    snapshots: Schema_optionalKey(Schema_Array(Snapshot)),
  }),
);

export type ListSnapshotsResponse = typeof ListSnapshotsResponse.Type;

export const UpdateSnapshotResponse = ConvertRecoveryPointToSnapshotResponse;

export type UpdateSnapshotResponse = typeof UpdateSnapshotResponse.Type;

export const CreateWorkgroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workgroupName: WorkgroupName,
    namespaceName: NamespaceName,
    baseCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    enhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
    configParameters: Schema_optionalKey(Schema_Array(ConfigParameter)),
    securityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    subnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    pricePerformanceTarget: Schema_optionalKey(PerformanceTarget),
    ipAddressType: Schema_optionalKey(IpAddressType),
    trackName: Schema_optionalKey(TrackName),
    extraComputeForAutomaticOptimization: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateWorkgroupRequest = typeof CreateWorkgroupRequest.Type;

export const UpdateWorkgroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workgroupName: WorkgroupName,
    baseCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    enhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
    configParameters: Schema_optionalKey(Schema_Array(ConfigParameter)),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    subnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    securityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ipAddressType: Schema_optionalKey(IpAddressType),
    pricePerformanceTarget: Schema_optionalKey(PerformanceTarget),
    trackName: Schema_optionalKey(TrackName),
    extraComputeForAutomaticOptimization: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateWorkgroupRequest = typeof UpdateWorkgroupRequest.Type;

export const GetReservationOfferingResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      reservationOffering: ReservationOffering,
    }),
);

export type GetReservationOfferingResponse =
  typeof GetReservationOfferingResponse.Type;

export const ListReservationOfferingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reservationOfferingsList: Schema_Array(ReservationOffering),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListReservationOfferingsResponse =
  typeof ListReservationOfferingsResponse.Type;

export const Reservation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reservationId: Schema_optionalKey(ReservationId),
    reservationArn: Schema_optionalKey(ReservationArn),
    startDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    endDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    capacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    offering: Schema_optionalKey(ReservationOffering),
    status: Schema_optionalKey(Status),
  }).annotate({ identifier: "Reservation" }),
);

export type Reservation = typeof Reservation.Type;

export const ListManagedWorkgroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PaginationToken),
      managedWorkgroups: Schema_optionalKey(
        Schema_Array(ManagedWorkgroupListItem),
      ),
    }),
);

export type ListManagedWorkgroupsResponse =
  typeof ListManagedWorkgroupsResponse.Type;

export const EndpointAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpointName: Schema_optionalKey(Schema_String),
    endpointStatus: Schema_optionalKey(Schema_String),
    workgroupName: Schema_optionalKey(Schema_String),
    endpointCreateTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    address: Schema_optionalKey(Schema_String),
    subnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    vpcSecurityGroups: Schema_optionalKey(
      Schema_Array(VpcSecurityGroupMembership),
    ),
    vpcEndpoint: Schema_optionalKey(VpcEndpoint),
    endpointArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EndpointAccess" }),
);

export type EndpointAccess = typeof EndpointAccess.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    address: Schema_optionalKey(Schema_String),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    vpcEndpoints: Schema_optionalKey(Schema_Array(VpcEndpoint)),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const Namespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceArn: Schema_optionalKey(Schema_String),
    namespaceId: Schema_optionalKey(Schema_String),
    namespaceName: Schema_optionalKey(NamespaceName),
    adminUsername: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    dbName: Schema_optionalKey(Schema_String),
    kmsKeyId: Schema_optionalKey(Schema_String),
    defaultIamRoleArn: Schema_optionalKey(Schema_String),
    iamRoles: Schema_optionalKey(Schema_Array(Schema_String)),
    logExports: Schema_optionalKey(
      Schema_Array(LogExport).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(16),
      ),
    ),
    status: Schema_optionalKey(NamespaceStatus),
    creationDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    adminPasswordSecretArn: Schema_optionalKey(Schema_String),
    adminPasswordSecretKmsKeyId: Schema_optionalKey(Schema_String),
    lakehouseRegistrationStatus: Schema_optionalKey(Schema_String),
    catalogArn: Schema_optionalKey(Schema_String),
    s3TablePublishStatus: Schema_optionalKey(S3TablePublishStatus),
  }).annotate({ identifier: "Namespace" }),
);

export type Namespace = typeof Namespace.Type;

export const GetTrackResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    track: Schema_optionalKey(ServerlessTrack),
  }),
);

export type GetTrackResponse = typeof GetTrackResponse.Type;

export const ListTracksResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tracks: Schema_optionalKey(Schema_Array(ServerlessTrack)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListTracksResponse = typeof ListTracksResponse.Type;

export const TargetAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        createSnapshot: CreateSnapshotScheduleActionParameters,
      }).annotate({ title: "createSnapshot" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TargetAction" }),
);

export type TargetAction = typeof TargetAction.Type;

export const CreateReservationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reservation: Schema_optionalKey(Reservation),
  }),
);

export type CreateReservationResponse = typeof CreateReservationResponse.Type;

export const GetReservationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reservation: Reservation,
  }),
);

export type GetReservationResponse = typeof GetReservationResponse.Type;

export const ListReservationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reservationsList: Schema_Array(Reservation),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListReservationsResponse = typeof ListReservationsResponse.Type;

export const CreateEndpointAccessResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpoint: Schema_optionalKey(EndpointAccess),
    }),
);

export type CreateEndpointAccessResponse =
  typeof CreateEndpointAccessResponse.Type;

export const DeleteEndpointAccessResponse = CreateEndpointAccessResponse;

export type DeleteEndpointAccessResponse =
  typeof DeleteEndpointAccessResponse.Type;

export const GetEndpointAccessResponse = CreateEndpointAccessResponse;

export type GetEndpointAccessResponse = typeof GetEndpointAccessResponse.Type;

export const ListEndpointAccessResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    endpoints: Schema_Array(EndpointAccess),
  }),
);

export type ListEndpointAccessResponse = typeof ListEndpointAccessResponse.Type;

export const UpdateEndpointAccessResponse = CreateEndpointAccessResponse;

export type UpdateEndpointAccessResponse =
  typeof UpdateEndpointAccessResponse.Type;

export const Workgroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workgroupId: Schema_optionalKey(Schema_String),
    workgroupArn: Schema_optionalKey(Schema_String),
    workgroupName: Schema_optionalKey(WorkgroupName),
    namespaceName: Schema_optionalKey(Schema_String),
    baseCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    enhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
    configParameters: Schema_optionalKey(Schema_Array(ConfigParameter)),
    securityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    subnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    status: Schema_optionalKey(WorkgroupStatus),
    endpoint: Schema_optionalKey(Endpoint),
    publiclyAccessible: Schema_optionalKey(Schema_Boolean),
    creationDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    customDomainName: Schema_optionalKey(CustomDomainName),
    customDomainCertificateArn: Schema_optionalKey(
      CustomDomainCertificateArnString,
    ),
    customDomainCertificateExpiryTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    workgroupVersion: Schema_optionalKey(Schema_String),
    patchVersion: Schema_optionalKey(Schema_String),
    maxCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    crossAccountVpcs: Schema_optionalKey(Schema_Array(Schema_String)),
    ipAddressType: Schema_optionalKey(IpAddressType),
    pricePerformanceTarget: Schema_optionalKey(PerformanceTarget),
    trackName: Schema_optionalKey(TrackName),
    pendingTrackName: Schema_optionalKey(TrackName),
    extraComputeForAutomaticOptimization: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Workgroup" }),
);

export type Workgroup = typeof Workgroup.Type;

export const CreateNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespace: Schema_optionalKey(Namespace),
  }),
);

export type CreateNamespaceResponse = typeof CreateNamespaceResponse.Type;

export const DeleteNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespace: Namespace,
  }),
);

export type DeleteNamespaceResponse = typeof DeleteNamespaceResponse.Type;

export const GetNamespaceResponse = DeleteNamespaceResponse;

export type GetNamespaceResponse = typeof GetNamespaceResponse.Type;

export const ListNamespacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    namespaces: Schema_Array(Namespace),
  }),
);

export type ListNamespacesResponse = typeof ListNamespacesResponse.Type;

export const RestoreFromRecoveryPointResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPointId: Schema_optionalKey(Schema_String),
      namespace: Schema_optionalKey(Namespace),
    }),
  );

export type RestoreFromRecoveryPointResponse =
  typeof RestoreFromRecoveryPointResponse.Type;

export const RestoreFromSnapshotResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      snapshotName: Schema_optionalKey(Schema_String),
      ownerAccount: Schema_optionalKey(Schema_String),
      namespace: Schema_optionalKey(Namespace),
    }),
);

export type RestoreFromSnapshotResponse =
  typeof RestoreFromSnapshotResponse.Type;

export const UpdateNamespaceResponse = DeleteNamespaceResponse;

export type UpdateNamespaceResponse = typeof UpdateNamespaceResponse.Type;

export const CreateScheduledActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scheduledActionName: ScheduledActionName,
      targetAction: TargetAction,
      schedule: Schedule,
      roleArn: Schema_String,
      namespaceName: NamespaceName,
      enabled: Schema_optionalKey(Schema_Boolean),
      scheduledActionDescription: Schema_optionalKey(Schema_String),
      startTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateScheduledActionRequest =
  typeof CreateScheduledActionRequest.Type;

export const UpdateScheduledActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scheduledActionName: ScheduledActionName,
      targetAction: Schema_optionalKey(TargetAction),
      schedule: Schema_optionalKey(Schedule),
      roleArn: Schema_optionalKey(Schema_String),
      enabled: Schema_optionalKey(Schema_Boolean),
      scheduledActionDescription: Schema_optionalKey(Schema_String),
      startTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type UpdateScheduledActionRequest =
  typeof UpdateScheduledActionRequest.Type;

export const ScheduledActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scheduledActionName: Schema_optionalKey(ScheduledActionName),
    schedule: Schema_optionalKey(Schedule),
    scheduledActionDescription: Schema_optionalKey(Schema_String),
    nextInvocations: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    roleArn: Schema_optionalKey(Schema_String),
    state: Schema_optionalKey(State),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    targetAction: Schema_optionalKey(TargetAction),
    namespaceName: Schema_optionalKey(NamespaceName),
    scheduledActionUuid: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduledActionResponse" }),
);

export type ScheduledActionResponse = typeof ScheduledActionResponse.Type;

export const CreateWorkgroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workgroup: Schema_optionalKey(Workgroup),
  }),
);

export type CreateWorkgroupResponse = typeof CreateWorkgroupResponse.Type;

export const DeleteWorkgroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workgroup: Workgroup,
  }),
);

export type DeleteWorkgroupResponse = typeof DeleteWorkgroupResponse.Type;

export const GetWorkgroupResponse = DeleteWorkgroupResponse;

export type GetWorkgroupResponse = typeof GetWorkgroupResponse.Type;

export const ListWorkgroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    workgroups: Schema_Array(Workgroup),
  }),
);

export type ListWorkgroupsResponse = typeof ListWorkgroupsResponse.Type;

export const UpdateWorkgroupResponse = DeleteWorkgroupResponse;

export type UpdateWorkgroupResponse = typeof UpdateWorkgroupResponse.Type;

export const CreateScheduledActionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scheduledAction: Schema_optionalKey(ScheduledActionResponse),
    }),
);

export type CreateScheduledActionResponse =
  typeof CreateScheduledActionResponse.Type;

export const DeleteScheduledActionResponse = CreateScheduledActionResponse;

export type DeleteScheduledActionResponse =
  typeof DeleteScheduledActionResponse.Type;

export const GetScheduledActionResponse = CreateScheduledActionResponse;

export type GetScheduledActionResponse = typeof GetScheduledActionResponse.Type;

export const UpdateScheduledActionResponse = CreateScheduledActionResponse;

export type UpdateScheduledActionResponse =
  typeof UpdateScheduledActionResponse.Type;
