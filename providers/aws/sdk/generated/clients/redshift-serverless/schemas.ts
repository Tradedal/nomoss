// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("(\\d{12})", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(ipv4|dualstack)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:glue:[a-z0-9-]+:\\d+:(database|catalog)[a-z0-9-:]*(?:\\/[A-Za-z0-9-_]{1,255})*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9_-]*[a-z]+[a-z0-9_-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(all|sys_[a-z0-9_]+)$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:\\-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(AROA|AIDA)[A-Z0-9]+$", "u")),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    code: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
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
    Struct({
      endpointName: Schema_String,
    }),
);

export type DeleteEndpointAccessRequest =
  typeof DeleteEndpointAccessRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceArn: Schema_String,
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    snapshotName: Schema_String,
  }),
);

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequest.Type;

export const DeleteSnapshotCopyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      snapshotCopyConfigurationId: Schema_String,
    }),
  );

export type DeleteSnapshotCopyConfigurationRequest =
  typeof DeleteSnapshotCopyConfigurationRequest.Type;

export const DeleteUsageLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usageLimitId: Schema_String,
  }),
);

export type DeleteUsageLimitRequest = typeof DeleteUsageLimitRequest.Type;

export const GetCredentialsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbUser: optionalKey(Schema_String.annotate({ format: "password" })),
    dbPassword: optionalKey(Schema_String.annotate({ format: "password" })),
    expiration: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    nextRefreshTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetCredentialsResponse = typeof GetCredentialsResponse.Type;

export const GetEndpointAccessRequest = DeleteEndpointAccessRequest;

export type GetEndpointAccessRequest = typeof GetEndpointAccessRequest.Type;

export const GetExpressConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type GetExpressConfigurationRequest =
  typeof GetExpressConfigurationRequest.Type;

export const GetIdentityCenterAuthTokenResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      token: optionalKey(Schema_String),
      expirationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ format: "password" }),
  );

export type GetIdentityCenterAuthTokenResponse =
  typeof GetIdentityCenterAuthTokenResponse.Type;

export const DryRunException = ValidationException;

export type DryRunException = typeof DryRunException.Type;

export const GetRecoveryPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPointId: Schema_String,
  }),
);

export type GetRecoveryPointRequest = typeof GetRecoveryPointRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    snapshotName: optionalKey(Schema_String),
    ownerAccount: optionalKey(Schema_String),
    snapshotArn: optionalKey(Schema_String),
  }),
);

export type GetSnapshotRequest = typeof GetSnapshotRequest.Type;

export const GetTableRestoreStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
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

export type ListNamespacesRequest = typeof ListNamespacesRequest.Type;

export const ListSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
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
    namespaceName: optionalKey(Schema_String),
    namespaceArn: optionalKey(Schema_String),
    ownerAccount: optionalKey(Schema_String),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListSnapshotsRequest = typeof ListSnapshotsRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    policy: Schema_String,
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const RestoreTableFromRecoveryPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      namespaceName: Schema_String,
      workgroupName: Schema_String,
      recoveryPointId: Schema_String,
      sourceDatabaseName: Schema_String,
      sourceSchemaName: optionalKey(Schema_String),
      sourceTableName: Schema_String,
      targetDatabaseName: optionalKey(Schema_String),
      targetSchemaName: optionalKey(Schema_String),
      newTableName: Schema_String,
      activateCaseSensitiveIdentifier: optionalKey(Schema_Boolean),
    }),
  );

export type RestoreTableFromRecoveryPointRequest =
  typeof RestoreTableFromRecoveryPointRequest.Type;

export const RestoreTableFromSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      namespaceName: Schema_String,
      workgroupName: Schema_String,
      snapshotName: Schema_String,
      sourceDatabaseName: Schema_String,
      sourceSchemaName: optionalKey(Schema_String),
      sourceTableName: Schema_String,
      targetDatabaseName: optionalKey(Schema_String),
      targetSchemaName: optionalKey(Schema_String),
      newTableName: Schema_String,
      activateCaseSensitiveIdentifier: optionalKey(Schema_Boolean),
    }),
);

export type RestoreTableFromSnapshotRequest =
  typeof RestoreTableFromSnapshotRequest.Type;

export const UpdateEndpointAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpointName: Schema_String,
      vpcSecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    }),
);

export type UpdateEndpointAccessRequest =
  typeof UpdateEndpointAccessRequest.Type;

export const UpdateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    snapshotName: Schema_String,
    retentionPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type UpdateSnapshotRequest = typeof UpdateSnapshotRequest.Type;

export const UpdateSnapshotCopyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      snapshotCopyConfigurationId: Schema_String,
      snapshotRetentionPeriod: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
  );

export type UpdateSnapshotCopyConfigurationRequest =
  typeof UpdateSnapshotCopyConfigurationRequest.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const WorkgroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "WorkgroupName" }),
  ),
);

export type WorkgroupName = typeof WorkgroupName.Type;

export const CustomDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253),
    schemaPattern_2.annotate({ identifier: "CustomDomainName" }),
  ),
);

export type CustomDomainName = typeof CustomDomainName.Type;

export const CustomDomainCertificateArnString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3.annotate({
        identifier: "CustomDomainCertificateArnString",
      }),
    ),
  );

export type CustomDomainCertificateArnString =
  typeof CustomDomainCertificateArnString.Type;

export const OwnerAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(12),
    schemaPattern_4.annotate({ identifier: "OwnerAccount" }),
  ),
);

export type OwnerAccount = typeof OwnerAccount.Type;

export const NamespaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "NamespaceName" }),
  ),
);

export type NamespaceName = typeof NamespaceName.Type;

export const LogExport = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("useractivitylog"),
    Literal("userlog"),
    Literal("connectionlog"),
  ]).annotate({ identifier: "LogExport" }),
);

export type LogExport = typeof LogExport.Type;

export const RedshiftIdcApplicationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "RedshiftIdcApplicationArn" }),
  ),
);

export type RedshiftIdcApplicationArn = typeof RedshiftIdcApplicationArn.Type;

export const OfferingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "OfferingId" }),
  ),
);

export type OfferingId = typeof OfferingId.Type;

export const RoleTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "RoleTypeName" }),
  ),
);

export type RoleTypeName = typeof RoleTypeName.Type;

export const ScheduledActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(60),
    schemaPattern.annotate({ identifier: "ScheduledActionName" }),
  ),
);

export type ScheduledActionName = typeof ScheduledActionName.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        at: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "at" }),
      Struct({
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
  Union([
    Literal("serverless-compute"),
    Literal("cross-region-datasharing"),
  ]).annotate({ identifier: "UsageLimitUsageType" }),
);

export type UsageLimitUsageType = typeof UsageLimitUsageType.Type;

export const UsageLimitPeriod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("daily"), Literal("weekly"), Literal("monthly")]).annotate({
    identifier: "UsageLimitPeriod",
  }),
);

export type UsageLimitPeriod = typeof UsageLimitPeriod.Type;

export const UsageLimitBreachAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("log"),
    Literal("emit-metric"),
    Literal("deactivate"),
  ]).annotate({ identifier: "UsageLimitBreachAction" }),
);

export type UsageLimitBreachAction = typeof UsageLimitBreachAction.Type;

export const ConfigParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parameterKey: optionalKey(Schema_String),
    parameterValue: optionalKey(Schema_String),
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
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "TrackName" }),
  ),
);

export type TrackName = typeof TrackName.Type;

export const ReservationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ReservationId" }),
  ),
);

export type ReservationId = typeof ReservationId.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(Schema_String),
    policy: optionalKey(Schema_String),
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const TableRestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableRestoreRequestId: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
    requestTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    namespaceName: optionalKey(Schema_String),
    workgroupName: optionalKey(Schema_String),
    snapshotName: optionalKey(Schema_String),
    progressInMegaBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    totalDataInMegaBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    sourceDatabaseName: optionalKey(Schema_String),
    sourceSchemaName: optionalKey(Schema_String),
    sourceTableName: optionalKey(Schema_String),
    targetDatabaseName: optionalKey(Schema_String),
    targetSchemaName: optionalKey(Schema_String),
    newTableName: optionalKey(Schema_String),
    recoveryPointId: optionalKey(Schema_String),
  }).annotate({ identifier: "TableRestoreStatus" }),
);

export type TableRestoreStatus = typeof TableRestoreStatus.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(1024).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const SourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "SourceArn" })),
);

export type SourceArn = typeof SourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LakehouseRegistration = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Register"), Literal("Deregister")]).annotate({
    identifier: "LakehouseRegistration",
  }),
);

export type LakehouseRegistration = typeof LakehouseRegistration.Type;

export const CatalogNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "CatalogNameString" }),
  ),
);

export type CatalogNameString = typeof CatalogNameString.Type;

export const LakehouseIdcRegistration = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Associate"), Literal("Disassociate")]).annotate({
    identifier: "LakehouseIdcRegistration",
  }),
);

export type LakehouseIdcRegistration = typeof LakehouseIdcRegistration.Type;

export const LogDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("s3table"), Literal("cloudwatch")]).annotate({
    identifier: "LogDestinationType",
  }),
);

export type LogDestinationType = typeof LogDestinationType.Type;

export const S3TableAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enable"), Literal("Disable")]).annotate({
    identifier: "S3TableAction",
  }),
);

export type S3TableAction = typeof S3TableAction.Type;

export const S3TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "S3TableName" }),
  ),
);

export type S3TableName = typeof S3TableName.Type;

export const S3TableGranularity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("namespace"), Literal("account")]).annotate({
    identifier: "S3TableGranularity",
  }),
);

export type S3TableGranularity = typeof S3TableGranularity.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("CREATING"),
    Literal("DELETED"),
    Literal("CANCELLED"),
    Literal("FAILED"),
    Literal("COPYING"),
  ]).annotate({ identifier: "SnapshotStatus" }),
);

export type SnapshotStatus = typeof SnapshotStatus.Type;

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcSecurityGroupId: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
  }).annotate({ identifier: "VpcSecurityGroupMembership" }),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

export const NamespaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("MODIFYING"),
    Literal("DELETING"),
  ]).annotate({ identifier: "NamespaceStatus" }),
);

export type NamespaceStatus = typeof NamespaceStatus.Type;

export const ReservationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ReservationArn" }),
  ),
);

export type ReservationArn = typeof ReservationArn.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16).annotate({ identifier: "Status" }),
  ),
);

export type Status = typeof Status.Type;

export const IamPrincipalInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
  }).annotate({ identifier: "IamPrincipalInput" }),
);

export type IamPrincipalInput = typeof IamPrincipalInput.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DISABLED")]).annotate({
    identifier: "State",
  }),
);

export type State = typeof State.Type;

export const PerformanceTargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "PerformanceTargetStatus",
  }),
);

export type PerformanceTargetStatus = typeof PerformanceTargetStatus.Type;

export const WorkgroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("AVAILABLE"),
    Literal("MODIFYING"),
    Literal("DELETING"),
  ]).annotate({ identifier: "WorkgroupStatus" }),
);

export type WorkgroupStatus = typeof WorkgroupStatus.Type;

export const ExpressConfigurationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "ExpressConfigurationName" }),
  ),
);

export type ExpressConfigurationName = typeof ExpressConfigurationName.Type;

export const OfferingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL_UPFRONT"), Literal("NO_UPFRONT")]).annotate({
    identifier: "OfferingType",
  }),
);

export type OfferingType = typeof OfferingType.Type;

export const ManagedWorkgroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "ManagedWorkgroupName" }),
  ),
);

export type ManagedWorkgroupName = typeof ManagedWorkgroupName.Type;

export const ManagedWorkgroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("MODIFYING"),
    Literal("AVAILABLE"),
    Literal("NOT_AVAILABLE"),
  ]).annotate({ identifier: "ManagedWorkgroupStatus" }),
);

export type ManagedWorkgroupStatus = typeof ManagedWorkgroupStatus.Type;

export const ExpressS3TableGranularity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("workgroup"), Literal("account")]).annotate({
    identifier: "ExpressS3TableGranularity",
  }),
);

export type ExpressS3TableGranularity = typeof ExpressS3TableGranularity.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkInterfaceId: optionalKey(Schema_String),
    subnetId: optionalKey(Schema_String),
    privateIpAddress: optionalKey(Schema_String),
    availabilityZone: optionalKey(Schema_String),
    ipv6Address: optionalKey(Schema_String),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const IdentityFederationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DEFAULT"),
    Literal("FEDERATED"),
    Literal("FEDERATED_WITH_GROUPS"),
  ]).annotate({ identifier: "IdentityFederationMode" }),
);

export type IdentityFederationMode = typeof IdentityFederationMode.Type;

export const SystemRoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "SystemRoleName" }),
  ),
);

export type SystemRoleName = typeof SystemRoleName.Type;

export const S3TableLastIngestionTimeMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "S3TableLastIngestionTimeMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type S3TableLastIngestionTimeMap =
  typeof S3TableLastIngestionTimeMap.Type;

export const IamUniqueId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "IamUniqueId" }),
  ),
);

export type IamUniqueId = typeof IamUniqueId.Type;

export const SnapshotNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(235).annotate({ identifier: "SnapshotNamePrefix" }),
  ),
);

export type SnapshotNamePrefix = typeof SnapshotNamePrefix.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    resourceName: optionalKey(AmazonResourceName),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceName: optionalKey(AmazonResourceName),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DeleteWorkgroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupName: WorkgroupName,
  }),
);

export type DeleteWorkgroupRequest = typeof DeleteWorkgroupRequest.Type;

export const GetIdentityCenterAuthTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workgroupNames: Schema_Array(WorkgroupName).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    }),
  );

export type GetIdentityCenterAuthTokenRequest =
  typeof GetIdentityCenterAuthTokenRequest.Type;

export const GetWorkgroupRequest = DeleteWorkgroupRequest;

export type GetWorkgroupRequest = typeof GetWorkgroupRequest.Type;

export const DeleteCustomDomainAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workgroupName: WorkgroupName,
      customDomainName: CustomDomainName,
    }),
  );

export type DeleteCustomDomainAssociationRequest =
  typeof DeleteCustomDomainAssociationRequest.Type;

export const GetCredentialsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbName: optionalKey(Schema_String),
    durationSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    workgroupName: optionalKey(WorkgroupName),
    customDomainName: optionalKey(CustomDomainName),
  }),
);

export type GetCredentialsRequest = typeof GetCredentialsRequest.Type;

export const GetCustomDomainAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      customDomainName: CustomDomainName,
      workgroupName: WorkgroupName,
    }),
  );

export type GetCustomDomainAssociationRequest =
  typeof GetCustomDomainAssociationRequest.Type;

export const CreateCustomDomainAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workgroupName: WorkgroupName,
      customDomainName: CustomDomainName,
      customDomainCertificateArn: CustomDomainCertificateArnString,
    }),
  );

export type CreateCustomDomainAssociationRequest =
  typeof CreateCustomDomainAssociationRequest.Type;

export const CreateCustomDomainAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      customDomainName: optionalKey(CustomDomainName),
      workgroupName: optionalKey(WorkgroupName),
      customDomainCertificateArn: optionalKey(CustomDomainCertificateArnString),
      customDomainCertificateExpiryTime: optionalKey(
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
  Struct({
    customDomainCertificateArn: optionalKey(CustomDomainCertificateArnString),
    customDomainCertificateExpiryTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    customDomainName: optionalKey(CustomDomainName),
    workgroupName: optionalKey(WorkgroupName),
  }).annotate({ identifier: "Association" }),
);

export type Association = typeof Association.Type;

export const CreateEndpointAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpointName: Schema_String,
      subnetIds: Schema_Array(Schema_String),
      workgroupName: Schema_String,
      vpcSecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
      ownerAccount: optionalKey(OwnerAccount),
    }),
);

export type CreateEndpointAccessRequest =
  typeof CreateEndpointAccessRequest.Type;

export const ListEndpointAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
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
    workgroupName: optionalKey(Schema_String),
    vpcId: optionalKey(Schema_String),
    ownerAccount: optionalKey(OwnerAccount),
  }),
);

export type ListEndpointAccessRequest = typeof ListEndpointAccessRequest.Type;

export const ListWorkgroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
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
    ownerAccount: optionalKey(OwnerAccount),
  }),
);

export type ListWorkgroupsRequest = typeof ListWorkgroupsRequest.Type;

export const CreateSnapshotCopyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      namespaceName: NamespaceName,
      destinationRegion: Schema_String,
      snapshotRetentionPeriod: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      destinationKmsKeyId: optionalKey(Schema_String),
    }),
  );

export type CreateSnapshotCopyConfigurationRequest =
  typeof CreateSnapshotCopyConfigurationRequest.Type;

export const DeleteNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceName: NamespaceName,
    finalSnapshotName: optionalKey(Schema_String),
    finalSnapshotRetentionPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequest.Type;

export const GetNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceName: NamespaceName,
  }),
);

export type GetNamespaceRequest = typeof GetNamespaceRequest.Type;

export const ListRecoveryPointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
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
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    namespaceName: optionalKey(NamespaceName),
    namespaceArn: optionalKey(Schema_String),
  }),
);

export type ListRecoveryPointsRequest = typeof ListRecoveryPointsRequest.Type;

export const RestoreFromRecoveryPointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recoveryPointId: Schema_String,
      namespaceName: NamespaceName,
      workgroupName: WorkgroupName,
      maintainIntegration: optionalKey(Schema_Boolean),
    }),
);

export type RestoreFromRecoveryPointRequest =
  typeof RestoreFromRecoveryPointRequest.Type;

export const RestoreFromSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceName: NamespaceName,
    workgroupName: WorkgroupName,
    snapshotName: optionalKey(Schema_String),
    snapshotArn: optionalKey(Schema_String),
    ownerAccount: optionalKey(Schema_String),
    manageAdminPassword: optionalKey(Schema_Boolean),
    adminPasswordSecretKmsKeyId: optionalKey(Schema_String),
    maintainIntegration: optionalKey(Schema_Boolean),
  }),
);

export type RestoreFromSnapshotRequest = typeof RestoreFromSnapshotRequest.Type;

export const UpdateLakehouseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      namespaceName: optionalKey(NamespaceName),
      lakehouseIdcApplicationArn: optionalKey(Schema_String),
      lakehouseRegistrationStatus: optionalKey(Schema_String),
      catalogArn: optionalKey(Schema_String),
    }),
  );

export type UpdateLakehouseConfigurationResponse =
  typeof UpdateLakehouseConfigurationResponse.Type;

export const SnapshotCopyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    snapshotCopyConfigurationId: optionalKey(Schema_String),
    snapshotCopyConfigurationArn: optionalKey(Schema_String),
    namespaceName: optionalKey(NamespaceName),
    destinationRegion: optionalKey(Schema_String),
    snapshotRetentionPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    destinationKmsKeyId: optionalKey(Schema_String),
  }).annotate({ identifier: "SnapshotCopyConfiguration" }),
);

export type SnapshotCopyConfiguration = typeof SnapshotCopyConfiguration.Type;

export const RecoveryPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPointId: optionalKey(Schema_String),
    recoveryPointCreateTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    totalSizeInMegaBytes: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    namespaceName: optionalKey(NamespaceName),
    workgroupName: optionalKey(WorkgroupName),
    namespaceArn: optionalKey(Schema_String),
  }).annotate({ identifier: "RecoveryPoint" }),
);

export type RecoveryPoint = typeof RecoveryPoint.Type;

export const CreateReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacity: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
    offeringId: OfferingId,
    clientToken: optionalKey(Schema_String),
  }),
);

export type CreateReservationRequest = typeof CreateReservationRequest.Type;

export const GetReservationOfferingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      offeringId: OfferingId,
    }),
);

export type GetReservationOfferingRequest =
  typeof GetReservationOfferingRequest.Type;

export const ListRoleAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetArn: AmazonResourceName,
      roleType: optionalKey(RoleTypeName),
    }),
);

export type ListRoleAssociationsRequest =
  typeof ListRoleAssociationsRequest.Type;

export const DeleteScheduledActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scheduledActionName: ScheduledActionName,
    }),
);

export type DeleteScheduledActionRequest =
  typeof DeleteScheduledActionRequest.Type;

export const GetScheduledActionRequest = DeleteScheduledActionRequest;

export type GetScheduledActionRequest = typeof GetScheduledActionRequest.Type;

export const ScheduledActionAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceName: optionalKey(NamespaceName),
    scheduledActionName: optionalKey(ScheduledActionName),
  }).annotate({ identifier: "ScheduledActionAssociation" }),
);

export type ScheduledActionAssociation = typeof ScheduledActionAssociation.Type;

export const CreateUsageLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    usageType: UsageLimitUsageType,
    amount: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    period: optionalKey(UsageLimitPeriod),
    breachAction: optionalKey(UsageLimitBreachAction),
  }),
);

export type CreateUsageLimitRequest = typeof CreateUsageLimitRequest.Type;

export const UpdateUsageLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usageLimitId: Schema_String,
    amount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    breachAction: optionalKey(UsageLimitBreachAction),
  }),
);

export type UpdateUsageLimitRequest = typeof UpdateUsageLimitRequest.Type;

export const UsageLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usageLimitId: optionalKey(Schema_String),
    usageLimitArn: optionalKey(Schema_String),
    resourceArn: optionalKey(Schema_String),
    usageType: optionalKey(UsageLimitUsageType),
    amount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    period: optionalKey(UsageLimitPeriod),
    breachAction: optionalKey(UsageLimitBreachAction),
  }).annotate({ identifier: "UsageLimit" }),
);

export type UsageLimit = typeof UsageLimit.Type;

export const GetTrackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trackName: TrackName,
  }),
);

export type GetTrackRequest = typeof GetTrackRequest.Type;

export const UpdateTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trackName: optionalKey(TrackName),
    workgroupVersion: optionalKey(Schema_String),
  }).annotate({ identifier: "UpdateTarget" }),
);

export type UpdateTarget = typeof UpdateTarget.Type;

export const GetReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reservationId: ReservationId,
  }),
);

export type GetReservationRequest = typeof GetReservationRequest.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourcePolicy: optionalKey(ResourcePolicy),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const PutResourcePolicyResponse = GetResourcePolicyResponse;

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const GetTableRestoreStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableRestoreStatus: optionalKey(TableRestoreStatus),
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
    Struct({
      nextToken: optionalKey(PaginationToken),
      maxResults: optionalKey(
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
      customDomainName: optionalKey(CustomDomainName),
      customDomainCertificateArn: optionalKey(CustomDomainCertificateArnString),
    }),
  );

export type ListCustomDomainAssociationsRequest =
  typeof ListCustomDomainAssociationsRequest.Type;

export const ListReservationOfferingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(PaginationToken),
      maxResults: optionalKey(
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

export type ListReservationOfferingsRequest =
  typeof ListReservationOfferingsRequest.Type;

export const ListReservationsRequest = ListReservationOfferingsRequest;

export type ListReservationsRequest = typeof ListReservationsRequest.Type;

export const ListScheduledActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(PaginationToken),
      maxResults: optionalKey(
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
      namespaceName: optionalKey(NamespaceName),
    }),
);

export type ListScheduledActionsRequest =
  typeof ListScheduledActionsRequest.Type;

export const ListSnapshotCopyConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      namespaceName: optionalKey(NamespaceName),
      nextToken: optionalKey(PaginationToken),
      maxResults: optionalKey(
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

export type ListSnapshotCopyConfigurationsRequest =
  typeof ListSnapshotCopyConfigurationsRequest.Type;

export const ListTableRestoreStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(PaginationToken),
      maxResults: optionalKey(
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
      namespaceName: optionalKey(Schema_String),
      workgroupName: optionalKey(Schema_String),
    }),
);

export type ListTableRestoreStatusRequest =
  typeof ListTableRestoreStatusRequest.Type;

export const ListTableRestoreStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(PaginationToken),
      tableRestoreStatuses: optionalKey(Schema_Array(TableRestoreStatus)),
    }),
);

export type ListTableRestoreStatusResponse =
  typeof ListTableRestoreStatusResponse.Type;

export const ListTracksRequest = ListReservationOfferingsRequest;

export type ListTracksRequest = typeof ListTracksRequest.Type;

export const ListUsageLimitsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(Schema_String),
    usageType: optionalKey(UsageLimitUsageType),
    nextToken: optionalKey(PaginationToken),
    maxResults: optionalKey(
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

export type ListUsageLimitsRequest = typeof ListUsageLimitsRequest.Type;

export const ListManagedWorkgroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceArn: optionalKey(SourceArn),
      nextToken: optionalKey(PaginationToken),
      maxResults: optionalKey(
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

export type ListManagedWorkgroupsRequest =
  typeof ListManagedWorkgroupsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: AmazonResourceName,
    tagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateLakehouseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      namespaceName: NamespaceName,
      lakehouseRegistration: optionalKey(LakehouseRegistration),
      catalogName: optionalKey(CatalogNameString),
      lakehouseIdcRegistration: optionalKey(LakehouseIdcRegistration),
      lakehouseIdcApplicationArn: optionalKey(Schema_String),
      dryRun: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateLakehouseConfigurationRequest =
  typeof UpdateLakehouseConfigurationRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceName: optionalKey(Schema_String),
    namespaceArn: optionalKey(Schema_String),
    snapshotName: optionalKey(Schema_String),
    snapshotCreateTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    adminUsername: optionalKey(Schema_String),
    status: optionalKey(SnapshotStatus),
    kmsKeyId: optionalKey(Schema_String),
    ownerAccount: optionalKey(Schema_String),
    totalBackupSizeInMegaBytes: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    actualIncrementalBackupSizeInMegaBytes: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    backupProgressInMegaBytes: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentBackupRateInMegaBytesPerSecond: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedSecondsToCompletion: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    elapsedTimeInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    snapshotRetentionPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    snapshotRemainingDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    snapshotRetentionStartTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    snapshotArn: optionalKey(Schema_String),
    accountsWithRestoreAccess: optionalKey(Schema_Array(Schema_String)),
    accountsWithProvisionedRestoreAccess: optionalKey(
      Schema_Array(Schema_String),
    ),
    adminPasswordSecretArn: optionalKey(Schema_String),
    adminPasswordSecretKmsKeyId: optionalKey(Schema_String),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = typeof Snapshot.Type;

export const PrincipalInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        iam: IamPrincipalInput,
      }).annotate({ title: "iam" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrincipalInput" }),
);

export type PrincipalInput = typeof PrincipalInput.Type;

export const PerformanceTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(PerformanceTargetStatus),
    level: optionalKey(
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
  }).annotate({ identifier: "PerformanceTarget" }),
);

export type PerformanceTarget = typeof PerformanceTarget.Type;

export const ReservationOffering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    offeringId: optionalKey(OfferingId),
    duration: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    upfrontCharge: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    hourlyCharge: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    currencyCode: optionalKey(Schema_String),
    offeringType: optionalKey(OfferingType),
  }).annotate({ identifier: "ReservationOffering" }),
);

export type ReservationOffering = typeof ReservationOffering.Type;

export const ManagedWorkgroupListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    managedWorkgroupName: optionalKey(ManagedWorkgroupName),
    managedWorkgroupId: optionalKey(Schema_String),
    sourceArn: optionalKey(SourceArn),
    status: optionalKey(ManagedWorkgroupStatus),
    creationDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "ManagedWorkgroupListItem" }),
);

export type ManagedWorkgroupListItem = typeof ManagedWorkgroupListItem.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logExports: optionalKey(
      Schema_Array(LogExport).check(isMinLength(0), isMaxLength(16)),
    ),
    logDestinationType: optionalKey(LogDestinationType),
    s3TableAction: optionalKey(S3TableAction),
    s3TableNames: optionalKey(
      Schema_Array(S3TableName).check(isMinLength(0), isMaxLength(256)),
    ),
    s3TableKmsKeyId: optionalKey(Schema_String),
    s3TableGranularity: optionalKey(ExpressS3TableGranularity),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcEndpointId: optionalKey(Schema_String),
    vpcId: optionalKey(Schema_String),
    networkInterfaces: optionalKey(Schema_Array(NetworkInterface)),
  }).annotate({ identifier: "VpcEndpoint" }),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const IdentityFederationSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: optionalKey(IdentityFederationMode),
    inherited: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "IdentityFederationSetting" }),
);

export type IdentityFederationSetting = typeof IdentityFederationSetting.Type;

export const SystemRolesFederationSetting = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      roles: optionalKey(
        Schema_Array(SystemRoleName).check(isMinLength(0), isMaxLength(20)),
      ),
      inherited: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "SystemRolesFederationSetting" }),
);

export type SystemRolesFederationSetting =
  typeof SystemRolesFederationSetting.Type;

export const S3TablePublishStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Tables: optionalKey(
      Schema_Array(S3TableName).check(isMinLength(0), isMaxLength(256)),
    ),
    s3TableNamespace: optionalKey(Schema_String),
    s3TableGranularity: optionalKey(S3TableGranularity),
    enabledAll: optionalKey(Schema_Boolean),
    lastIngestionTimes: optionalKey(S3TableLastIngestionTimeMap),
  }).annotate({ identifier: "S3TablePublishStatus" }),
);

export type S3TablePublishStatus = typeof S3TablePublishStatus.Type;

export const ExpressS3TablePublishStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      s3Tables: optionalKey(
        Schema_Array(S3TableName).check(isMinLength(0), isMaxLength(256)),
      ),
      s3TableNamespace: optionalKey(Schema_String),
      s3TableGranularity: optionalKey(ExpressS3TableGranularity),
      enabledAll: optionalKey(Schema_Boolean),
      lastIngestionTimes: optionalKey(S3TableLastIngestionTimeMap),
    }).annotate({ identifier: "ExpressS3TablePublishStatus" }),
);

export type ExpressS3TablePublishStatus =
  typeof ExpressS3TablePublishStatus.Type;

export const IamPrincipalOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    resolvedUniqueId: optionalKey(IamUniqueId),
  }).annotate({ identifier: "IamPrincipalOutput" }),
);

export type IamPrincipalOutput = typeof IamPrincipalOutput.Type;

export const ListCustomDomainAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(PaginationToken),
      associations: optionalKey(Schema_Array(Association)),
    }),
  );

export type ListCustomDomainAssociationsResponse =
  typeof ListCustomDomainAssociationsResponse.Type;

export const CreateSnapshotCopyConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      nextToken: optionalKey(PaginationToken),
      snapshotCopyConfigurations: Schema_Array(SnapshotCopyConfiguration).check(
        isMinLength(1),
        isMaxLength(100),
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
  Struct({
    recoveryPoint: optionalKey(RecoveryPoint),
  }),
);

export type GetRecoveryPointResponse = typeof GetRecoveryPointResponse.Type;

export const ListRecoveryPointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPoints: optionalKey(Schema_Array(RecoveryPoint)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListRecoveryPointsResponse = typeof ListRecoveryPointsResponse.Type;

export const ListScheduledActionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(PaginationToken),
      scheduledActions: optionalKey(Schema_Array(ScheduledActionAssociation)),
    }),
);

export type ListScheduledActionsResponse =
  typeof ListScheduledActionsResponse.Type;

export const CreateUsageLimitResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usageLimit: optionalKey(UsageLimit),
  }),
);

export type CreateUsageLimitResponse = typeof CreateUsageLimitResponse.Type;

export const DeleteUsageLimitResponse = CreateUsageLimitResponse;

export type DeleteUsageLimitResponse = typeof DeleteUsageLimitResponse.Type;

export const GetUsageLimitResponse = CreateUsageLimitResponse;

export type GetUsageLimitResponse = typeof GetUsageLimitResponse.Type;

export const ListUsageLimitsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usageLimits: optionalKey(
      Schema_Array(UsageLimit).check(isMinLength(1), isMaxLength(100)),
    ),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListUsageLimitsResponse = typeof ListUsageLimitsResponse.Type;

export const UpdateUsageLimitResponse = CreateUsageLimitResponse;

export type UpdateUsageLimitResponse = typeof UpdateUsageLimitResponse.Type;

export const ServerlessTrack = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trackName: optionalKey(TrackName),
    workgroupVersion: optionalKey(Schema_String),
    updateTargets: optionalKey(Schema_Array(UpdateTarget)),
  }).annotate({ identifier: "ServerlessTrack" }),
);

export type ServerlessTrack = typeof ServerlessTrack.Type;

export const ConvertRecoveryPointToSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recoveryPointId: Schema_String,
      snapshotName: Schema_String,
      retentionPeriod: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
  );

export type ConvertRecoveryPointToSnapshotRequest =
  typeof ConvertRecoveryPointToSnapshotRequest.Type;

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceName: Schema_String,
    snapshotName: Schema_String,
    retentionPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateSnapshotRequest = typeof CreateSnapshotRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: AmazonResourceName,
    tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateSnapshotScheduleActionParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      namespaceName: NamespaceName,
      snapshotNamePrefix: SnapshotNamePrefix,
      retentionPeriod: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }).annotate({ identifier: "CreateSnapshotScheduleActionParameters" }),
  );

export type CreateSnapshotScheduleActionParameters =
  typeof CreateSnapshotScheduleActionParameters.Type;

export const ConvertRecoveryPointToSnapshotResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      snapshot: optionalKey(Snapshot),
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
  Struct({
    nextToken: optionalKey(Schema_String),
    snapshots: optionalKey(Schema_Array(Snapshot)),
  }),
);

export type ListSnapshotsResponse = typeof ListSnapshotsResponse.Type;

export const UpdateSnapshotResponse = ConvertRecoveryPointToSnapshotResponse;

export type UpdateSnapshotResponse = typeof UpdateSnapshotResponse.Type;

export const CreateRoleAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetArn: AmazonResourceName,
      roleType: RoleTypeName,
      principal: PrincipalInput,
    }),
);

export type CreateRoleAssociationRequest =
  typeof CreateRoleAssociationRequest.Type;

export const DeleteRoleAssociationRequest = CreateRoleAssociationRequest;

export type DeleteRoleAssociationRequest =
  typeof DeleteRoleAssociationRequest.Type;

export const CreateWorkgroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupName: WorkgroupName,
    namespaceName: NamespaceName,
    baseCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    enhancedVpcRouting: optionalKey(Schema_Boolean),
    configParameters: optionalKey(Schema_Array(ConfigParameter)),
    securityGroupIds: optionalKey(Schema_Array(Schema_String)),
    subnetIds: optionalKey(Schema_Array(Schema_String)),
    publiclyAccessible: optionalKey(Schema_Boolean),
    tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    pricePerformanceTarget: optionalKey(PerformanceTarget),
    ipAddressType: optionalKey(IpAddressType),
    trackName: optionalKey(TrackName),
    extraComputeForAutomaticOptimization: optionalKey(Schema_Boolean),
  }),
);

export type CreateWorkgroupRequest = typeof CreateWorkgroupRequest.Type;

export const UpdateWorkgroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupName: WorkgroupName,
    baseCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    enhancedVpcRouting: optionalKey(Schema_Boolean),
    configParameters: optionalKey(Schema_Array(ConfigParameter)),
    publiclyAccessible: optionalKey(Schema_Boolean),
    subnetIds: optionalKey(Schema_Array(Schema_String)),
    securityGroupIds: optionalKey(Schema_Array(Schema_String)),
    port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ipAddressType: optionalKey(IpAddressType),
    pricePerformanceTarget: optionalKey(PerformanceTarget),
    trackName: optionalKey(TrackName),
    extraComputeForAutomaticOptimization: optionalKey(Schema_Boolean),
  }),
);

export type UpdateWorkgroupRequest = typeof UpdateWorkgroupRequest.Type;

export const GetReservationOfferingResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reservationOffering: ReservationOffering,
    }),
);

export type GetReservationOfferingResponse =
  typeof GetReservationOfferingResponse.Type;

export const ListReservationOfferingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reservationOfferingsList: Schema_Array(ReservationOffering),
      nextToken: optionalKey(PaginationToken),
    }),
  );

export type ListReservationOfferingsResponse =
  typeof ListReservationOfferingsResponse.Type;

export const Reservation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reservationId: optionalKey(ReservationId),
    reservationArn: optionalKey(ReservationArn),
    startDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    endDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    capacity: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    offering: optionalKey(ReservationOffering),
    status: optionalKey(Status),
  }).annotate({ identifier: "Reservation" }),
);

export type Reservation = typeof Reservation.Type;

export const ListManagedWorkgroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(PaginationToken),
      managedWorkgroups: optionalKey(Schema_Array(ManagedWorkgroupListItem)),
    }),
);

export type ListManagedWorkgroupsResponse =
  typeof ListManagedWorkgroupsResponse.Type;

export const UpdateExpressConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configParameters: optionalKey(Schema_Array(ConfigParameter)),
      maxCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      loggingConfiguration: optionalKey(LoggingConfiguration),
    }),
  );

export type UpdateExpressConfigurationRequest =
  typeof UpdateExpressConfigurationRequest.Type;

export const EndpointAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpointName: optionalKey(Schema_String),
    endpointStatus: optionalKey(Schema_String),
    workgroupName: optionalKey(Schema_String),
    endpointCreateTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    address: optionalKey(Schema_String),
    subnetIds: optionalKey(Schema_Array(Schema_String)),
    vpcSecurityGroups: optionalKey(Schema_Array(VpcSecurityGroupMembership)),
    vpcEndpoint: optionalKey(VpcEndpoint),
    endpointArn: optionalKey(Schema_String),
  }).annotate({ identifier: "EndpointAccess" }),
);

export type EndpointAccess = typeof EndpointAccess.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    address: optionalKey(Schema_String),
    port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    vpcEndpoints: optionalKey(Schema_Array(VpcEndpoint)),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const IdentityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identityFederation: optionalKey(IdentityFederationSetting),
    systemRolesFederation: optionalKey(SystemRolesFederationSetting),
  }).annotate({ identifier: "IdentityConfiguration" }),
);

export type IdentityConfiguration = typeof IdentityConfiguration.Type;

export const LoggingConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logExports: optionalKey(
      Schema_Array(LogExport).check(isMinLength(0), isMaxLength(16)),
    ),
    s3TablePublishStatus: optionalKey(ExpressS3TablePublishStatus),
  }).annotate({ identifier: "LoggingConfigurationStatus" }),
);

export type LoggingConfigurationStatus = typeof LoggingConfigurationStatus.Type;

export const PrincipalOutput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        iam: IamPrincipalOutput,
      }).annotate({ title: "iam" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrincipalOutput" }),
);

export type PrincipalOutput = typeof PrincipalOutput.Type;

export const GetTrackResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    track: optionalKey(ServerlessTrack),
  }),
);

export type GetTrackResponse = typeof GetTrackResponse.Type;

export const ListTracksResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tracks: optionalKey(Schema_Array(ServerlessTrack)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListTracksResponse = typeof ListTracksResponse.Type;

export const TargetAction = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    reservation: optionalKey(Reservation),
  }),
);

export type CreateReservationResponse = typeof CreateReservationResponse.Type;

export const GetReservationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reservation: Reservation,
  }),
);

export type GetReservationResponse = typeof GetReservationResponse.Type;

export const ListReservationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reservationsList: Schema_Array(Reservation),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListReservationsResponse = typeof ListReservationsResponse.Type;

export const CreateEndpointAccessResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpoint: optionalKey(EndpointAccess),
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
  Struct({
    nextToken: optionalKey(Schema_String),
    endpoints: Schema_Array(EndpointAccess),
  }),
);

export type ListEndpointAccessResponse = typeof ListEndpointAccessResponse.Type;

export const UpdateEndpointAccessResponse = CreateEndpointAccessResponse;

export type UpdateEndpointAccessResponse =
  typeof UpdateEndpointAccessResponse.Type;

export const Workgroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupId: optionalKey(Schema_String),
    workgroupArn: optionalKey(Schema_String),
    workgroupName: optionalKey(WorkgroupName),
    namespaceName: optionalKey(Schema_String),
    baseCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    enhancedVpcRouting: optionalKey(Schema_Boolean),
    configParameters: optionalKey(Schema_Array(ConfigParameter)),
    securityGroupIds: optionalKey(Schema_Array(Schema_String)),
    subnetIds: optionalKey(Schema_Array(Schema_String)),
    status: optionalKey(WorkgroupStatus),
    endpoint: optionalKey(Endpoint),
    publiclyAccessible: optionalKey(Schema_Boolean),
    creationDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    customDomainName: optionalKey(CustomDomainName),
    customDomainCertificateArn: optionalKey(CustomDomainCertificateArnString),
    customDomainCertificateExpiryTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    workgroupVersion: optionalKey(Schema_String),
    patchVersion: optionalKey(Schema_String),
    maxCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    crossAccountVpcs: optionalKey(Schema_Array(Schema_String)),
    ipAddressType: optionalKey(IpAddressType),
    pricePerformanceTarget: optionalKey(PerformanceTarget),
    trackName: optionalKey(TrackName),
    pendingTrackName: optionalKey(TrackName),
    extraComputeForAutomaticOptimization: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Workgroup" }),
);

export type Workgroup = typeof Workgroup.Type;

export const CreateNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceName: NamespaceName,
    adminUsername: optionalKey(Schema_String.annotate({ format: "password" })),
    adminUserPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    dbName: optionalKey(Schema_String),
    kmsKeyId: optionalKey(Schema_String),
    defaultIamRoleArn: optionalKey(Schema_String),
    iamRoles: optionalKey(Schema_Array(Schema_String)),
    logExports: optionalKey(
      Schema_Array(LogExport).check(isMinLength(0), isMaxLength(16)),
    ),
    tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    manageAdminPassword: optionalKey(Schema_Boolean),
    adminPasswordSecretKmsKeyId: optionalKey(Schema_String),
    redshiftIdcApplicationArn: optionalKey(RedshiftIdcApplicationArn),
    identityConfiguration: optionalKey(IdentityConfiguration),
  }),
);

export type CreateNamespaceRequest = typeof CreateNamespaceRequest.Type;

export const UpdateNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceName: NamespaceName,
    adminUserPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    adminUsername: optionalKey(Schema_String.annotate({ format: "password" })),
    kmsKeyId: optionalKey(Schema_String),
    defaultIamRoleArn: optionalKey(Schema_String),
    iamRoles: optionalKey(Schema_Array(Schema_String)),
    logExports: optionalKey(
      Schema_Array(LogExport).check(isMinLength(0), isMaxLength(16)),
    ),
    manageAdminPassword: optionalKey(Schema_Boolean),
    adminPasswordSecretKmsKeyId: optionalKey(Schema_String),
    logDestinationType: optionalKey(LogDestinationType),
    s3TableAction: optionalKey(S3TableAction),
    s3TableNames: optionalKey(
      Schema_Array(S3TableName).check(isMinLength(0), isMaxLength(256)),
    ),
    s3TableKmsKeyId: optionalKey(Schema_String),
    s3TableGranularity: optionalKey(S3TableGranularity),
    identityConfiguration: optionalKey(IdentityConfiguration),
  }),
);

export type UpdateNamespaceRequest = typeof UpdateNamespaceRequest.Type;

export const Namespace = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceArn: optionalKey(Schema_String),
    namespaceId: optionalKey(Schema_String),
    namespaceName: optionalKey(NamespaceName),
    adminUsername: optionalKey(Schema_String.annotate({ format: "password" })),
    dbName: optionalKey(Schema_String),
    kmsKeyId: optionalKey(Schema_String),
    defaultIamRoleArn: optionalKey(Schema_String),
    iamRoles: optionalKey(Schema_Array(Schema_String)),
    logExports: optionalKey(
      Schema_Array(LogExport).check(isMinLength(0), isMaxLength(16)),
    ),
    status: optionalKey(NamespaceStatus),
    creationDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    adminPasswordSecretArn: optionalKey(Schema_String),
    adminPasswordSecretKmsKeyId: optionalKey(Schema_String),
    lakehouseRegistrationStatus: optionalKey(Schema_String),
    catalogArn: optionalKey(Schema_String),
    s3TablePublishStatus: optionalKey(S3TablePublishStatus),
    identityConfiguration: optionalKey(IdentityConfiguration),
  }).annotate({ identifier: "Namespace" }),
);

export type Namespace = typeof Namespace.Type;

export const ExpressConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupArn: optionalKey(Schema_String),
    workgroupName: optionalKey(ExpressConfigurationName),
    configParameters: optionalKey(Schema_Array(ConfigParameter)),
    maxCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    endpoint: optionalKey(Endpoint),
    dbName: optionalKey(Schema_String),
    loggingConfiguration: optionalKey(LoggingConfigurationStatus),
  }).annotate({ identifier: "ExpressConfiguration" }),
);

export type ExpressConfiguration = typeof ExpressConfiguration.Type;

export const CreateRoleAssociationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetArn: optionalKey(AmazonResourceName),
      roleType: optionalKey(RoleTypeName),
      principal: optionalKey(PrincipalOutput),
    }),
);

export type CreateRoleAssociationResponse =
  typeof CreateRoleAssociationResponse.Type;

export const DeleteRoleAssociationResponse = CreateRoleAssociationResponse;

export type DeleteRoleAssociationResponse =
  typeof DeleteRoleAssociationResponse.Type;

export const RoleAssociationEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roleType: RoleTypeName,
    principals: Schema_Array(PrincipalOutput),
  }).annotate({ identifier: "RoleAssociationEntry" }),
);

export type RoleAssociationEntry = typeof RoleAssociationEntry.Type;

export const CreateScheduledActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scheduledActionName: ScheduledActionName,
      targetAction: TargetAction,
      schedule: Schedule,
      roleArn: Schema_String,
      namespaceName: NamespaceName,
      enabled: optionalKey(Schema_Boolean),
      scheduledActionDescription: optionalKey(Schema_String),
      startTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateScheduledActionRequest =
  typeof CreateScheduledActionRequest.Type;

export const UpdateScheduledActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scheduledActionName: ScheduledActionName,
      targetAction: optionalKey(TargetAction),
      schedule: optionalKey(Schedule),
      roleArn: optionalKey(Schema_String),
      enabled: optionalKey(Schema_Boolean),
      scheduledActionDescription: optionalKey(Schema_String),
      startTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type UpdateScheduledActionRequest =
  typeof UpdateScheduledActionRequest.Type;

export const ScheduledActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scheduledActionName: optionalKey(ScheduledActionName),
    schedule: optionalKey(Schedule),
    scheduledActionDescription: optionalKey(Schema_String),
    nextInvocations: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    roleArn: optionalKey(Schema_String),
    state: optionalKey(State),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    targetAction: optionalKey(TargetAction),
    namespaceName: optionalKey(NamespaceName),
    scheduledActionUuid: optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduledActionResponse" }),
);

export type ScheduledActionResponse = typeof ScheduledActionResponse.Type;

export const CreateWorkgroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroup: optionalKey(Workgroup),
  }),
);

export type CreateWorkgroupResponse = typeof CreateWorkgroupResponse.Type;

export const DeleteWorkgroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroup: Workgroup,
  }),
);

export type DeleteWorkgroupResponse = typeof DeleteWorkgroupResponse.Type;

export const GetWorkgroupResponse = DeleteWorkgroupResponse;

export type GetWorkgroupResponse = typeof GetWorkgroupResponse.Type;

export const ListWorkgroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    workgroups: Schema_Array(Workgroup),
  }),
);

export type ListWorkgroupsResponse = typeof ListWorkgroupsResponse.Type;

export const UpdateWorkgroupResponse = DeleteWorkgroupResponse;

export type UpdateWorkgroupResponse = typeof UpdateWorkgroupResponse.Type;

export const CreateNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: optionalKey(Namespace),
  }),
);

export type CreateNamespaceResponse = typeof CreateNamespaceResponse.Type;

export const DeleteNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: Namespace,
  }),
);

export type DeleteNamespaceResponse = typeof DeleteNamespaceResponse.Type;

export const GetNamespaceResponse = DeleteNamespaceResponse;

export type GetNamespaceResponse = typeof GetNamespaceResponse.Type;

export const ListNamespacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    namespaces: Schema_Array(Namespace),
  }),
);

export type ListNamespacesResponse = typeof ListNamespacesResponse.Type;

export const RestoreFromRecoveryPointResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recoveryPointId: optionalKey(Schema_String),
      namespace: optionalKey(Namespace),
    }),
  );

export type RestoreFromRecoveryPointResponse =
  typeof RestoreFromRecoveryPointResponse.Type;

export const RestoreFromSnapshotResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      snapshotName: optionalKey(Schema_String),
      ownerAccount: optionalKey(Schema_String),
      namespace: optionalKey(Namespace),
    }),
);

export type RestoreFromSnapshotResponse =
  typeof RestoreFromSnapshotResponse.Type;

export const UpdateNamespaceResponse = DeleteNamespaceResponse;

export type UpdateNamespaceResponse = typeof UpdateNamespaceResponse.Type;

export const GetExpressConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      expressConfiguration: ExpressConfiguration,
    }),
);

export type GetExpressConfigurationResponse =
  typeof GetExpressConfigurationResponse.Type;

export const UpdateExpressConfigurationResponse =
  GetExpressConfigurationResponse;

export type UpdateExpressConfigurationResponse =
  typeof UpdateExpressConfigurationResponse.Type;

export const ListRoleAssociationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetArn: optionalKey(AmazonResourceName),
      roleAssociations: Schema_Array(RoleAssociationEntry),
    }),
);

export type ListRoleAssociationsResponse =
  typeof ListRoleAssociationsResponse.Type;

export const CreateScheduledActionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scheduledAction: optionalKey(ScheduledActionResponse),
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
