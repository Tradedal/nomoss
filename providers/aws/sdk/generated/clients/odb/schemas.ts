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
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-[a-z]?|aws-iso):odb:[a-z0-9-]+:\\d{12}:(?:cloud-vm-cluster|cloud-autonomous-vm-cluster|exadb-vm-cluster)\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\/.=-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{12}:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+\\/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z_](?!.*--)[a-zA-Z0-9_-]*$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:(?:\\d|[01]?\\d\\d|2[0-4]\\d|25[0-5])\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d|\\d)\\/(?:[1-2][0-9]|3[0-2]|[1-9])$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rtb-[a-z0-9]{8,17}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_~.-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+\\/[a-z0-9-_]{6,64}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:./-]+$", "u")),
);

export const AcceptMarketplaceRegistrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      marketplaceRegistrationToken: Schema_String,
    }),
  );

export type AcceptMarketplaceRegistrationInput =
  typeof AcceptMarketplaceRegistrationInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ThrottlingException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateAutonomousDatabaseWalletOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autonomousDatabaseWalletFile: Schema_String,
    }),
  );

export type CreateAutonomousDatabaseWalletOutput =
  typeof CreateAutonomousDatabaseWalletOutput.Type;

export const GetOciOnboardingStatusInput = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type GetOciOnboardingStatusInput =
  typeof GetOciOnboardingStatusInput.Type;

export const ListAutonomousDatabasesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    }),
);

export type ListAutonomousDatabasesInput =
  typeof ListAutonomousDatabasesInput.Type;

export const ListCloudExadataInfrastructuresInput =
  ListAutonomousDatabasesInput;

export type ListCloudExadataInfrastructuresInput =
  typeof ListCloudExadataInfrastructuresInput.Type;

export const ListDbSystemShapesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
    ),
    availabilityZone: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    availabilityZoneId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    shapeFamily: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
  }),
);

export type ListDbSystemShapesInput = typeof ListDbSystemShapesInput.Type;

export const ListFlexComponentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
    ),
    shape: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
  }),
);

export type ListFlexComponentsInput = typeof ListFlexComponentsInput.Type;

export const ListGiMinorVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    giVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
    ),
    shapeFamily: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    availabilityZone: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    availabilityZoneId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
  }),
);

export type ListGiMinorVersionsInput = typeof ListGiMinorVersionsInput.Type;

export const ListGiVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
    ),
    shape: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
  }),
);

export type ListGiVersionsInput = typeof ListGiVersionsInput.Type;

export const ListOdbNetworksInput = ListAutonomousDatabasesInput;

export type ListOdbNetworksInput = typeof ListOdbNetworksInput.Type;

export const ListSystemVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
    ),
    giVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
    ),
    shape: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type ListSystemVersionsInput = typeof ListSystemVersionsInput.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const SupportedAwsIntegration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("KmsTde").annotate({ identifier: "SupportedAwsIntegration" }),
);

export type SupportedAwsIntegration = typeof SupportedAwsIntegration.Type;

export const ResourceIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "ResourceIdOrArn" }),
  ),
);

export type ResourceIdOrArn = typeof ResourceIdOrArn.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("FAILED"),
    Schema_Literal("PROVISIONING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("MAINTENANCE_IN_PROGRESS"),
  ]).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const ResourceDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_6.annotate({ identifier: "ResourceDisplayName" }),
  ),
);

export type ResourceDisplayName = typeof ResourceDisplayName.Type;

export const DbWorkload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OLTP"),
    Schema_Literal("AJD"),
    Schema_Literal("APEX"),
    Schema_Literal("LH"),
  ]).annotate({ identifier: "DbWorkload" }),
);

export type DbWorkload = typeof DbWorkload.Type;

export const LicenseModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BRING_YOUR_OWN_LICENSE"),
    Schema_Literal("LICENSE_INCLUDED"),
  ]).annotate({ identifier: "LicenseModel" }),
);

export type LicenseModel = typeof LicenseModel.Type;

export const DatabaseEdition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STANDARD_EDITION"),
    Schema_Literal("ENTERPRISE_EDITION"),
  ]).annotate({ identifier: "DatabaseEdition" }),
);

export type DatabaseEdition = typeof DatabaseEdition.Type;

export const StandbyAllowlistedIpsSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PRIMARY"),
      Schema_Literal("SEPARATE"),
      Schema_Literal("NOT_APPLICABLE"),
    ]).annotate({ identifier: "StandbyAllowlistedIpsSource" }),
);

export type StandbyAllowlistedIpsSource =
  typeof StandbyAllowlistedIpsSource.Type;

export const AutonomousMaintenanceScheduleType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("EARLY"), Schema_Literal("REGULAR")]).annotate(
      { identifier: "AutonomousMaintenanceScheduleType" },
    ),
  );

export type AutonomousMaintenanceScheduleType =
  typeof AutonomousMaintenanceScheduleType.Type;

export const CustomerContact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    email: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(320),
      ),
    ),
  }).annotate({ identifier: "CustomerContact" }),
);

export type CustomerContact = typeof CustomerContact.Type;

export const ResourcePoolSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isDisabled: Schema_optionalKey(Schema_Boolean),
    poolSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    poolStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableStorageCapacityInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    totalComputeCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableComputeCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ResourcePoolSummary" }),
);

export type ResourcePoolSummary = typeof ResourcePoolSummary.Type;

export const TransportableTablespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ttsBundleUrl: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TransportableTablespace" }),
);

export type TransportableTablespace = typeof TransportableTablespace.Type;

export const DatabaseTool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isEnabled: Schema_optionalKey(Schema_Boolean),
    name: Schema_optionalKey(Schema_String),
    computeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    maxIdleTimeInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DatabaseTool" }),
);

export type DatabaseTool = typeof DatabaseTool.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("DATABASE"),
    Schema_Literal("BACKUP_FROM_ID"),
    Schema_Literal("BACKUP_FROM_TIMESTAMP"),
    Schema_Literal("CROSS_REGION_DATAGUARD"),
    Schema_Literal("CROSS_REGION_DISASTER_RECOVERY"),
    Schema_Literal("CLONE_TO_REFRESHABLE"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const EncryptionKeyProviderInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ORACLE_MANAGED"),
    Schema_Literal("AWS_KMS"),
  ]).annotate({ identifier: "EncryptionKeyProviderInput" }),
);

export type EncryptionKeyProviderInput = typeof EncryptionKeyProviderInput.Type;

export const AdminPasswordSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOMER_MANAGED_AWS_SECRET"),
    Schema_Literal("API_REQUEST_PARAMETER"),
  ]).annotate({ identifier: "AdminPasswordSource" }),
);

export type AdminPasswordSource = typeof AdminPasswordSource.Type;

export const AutonomousDatabaseResourceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("AVAILABLE"),
      Schema_Literal("FAILED"),
      Schema_Literal("PROVISIONING"),
      Schema_Literal("TERMINATED"),
      Schema_Literal("TERMINATING"),
      Schema_Literal("UPDATING"),
      Schema_Literal("MAINTENANCE_IN_PROGRESS"),
      Schema_Literal("STOPPING"),
      Schema_Literal("STOPPED"),
      Schema_Literal("STARTING"),
      Schema_Literal("UNAVAILABLE"),
      Schema_Literal("RESTORE_IN_PROGRESS"),
      Schema_Literal("RESTORE_FAILED"),
      Schema_Literal("BACKUP_IN_PROGRESS"),
      Schema_Literal("SCALE_IN_PROGRESS"),
      Schema_Literal("AVAILABLE_NEEDS_ATTENTION"),
      Schema_Literal("RESTARTING"),
      Schema_Literal("RECREATING"),
      Schema_Literal("ROLE_CHANGE_IN_PROGRESS"),
      Schema_Literal("UPGRADING"),
      Schema_Literal("INACCESSIBLE"),
      Schema_Literal("STANDBY"),
    ]).annotate({ identifier: "AutonomousDatabaseResourceStatus" }),
  );

export type AutonomousDatabaseResourceStatus =
  typeof AutonomousDatabaseResourceStatus.Type;

export const WalletType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGIONAL"),
    Schema_Literal("INSTANCE"),
  ]).annotate({ identifier: "WalletType" }),
);

export type WalletType = typeof WalletType.Type;

export const WalletPasswordSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOMER_MANAGED_AWS_SECRET"),
    Schema_Literal("API_REQUEST_PARAMETER"),
  ]).annotate({ identifier: "WalletPasswordSource" }),
);

export type WalletPasswordSource = typeof WalletPasswordSource.Type;

export const VmStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("LOCAL"), Schema_Literal("EXASCALE")]).annotate({
    identifier: "VmStorageType",
  }),
);

export type VmStorageType = typeof VmStorageType.Type;

export const FileSystemConfigurationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      mountPoint: Schema_optionalKey(Schema_String),
      fileSystemSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "FileSystemConfigurationDetails" }),
);

export type FileSystemConfigurationDetails =
  typeof FileSystemConfigurationDetails.Type;

export const Hostname = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(12),
    schemaPattern_7.annotate({ identifier: "Hostname" }),
  ),
);

export type Hostname = typeof Hostname.Type;

export const ClusterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(11),
    schemaPattern_8.annotate({ identifier: "ClusterName" }),
  ),
);

export type ClusterName = typeof ClusterName.Type;

export const DataCollectionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isDiagnosticsEventsEnabled: Schema_optionalKey(Schema_Boolean),
    isHealthMonitoringEnabled: Schema_optionalKey(Schema_Boolean),
    isIncidentLogsEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DataCollectionOptions" }),
);

export type DataCollectionOptions = typeof DataCollectionOptions.Type;

export const ShapeAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SMART_STORAGE"),
    Schema_Literal("BLOCK_STORAGE"),
  ]).annotate({ identifier: "ShapeAttribute" }),
);

export type ShapeAttribute = typeof ShapeAttribute.Type;

export const Access = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "Access" }),
);

export type Access = typeof Access.Type;

export const PolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(20480).annotate({ identifier: "PolicyDocument" }),
  ),
);

export type PolicyDocument = typeof PolicyDocument.Type;

export const PeeredCidr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(18),
    schemaPattern_9.annotate({ identifier: "PeeredCidr" }),
  ),
);

export type PeeredCidr = typeof PeeredCidr.Type;

export const PeerNetworkRouteTableId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "PeerNetworkRouteTableId" }),
  ),
);

export type PeerNetworkRouteTableId = typeof PeerNetworkRouteTableId.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(64),
    schemaPattern_11.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const OciOnboardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_STARTED"),
    Schema_Literal("PENDING_LINK_GENERATION"),
    Schema_Literal("PENDING_CUSTOMER_ACTION"),
    Schema_Literal("PENDING_INITIALIZATION"),
    Schema_Literal("ACTIVATING"),
    Schema_Literal("ACTIVE_IN_HOME_REGION"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("ACTIVE_LIMITED"),
    Schema_Literal("FAILED"),
    Schema_Literal("PUBLIC_OFFER_UNSUPPORTED"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("CANCELED"),
  ]).annotate({ identifier: "OciOnboardingStatus" }),
);

export type OciOnboardingStatus = typeof OciOnboardingStatus.Type;

export const SubscriptionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SubscriptionError" }),
);

export type SubscriptionError = typeof SubscriptionError.Type;

export const AutonomousDatabaseBackupStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACTIVE"),
      Schema_Literal("CREATING"),
      Schema_Literal("UPDATING"),
      Schema_Literal("DELETING"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "AutonomousDatabaseBackupStatus" }),
);

export type AutonomousDatabaseBackupStatus =
  typeof AutonomousDatabaseBackupStatus.Type;

export const AutonomousDatabaseBackupType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INCREMENTAL"),
      Schema_Literal("FULL"),
      Schema_Literal("LONGTERM"),
      Schema_Literal("VIRTUAL_FULL"),
      Schema_Literal("CUMULATIVE_INCREMENTAL"),
      Schema_Literal("ROLL_FORWARD_IMAGE_COPY"),
    ]).annotate({ identifier: "AutonomousDatabaseBackupType" }),
);

export type AutonomousDatabaseBackupType =
  typeof AutonomousDatabaseBackupType.Type;

export const CharacterSetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DATABASE"),
    Schema_Literal("NATIONAL"),
  ]).annotate({ identifier: "characterSetType" }),
);

export type CharacterSetType = typeof CharacterSetType.Type;

export const AutonomousDatabaseCharacterSetSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      characterSet: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabaseCharacterSetSummary" }),
  );

export type AutonomousDatabaseCharacterSetSummary =
  typeof AutonomousDatabaseCharacterSetSummary.Type;

export const ExascaleDbStorageVaultType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EXASCALE_INFRASTRUCTURE"),
    Schema_Literal("DEDICATED_INFRASTRUCTURE"),
  ]).annotate({ identifier: "ExascaleDbStorageVaultType" }),
);

export type ExascaleDbStorageVaultType = typeof ExascaleDbStorageVaultType.Type;

export const GiMinorVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String,
    gridImageId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "GiMinorVersionSummary" }),
);

export type GiMinorVersionSummary = typeof GiMinorVersionSummary.Type;

export const GiVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "GiVersionSummary" }),
);

export type GiVersionSummary = typeof GiVersionSummary.Type;

export const SystemVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    giVersion: Schema_optionalKey(Schema_String),
    shape: Schema_optionalKey(Schema_String),
    systemVersions: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
  }).annotate({ identifier: "SystemVersionSummary" }),
);

export type SystemVersionSummary = typeof SystemVersionSummary.Type;

export const DbNodeResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("FAILED"),
    Schema_Literal("PROVISIONING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
    Schema_Literal("STARTING"),
  ]).annotate({ identifier: "DbNodeResourceStatus" }),
);

export type DbNodeResourceStatus = typeof DbNodeResourceStatus.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const OpenMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("READ_ONLY"),
    Schema_Literal("READ_WRITE"),
  ]).annotate({ identifier: "OpenMode" }),
);

export type OpenMode = typeof OpenMode.Type;

export const PermissionLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RESTRICTED"),
    Schema_Literal("UNRESTRICTED"),
  ]).annotate({ identifier: "PermissionLevel" }),
);

export type PermissionLevel = typeof PermissionLevel.Type;

export const RefreshableMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTOMATIC"),
    Schema_Literal("MANUAL"),
  ]).annotate({ identifier: "RefreshableMode" }),
);

export type RefreshableMode = typeof RefreshableMode.Type;

export const UpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ROLLING_APPLY"),
    Schema_Literal("NON_ROLLING_APPLY"),
    Schema_Literal("PRECHECK"),
    Schema_Literal("ROLLBACK"),
  ]).annotate({ identifier: "UpdateAction" }),
);

export type UpdateAction = typeof UpdateAction.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const PatchingModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ROLLING"),
    Schema_Literal("NONROLLING"),
  ]).annotate({ identifier: "PatchingModeType" }),
);

export type PatchingModeType = typeof PatchingModeType.Type;

export const PreferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NO_PREFERENCE"),
    Schema_Literal("CUSTOM_PREFERENCE"),
  ]).annotate({ identifier: "PreferenceType" }),
);

export type PreferenceType = typeof PreferenceType.Type;

export const DatabaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("REGULAR"), Schema_Literal("CLONE")]).annotate({
    identifier: "DatabaseType",
  }),
);

export type DatabaseType = typeof DatabaseType.Type;

export const NetServicesArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEDICATED"),
    Schema_Literal("SHARED"),
  ]).annotate({ identifier: "NetServicesArchitecture" }),
);

export type NetServicesArchitecture = typeof NetServicesArchitecture.Type;

export const AutonomousDatabaseApex = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apexVersion: Schema_optionalKey(Schema_String),
    ordsVersion: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AutonomousDatabaseApex" }),
);

export type AutonomousDatabaseApex = typeof AutonomousDatabaseApex.Type;

export const DataSafeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGISTERING"),
    Schema_Literal("REGISTERED"),
    Schema_Literal("DEREGISTERING"),
    Schema_Literal("NOT_REGISTERED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "DataSafeStatus" }),
);

export type DataSafeStatus = typeof DataSafeStatus.Type;

export const DatabaseManagementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLING"),
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLING"),
    Schema_Literal("NOT_ENABLED"),
    Schema_Literal("FAILED_ENABLING"),
    Schema_Literal("FAILED_DISABLING"),
  ]).annotate({ identifier: "DatabaseManagementStatus" }),
);

export type DatabaseManagementStatus = typeof DatabaseManagementStatus.Type;

export const OperationsInsightsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLING"),
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLING"),
    Schema_Literal("NOT_ENABLED"),
    Schema_Literal("FAILED_ENABLING"),
    Schema_Literal("FAILED_DISABLING"),
  ]).annotate({ identifier: "OperationsInsightsStatus" }),
);

export type OperationsInsightsStatus = typeof OperationsInsightsStatus.Type;

export const AutonomousDatabaseConnectionUrls =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apexUrl: Schema_optionalKey(Schema_String),
      databaseTransformsUrl: Schema_optionalKey(Schema_String),
      graphStudioUrl: Schema_optionalKey(Schema_String),
      machineLearningNotebookUrl: Schema_optionalKey(Schema_String),
      machineLearningUserManagementUrl: Schema_optionalKey(Schema_String),
      mongoDbUrl: Schema_optionalKey(Schema_String),
      ordsUrl: Schema_optionalKey(Schema_String),
      spatialStudioUrl: Schema_optionalKey(Schema_String),
      sqlDevWebUrl: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabaseConnectionUrls" }),
  );

export type AutonomousDatabaseConnectionUrls =
  typeof AutonomousDatabaseConnectionUrls.Type;

export const ComputeModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ECPU"), Schema_Literal("OCPU")]).annotate({
    identifier: "ComputeModel",
  }),
);

export type ComputeModel = typeof ComputeModel.Type;

export const DisasterRecoveryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ADG"),
    Schema_Literal("BACKUP_BASED"),
  ]).annotate({ identifier: "DisasterRecoveryType" }),
);

export type DisasterRecoveryType = typeof DisasterRecoveryType.Type;

export const DataGuardRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PRIMARY"),
    Schema_Literal("STANDBY"),
    Schema_Literal("DISABLED_STANDBY"),
    Schema_Literal("BACKUP_COPY"),
    Schema_Literal("SNAPSHOT_STANDBY"),
  ]).annotate({ identifier: "DataGuardRole" }),
);

export type DataGuardRole = typeof DataGuardRole.Type;

export const RefreshableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REFRESHING"),
    Schema_Literal("NOT_REFRESHING"),
  ]).annotate({ identifier: "RefreshableStatus" }),
);

export type RefreshableStatus = typeof RefreshableStatus.Type;

export const AutonomousDatabaseWalletStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACTIVE"),
      Schema_Literal("UPDATING"),
    ]).annotate({ identifier: "AutonomousDatabaseWalletStatus" }),
);

export type AutonomousDatabaseWalletStatus =
  typeof AutonomousDatabaseWalletStatus.Type;

export const ExascaleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    totalVmStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableVmStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ExascaleConfiguration" }),
);

export type ExascaleConfiguration = typeof ExascaleConfiguration.Type;

export const StorageManagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ASM"), Schema_Literal("EXASCALE")]).annotate({
    identifier: "StorageManagementType",
  }),
);

export type StorageManagementType = typeof StorageManagementType.Type;

export const DiskRedundancy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("HIGH"), Schema_Literal("NORMAL")]).annotate({
    identifier: "DiskRedundancy",
  }),
);

export type DiskRedundancy = typeof DiskRedundancy.Type;

export const DbNodeMaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("VMDB_REBOOT_MIGRATION").annotate({
    identifier: "DbNodeMaintenanceType",
  }),
);

export type DbNodeMaintenanceType = typeof DbNodeMaintenanceType.Type;

export const GridImageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RELEASE_UPDATE"),
    Schema_Literal("CUSTOM_IMAGE"),
  ]).annotate({ identifier: "GridImageType" }),
);

export type GridImageType = typeof GridImageType.Type;

export const ExadbVmClusterStorageDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      totalSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "ExadbVmClusterStorageDetails" }),
);

export type ExadbVmClusterStorageDetails =
  typeof ExadbVmClusterStorageDetails.Type;

export const ExascaleDbStorageDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availableSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    totalSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ExascaleDbStorageDetails" }),
);

export type ExascaleDbStorageDetails = typeof ExascaleDbStorageDetails.Type;

export const OciAwsIntegration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("KmsTde"),
    Schema_Literal("SecretsManager"),
  ]).annotate({ identifier: "OciAwsIntegration" }),
);

export type OciAwsIntegration = typeof OciAwsIntegration.Type;

export const OciIamRoleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("PROVISION_FAILED"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATE_FAILED"),
  ]).annotate({ identifier: "OciIamRoleStatus" }),
);

export type OciIamRoleStatus = typeof OciIamRoleStatus.Type;

export const OciDnsForwardingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    ociDnsListenerIp: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "OciDnsForwardingConfig" }),
);

export type OciDnsForwardingConfig = typeof OciDnsForwardingConfig.Type;

export const ShapeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AMD"),
    Schema_Literal("INTEL"),
    Schema_Literal("INTEL_FLEX_X9"),
    Schema_Literal("AMPERE_FLEX_A1"),
  ]).annotate({ identifier: "ShapeType" }),
);

export type ShapeType = typeof ShapeType.Type;

export const HardwareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("COMPUTE"), Schema_Literal("CELL")]).annotate({
    identifier: "HardwareType",
  }),
);

export type HardwareType = typeof HardwareType.Type;

export const RepeatCadence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONE_TIME"),
    Schema_Literal("WEEKLY"),
    Schema_Literal("MONTHLY"),
    Schema_Literal("YEARLY"),
  ]).annotate({ identifier: "RepeatCadence" }),
);

export type RepeatCadence = typeof RepeatCadence.Type;

export const DayOfWeekName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MONDAY"),
    Schema_Literal("TUESDAY"),
    Schema_Literal("WEDNESDAY"),
    Schema_Literal("THURSDAY"),
    Schema_Literal("FRIDAY"),
    Schema_Literal("SATURDAY"),
    Schema_Literal("SUNDAY"),
  ]).annotate({ identifier: "DayOfWeekName" }),
);

export type DayOfWeekName = typeof DayOfWeekName.Type;

export const CloneType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL"),
    Schema_Literal("METADATA"),
    Schema_Literal("PARTIAL"),
  ]).annotate({ identifier: "CloneType" }),
);

export type CloneType = typeof CloneType.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const ExternalIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("database_ocid"),
    Schema_Literal("compartment_ocid"),
    Schema_Literal("tenant_ocid"),
  ]).annotate({ identifier: "ExternalIdType" }),
);

export type ExternalIdType = typeof ExternalIdType.Type;

export const KmsKeyIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_13.annotate({ identifier: "KmsKeyIdOrArn" }),
  ),
);

export type KmsKeyIdOrArn = typeof KmsKeyIdOrArn.Type;

export const SecretIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "SecretIdOrArn" }),
  ),
);

export type SecretIdOrArn = typeof SecretIdOrArn.Type;

export const MonthName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("JANUARY"),
    Schema_Literal("FEBRUARY"),
    Schema_Literal("MARCH"),
    Schema_Literal("APRIL"),
    Schema_Literal("MAY"),
    Schema_Literal("JUNE"),
    Schema_Literal("JULY"),
    Schema_Literal("AUGUST"),
    Schema_Literal("SEPTEMBER"),
    Schema_Literal("OCTOBER"),
    Schema_Literal("NOVEMBER"),
    Schema_Literal("DECEMBER"),
  ]).annotate({ identifier: "MonthName" }),
);

export type MonthName = typeof MonthName.Type;

export const DatabaseConnectionStringMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "DatabaseConnectionStringMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DatabaseConnectionStringMap =
  typeof DatabaseConnectionStringMap.Type;

export const DatabaseConnectionStringProfile = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      consumerGroup: Schema_optionalKey(Schema_String),
      displayName: Schema_optionalKey(Schema_String),
      hostFormat: Schema_optionalKey(Schema_String),
      isRegional: Schema_optionalKey(Schema_Boolean),
      protocol: Schema_optionalKey(Schema_String),
      sessionMode: Schema_optionalKey(Schema_String),
      syntaxFormat: Schema_optionalKey(Schema_String),
      tlsAuthentication: Schema_optionalKey(Schema_String),
      value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DatabaseConnectionStringProfile" }),
);

export type DatabaseConnectionStringProfile =
  typeof DatabaseConnectionStringProfile.Type;

export const EncryptionKeyProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ORACLE_MANAGED"),
    Schema_Literal("AWS_KMS"),
    Schema_Literal("OKV"),
    Schema_Literal("OCI"),
  ]).annotate({ identifier: "EncryptionKeyProvider" }),
);

export type EncryptionKeyProvider = typeof EncryptionKeyProvider.Type;

export const IamRoleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASSOCIATING"),
    Schema_Literal("DISASSOCIATING"),
    Schema_Literal("FAILED"),
    Schema_Literal("CONNECTED"),
    Schema_Literal("DISCONNECTED"),
    Schema_Literal("PARTIALLY_CONNECTED"),
    Schema_Literal("UNKNOWN"),
  ]).annotate({ identifier: "IamRoleStatus" }),
);

export type IamRoleStatus = typeof IamRoleStatus.Type;

export const DbIormConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbName: Schema_optionalKey(Schema_String),
    flashCacheLimit: Schema_optionalKey(Schema_String),
    share: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DbIormConfig" }),
);

export type DbIormConfig = typeof DbIormConfig.Type;

export const IormLifecycleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BOOTSTRAPPING"),
    Schema_Literal("DISABLED"),
    Schema_Literal("ENABLED"),
    Schema_Literal("FAILED"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "IormLifecycleState" }),
);

export type IormLifecycleState = typeof IormLifecycleState.Type;

export const Objective = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTO"),
    Schema_Literal("BALANCED"),
    Schema_Literal("BASIC"),
    Schema_Literal("HIGH_THROUGHPUT"),
    Schema_Literal("LOW_LATENCY"),
  ]).annotate({ identifier: "Objective" }),
);

export type Objective = typeof Objective.Type;

export const DbServerPatchingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPLETE"),
    Schema_Literal("FAILED"),
    Schema_Literal("MAINTENANCE_IN_PROGRESS"),
    Schema_Literal("SCHEDULED"),
  ]).annotate({ identifier: "DbServerPatchingStatus" }),
);

export type DbServerPatchingStatus = typeof DbServerPatchingStatus.Type;

export const OciEncryptionKeyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      kmsKeyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      vaultId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }).annotate({ identifier: "OciEncryptionKeyConfiguration" }),
);

export type OciEncryptionKeyConfiguration =
  typeof OciEncryptionKeyConfiguration.Type;

export const OkvEncryptionKeyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      certificateDirectoryName: Schema_String,
      certificateId: Schema_optionalKey(Schema_String),
      directoryName: Schema_String,
      okvKmsKey: Schema_String,
      okvUri: Schema_String,
    }).annotate({ identifier: "OkvEncryptionKeyConfiguration" }),
);

export type OkvEncryptionKeyConfiguration =
  typeof OkvEncryptionKeyConfiguration.Type;

export const VpcEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SERVICENETWORK").annotate({ identifier: "VpcEndpointType" }),
);

export type VpcEndpointType = typeof VpcEndpointType.Type;

export const ManagedResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("ENABLING"),
    Schema_Literal("DISABLED"),
    Schema_Literal("DISABLING"),
  ]).annotate({ identifier: "ManagedResourceStatus" }),
);

export type ManagedResourceStatus = typeof ManagedResourceStatus.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AssociateIamRoleToResourceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      iamRoleArn: RoleArn,
      awsIntegration: SupportedAwsIntegration,
      resourceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type AssociateIamRoleToResourceInput =
  typeof AssociateIamRoleToResourceInput.Type;

export const DisassociateIamRoleFromResourceInput =
  AssociateIamRoleToResourceInput;

export type DisassociateIamRoleFromResourceInput =
  typeof DisassociateIamRoleFromResourceInput.Type;

export const AssociateVirtualMachinesToExadbVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      exadbVmClusterId: ResourceIdOrArn,
      desiredNodeCount: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type AssociateVirtualMachinesToExadbVmClusterInput =
  typeof AssociateVirtualMachinesToExadbVmClusterInput.Type;

export const DeleteAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseId: ResourceIdOrArn,
    }),
);

export type DeleteAutonomousDatabaseInput =
  typeof DeleteAutonomousDatabaseInput.Type;

export const DeleteCloudExadataInfrastructureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
    }),
  );

export type DeleteCloudExadataInfrastructureInput =
  typeof DeleteCloudExadataInfrastructureInput.Type;

export const DeleteExadbVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exadbVmClusterId: ResourceIdOrArn,
  }),
);

export type DeleteExadbVmClusterInput = typeof DeleteExadbVmClusterInput.Type;

export const DeleteExascaleDbStorageVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      exascaleDbStorageVaultId: ResourceIdOrArn,
    }),
  );

export type DeleteExascaleDbStorageVaultInput =
  typeof DeleteExascaleDbStorageVaultInput.Type;

export const DeleteOdbNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    odbNetworkId: ResourceIdOrArn,
    deleteAssociatedResources: Schema_Boolean,
  }),
);

export type DeleteOdbNetworkInput = typeof DeleteOdbNetworkInput.Type;

export const DeleteOdbPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      odbPeeringConnectionId: ResourceIdOrArn,
    }),
);

export type DeleteOdbPeeringConnectionInput =
  typeof DeleteOdbPeeringConnectionInput.Type;

export const GetAutonomousDatabaseInput = DeleteAutonomousDatabaseInput;

export type GetAutonomousDatabaseInput = typeof GetAutonomousDatabaseInput.Type;

export const GetAutonomousDatabaseWalletDetailsInput =
  DeleteAutonomousDatabaseInput;

export type GetAutonomousDatabaseWalletDetailsInput =
  typeof GetAutonomousDatabaseWalletDetailsInput.Type;

export const GetCloudExadataInfrastructureInput =
  DeleteCloudExadataInfrastructureInput;

export type GetCloudExadataInfrastructureInput =
  typeof GetCloudExadataInfrastructureInput.Type;

export const GetCloudExadataInfrastructureUnallocatedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      dbServers: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      ),
    }),
  );

export type GetCloudExadataInfrastructureUnallocatedResourcesInput =
  typeof GetCloudExadataInfrastructureUnallocatedResourcesInput.Type;

export const GetExadbVmClusterInput = DeleteExadbVmClusterInput;

export type GetExadbVmClusterInput = typeof GetExadbVmClusterInput.Type;

export const GetExascaleDbStorageVaultInput = DeleteExascaleDbStorageVaultInput;

export type GetExascaleDbStorageVaultInput =
  typeof GetExascaleDbStorageVaultInput.Type;

export const GetOdbNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    odbNetworkId: ResourceIdOrArn,
  }),
);

export type GetOdbNetworkInput = typeof GetOdbNetworkInput.Type;

export const GetOdbPeeringConnectionInput = DeleteOdbPeeringConnectionInput;

export type GetOdbPeeringConnectionInput =
  typeof GetOdbPeeringConnectionInput.Type;

export const ListAutonomousDatabaseClonesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
      autonomousDatabaseId: ResourceIdOrArn,
    }),
  );

export type ListAutonomousDatabaseClonesInput =
  typeof ListAutonomousDatabaseClonesInput.Type;

export const ListAutonomousDatabasePeersInput =
  ListAutonomousDatabaseClonesInput;

export type ListAutonomousDatabasePeersInput =
  typeof ListAutonomousDatabasePeersInput.Type;

export const ListCloudAutonomousVmClustersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
      cloudExadataInfrastructureId: Schema_optionalKey(ResourceIdOrArn),
    }),
  );

export type ListCloudAutonomousVmClustersInput =
  typeof ListCloudAutonomousVmClustersInput.Type;

export const ListCloudVmClustersInput = ListCloudAutonomousVmClustersInput;

export type ListCloudVmClustersInput = typeof ListCloudVmClustersInput.Type;

export const ListDbServersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudExadataInfrastructureId: ResourceIdOrArn,
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
    ),
  }),
);

export type ListDbServersInput = typeof ListDbServersInput.Type;

export const ListExadbVmClustersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exascaleDbStorageVaultId: Schema_optionalKey(ResourceIdOrArn),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
    ),
  }),
);

export type ListExadbVmClustersInput = typeof ListExadbVmClustersInput.Type;

export const ListOdbPeeringConnectionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
      odbNetworkId: Schema_optionalKey(ResourceIdOrArn),
    }),
);

export type ListOdbPeeringConnectionsInput =
  typeof ListOdbPeeringConnectionsInput.Type;

export const RebootAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      isOnlineReboot: Schema_optionalKey(Schema_Boolean),
    }),
);

export type RebootAutonomousDatabaseInput =
  typeof RebootAutonomousDatabaseInput.Type;

export const RestoreAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      timestamp: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type RestoreAutonomousDatabaseInput =
  typeof RestoreAutonomousDatabaseInput.Type;

export const ShrinkAutonomousDatabaseInput = DeleteAutonomousDatabaseInput;

export type ShrinkAutonomousDatabaseInput =
  typeof ShrinkAutonomousDatabaseInput.Type;

export const StartAutonomousDatabaseInput = DeleteAutonomousDatabaseInput;

export type StartAutonomousDatabaseInput =
  typeof StartAutonomousDatabaseInput.Type;

export const StopAutonomousDatabaseInput = DeleteAutonomousDatabaseInput;

export type StopAutonomousDatabaseInput =
  typeof StopAutonomousDatabaseInput.Type;

export const UpdateExascaleCloudExadataInfrastructureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      totalStorageSizeInGBs: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      totalVmStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type UpdateExascaleCloudExadataInfrastructureInput =
  typeof UpdateExascaleCloudExadataInfrastructureInput.Type;

export const AssociateVirtualMachinesToExadbVmClusterOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      exadbVmClusterId: Schema_String,
    }),
  );

export type AssociateVirtualMachinesToExadbVmClusterOutput =
  typeof AssociateVirtualMachinesToExadbVmClusterOutput.Type;

export const CreateAutonomousDatabaseBackupOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      autonomousDatabaseBackupId: Schema_String,
    }),
  );

export type CreateAutonomousDatabaseBackupOutput =
  typeof CreateAutonomousDatabaseBackupOutput.Type;

export const CreateCloudAutonomousVmClusterOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      cloudAutonomousVmClusterId: Schema_String,
    }),
  );

export type CreateCloudAutonomousVmClusterOutput =
  typeof CreateCloudAutonomousVmClusterOutput.Type;

export const CreateCloudExadataInfrastructureOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      cloudExadataInfrastructureId: Schema_String,
    }),
  );

export type CreateCloudExadataInfrastructureOutput =
  typeof CreateCloudExadataInfrastructureOutput.Type;

export const CreateCloudVmClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    cloudVmClusterId: Schema_String,
  }),
);

export type CreateCloudVmClusterOutput = typeof CreateCloudVmClusterOutput.Type;

export const CreateExadbVmClusterOutput =
  AssociateVirtualMachinesToExadbVmClusterOutput;

export type CreateExadbVmClusterOutput = typeof CreateExadbVmClusterOutput.Type;

export const CreateExascaleDbStorageVaultOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      exascaleDbStorageVaultId: Schema_String,
    }),
  );

export type CreateExascaleDbStorageVaultOutput =
  typeof CreateExascaleDbStorageVaultOutput.Type;

export const CreateOdbNetworkOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    odbNetworkId: Schema_String,
  }),
);

export type CreateOdbNetworkOutput = typeof CreateOdbNetworkOutput.Type;

export const CreateOdbPeeringConnectionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      odbPeeringConnectionId: Schema_String,
    }),
  );

export type CreateOdbPeeringConnectionOutput =
  typeof CreateOdbPeeringConnectionOutput.Type;

export const DisassociateVirtualMachinesFromExadbVmClusterOutput =
  AssociateVirtualMachinesToExadbVmClusterOutput;

export type DisassociateVirtualMachinesFromExadbVmClusterOutput =
  typeof DisassociateVirtualMachinesFromExadbVmClusterOutput.Type;

export const UpdateAutonomousDatabaseBackupOutput =
  CreateAutonomousDatabaseBackupOutput;

export type UpdateAutonomousDatabaseBackupOutput =
  typeof UpdateAutonomousDatabaseBackupOutput.Type;

export const UpdateCloudExadataInfrastructureOutput =
  CreateCloudExadataInfrastructureOutput;

export type UpdateCloudExadataInfrastructureOutput =
  typeof UpdateCloudExadataInfrastructureOutput.Type;

export const UpdateExadbVmClusterOutput =
  AssociateVirtualMachinesToExadbVmClusterOutput;

export type UpdateExadbVmClusterOutput = typeof UpdateExadbVmClusterOutput.Type;

export const UpdateExascaleCloudExadataInfrastructureOutput =
  CreateCloudExadataInfrastructureOutput;

export type UpdateExascaleCloudExadataInfrastructureOutput =
  typeof UpdateExascaleCloudExadataInfrastructureOutput.Type;

export const UpdateExascaleDbStorageVaultOutput =
  CreateExascaleDbStorageVaultOutput;

export type UpdateExascaleDbStorageVaultOutput =
  typeof UpdateExascaleDbStorageVaultOutput.Type;

export const UpdateOdbNetworkOutput = CreateOdbNetworkOutput;

export type UpdateOdbNetworkOutput = typeof UpdateOdbNetworkOutput.Type;

export const UpdateOdbPeeringConnectionOutput =
  CreateOdbPeeringConnectionOutput;

export type UpdateOdbPeeringConnectionOutput =
  typeof UpdateOdbPeeringConnectionOutput.Type;

export const OciIdentityDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ociIdentityDomainId: Schema_optionalKey(Schema_String),
    ociIdentityDomainResourceUrl: Schema_optionalKey(Schema_String),
    ociIdentityDomainUrl: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    accountSetupCloudFormationUrl: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "OciIdentityDomain" }),
);

export type OciIdentityDomain = typeof OciIdentityDomain.Type;

export const UpdateExascaleDbStorageVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      exascaleDbStorageVaultId: ResourceIdOrArn,
      additionalFlashCacheInPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      autoscaleLimitInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      description: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
      displayName: Schema_optionalKey(ResourceDisplayName),
      highCapacityDatabaseStorageTotalSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      isAutoscaleEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateExascaleDbStorageVaultInput =
  typeof UpdateExascaleDbStorageVaultInput.Type;

export const ListAutonomousDatabaseVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
      dbWorkload: Schema_optionalKey(DbWorkload),
    }),
  );

export type ListAutonomousDatabaseVersionsInput =
  typeof ListAutonomousDatabaseVersionsInput.Type;

export const AutonomousDatabaseVersionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dbWorkload: Schema_optionalKey(DbWorkload),
      details: Schema_optionalKey(Schema_String),
      version: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabaseVersionSummary" }),
  );

export type AutonomousDatabaseVersionSummary =
  typeof AutonomousDatabaseVersionSummary.Type;

export const CreateAutonomousDatabaseOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseId: Schema_String,
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(AutonomousDatabaseResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
    }),
);

export type CreateAutonomousDatabaseOutput =
  typeof CreateAutonomousDatabaseOutput.Type;

export const FailoverAutonomousDatabaseOutput = CreateAutonomousDatabaseOutput;

export type FailoverAutonomousDatabaseOutput =
  typeof FailoverAutonomousDatabaseOutput.Type;

export const RebootAutonomousDatabaseOutput = CreateAutonomousDatabaseOutput;

export type RebootAutonomousDatabaseOutput =
  typeof RebootAutonomousDatabaseOutput.Type;

export const RestoreAutonomousDatabaseOutput = CreateAutonomousDatabaseOutput;

export type RestoreAutonomousDatabaseOutput =
  typeof RestoreAutonomousDatabaseOutput.Type;

export const ShrinkAutonomousDatabaseOutput = CreateAutonomousDatabaseOutput;

export type ShrinkAutonomousDatabaseOutput =
  typeof ShrinkAutonomousDatabaseOutput.Type;

export const StartAutonomousDatabaseOutput = CreateAutonomousDatabaseOutput;

export type StartAutonomousDatabaseOutput =
  typeof StartAutonomousDatabaseOutput.Type;

export const StopAutonomousDatabaseOutput = CreateAutonomousDatabaseOutput;

export type StopAutonomousDatabaseOutput =
  typeof StopAutonomousDatabaseOutput.Type;

export const SwitchoverAutonomousDatabaseOutput =
  CreateAutonomousDatabaseOutput;

export type SwitchoverAutonomousDatabaseOutput =
  typeof SwitchoverAutonomousDatabaseOutput.Type;

export const UpdateAutonomousDatabaseOutput = CreateAutonomousDatabaseOutput;

export type UpdateAutonomousDatabaseOutput =
  typeof UpdateAutonomousDatabaseOutput.Type;

export const DatabaseStandbySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availabilityDomain: Schema_optionalKey(Schema_String),
    lagTimeInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    status: Schema_optionalKey(AutonomousDatabaseResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    maintenanceTargetComponent: Schema_optionalKey(Schema_String),
    timeDataGuardRoleChanged: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDisasterRecoveryRoleChanged: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceBegin: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceEnd: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "DatabaseStandbySummary" }),
);

export type DatabaseStandbySummary = typeof DatabaseStandbySummary.Type;

export const InitializeServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ociIdentityDomain: Schema_optionalKey(
      Schema_Boolean.annotate({ default: true }),
    ),
    autonomousDatabaseOciAwsSecretsManagerIntegration:
      Schema_optionalKey(Access),
  }),
);

export type InitializeServiceInput = typeof InitializeServiceInput.Type;

export const UpdateOdbNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    odbNetworkId: ResourceIdOrArn,
    displayName: Schema_optionalKey(ResourceDisplayName),
    peeredCidrsToBeAdded: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    peeredCidrsToBeRemoved: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    s3Access: Schema_optionalKey(Access),
    zeroEtlAccess: Schema_optionalKey(Access),
    stsAccess: Schema_optionalKey(Access),
    kmsAccess: Schema_optionalKey(Access),
    s3PolicyDocument: Schema_optionalKey(PolicyDocument),
    stsPolicyDocument: Schema_optionalKey(PolicyDocument),
    kmsPolicyDocument: Schema_optionalKey(PolicyDocument),
    crossRegionS3RestoreSourcesToEnable: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    crossRegionS3RestoreSourcesToDisable: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
  }),
);

export type UpdateOdbNetworkInput = typeof UpdateOdbNetworkInput.Type;

export const UpdateOdbPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      odbPeeringConnectionId: ResourceIdOrArn,
      displayName: Schema_optionalKey(ResourceDisplayName),
      peerNetworkCidrsToBeAdded: Schema_optionalKey(Schema_Array(PeeredCidr)),
      peerNetworkCidrsToBeRemoved: Schema_optionalKey(Schema_Array(PeeredCidr)),
    }),
);

export type UpdateOdbPeeringConnectionInput =
  typeof UpdateOdbPeeringConnectionInput.Type;

export const OdbPeeringConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    odbPeeringConnectionId: ResourceIdOrArn,
    displayName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    odbPeeringConnectionArn: Schema_optionalKey(Schema_String),
    odbNetworkArn: Schema_optionalKey(Schema_String),
    peerNetworkArn: Schema_optionalKey(Schema_String),
    odbPeeringConnectionType: Schema_optionalKey(Schema_String),
    peerNetworkCidrs: Schema_optionalKey(Schema_Array(PeeredCidr)),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OdbPeeringConnection" }),
);

export type OdbPeeringConnection = typeof OdbPeeringConnection.Type;

export const OdbPeeringConnectionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      odbPeeringConnectionId: ResourceIdOrArn,
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      odbPeeringConnectionArn: Schema_optionalKey(Schema_String),
      odbNetworkArn: Schema_optionalKey(Schema_String),
      peerNetworkArn: Schema_optionalKey(Schema_String),
      odbPeeringConnectionType: Schema_optionalKey(Schema_String),
      peerNetworkCidrs: Schema_optionalKey(Schema_Array(PeeredCidr)),
      createdAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      percentProgress: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "OdbPeeringConnectionSummary" }),
);

export type OdbPeeringConnectionSummary =
  typeof OdbPeeringConnectionSummary.Type;

export const DeleteAutonomousDatabaseBackupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autonomousDatabaseBackupId: ResourceId,
    }),
  );

export type DeleteAutonomousDatabaseBackupInput =
  typeof DeleteAutonomousDatabaseBackupInput.Type;

export const DeleteCloudAutonomousVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudAutonomousVmClusterId: ResourceId,
    }),
  );

export type DeleteCloudAutonomousVmClusterInput =
  typeof DeleteCloudAutonomousVmClusterInput.Type;

export const DeleteCloudVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudVmClusterId: ResourceId,
  }),
);

export type DeleteCloudVmClusterInput = typeof DeleteCloudVmClusterInput.Type;

export const DisassociateVirtualMachinesFromExadbVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      exadbVmClusterId: ResourceIdOrArn,
      dbNodeIds: Schema_Array(ResourceId),
    }),
  );

export type DisassociateVirtualMachinesFromExadbVmClusterInput =
  typeof DisassociateVirtualMachinesFromExadbVmClusterInput.Type;

export const GetAutonomousDatabaseBackupInput =
  DeleteAutonomousDatabaseBackupInput;

export type GetAutonomousDatabaseBackupInput =
  typeof GetAutonomousDatabaseBackupInput.Type;

export const GetCloudAutonomousVmClusterInput =
  DeleteCloudAutonomousVmClusterInput;

export type GetCloudAutonomousVmClusterInput =
  typeof GetCloudAutonomousVmClusterInput.Type;

export const GetCloudVmClusterInput = DeleteCloudVmClusterInput;

export type GetCloudVmClusterInput = typeof GetCloudVmClusterInput.Type;

export const GetDbNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudVmClusterId: Schema_optionalKey(ResourceId),
    exadbVmClusterId: Schema_optionalKey(ResourceId),
    dbNodeId: ResourceId,
  }),
);

export type GetDbNodeInput = typeof GetDbNodeInput.Type;

export const GetDbServerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudExadataInfrastructureId: ResourceIdOrArn,
    dbServerId: ResourceId,
  }),
);

export type GetDbServerInput = typeof GetDbServerInput.Type;

export const ListAutonomousVirtualMachinesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
      cloudAutonomousVmClusterId: ResourceId,
    }),
  );

export type ListAutonomousVirtualMachinesInput =
  typeof ListAutonomousVirtualMachinesInput.Type;

export const ListDbNodesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
    ),
    cloudVmClusterId: Schema_optionalKey(ResourceId),
    exadbVmClusterId: Schema_optionalKey(ResourceId),
  }),
);

export type ListDbNodesInput = typeof ListDbNodesInput.Type;

export const RebootDbNodeInput = GetDbNodeInput;

export type RebootDbNodeInput = typeof RebootDbNodeInput.Type;

export const StartDbNodeInput = GetDbNodeInput;

export type StartDbNodeInput = typeof StartDbNodeInput.Type;

export const StopDbNodeInput = GetDbNodeInput;

export type StopDbNodeInput = typeof StopDbNodeInput.Type;

export const UpdateAutonomousDatabaseBackupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autonomousDatabaseBackupId: ResourceId,
      retentionPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(90).annotate({
            expected: "a value greater than or equal to 90",
          }),
          Schema_isLessThanOrEqualTo(3650).annotate({
            expected: "a value less than or equal to 3650",
          }),
        ),
      ),
    }),
  );

export type UpdateAutonomousDatabaseBackupInput =
  typeof UpdateAutonomousDatabaseBackupInput.Type;

export const AutonomousVirtualMachineSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousVirtualMachineId: Schema_optionalKey(ResourceId),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      vmName: Schema_optionalKey(Schema_String),
      dbServerId: Schema_optionalKey(ResourceId),
      dbServerDisplayName: Schema_optionalKey(Schema_String),
      cpuCoreCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      memorySizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      dbNodeStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      clientIpAddress: Schema_optionalKey(Schema_String),
      cloudAutonomousVmClusterId: Schema_optionalKey(Schema_String),
      ocid: Schema_optionalKey(Schema_String),
      ociResourceAnchorName: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousVirtualMachineSummary" }),
);

export type AutonomousVirtualMachineSummary =
  typeof AutonomousVirtualMachineSummary.Type;

export const CloudAutonomousVmClusterResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudAutonomousVmClusterId: Schema_optionalKey(ResourceId),
      unallocatedAdbStorageInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "CloudAutonomousVmClusterResourceDetails" }),
  );

export type CloudAutonomousVmClusterResourceDetails =
  typeof CloudAutonomousVmClusterResourceDetails.Type;

export const FailoverAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      peerDbArn: Schema_optionalKey(ResourceArn),
    }),
);

export type FailoverAutonomousDatabaseInput =
  typeof FailoverAutonomousDatabaseInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const SwitchoverAutonomousDatabaseInput =
  FailoverAutonomousDatabaseInput;

export type SwitchoverAutonomousDatabaseInput =
  typeof SwitchoverAutonomousDatabaseInput.Type;

export const AutonomousDatabasePeerSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseId: Schema_optionalKey(ResourceId),
      autonomousDatabaseArn: Schema_optionalKey(ResourceArn),
      ocid: Schema_optionalKey(Schema_String),
      region: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabasePeerSummary" }),
);

export type AutonomousDatabasePeerSummary =
  typeof AutonomousDatabasePeerSummary.Type;

export const ListAutonomousDatabaseBackupsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
      autonomousDatabaseId: ResourceId,
      status: Schema_optionalKey(AutonomousDatabaseBackupStatus),
      type: Schema_optionalKey(AutonomousDatabaseBackupType),
    }),
  );

export type ListAutonomousDatabaseBackupsInput =
  typeof ListAutonomousDatabaseBackupsInput.Type;

export const AutonomousDatabaseBackup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autonomousDatabaseBackupId: Schema_optionalKey(ResourceId),
    autonomousDatabaseBackupArn: Schema_optionalKey(ResourceArn),
    autonomousDatabaseId: Schema_optionalKey(ResourceId),
    ocid: Schema_optionalKey(Schema_String),
    displayName: Schema_optionalKey(Schema_String),
    dbVersion: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(AutonomousDatabaseBackupStatus),
    statusReason: Schema_optionalKey(Schema_String),
    isAutomatic: Schema_optionalKey(Schema_Boolean),
    retentionPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    sizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    timeAvailableTill: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeStarted: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeEnded: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    type: Schema_optionalKey(AutonomousDatabaseBackupType),
  }).annotate({ identifier: "AutonomousDatabaseBackup" }),
);

export type AutonomousDatabaseBackup = typeof AutonomousDatabaseBackup.Type;

export const AutonomousDatabaseBackupSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseBackupId: Schema_optionalKey(ResourceId),
      autonomousDatabaseBackupArn: Schema_optionalKey(ResourceArn),
      autonomousDatabaseId: Schema_optionalKey(ResourceId),
      ocid: Schema_optionalKey(Schema_String),
      displayName: Schema_optionalKey(Schema_String),
      dbVersion: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(AutonomousDatabaseBackupStatus),
      statusReason: Schema_optionalKey(Schema_String),
      isAutomatic: Schema_optionalKey(Schema_Boolean),
      retentionPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      sizeInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      timeAvailableTill: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      timeStarted: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      timeEnded: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      type: Schema_optionalKey(AutonomousDatabaseBackupType),
    }).annotate({ identifier: "AutonomousDatabaseBackupSummary" }),
);

export type AutonomousDatabaseBackupSummary =
  typeof AutonomousDatabaseBackupSummary.Type;

export const ListAutonomousDatabaseCharacterSetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
      characterSetType: Schema_optionalKey(CharacterSetType),
    }),
  );

export type ListAutonomousDatabaseCharacterSetsInput =
  typeof ListAutonomousDatabaseCharacterSetsInput.Type;

export const ListAutonomousDatabaseCharacterSetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      autonomousDatabaseCharacterSets: Schema_Array(
        AutonomousDatabaseCharacterSetSummary,
      ),
    }),
  );

export type ListAutonomousDatabaseCharacterSetsOutput =
  typeof ListAutonomousDatabaseCharacterSetsOutput.Type;

export const ListExascaleDbStorageVaultsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
      cloudExadataInfrastructureId: Schema_optionalKey(ResourceIdOrArn),
      vaultType: Schema_optionalKey(ExascaleDbStorageVaultType),
    }),
  );

export type ListExascaleDbStorageVaultsInput =
  typeof ListExascaleDbStorageVaultsInput.Type;

export const ListGiMinorVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    giMinorVersions: Schema_Array(GiMinorVersionSummary),
  }),
);

export type ListGiMinorVersionsOutput = typeof ListGiMinorVersionsOutput.Type;

export const ListGiVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    giVersions: Schema_Array(GiVersionSummary),
  }),
);

export type ListGiVersionsOutput = typeof ListGiVersionsOutput.Type;

export const ListSystemVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    systemVersions: Schema_Array(SystemVersionSummary),
  }),
);

export type ListSystemVersionsOutput = typeof ListSystemVersionsOutput.Type;

export const RebootDbNodeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbNodeId: Schema_String,
    status: Schema_optionalKey(DbNodeResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
  }),
);

export type RebootDbNodeOutput = typeof RebootDbNodeOutput.Type;

export const StartDbNodeOutput = RebootDbNodeOutput;

export type StartDbNodeOutput = typeof StartDbNodeOutput.Type;

export const StopDbNodeOutput = RebootDbNodeOutput;

export type StopDbNodeOutput = typeof StopDbNodeOutput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateExadbVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exadbVmClusterId: ResourceIdOrArn,
    dataCollectionOptions: Schema_optionalKey(DataCollectionOptions),
    displayName: Schema_optionalKey(ResourceDisplayName),
    enabledEcpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    gridImageId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    licenseModel: Schema_optionalKey(LicenseModel),
    sshPublicKeys: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    systemVersion: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    totalEcpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
    ),
    updateAction: Schema_optionalKey(UpdateAction),
    vmFileSystemStorageTotalSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateExadbVmClusterInput = typeof UpdateExadbVmClusterInput.Type;

export const RequestTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "RequestTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequestTagMap = typeof RequestTagMap.Type;

export const ResponseTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "ResponseTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResponseTagMap = typeof ResponseTagMap.Type;

export const DisasterRecoveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      disasterRecoveryType: Schema_optionalKey(DisasterRecoveryType),
      isReplicateAutomaticBackups: Schema_optionalKey(Schema_Boolean),
      isSnapshotStandby: Schema_optionalKey(Schema_Boolean),
      timeSnapshotStandbyEnabledTill: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DisasterRecoveryConfiguration" }),
);

export type DisasterRecoveryConfiguration =
  typeof DisasterRecoveryConfiguration.Type;

export const DbNode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbNodeId: Schema_optionalKey(ResourceId),
    dbNodeArn: Schema_optionalKey(ResourceArn),
    status: Schema_optionalKey(DbNodeResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    additionalDetails: Schema_optionalKey(Schema_String),
    backupIpId: Schema_optionalKey(Schema_String),
    backupVnic2Id: Schema_optionalKey(Schema_String),
    backupVnicId: Schema_optionalKey(Schema_String),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServerId: Schema_optionalKey(ResourceId),
    dbSystemId: Schema_optionalKey(Schema_String),
    faultDomain: Schema_optionalKey(Schema_String),
    hostIpId: Schema_optionalKey(Schema_String),
    hostname: Schema_optionalKey(Schema_String),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    maintenanceType: Schema_optionalKey(DbNodeMaintenanceType),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    softwareStorageSizeInGB: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceWindowEnd: Schema_optionalKey(Schema_String),
    timeMaintenanceWindowStart: Schema_optionalKey(Schema_String),
    totalCpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    vnic2Id: Schema_optionalKey(Schema_String),
    vnicId: Schema_optionalKey(Schema_String),
    privateIpAddress: Schema_optionalKey(Schema_String),
    floatingIpAddress: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DbNode" }),
);

export type DbNode = typeof DbNode.Type;

export const DbNodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbNodeId: Schema_optionalKey(ResourceId),
    dbNodeArn: Schema_optionalKey(ResourceArn),
    status: Schema_optionalKey(DbNodeResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    additionalDetails: Schema_optionalKey(Schema_String),
    backupIpId: Schema_optionalKey(Schema_String),
    backupVnic2Id: Schema_optionalKey(Schema_String),
    backupVnicId: Schema_optionalKey(Schema_String),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServerId: Schema_optionalKey(ResourceId),
    dbSystemId: Schema_optionalKey(Schema_String),
    faultDomain: Schema_optionalKey(Schema_String),
    hostIpId: Schema_optionalKey(Schema_String),
    hostname: Schema_optionalKey(Schema_String),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    maintenanceType: Schema_optionalKey(DbNodeMaintenanceType),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    softwareStorageSizeInGB: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceWindowEnd: Schema_optionalKey(Schema_String),
    timeMaintenanceWindowStart: Schema_optionalKey(Schema_String),
    totalCpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    vnic2Id: Schema_optionalKey(Schema_String),
    vnicId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DbNodeSummary" }),
);

export type DbNodeSummary = typeof DbNodeSummary.Type;

export const ExascaleDbStorageVault = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exascaleDbStorageVaultId: ResourceIdOrArn,
    additionalFlashCacheInPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    attachedShapeAttributes: Schema_optionalKey(Schema_Array(ShapeAttribute)),
    autoscaleLimitInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availabilityZone: Schema_optionalKey(Schema_String),
    availabilityZoneId: Schema_optionalKey(Schema_String),
    cloudExadataInfrastructureArn: Schema_optionalKey(ResourceArn),
    cloudExadataInfrastructureId: Schema_optionalKey(ResourceId),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    description: Schema_optionalKey(Schema_String),
    displayName: Schema_optionalKey(Schema_String),
    vmClusterArns: Schema_optionalKey(Schema_Array(ResourceArn)),
    vmClusterCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    vmClusterIds: Schema_optionalKey(Schema_Array(ResourceId)),
    exascaleDbStorageVaultArn: Schema_optionalKey(ResourceArn),
    highCapacityDatabaseStorage: Schema_optionalKey(ExascaleDbStorageDetails),
    isAutoscaleEnabled: Schema_optionalKey(Schema_Boolean),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    timeZone: Schema_optionalKey(Schema_String),
    vaultType: Schema_optionalKey(ExascaleDbStorageVaultType),
  }).annotate({ identifier: "ExascaleDbStorageVault" }),
);

export type ExascaleDbStorageVault = typeof ExascaleDbStorageVault.Type;

export const ExascaleDbStorageVaultSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exascaleDbStorageVaultId: ResourceIdOrArn,
      additionalFlashCacheInPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      attachedShapeAttributes: Schema_optionalKey(Schema_Array(ShapeAttribute)),
      autoscaleLimitInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      availabilityZone: Schema_optionalKey(Schema_String),
      availabilityZoneId: Schema_optionalKey(Schema_String),
      cloudExadataInfrastructureArn: Schema_optionalKey(ResourceArn),
      cloudExadataInfrastructureId: Schema_optionalKey(ResourceId),
      createdAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      description: Schema_optionalKey(Schema_String),
      displayName: Schema_optionalKey(Schema_String),
      vmClusterArns: Schema_optionalKey(Schema_Array(ResourceArn)),
      vmClusterCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      vmClusterIds: Schema_optionalKey(Schema_Array(ResourceId)),
      exascaleDbStorageVaultArn: Schema_optionalKey(ResourceArn),
      highCapacityDatabaseStorage: Schema_optionalKey(ExascaleDbStorageDetails),
      isAutoscaleEnabled: Schema_optionalKey(Schema_Boolean),
      ocid: Schema_optionalKey(Schema_String),
      ociResourceAnchorName: Schema_optionalKey(Schema_String),
      ociUrl: Schema_optionalKey(Schema_String),
      percentProgress: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      timeZone: Schema_optionalKey(Schema_String),
      vaultType: Schema_optionalKey(ExascaleDbStorageVaultType),
    }).annotate({ identifier: "ExascaleDbStorageVaultSummary" }),
);

export type ExascaleDbStorageVaultSummary =
  typeof ExascaleDbStorageVaultSummary.Type;

export const OciIamRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    iamRoleArn: Schema_optionalKey(RoleArn),
    awsIntegration: Schema_optionalKey(OciAwsIntegration),
    status: Schema_optionalKey(OciIamRoleStatus),
    statusReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "OciIamRole" }),
);

export type OciIamRole = typeof OciIamRole.Type;

export const DbSystemShapeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availableCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableCoreCountPerNode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableDataStorageInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableDataStoragePerServerInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableDbNodePerNodeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableDbNodeStorageInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableMemoryInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableMemoryPerNodeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    coreCountIncrement: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxStorageCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maximumNodeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    minCoreCountPerNode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    minDataStorageInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    minDbNodeStoragePerNodeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    minMemoryPerNodeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    minStorageCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    minimumCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    minimumNodeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    runtimeMinimumCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    shapeFamily: Schema_optionalKey(Schema_String),
    shapeType: Schema_optionalKey(ShapeType),
    shapeAttributes: Schema_optionalKey(Schema_Array(ShapeAttribute)),
    name: Schema_optionalKey(Schema_String),
    computeModel: Schema_optionalKey(ComputeModel),
    areServerTypesSupported: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DbSystemShapeSummary" }),
);

export type DbSystemShapeSummary = typeof DbSystemShapeSummary.Type;

export const FlexComponentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availableCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableDbStorageInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableLocalStorageInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableMemoryInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    computeModel: Schema_optionalKey(ComputeModel),
    descriptionSummary: Schema_optionalKey(Schema_String),
    hardwareType: Schema_optionalKey(HardwareType),
    minimumCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    name: Schema_optionalKey(Schema_String),
    runtimeMinimumCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    shape: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FlexComponentSummary" }),
);

export type FlexComponentSummary = typeof FlexComponentSummary.Type;

export const LongTermBackupSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isDisabled: Schema_optionalKey(Schema_Boolean),
    repeatCadence: Schema_optionalKey(RepeatCadence),
    retentionPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(90).annotate({
          expected: "a value greater than or equal to 90",
        }),
        Schema_isLessThanOrEqualTo(3650).annotate({
          expected: "a value less than or equal to 3650",
        }),
      ),
    ),
    timeOfBackup: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "LongTermBackupSchedule" }),
);

export type LongTermBackupSchedule = typeof LongTermBackupSchedule.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(DayOfWeekName),
  }).annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const DatabaseCloneConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceAutonomousDatabaseId: ResourceIdOrArn,
    cloneType: CloneType,
  }).annotate({ identifier: "DatabaseCloneConfiguration" }),
);

export type DatabaseCloneConfiguration = typeof DatabaseCloneConfiguration.Type;

export const RestoreFromBackupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseBackupId: ResourceIdOrArn,
      cloneType: CloneType,
      cloneTableSpaceList: Schema_optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
      ),
    }).annotate({ identifier: "RestoreFromBackupConfiguration" }),
);

export type RestoreFromBackupConfiguration =
  typeof RestoreFromBackupConfiguration.Type;

export const PointInTimeRestoreConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceAutonomousDatabaseId: ResourceIdOrArn,
      cloneType: CloneType,
      timestamp: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      useLatestAvailableBackupTimestamp: Schema_optionalKey(Schema_Boolean),
      cloneTableSpaceList: Schema_optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
        ),
      ),
    }).annotate({ identifier: "PointInTimeRestoreConfiguration" }),
);

export type PointInTimeRestoreConfiguration =
  typeof PointInTimeRestoreConfiguration.Type;

export const CloneToRefreshableConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceAutonomousDatabaseId: ResourceIdOrArn,
      refreshableMode: Schema_optionalKey(RefreshableMode),
      autoRefreshFrequencyInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(3600).annotate({
            expected: "a value greater than or equal to 3600",
          }),
          Schema_isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
      autoRefreshPointLagInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
      timeOfAutoRefreshStart: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      openMode: Schema_optionalKey(OpenMode),
      cloneType: Schema_optionalKey(CloneType),
    }).annotate({ identifier: "CloneToRefreshableConfiguration" }),
);

export type CloneToRefreshableConfiguration =
  typeof CloneToRefreshableConfiguration.Type;

export const CrossRegionDataGuardConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceAutonomousDatabaseArn: Arn,
    }).annotate({ identifier: "CrossRegionDataGuardConfiguration" }),
  );

export type CrossRegionDataGuardConfiguration =
  typeof CrossRegionDataGuardConfiguration.Type;

export const CrossRegionDisasterRecoveryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceAutonomousDatabaseArn: Arn,
      remoteDisasterRecoveryType: DisasterRecoveryType,
      isReplicateAutomaticBackups: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "CrossRegionDisasterRecoveryConfiguration" }),
  );

export type CrossRegionDisasterRecoveryConfiguration =
  typeof CrossRegionDisasterRecoveryConfiguration.Type;

export const AwsEncryptionKeyConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      iamRoleArn: Schema_optionalKey(RoleArn),
      externalIdType: Schema_optionalKey(ExternalIdType),
      kmsKeyId: Schema_optionalKey(KmsKeyIdOrArn),
    }).annotate({ identifier: "AwsEncryptionKeyConfigurationInput" }),
  );

export type AwsEncryptionKeyConfigurationInput =
  typeof AwsEncryptionKeyConfigurationInput.Type;

export const AwsEncryptionKeyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      iamRoleArn: Schema_optionalKey(RoleArn),
      externalIdType: Schema_optionalKey(ExternalIdType),
      kmsKeyId: Schema_optionalKey(KmsKeyIdOrArn),
    }).annotate({ identifier: "AwsEncryptionKeyConfiguration" }),
);

export type AwsEncryptionKeyConfiguration =
  typeof AwsEncryptionKeyConfiguration.Type;

export const CustomerManagedAwsSecretConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      secretId: Schema_optionalKey(SecretIdOrArn),
      iamRoleArn: Schema_optionalKey(RoleArn),
      externalIdType: Schema_optionalKey(ExternalIdType),
    }).annotate({ identifier: "CustomerManagedAwsSecretConfigurationInput" }),
  );

export type CustomerManagedAwsSecretConfigurationInput =
  typeof CustomerManagedAwsSecretConfigurationInput.Type;

export const CustomerManagedAwsSecretConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      iamRoleArn: Schema_optionalKey(RoleArn),
      secretId: Schema_optionalKey(SecretIdOrArn),
      externalIdType: Schema_optionalKey(ExternalIdType),
    }).annotate({ identifier: "CustomerManagedAwsSecretConfiguration" }),
  );

export type CustomerManagedAwsSecretConfiguration =
  typeof CustomerManagedAwsSecretConfiguration.Type;

export const Month = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(MonthName),
  }).annotate({ identifier: "Month" }),
);

export type Month = typeof Month.Type;

export const AutonomousDatabaseConnectionStrings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allConnectionStrings: Schema_optionalKey(DatabaseConnectionStringMap),
      dedicated: Schema_optionalKey(Schema_String),
      high: Schema_optionalKey(Schema_String),
      medium: Schema_optionalKey(Schema_String),
      low: Schema_optionalKey(Schema_String),
      profiles: Schema_optionalKey(
        Schema_Array(DatabaseConnectionStringProfile),
      ),
    }).annotate({ identifier: "AutonomousDatabaseConnectionStrings" }),
  );

export type AutonomousDatabaseConnectionStrings =
  typeof AutonomousDatabaseConnectionStrings.Type;

export const IamRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    iamRoleArn: Schema_optionalKey(RoleArn),
    status: Schema_optionalKey(IamRoleStatus),
    statusReason: Schema_optionalKey(Schema_String),
    awsIntegration: Schema_optionalKey(SupportedAwsIntegration),
  }).annotate({ identifier: "IamRole" }),
);

export type IamRole = typeof IamRole.Type;

export const ExadataIormConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbPlans: Schema_optionalKey(Schema_Array(DbIormConfig)),
    lifecycleDetails: Schema_optionalKey(Schema_String),
    lifecycleState: Schema_optionalKey(IormLifecycleState),
    objective: Schema_optionalKey(Objective),
  }).annotate({ identifier: "ExadataIormConfig" }),
);

export type ExadataIormConfig = typeof ExadataIormConfig.Type;

export const DbServerPatchingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    estimatedPatchDuration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    patchingStatus: Schema_optionalKey(DbServerPatchingStatus),
    timePatchingEnded: Schema_optionalKey(Schema_String),
    timePatchingStarted: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DbServerPatchingDetails" }),
);

export type DbServerPatchingDetails = typeof DbServerPatchingDetails.Type;

export const ServiceNetworkEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcEndpointId: Schema_optionalKey(Schema_String),
    vpcEndpointType: Schema_optionalKey(VpcEndpointType),
  }).annotate({ identifier: "ServiceNetworkEndpoint" }),
);

export type ServiceNetworkEndpoint = typeof ServiceNetworkEndpoint.Type;

export const ManagedS3BackupAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(ManagedResourceStatus),
    ipv4Addresses: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
  }).annotate({ identifier: "ManagedS3BackupAccess" }),
);

export type ManagedS3BackupAccess = typeof ManagedS3BackupAccess.Type;

export const ZeroEtlAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(ManagedResourceStatus),
    cidr: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ZeroEtlAccess" }),
);

export type ZeroEtlAccess = typeof ZeroEtlAccess.Type;

export const S3Access = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(ManagedResourceStatus),
    ipv4Addresses: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    domainName: Schema_optionalKey(Schema_String),
    s3PolicyDocument: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "S3Access" }),
);

export type S3Access = typeof S3Access.Type;

export const StsAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(ManagedResourceStatus),
    ipv4Addresses: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    domainName: Schema_optionalKey(Schema_String),
    stsPolicyDocument: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "StsAccess" }),
);

export type StsAccess = typeof StsAccess.Type;

export const KmsAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(ManagedResourceStatus),
    ipv4Addresses: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    domainName: Schema_optionalKey(Schema_String),
    kmsPolicyDocument: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "KmsAccess" }),
);

export type KmsAccess = typeof KmsAccess.Type;

export const CrossRegionS3RestoreSourcesAccess =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      region: Schema_optionalKey(Schema_String),
      ipv4Addresses: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      ),
      status: Schema_optionalKey(ManagedResourceStatus),
    }).annotate({ identifier: "CrossRegionS3RestoreSourcesAccess" }),
  );

export type CrossRegionS3RestoreSourcesAccess =
  typeof CrossRegionS3RestoreSourcesAccess.Type;

export const ListAutonomousDatabaseVersionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      autonomousDatabaseVersions: Schema_Array(
        AutonomousDatabaseVersionSummary,
      ),
    }),
  );

export type ListAutonomousDatabaseVersionsOutput =
  typeof ListAutonomousDatabaseVersionsOutput.Type;

export const GetOdbPeeringConnectionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      odbPeeringConnection: Schema_optionalKey(OdbPeeringConnection),
    }),
);

export type GetOdbPeeringConnectionOutput =
  typeof GetOdbPeeringConnectionOutput.Type;

export const ListOdbPeeringConnectionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      odbPeeringConnections: Schema_Array(OdbPeeringConnectionSummary),
    }),
);

export type ListOdbPeeringConnectionsOutput =
  typeof ListOdbPeeringConnectionsOutput.Type;

export const ListAutonomousVirtualMachinesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      autonomousVirtualMachines: Schema_Array(AutonomousVirtualMachineSummary),
    }),
  );

export type ListAutonomousVirtualMachinesOutput =
  typeof ListAutonomousVirtualMachinesOutput.Type;

export const CloudExadataInfrastructureUnallocatedResources =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudAutonomousVmClusters: Schema_optionalKey(
        Schema_Array(CloudAutonomousVmClusterResourceDetails),
      ),
      cloudExadataInfrastructureDisplayName: Schema_optionalKey(Schema_String),
      exadataStorageInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      cloudExadataInfrastructureId: Schema_optionalKey(ResourceIdOrArn),
      localStorageInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      memoryInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      ocpus: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({
      identifier: "CloudExadataInfrastructureUnallocatedResources",
    }),
  );

export type CloudExadataInfrastructureUnallocatedResources =
  typeof CloudExadataInfrastructureUnallocatedResources.Type;

export const ListAutonomousDatabasePeersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      autonomousDatabasePeers: Schema_Array(AutonomousDatabasePeerSummary),
    }),
  );

export type ListAutonomousDatabasePeersOutput =
  typeof ListAutonomousDatabasePeersOutput.Type;

export const GetAutonomousDatabaseBackupOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autonomousDatabaseBackup: Schema_optionalKey(AutonomousDatabaseBackup),
    }),
  );

export type GetAutonomousDatabaseBackupOutput =
  typeof GetAutonomousDatabaseBackupOutput.Type;

export const ListAutonomousDatabaseBackupsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      autonomousDatabaseBackups: Schema_Array(AutonomousDatabaseBackupSummary),
    }),
  );

export type ListAutonomousDatabaseBackupsOutput =
  typeof ListAutonomousDatabaseBackupsOutput.Type;

export const CreateAutonomousDatabaseBackupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      displayName: Schema_optionalKey(ResourceDisplayName),
      retentionPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(90).annotate({
            expected: "a value greater than or equal to 90",
          }),
          Schema_isLessThanOrEqualTo(3650).annotate({
            expected: "a value less than or equal to 3650",
          }),
        ),
      ),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      tags: Schema_optionalKey(RequestTagMap),
    }),
  );

export type CreateAutonomousDatabaseBackupInput =
  typeof CreateAutonomousDatabaseBackupInput.Type;

export const CreateCloudVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudExadataInfrastructureId: ResourceIdOrArn,
    exascaleDbStorageVaultId: Schema_optionalKey(ResourceIdOrArn),
    vmFileSystemStorageType: Schema_optionalKey(VmStorageType),
    vmBackupStorageType: Schema_optionalKey(VmStorageType),
    fileSystemConfigurationDetails: Schema_optionalKey(
      Schema_Array(FileSystemConfigurationDetails),
    ),
    cpuCoreCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    displayName: ResourceDisplayName,
    giVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    hostname: Hostname,
    sshPublicKeys: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1024),
    ),
    odbNetworkId: ResourceIdOrArn,
    clusterName: Schema_optionalKey(ClusterName),
    dataCollectionOptions: Schema_optionalKey(DataCollectionOptions),
    dataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServers: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    tags: Schema_optionalKey(RequestTagMap),
    isLocalBackupEnabled: Schema_optionalKey(Schema_Boolean),
    isSparseDiskgroupEnabled: Schema_optionalKey(Schema_Boolean),
    licenseModel: Schema_optionalKey(LicenseModel),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    systemVersion: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    timeZone: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    ),
    scanListenerPortTcp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(8999).annotate({
          expected: "a value less than or equal to 8999",
        }),
      ),
    ),
  }),
);

export type CreateCloudVmClusterInput = typeof CreateCloudVmClusterInput.Type;

export const CreateExadbVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: ResourceDisplayName,
    enabledEcpuCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    exascaleDbStorageVaultId: ResourceIdOrArn,
    gridImageId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    hostname: Hostname,
    nodeCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    odbNetworkId: ResourceIdOrArn,
    shape: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    sshPublicKeys: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1024),
    ),
    totalEcpuCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ),
    vmFileSystemStorageTotalSizeInGBs: Schema_Number.annotate({
      format: "int32",
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    clusterName: Schema_optionalKey(ClusterName),
    dataCollectionOptions: Schema_optionalKey(DataCollectionOptions),
    licenseModel: Schema_optionalKey(LicenseModel),
    scanListenerPortTcp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(8999).annotate({
          expected: "a value less than or equal to 8999",
        }),
      ),
    ),
    scanListenerPortTcpSsl: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema_isLessThanOrEqualTo(8999).annotate({
          expected: "a value less than or equal to 8999",
        }),
      ),
    ),
    shapeAttribute: Schema_optionalKey(ShapeAttribute),
    systemVersion: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    tags: Schema_optionalKey(RequestTagMap),
    timeZone: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    ),
  }),
);

export type CreateExadbVmClusterInput = typeof CreateExadbVmClusterInput.Type;

export const CreateExascaleDbStorageVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: ResourceDisplayName,
      highCapacityDatabaseStorageTotalSizeInGBs: Schema_Number.annotate({
        format: "int32",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      additionalFlashCacheInPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      autoscaleLimitInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      cloudExadataInfrastructureId: Schema_optionalKey(ResourceIdOrArn),
      availabilityZoneId: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      availabilityZone: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      description: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
      isAutoscaleEnabled: Schema_optionalKey(Schema_Boolean),
      tags: Schema_optionalKey(RequestTagMap),
      timeZone: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    }),
  );

export type CreateExascaleDbStorageVaultInput =
  typeof CreateExascaleDbStorageVaultInput.Type;

export const CreateOdbNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: ResourceDisplayName,
    availabilityZone: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    availabilityZoneId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    clientSubnetCidr: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(43),
    ),
    backupSubnetCidr: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(43)),
    ),
    customDomainName: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    defaultDnsPrefix: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(15),
        schemaPattern_3,
      ),
    ),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    ),
    s3Access: Schema_optionalKey(Access),
    zeroEtlAccess: Schema_optionalKey(Access),
    stsAccess: Schema_optionalKey(Access),
    kmsAccess: Schema_optionalKey(Access),
    s3PolicyDocument: Schema_optionalKey(PolicyDocument),
    stsPolicyDocument: Schema_optionalKey(PolicyDocument),
    kmsPolicyDocument: Schema_optionalKey(PolicyDocument),
    crossRegionS3RestoreSourcesToEnable: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    tags: Schema_optionalKey(RequestTagMap),
  }),
);

export type CreateOdbNetworkInput = typeof CreateOdbNetworkInput.Type;

export const CreateOdbPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      odbNetworkId: ResourceIdOrArn,
      peerNetworkId: ResourceIdOrArn,
      displayName: Schema_optionalKey(ResourceDisplayName),
      peerNetworkCidrsToBeAdded: Schema_optionalKey(Schema_Array(PeeredCidr)),
      peerNetworkRouteTableIds: Schema_optionalKey(
        Schema_Array(PeerNetworkRouteTableId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      tags: Schema_optionalKey(RequestTagMap),
    }),
);

export type CreateOdbPeeringConnectionInput =
  typeof CreateOdbPeeringConnectionInput.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    tags: RequestTagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(ResponseTagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const GetDbNodeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbNode: Schema_optionalKey(DbNode),
  }),
);

export type GetDbNodeOutput = typeof GetDbNodeOutput.Type;

export const ListDbNodesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    dbNodes: Schema_Array(DbNodeSummary),
  }),
);

export type ListDbNodesOutput = typeof ListDbNodesOutput.Type;

export const GetExascaleDbStorageVaultOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exascaleDbStorageVault: ExascaleDbStorageVault,
    }),
);

export type GetExascaleDbStorageVaultOutput =
  typeof GetExascaleDbStorageVaultOutput.Type;

export const ListExascaleDbStorageVaultsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      exascaleDbStorageVaults: Schema_Array(ExascaleDbStorageVaultSummary),
    }),
  );

export type ListExascaleDbStorageVaultsOutput =
  typeof ListExascaleDbStorageVaultsOutput.Type;

export const GetOciOnboardingStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(OciOnboardingStatus),
      existingTenancyActivationLink: Schema_optionalKey(Schema_String),
      newTenancyActivationLink: Schema_optionalKey(Schema_String),
      ociIdentityDomain: Schema_optionalKey(OciIdentityDomain),
      autonomousDatabaseOciIntegrationIamRoles: Schema_optionalKey(
        Schema_Array(OciIamRole).check(Schema_isMaxLength(10)),
      ),
      linkedOciTenancyId: Schema_optionalKey(Schema_String),
      linkedOciCompartmentId: Schema_optionalKey(Schema_String),
      subscriptionErrors: Schema_optionalKey(Schema_Array(SubscriptionError)),
    }),
);

export type GetOciOnboardingStatusOutput =
  typeof GetOciOnboardingStatusOutput.Type;

export const ListDbSystemShapesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    dbSystemShapes: Schema_Array(DbSystemShapeSummary),
  }),
);

export type ListDbSystemShapesOutput = typeof ListDbSystemShapesOutput.Type;

export const ListFlexComponentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    flexComponents: Schema_Array(FlexComponentSummary),
  }),
);

export type ListFlexComponentsOutput = typeof ListFlexComponentsOutput.Type;

export const ScheduledOperationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dayOfWeek: DayOfWeek,
    scheduledStartTime: Schema_optionalKey(Schema_String),
    scheduledStopTime: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduledOperationDetails" }),
);

export type ScheduledOperationDetails = typeof ScheduledOperationDetails.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        databaseClone: DatabaseCloneConfiguration,
      }).annotate({ title: "databaseClone" }),
      Schema_Struct({
        restoreFromBackup: RestoreFromBackupConfiguration,
      }).annotate({ title: "restoreFromBackup" }),
      Schema_Struct({
        pointInTimeRestore: PointInTimeRestoreConfiguration,
      }).annotate({ title: "pointInTimeRestore" }),
      Schema_Struct({
        crossRegionDataGuard: CrossRegionDataGuardConfiguration,
      }).annotate({ title: "crossRegionDataGuard" }),
      Schema_Struct({
        crossRegionDisasterRecovery: CrossRegionDisasterRecoveryConfiguration,
      }).annotate({ title: "crossRegionDisasterRecovery" }),
      Schema_Struct({
        cloneToRefreshable: CloneToRefreshableConfiguration,
      }).annotate({ title: "cloneToRefreshable" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration = typeof SourceConfiguration.Type;

export const EncryptionKeyConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          awsEncryptionKey: AwsEncryptionKeyConfigurationInput,
        }).annotate({ title: "awsEncryptionKey" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "EncryptionKeyConfigurationInput" }),
);

export type EncryptionKeyConfigurationInput =
  typeof EncryptionKeyConfigurationInput.Type;

export const EncryptionKeyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        awsEncryptionKey: AwsEncryptionKeyConfiguration,
      }).annotate({ title: "awsEncryptionKey" }),
      Schema_Struct({
        ociEncryptionKey: OciEncryptionKeyConfiguration,
      }).annotate({ title: "ociEncryptionKey" }),
      Schema_Struct({
        okvEncryptionKey: OkvEncryptionKeyConfiguration,
      }).annotate({ title: "okvEncryptionKey" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EncryptionKeyConfiguration" }),
);

export type EncryptionKeyConfiguration = typeof EncryptionKeyConfiguration.Type;

export const AdminPasswordSourceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          customerManagedAwsSecret: CustomerManagedAwsSecretConfigurationInput,
        }).annotate({ title: "customerManagedAwsSecret" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AdminPasswordSourceConfigurationInput" }),
  );

export type AdminPasswordSourceConfigurationInput =
  typeof AdminPasswordSourceConfigurationInput.Type;

export const WalletPasswordSourceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          customerManagedAwsSecret: CustomerManagedAwsSecretConfigurationInput,
        }).annotate({ title: "customerManagedAwsSecret" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "WalletPasswordSourceConfigurationInput" }),
  );

export type WalletPasswordSourceConfigurationInput =
  typeof WalletPasswordSourceConfigurationInput.Type;

export const AdminPasswordSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          customerManagedAwsSecret: CustomerManagedAwsSecretConfiguration,
        }).annotate({ title: "customerManagedAwsSecret" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AdminPasswordSourceConfiguration" }),
  );

export type AdminPasswordSourceConfiguration =
  typeof AdminPasswordSourceConfiguration.Type;

export const WalletPasswordSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          customerManagedAwsSecret: CustomerManagedAwsSecretConfiguration,
        }).annotate({ title: "customerManagedAwsSecret" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "WalletPasswordSourceConfiguration" }),
  );

export type WalletPasswordSourceConfiguration =
  typeof WalletPasswordSourceConfiguration.Type;

export const MaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customActionTimeoutInMins: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(15).annotate({
          expected: "a value greater than or equal to 15",
        }),
        Schema_isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    daysOfWeek: Schema_optionalKey(Schema_Array(DayOfWeek)),
    hoursOfDay: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
    isCustomActionTimeoutEnabled: Schema_optionalKey(Schema_Boolean),
    leadTimeInWeeks: Schema_optionalKey(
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
    months: Schema_optionalKey(Schema_Array(Month)),
    patchingMode: Schema_optionalKey(PatchingModeType),
    preference: Schema_optionalKey(PreferenceType),
    skipRu: Schema_optionalKey(Schema_Boolean),
    weeksOfMonth: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
  }).annotate({ identifier: "MaintenanceWindow" }),
);

export type MaintenanceWindow = typeof MaintenanceWindow.Type;

export const CloudVmCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudVmClusterId: ResourceId,
    displayName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    cloudVmClusterArn: Schema_optionalKey(Schema_String),
    cloudExadataInfrastructureId: Schema_optionalKey(Schema_String),
    cloudExadataInfrastructureArn: Schema_optionalKey(ResourceArn),
    exascaleDbStorageVaultId: Schema_optionalKey(ResourceId),
    exascaleDbStorageVaultArn: Schema_optionalKey(ResourceArn),
    storageManagementType: Schema_optionalKey(StorageManagementType),
    vmFileSystemStorageType: Schema_optionalKey(VmStorageType),
    vmBackupStorageType: Schema_optionalKey(VmStorageType),
    fileSystemConfigurationDetails: Schema_optionalKey(
      Schema_Array(FileSystemConfigurationDetails),
    ),
    clusterName: Schema_optionalKey(Schema_String),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dataCollectionOptions: Schema_optionalKey(DataCollectionOptions),
    dataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServers: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    diskRedundancy: Schema_optionalKey(DiskRedundancy),
    giVersion: Schema_optionalKey(Schema_String),
    hostname: Schema_optionalKey(Schema_String),
    iormConfigCache: Schema_optionalKey(ExadataIormConfig),
    isLocalBackupEnabled: Schema_optionalKey(Schema_Boolean),
    isSparseDiskgroupEnabled: Schema_optionalKey(Schema_Boolean),
    lastUpdateHistoryEntryId: Schema_optionalKey(Schema_String),
    licenseModel: Schema_optionalKey(LicenseModel),
    listenerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    nodeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    domain: Schema_optionalKey(Schema_String),
    scanDnsName: Schema_optionalKey(Schema_String),
    scanDnsRecordId: Schema_optionalKey(Schema_String),
    scanIpIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    shape: Schema_optionalKey(Schema_String),
    sshPublicKeys: Schema_optionalKey(
      Schema_Array(Schema_String.annotate({ format: "password" })),
    ),
    storageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    systemVersion: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeZone: Schema_optionalKey(Schema_String),
    vipIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    odbNetworkId: Schema_optionalKey(ResourceIdOrArn),
    odbNetworkArn: Schema_optionalKey(ResourceArn),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: Schema_optionalKey(ComputeModel),
    iamRoles: Schema_optionalKey(Schema_Array(IamRole)),
  }).annotate({ identifier: "CloudVmCluster" }),
);

export type CloudVmCluster = typeof CloudVmCluster.Type;

export const ExadbVmCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exadbVmClusterId: ResourceIdOrArn,
    clusterName: Schema_optionalKey(ClusterName),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    dataCollectionOptions: Schema_optionalKey(DataCollectionOptions),
    displayName: Schema_optionalKey(ResourceDisplayName),
    domain: Schema_optionalKey(Schema_String),
    enabledEcpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    exadbVmClusterArn: Schema_optionalKey(ResourceArn),
    exascaleDbStorageVaultArn: Schema_optionalKey(ResourceArn),
    exascaleDbStorageVaultId: Schema_optionalKey(ResourceIdOrArn),
    giVersion: Schema_optionalKey(Schema_String),
    gridImageId: Schema_optionalKey(Schema_String),
    gridImageType: Schema_optionalKey(GridImageType),
    hostname: Schema_optionalKey(Hostname),
    iamRoles: Schema_optionalKey(Schema_Array(IamRole)),
    iormConfigCache: Schema_optionalKey(ExadataIormConfig),
    lastUpdateHistoryEntryId: Schema_optionalKey(Schema_String),
    licenseModel: Schema_optionalKey(LicenseModel),
    listenerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    nodeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    odbNetworkArn: Schema_optionalKey(ResourceArn),
    odbNetworkId: Schema_optionalKey(ResourceIdOrArn),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    scanDnsName: Schema_optionalKey(Schema_String),
    scanDnsRecordId: Schema_optionalKey(Schema_String),
    scanIpIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    scanListenerPortTcp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    scanListenerPortTcpSsl: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    shape: Schema_optionalKey(Schema_String),
    shapeAttribute: Schema_optionalKey(ShapeAttribute),
    snapshotFileSystemStorage: Schema_optionalKey(ExadbVmClusterStorageDetails),
    sshPublicKeys: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    systemVersion: Schema_optionalKey(Schema_String),
    timeZone: Schema_optionalKey(Schema_String),
    totalEcpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    totalFileSystemStorage: Schema_optionalKey(ExadbVmClusterStorageDetails),
    vipIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    vmFileSystemStorage: Schema_optionalKey(ExadbVmClusterStorageDetails),
  }).annotate({ identifier: "ExadbVmCluster" }),
);

export type ExadbVmCluster = typeof ExadbVmCluster.Type;

export const CloudVmClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudVmClusterId: ResourceId,
    displayName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    cloudVmClusterArn: Schema_optionalKey(Schema_String),
    cloudExadataInfrastructureId: Schema_optionalKey(Schema_String),
    cloudExadataInfrastructureArn: Schema_optionalKey(ResourceArn),
    exascaleDbStorageVaultId: Schema_optionalKey(ResourceId),
    exascaleDbStorageVaultArn: Schema_optionalKey(ResourceArn),
    storageManagementType: Schema_optionalKey(StorageManagementType),
    vmFileSystemStorageType: Schema_optionalKey(VmStorageType),
    vmBackupStorageType: Schema_optionalKey(VmStorageType),
    fileSystemConfigurationDetails: Schema_optionalKey(
      Schema_Array(FileSystemConfigurationDetails),
    ),
    clusterName: Schema_optionalKey(Schema_String),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dataCollectionOptions: Schema_optionalKey(DataCollectionOptions),
    dataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServers: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    diskRedundancy: Schema_optionalKey(DiskRedundancy),
    giVersion: Schema_optionalKey(Schema_String),
    hostname: Schema_optionalKey(Schema_String),
    iormConfigCache: Schema_optionalKey(ExadataIormConfig),
    isLocalBackupEnabled: Schema_optionalKey(Schema_Boolean),
    isSparseDiskgroupEnabled: Schema_optionalKey(Schema_Boolean),
    lastUpdateHistoryEntryId: Schema_optionalKey(Schema_String),
    licenseModel: Schema_optionalKey(LicenseModel),
    listenerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    nodeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    domain: Schema_optionalKey(Schema_String),
    scanDnsName: Schema_optionalKey(Schema_String),
    scanDnsRecordId: Schema_optionalKey(Schema_String),
    scanIpIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    shape: Schema_optionalKey(Schema_String),
    sshPublicKeys: Schema_optionalKey(
      Schema_Array(Schema_String.annotate({ format: "password" })),
    ),
    storageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    systemVersion: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeZone: Schema_optionalKey(Schema_String),
    vipIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    odbNetworkId: Schema_optionalKey(ResourceIdOrArn),
    odbNetworkArn: Schema_optionalKey(ResourceArn),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: Schema_optionalKey(ComputeModel),
    iamRoles: Schema_optionalKey(Schema_Array(IamRole)),
  }).annotate({ identifier: "CloudVmClusterSummary" }),
);

export type CloudVmClusterSummary = typeof CloudVmClusterSummary.Type;

export const ExadbVmClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exadbVmClusterId: ResourceIdOrArn,
    clusterName: Schema_optionalKey(ClusterName),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    dataCollectionOptions: Schema_optionalKey(DataCollectionOptions),
    displayName: Schema_optionalKey(ResourceDisplayName),
    domain: Schema_optionalKey(Schema_String),
    enabledEcpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    exadbVmClusterArn: Schema_optionalKey(ResourceArn),
    exascaleDbStorageVaultArn: Schema_optionalKey(ResourceArn),
    exascaleDbStorageVaultId: Schema_optionalKey(ResourceIdOrArn),
    giVersion: Schema_optionalKey(Schema_String),
    gridImageId: Schema_optionalKey(Schema_String),
    gridImageType: Schema_optionalKey(GridImageType),
    hostname: Schema_optionalKey(Hostname),
    iamRoles: Schema_optionalKey(Schema_Array(IamRole)),
    iormConfigCache: Schema_optionalKey(ExadataIormConfig),
    lastUpdateHistoryEntryId: Schema_optionalKey(Schema_String),
    licenseModel: Schema_optionalKey(LicenseModel),
    listenerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    nodeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    odbNetworkArn: Schema_optionalKey(ResourceArn),
    odbNetworkId: Schema_optionalKey(ResourceIdOrArn),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    scanDnsName: Schema_optionalKey(Schema_String),
    scanDnsRecordId: Schema_optionalKey(Schema_String),
    scanIpIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    scanListenerPortTcp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    scanListenerPortTcpSsl: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    shape: Schema_optionalKey(Schema_String),
    shapeAttribute: Schema_optionalKey(ShapeAttribute),
    snapshotFileSystemStorage: Schema_optionalKey(ExadbVmClusterStorageDetails),
    sshPublicKeys: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    systemVersion: Schema_optionalKey(Schema_String),
    timeZone: Schema_optionalKey(Schema_String),
    totalEcpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    totalFileSystemStorage: Schema_optionalKey(ExadbVmClusterStorageDetails),
    vipIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    vmFileSystemStorage: Schema_optionalKey(ExadbVmClusterStorageDetails),
  }).annotate({ identifier: "ExadbVmClusterSummary" }),
);

export type ExadbVmClusterSummary = typeof ExadbVmClusterSummary.Type;

export const DbServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbServerId: Schema_optionalKey(ResourceId),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServerPatchingDetails: Schema_optionalKey(DbServerPatchingDetails),
    displayName: Schema_optionalKey(Schema_String),
    exadataInfrastructureId: Schema_optionalKey(Schema_String),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    maxCpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxDbNodeStorageInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxMemoryInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    shape: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    vmClusterIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    computeModel: Schema_optionalKey(ComputeModel),
    autonomousVmClusterIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    autonomousVirtualMachineIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
  }).annotate({ identifier: "DbServer" }),
);

export type DbServer = typeof DbServer.Type;

export const DbServerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbServerId: Schema_optionalKey(ResourceId),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServerPatchingDetails: Schema_optionalKey(DbServerPatchingDetails),
    displayName: Schema_optionalKey(Schema_String),
    exadataInfrastructureId: Schema_optionalKey(Schema_String),
    ocid: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    maxCpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxDbNodeStorageInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxMemoryInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    shape: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    vmClusterIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    computeModel: Schema_optionalKey(ComputeModel),
    autonomousVmClusterIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    autonomousVirtualMachineIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
  }).annotate({ identifier: "DbServerSummary" }),
);

export type DbServerSummary = typeof DbServerSummary.Type;

export const ManagedServices = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceNetworkArn: Schema_optionalKey(ResourceArn),
    resourceGatewayArn: Schema_optionalKey(ResourceArn),
    managedServicesIpv4Cidrs: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    serviceNetworkEndpoint: Schema_optionalKey(ServiceNetworkEndpoint),
    managedS3BackupAccess: Schema_optionalKey(ManagedS3BackupAccess),
    zeroEtlAccess: Schema_optionalKey(ZeroEtlAccess),
    s3Access: Schema_optionalKey(S3Access),
    stsAccess: Schema_optionalKey(StsAccess),
    kmsAccess: Schema_optionalKey(KmsAccess),
    crossRegionS3RestoreSourcesAccess: Schema_optionalKey(
      Schema_Array(CrossRegionS3RestoreSourcesAccess),
    ),
  }).annotate({ identifier: "ManagedServices" }),
);

export type ManagedServices = typeof ManagedServices.Type;

export const GetCloudExadataInfrastructureUnallocatedResourcesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudExadataInfrastructureUnallocatedResources: Schema_optionalKey(
        CloudExadataInfrastructureUnallocatedResources,
      ),
    }),
  );

export type GetCloudExadataInfrastructureUnallocatedResourcesOutput =
  typeof GetCloudExadataInfrastructureUnallocatedResourcesOutput.Type;

export const EncryptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionKeyProvider: Schema_optionalKey(EncryptionKeyProvider),
    encryptionKeyConfiguration: Schema_optionalKey(EncryptionKeyConfiguration),
  }).annotate({ identifier: "EncryptionSummary" }),
);

export type EncryptionSummary = typeof EncryptionSummary.Type;

export const CreateAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      odbNetworkId: Schema_optionalKey(ResourceIdOrArn),
      displayName: Schema_optionalKey(ResourceDisplayName),
      dbName: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(30)),
      ),
      adminPassword: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(30),
        ),
      ),
      computeCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.1).annotate({
            expected: "a value greater than or equal to 0.1",
          }),
          Schema_isLessThanOrEqualTo(512).annotate({
            expected: "a value less than or equal to 512",
          }),
        ),
      ),
      dataStorageSizeInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(384).annotate({
            expected: "a value less than or equal to 384",
          }),
        ),
      ),
      dataStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema_isLessThanOrEqualTo(393216).annotate({
            expected: "a value less than or equal to 393216",
          }),
        ),
      ),
      dbWorkload: Schema_optionalKey(DbWorkload),
      isAutoScalingEnabled: Schema_optionalKey(Schema_Boolean),
      isAutoScalingForStorageEnabled: Schema_optionalKey(Schema_Boolean),
      licenseModel: Schema_optionalKey(LicenseModel),
      characterSet: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      ncharacterSet: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      dbVersion: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      databaseEdition: Schema_optionalKey(DatabaseEdition),
      standbyAllowlistedIpsSource: Schema_optionalKey(
        StandbyAllowlistedIpsSource,
      ),
      autonomousMaintenanceScheduleType: Schema_optionalKey(
        AutonomousMaintenanceScheduleType,
      ),
      backupRetentionPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      byolComputeCountLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
        ),
      ),
      cpuCoreCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
      customerContactsToSendToOCI: Schema_optionalKey(
        Schema_Array(CustomerContact),
      ),
      privateEndpointIp: Schema_optionalKey(Schema_String),
      privateEndpointLabel: Schema_optionalKey(Schema_String),
      resourcePoolLeaderId: Schema_optionalKey(ResourceIdOrArn),
      resourcePoolSummary: Schema_optionalKey(ResourcePoolSummary),
      scheduledOperations: Schema_optionalKey(
        Schema_Array(ScheduledOperationDetails),
      ),
      standbyAllowlistedIps: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      ),
      allowlistedIps: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      ),
      transportableTablespace: Schema_optionalKey(TransportableTablespace),
      isBackupRetentionLocked: Schema_optionalKey(Schema_Boolean),
      isLocalDataGuardEnabled: Schema_optionalKey(Schema_Boolean),
      isMtlsConnectionRequired: Schema_optionalKey(Schema_Boolean),
      dbToolsDetails: Schema_optionalKey(Schema_Array(DatabaseTool)),
      source: Schema_optionalKey(SourceType),
      sourceConfiguration: Schema_optionalKey(SourceConfiguration),
      encryptionKeyProvider: Schema_optionalKey(EncryptionKeyProviderInput),
      encryptionKeyConfiguration: Schema_optionalKey(
        EncryptionKeyConfigurationInput,
      ),
      adminPasswordSource: Schema_optionalKey(AdminPasswordSource),
      adminPasswordSourceConfiguration: Schema_optionalKey(
        AdminPasswordSourceConfigurationInput,
      ),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      tags: Schema_optionalKey(RequestTagMap),
    }),
);

export type CreateAutonomousDatabaseInput =
  typeof CreateAutonomousDatabaseInput.Type;

export const UpdateAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      adminPassword: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(30),
        ),
      ),
      computeCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.1).annotate({
            expected: "a value greater than or equal to 0.1",
          }),
          Schema_isLessThanOrEqualTo(512).annotate({
            expected: "a value less than or equal to 512",
          }),
        ),
      ),
      cpuCoreCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
      dataStorageSizeInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(384).annotate({
            expected: "a value less than or equal to 384",
          }),
        ),
      ),
      dataStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema_isLessThanOrEqualTo(393216).annotate({
            expected: "a value less than or equal to 393216",
          }),
        ),
      ),
      displayName: Schema_optionalKey(ResourceDisplayName),
      dbName: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(30)),
      ),
      dbVersion: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      dbWorkload: Schema_optionalKey(DbWorkload),
      dbToolsDetails: Schema_optionalKey(Schema_Array(DatabaseTool)),
      databaseEdition: Schema_optionalKey(DatabaseEdition),
      licenseModel: Schema_optionalKey(LicenseModel),
      isAutoScalingEnabled: Schema_optionalKey(Schema_Boolean),
      isAutoScalingForStorageEnabled: Schema_optionalKey(Schema_Boolean),
      isBackupRetentionLocked: Schema_optionalKey(Schema_Boolean),
      isLocalDataGuardEnabled: Schema_optionalKey(Schema_Boolean),
      isMtlsConnectionRequired: Schema_optionalKey(Schema_Boolean),
      isRefreshableClone: Schema_optionalKey(Schema_Boolean),
      isDisconnectPeer: Schema_optionalKey(Schema_Boolean),
      backupRetentionPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      byolComputeCountLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
        ),
      ),
      localAdgAutoFailoverMaxDataLossLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
      autonomousMaintenanceScheduleType: Schema_optionalKey(
        AutonomousMaintenanceScheduleType,
      ),
      customerContactsToSendToOCI: Schema_optionalKey(
        Schema_Array(CustomerContact),
      ),
      scheduledOperations: Schema_optionalKey(
        Schema_Array(ScheduledOperationDetails),
      ),
      longTermBackupSchedule: Schema_optionalKey(LongTermBackupSchedule),
      openMode: Schema_optionalKey(OpenMode),
      permissionLevel: Schema_optionalKey(PermissionLevel),
      refreshableMode: Schema_optionalKey(RefreshableMode),
      privateEndpointIp: Schema_optionalKey(Schema_String),
      privateEndpointLabel: Schema_optionalKey(Schema_String),
      peerDbId: Schema_optionalKey(ResourceIdOrArn),
      resourcePoolLeaderId: Schema_optionalKey(ResourceIdOrArn),
      resourcePoolSummary: Schema_optionalKey(ResourcePoolSummary),
      standbyAllowlistedIpsSource: Schema_optionalKey(
        StandbyAllowlistedIpsSource,
      ),
      standbyAllowlistedIps: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      ),
      allowlistedIps: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      ),
      autoRefreshFrequencyInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(3600).annotate({
            expected: "a value greater than or equal to 3600",
          }),
          Schema_isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
      autoRefreshPointLagInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
      timeOfAutoRefreshStart: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      encryptionKeyProvider: Schema_optionalKey(EncryptionKeyProviderInput),
      encryptionKeyConfiguration: Schema_optionalKey(
        EncryptionKeyConfigurationInput,
      ),
      adminPasswordSource: Schema_optionalKey(AdminPasswordSource),
      adminPasswordSourceConfiguration: Schema_optionalKey(
        AdminPasswordSourceConfigurationInput,
      ),
    }),
);

export type UpdateAutonomousDatabaseInput =
  typeof UpdateAutonomousDatabaseInput.Type;

export const CreateAutonomousDatabaseWalletInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      walletType: Schema_optionalKey(WalletType),
      password: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(8),
        ),
      ),
      passwordSource: Schema_optionalKey(WalletPasswordSource),
      passwordSourceConfiguration: Schema_optionalKey(
        WalletPasswordSourceConfigurationInput,
      ),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    }),
  );

export type CreateAutonomousDatabaseWalletInput =
  typeof CreateAutonomousDatabaseWalletInput.Type;

export const AdminPasswordSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adminPasswordSource: Schema_optionalKey(AdminPasswordSource),
    adminPasswordSourceConfiguration: Schema_optionalKey(
      AdminPasswordSourceConfiguration,
    ),
  }).annotate({ identifier: "AdminPasswordSourceSummary" }),
);

export type AdminPasswordSourceSummary = typeof AdminPasswordSourceSummary.Type;

export const WalletPasswordSourceSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      passwordSource: Schema_optionalKey(WalletPasswordSource),
      passwordSourceConfiguration: Schema_optionalKey(
        WalletPasswordSourceConfiguration,
      ),
    }).annotate({ identifier: "WalletPasswordSourceSummary" }),
);

export type WalletPasswordSourceSummary =
  typeof WalletPasswordSourceSummary.Type;

export const CreateCloudAutonomousVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      odbNetworkId: ResourceIdOrArn,
      displayName: ResourceDisplayName,
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      autonomousDataStorageSizeInTBs: Schema_Number.annotate({
        format: "double",
      }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      cpuCoreCountPerNode: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      dbServers: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      ),
      description: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
      isMtlsEnabledVmCluster: Schema_optionalKey(Schema_Boolean),
      licenseModel: Schema_optionalKey(LicenseModel),
      maintenanceWindow: Schema_optionalKey(MaintenanceWindow),
      memoryPerOracleComputeUnitInGBs: Schema_Number.annotate({
        format: "int32",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      scanListenerPortNonTls: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 1521 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1024).annotate({
            expected: "a value greater than or equal to 1024",
          }),
          Schema_isLessThanOrEqualTo(8999).annotate({
            expected: "a value less than or equal to 8999",
          }),
        ),
      ),
      scanListenerPortTls: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 2484 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1024).annotate({
            expected: "a value greater than or equal to 1024",
          }),
          Schema_isLessThanOrEqualTo(8999).annotate({
            expected: "a value less than or equal to 8999",
          }),
        ),
      ),
      tags: Schema_optionalKey(RequestTagMap),
      timeZone: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      totalContainerDatabases: Schema_Number.annotate({
        format: "int32",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
  );

export type CreateCloudAutonomousVmClusterInput =
  typeof CreateCloudAutonomousVmClusterInput.Type;

export const CreateCloudExadataInfrastructureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: ResourceDisplayName,
      shape: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
      availabilityZone: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      availabilityZoneId: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      tags: Schema_optionalKey(RequestTagMap),
      computeCount: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      customerContactsToSendToOCI: Schema_optionalKey(
        Schema_Array(CustomerContact),
      ),
      maintenanceWindow: Schema_optionalKey(MaintenanceWindow),
      storageCount: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      databaseServerType: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
      storageServerType: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    }),
  );

export type CreateCloudExadataInfrastructureInput =
  typeof CreateCloudExadataInfrastructureInput.Type;

export const UpdateCloudExadataInfrastructureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      maintenanceWindow: Schema_optionalKey(MaintenanceWindow),
    }),
  );

export type UpdateCloudExadataInfrastructureInput =
  typeof UpdateCloudExadataInfrastructureInput.Type;

export const CloudAutonomousVmCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudAutonomousVmClusterId: ResourceId,
    cloudAutonomousVmClusterArn: Schema_optionalKey(Schema_String),
    odbNetworkId: Schema_optionalKey(ResourceIdOrArn),
    odbNetworkArn: Schema_optionalKey(ResourceArn),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    displayName: Schema_optionalKey(ResourceDisplayName),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    cloudExadataInfrastructureId: Schema_optionalKey(ResourceIdOrArn),
    cloudExadataInfrastructureArn: Schema_optionalKey(ResourceArn),
    autonomousDataStoragePercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    autonomousDataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    availableAutonomousDataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    availableContainerDatabases: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableCpus: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: Schema_optionalKey(ComputeModel),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    cpuCoreCountPerNode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    cpuPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    dataStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServers: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    description: Schema_optionalKey(Schema_String),
    domain: Schema_optionalKey(Schema_String),
    exadataStorageInTBsLowestScaledValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    hostname: Schema_optionalKey(Schema_String),
    ocid: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    isMtlsEnabledVmCluster: Schema_optionalKey(Schema_Boolean),
    licenseModel: Schema_optionalKey(LicenseModel),
    maintenanceWindow: Schema_optionalKey(MaintenanceWindow),
    maxAcdsLowestScaledValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memoryPerOracleComputeUnitInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    nodeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    nonProvisionableAutonomousContainerDatabases: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    provisionableAutonomousContainerDatabases: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    provisionedAutonomousContainerDatabases: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    provisionedCpus: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    reclaimableCpus: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    reservedCpus: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    scanListenerPortNonTls: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    scanListenerPortTls: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    shape: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDatabaseSslCertificateExpires: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOrdsCertificateExpires: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeZone: Schema_optionalKey(Schema_String),
    totalContainerDatabases: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    iamRoles: Schema_optionalKey(Schema_Array(IamRole)),
  }).annotate({ identifier: "CloudAutonomousVmCluster" }),
);

export type CloudAutonomousVmCluster = typeof CloudAutonomousVmCluster.Type;

export const CloudExadataInfrastructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudExadataInfrastructureId: ResourceIdOrArn,
    displayName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    cloudExadataInfrastructureArn: Schema_optionalKey(Schema_String),
    activatedStorageCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    additionalStorageCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availableStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    availabilityZone: Schema_optionalKey(Schema_String),
    availabilityZoneId: Schema_optionalKey(Schema_String),
    computeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    cpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    customerContactsToSendToOCI: Schema_optionalKey(
      Schema_Array(CustomerContact),
    ),
    dataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    dbServerVersion: Schema_optionalKey(Schema_String),
    lastMaintenanceRunId: Schema_optionalKey(Schema_String),
    maintenanceWindow: Schema_optionalKey(MaintenanceWindow),
    maxCpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxDataStorageInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    maxDbNodeStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxMemoryInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memorySizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    monthlyDbServerVersion: Schema_optionalKey(Schema_String),
    monthlyStorageServerVersion: Schema_optionalKey(Schema_String),
    nextMaintenanceRunId: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    ocid: Schema_optionalKey(Schema_String),
    shape: Schema_optionalKey(Schema_String),
    storageCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    storageServerVersion: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    totalStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    databaseServerType: Schema_optionalKey(Schema_String),
    storageServerType: Schema_optionalKey(Schema_String),
    computeModel: Schema_optionalKey(ComputeModel),
    exascaleConfiguration: Schema_optionalKey(ExascaleConfiguration),
  }).annotate({ identifier: "CloudExadataInfrastructure" }),
);

export type CloudExadataInfrastructure = typeof CloudExadataInfrastructure.Type;

export const CloudAutonomousVmClusterSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      cloudAutonomousVmClusterId: ResourceId,
      cloudAutonomousVmClusterArn: Schema_optionalKey(Schema_String),
      odbNetworkId: Schema_optionalKey(ResourceIdOrArn),
      odbNetworkArn: Schema_optionalKey(ResourceArn),
      ociResourceAnchorName: Schema_optionalKey(Schema_String),
      percentProgress: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      displayName: Schema_optionalKey(ResourceDisplayName),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      cloudExadataInfrastructureId: Schema_optionalKey(ResourceIdOrArn),
      cloudExadataInfrastructureArn: Schema_optionalKey(ResourceArn),
      autonomousDataStoragePercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      autonomousDataStorageSizeInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      availableAutonomousDataStorageSizeInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      availableContainerDatabases: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      availableCpus: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      computeModel: Schema_optionalKey(ComputeModel),
      cpuCoreCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      cpuCoreCountPerNode: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      cpuPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      dataStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      dataStorageSizeInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      dbNodeStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      dbServers: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      ),
      description: Schema_optionalKey(Schema_String),
      domain: Schema_optionalKey(Schema_String),
      exadataStorageInTBsLowestScaledValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      hostname: Schema_optionalKey(Schema_String),
      ocid: Schema_optionalKey(Schema_String),
      ociUrl: Schema_optionalKey(Schema_String),
      isMtlsEnabledVmCluster: Schema_optionalKey(Schema_Boolean),
      licenseModel: Schema_optionalKey(LicenseModel),
      maintenanceWindow: Schema_optionalKey(MaintenanceWindow),
      maxAcdsLowestScaledValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      memoryPerOracleComputeUnitInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      memorySizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      nodeCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      nonProvisionableAutonomousContainerDatabases: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      provisionableAutonomousContainerDatabases: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      provisionedAutonomousContainerDatabases: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      provisionedCpus: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      reclaimableCpus: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      reservedCpus: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      scanListenerPortNonTls: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      scanListenerPortTls: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      shape: Schema_optionalKey(Schema_String),
      createdAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      timeDatabaseSslCertificateExpires: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      timeOrdsCertificateExpires: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      timeZone: Schema_optionalKey(Schema_String),
      totalContainerDatabases: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      iamRoles: Schema_optionalKey(Schema_Array(IamRole)),
    }).annotate({ identifier: "CloudAutonomousVmClusterSummary" }),
);

export type CloudAutonomousVmClusterSummary =
  typeof CloudAutonomousVmClusterSummary.Type;

export const CloudExadataInfrastructureSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      displayName: Schema_optionalKey(Schema_String),
      status: Schema_optionalKey(ResourceStatus),
      statusReason: Schema_optionalKey(Schema_String),
      cloudExadataInfrastructureArn: Schema_optionalKey(Schema_String),
      activatedStorageCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      additionalStorageCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      availableStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      availabilityZone: Schema_optionalKey(Schema_String),
      availabilityZoneId: Schema_optionalKey(Schema_String),
      computeCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      cpuCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      customerContactsToSendToOCI: Schema_optionalKey(
        Schema_Array(CustomerContact),
      ),
      dataStorageSizeInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      dbNodeStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      dbServerVersion: Schema_optionalKey(Schema_String),
      lastMaintenanceRunId: Schema_optionalKey(Schema_String),
      maintenanceWindow: Schema_optionalKey(MaintenanceWindow),
      maxCpuCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      maxDataStorageInTBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxDbNodeStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      maxMemoryInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      memorySizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      monthlyDbServerVersion: Schema_optionalKey(Schema_String),
      monthlyStorageServerVersion: Schema_optionalKey(Schema_String),
      nextMaintenanceRunId: Schema_optionalKey(Schema_String),
      ociResourceAnchorName: Schema_optionalKey(Schema_String),
      ociUrl: Schema_optionalKey(Schema_String),
      ocid: Schema_optionalKey(Schema_String),
      shape: Schema_optionalKey(Schema_String),
      storageCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      storageServerVersion: Schema_optionalKey(Schema_String),
      createdAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      totalStorageSizeInGBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      percentProgress: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      databaseServerType: Schema_optionalKey(Schema_String),
      storageServerType: Schema_optionalKey(Schema_String),
      computeModel: Schema_optionalKey(ComputeModel),
      exascaleConfiguration: Schema_optionalKey(ExascaleConfiguration),
    }).annotate({ identifier: "CloudExadataInfrastructureSummary" }),
  );

export type CloudExadataInfrastructureSummary =
  typeof CloudExadataInfrastructureSummary.Type;

export const GetCloudVmClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudVmCluster: Schema_optionalKey(CloudVmCluster),
  }),
);

export type GetCloudVmClusterOutput = typeof GetCloudVmClusterOutput.Type;

export const GetExadbVmClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exadbVmCluster: ExadbVmCluster,
  }),
);

export type GetExadbVmClusterOutput = typeof GetExadbVmClusterOutput.Type;

export const ListCloudVmClustersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    cloudVmClusters: Schema_Array(CloudVmClusterSummary),
  }),
);

export type ListCloudVmClustersOutput = typeof ListCloudVmClustersOutput.Type;

export const ListExadbVmClustersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    exadbVmClusters: Schema_Array(ExadbVmClusterSummary),
  }),
);

export type ListExadbVmClustersOutput = typeof ListExadbVmClustersOutput.Type;

export const GetDbServerOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbServer: Schema_optionalKey(DbServer),
  }),
);

export type GetDbServerOutput = typeof GetDbServerOutput.Type;

export const ListDbServersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    dbServers: Schema_Array(DbServerSummary),
  }),
);

export type ListDbServersOutput = typeof ListDbServersOutput.Type;

export const OdbNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    odbNetworkId: ResourceIdOrArn,
    displayName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    odbNetworkArn: Schema_optionalKey(Schema_String),
    availabilityZone: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    availabilityZoneId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    clientSubnetCidr: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    backupSubnetCidr: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    customDomainName: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    defaultDnsPrefix: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    peeredCidrs: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    ociNetworkAnchorId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    ociNetworkAnchorUrl: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    ociVcnId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    ociVcnUrl: Schema_optionalKey(Schema_String),
    ociDnsForwardingConfigs: Schema_optionalKey(
      Schema_Array(OciDnsForwardingConfig),
    ),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    managedServices: Schema_optionalKey(ManagedServices),
    ec2PlacementGroupIds: Schema_optionalKey(Schema_Array(ResourceId)),
  }).annotate({ identifier: "OdbNetwork" }),
);

export type OdbNetwork = typeof OdbNetwork.Type;

export const OdbNetworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    odbNetworkId: ResourceIdOrArn,
    displayName: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    odbNetworkArn: Schema_optionalKey(Schema_String),
    availabilityZone: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    availabilityZoneId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    clientSubnetCidr: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    backupSubnetCidr: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    customDomainName: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    defaultDnsPrefix: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    peeredCidrs: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    ociNetworkAnchorId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    ociNetworkAnchorUrl: Schema_optionalKey(Schema_String),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    ociVcnId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    ociVcnUrl: Schema_optionalKey(Schema_String),
    ociDnsForwardingConfigs: Schema_optionalKey(
      Schema_Array(OciDnsForwardingConfig),
    ),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    managedServices: Schema_optionalKey(ManagedServices),
    ec2PlacementGroupIds: Schema_optionalKey(Schema_Array(ResourceId)),
  }).annotate({ identifier: "OdbNetworkSummary" }),
);

export type OdbNetworkSummary = typeof OdbNetworkSummary.Type;

export const AutonomousDatabase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autonomousDatabaseId: Schema_optionalKey(ResourceIdOrArn),
    autonomousDatabaseArn: Schema_optionalKey(ResourceArn),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ocid: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    displayName: Schema_optionalKey(Schema_String),
    dbName: Schema_optionalKey(Schema_String),
    sourceId: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(AutonomousDatabaseResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    databaseType: Schema_optionalKey(DatabaseType),
    dbVersion: Schema_optionalKey(Schema_String),
    dbWorkload: Schema_optionalKey(DbWorkload),
    characterSet: Schema_optionalKey(Schema_String),
    ncharacterSet: Schema_optionalKey(Schema_String),
    databaseEdition: Schema_optionalKey(DatabaseEdition),
    licenseModel: Schema_optionalKey(LicenseModel),
    openMode: Schema_optionalKey(OpenMode),
    permissionLevel: Schema_optionalKey(PermissionLevel),
    isMtlsConnectionRequired: Schema_optionalKey(Schema_Boolean),
    autonomousMaintenanceScheduleType: Schema_optionalKey(
      AutonomousMaintenanceScheduleType,
    ),
    netServicesArchitecture: Schema_optionalKey(NetServicesArchitecture),
    availableUpgradeVersions: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    byolComputeCountLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    connectionStringDetails: Schema_optionalKey(
      AutonomousDatabaseConnectionStrings,
    ),
    serviceConsoleUrl: Schema_optionalKey(Schema_String),
    sqlWebDeveloperUrl: Schema_optionalKey(Schema_String),
    customerContacts: Schema_optionalKey(Schema_Array(CustomerContact)),
    apexDetails: Schema_optionalKey(AutonomousDatabaseApex),
    standbyDb: Schema_optionalKey(DatabaseStandbySummary),
    localStandbyDb: Schema_optionalKey(DatabaseStandbySummary),
    dataSafeStatus: Schema_optionalKey(DataSafeStatus),
    databaseManagementStatus: Schema_optionalKey(DatabaseManagementStatus),
    operationsInsightsStatus: Schema_optionalKey(OperationsInsightsStatus),
    availabilityZone: Schema_optionalKey(Schema_String),
    availabilityZoneId: Schema_optionalKey(Schema_String),
    maintenanceTargetComponent: Schema_optionalKey(Schema_String),
    connectionUrls: Schema_optionalKey(AutonomousDatabaseConnectionUrls),
    dbToolsDetails: Schema_optionalKey(Schema_Array(DatabaseTool)),
    scheduledOperations: Schema_optionalKey(
      Schema_Array(ScheduledOperationDetails),
    ),
    resourcePoolLeaderId: Schema_optionalKey(Schema_String),
    computeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: Schema_optionalKey(ComputeModel),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memoryPerOracleComputeUnitInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    provisionableCpus: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
    isAutoScalingEnabled: Schema_optionalKey(Schema_Boolean),
    dataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dataStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    usedDataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    usedDataStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    actualUsedDataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    allocatedStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    inMemoryAreaInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isAutoScalingForStorageEnabled: Schema_optionalKey(Schema_Boolean),
    odbNetworkId: Schema_optionalKey(ResourceId),
    odbNetworkArn: Schema_optionalKey(ResourceArn),
    privateEndpoint: Schema_optionalKey(Schema_String),
    privateEndpointIp: Schema_optionalKey(Schema_String),
    privateEndpointLabel: Schema_optionalKey(Schema_String),
    allowlistedIps: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    standbyAllowlistedIps: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    standbyAllowlistedIpsSource: Schema_optionalKey(
      StandbyAllowlistedIpsSource,
    ),
    isLocalDataGuardEnabled: Schema_optionalKey(Schema_Boolean),
    isRemoteDataGuardEnabled: Schema_optionalKey(Schema_Boolean),
    localDisasterRecoveryType: Schema_optionalKey(DisasterRecoveryType),
    role: Schema_optionalKey(DataGuardRole),
    peerDbIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    failedDataRecoveryInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    localAdgAutoFailoverMaxDataLossLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    remoteDisasterRecoveryConfiguration: Schema_optionalKey(
      DisasterRecoveryConfiguration,
    ),
    isRefreshableClone: Schema_optionalKey(Schema_Boolean),
    refreshableMode: Schema_optionalKey(RefreshableMode),
    refreshableStatus: Schema_optionalKey(RefreshableStatus),
    autoRefreshFrequencyInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    autoRefreshPointLagInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isReconnectCloneEnabled: Schema_optionalKey(Schema_Boolean),
    cloneTableSpaceList: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
    backupRetentionPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    longTermBackupSchedule: Schema_optionalKey(LongTermBackupSchedule),
    isBackupRetentionLocked: Schema_optionalKey(Schema_Boolean),
    totalBackupStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    resourcePoolSummary: Schema_optionalKey(ResourcePoolSummary),
    encryptionSummary: Schema_optionalKey(EncryptionSummary),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastBackup: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceBegin: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceEnd: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeLocalDataGuardEnabled: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDataGuardRoleChanged: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastSwitchover: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastFailover: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastRefresh: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastRefreshPoint: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfNextRefresh: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfAutoRefreshStart: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDeletionOfFreeAutonomousDatabase: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeReclamationOfFreeAutonomousDatabase: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDisasterRecoveryRoleChanged: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeUntilReconnectCloneEnabled: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    nextLongTermBackupTimeStamp: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeUndeleted: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    adminPasswordSourceSummary: Schema_optionalKey(AdminPasswordSourceSummary),
  }).annotate({ identifier: "AutonomousDatabase" }),
);

export type AutonomousDatabase = typeof AutonomousDatabase.Type;

export const AutonomousDatabaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autonomousDatabaseId: Schema_optionalKey(ResourceIdOrArn),
    autonomousDatabaseArn: Schema_optionalKey(ResourceArn),
    ociResourceAnchorName: Schema_optionalKey(Schema_String),
    percentProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ocid: Schema_optionalKey(Schema_String),
    ociUrl: Schema_optionalKey(Schema_String),
    displayName: Schema_optionalKey(Schema_String),
    dbName: Schema_optionalKey(Schema_String),
    sourceId: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(AutonomousDatabaseResourceStatus),
    statusReason: Schema_optionalKey(Schema_String),
    databaseType: Schema_optionalKey(DatabaseType),
    dbVersion: Schema_optionalKey(Schema_String),
    dbWorkload: Schema_optionalKey(DbWorkload),
    characterSet: Schema_optionalKey(Schema_String),
    ncharacterSet: Schema_optionalKey(Schema_String),
    databaseEdition: Schema_optionalKey(DatabaseEdition),
    licenseModel: Schema_optionalKey(LicenseModel),
    openMode: Schema_optionalKey(OpenMode),
    permissionLevel: Schema_optionalKey(PermissionLevel),
    isMtlsConnectionRequired: Schema_optionalKey(Schema_Boolean),
    autonomousMaintenanceScheduleType: Schema_optionalKey(
      AutonomousMaintenanceScheduleType,
    ),
    netServicesArchitecture: Schema_optionalKey(NetServicesArchitecture),
    availableUpgradeVersions: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    byolComputeCountLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    connectionStringDetails: Schema_optionalKey(
      AutonomousDatabaseConnectionStrings,
    ),
    serviceConsoleUrl: Schema_optionalKey(Schema_String),
    sqlWebDeveloperUrl: Schema_optionalKey(Schema_String),
    customerContacts: Schema_optionalKey(Schema_Array(CustomerContact)),
    apexDetails: Schema_optionalKey(AutonomousDatabaseApex),
    standbyDb: Schema_optionalKey(DatabaseStandbySummary),
    localStandbyDb: Schema_optionalKey(DatabaseStandbySummary),
    dataSafeStatus: Schema_optionalKey(DataSafeStatus),
    databaseManagementStatus: Schema_optionalKey(DatabaseManagementStatus),
    operationsInsightsStatus: Schema_optionalKey(OperationsInsightsStatus),
    availabilityZone: Schema_optionalKey(Schema_String),
    availabilityZoneId: Schema_optionalKey(Schema_String),
    maintenanceTargetComponent: Schema_optionalKey(Schema_String),
    connectionUrls: Schema_optionalKey(AutonomousDatabaseConnectionUrls),
    dbToolsDetails: Schema_optionalKey(Schema_Array(DatabaseTool)),
    scheduledOperations: Schema_optionalKey(
      Schema_Array(ScheduledOperationDetails),
    ),
    resourcePoolLeaderId: Schema_optionalKey(Schema_String),
    computeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: Schema_optionalKey(ComputeModel),
    cpuCoreCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memoryPerOracleComputeUnitInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    provisionableCpus: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
    isAutoScalingEnabled: Schema_optionalKey(Schema_Boolean),
    dataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dataStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    usedDataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    usedDataStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    actualUsedDataStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    allocatedStorageSizeInTBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    inMemoryAreaInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isAutoScalingForStorageEnabled: Schema_optionalKey(Schema_Boolean),
    odbNetworkId: Schema_optionalKey(ResourceId),
    odbNetworkArn: Schema_optionalKey(ResourceArn),
    privateEndpoint: Schema_optionalKey(Schema_String),
    privateEndpointIp: Schema_optionalKey(Schema_String),
    privateEndpointLabel: Schema_optionalKey(Schema_String),
    allowlistedIps: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    standbyAllowlistedIps: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    standbyAllowlistedIpsSource: Schema_optionalKey(
      StandbyAllowlistedIpsSource,
    ),
    isLocalDataGuardEnabled: Schema_optionalKey(Schema_Boolean),
    isRemoteDataGuardEnabled: Schema_optionalKey(Schema_Boolean),
    localDisasterRecoveryType: Schema_optionalKey(DisasterRecoveryType),
    role: Schema_optionalKey(DataGuardRole),
    peerDbIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1024),
      ),
    ),
    failedDataRecoveryInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    localAdgAutoFailoverMaxDataLossLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    remoteDisasterRecoveryConfiguration: Schema_optionalKey(
      DisasterRecoveryConfiguration,
    ),
    isRefreshableClone: Schema_optionalKey(Schema_Boolean),
    refreshableMode: Schema_optionalKey(RefreshableMode),
    refreshableStatus: Schema_optionalKey(RefreshableStatus),
    autoRefreshFrequencyInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    autoRefreshPointLagInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    isReconnectCloneEnabled: Schema_optionalKey(Schema_Boolean),
    cloneTableSpaceList: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
    backupRetentionPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    longTermBackupSchedule: Schema_optionalKey(LongTermBackupSchedule),
    isBackupRetentionLocked: Schema_optionalKey(Schema_Boolean),
    totalBackupStorageSizeInGBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    resourcePoolSummary: Schema_optionalKey(ResourcePoolSummary),
    encryptionSummary: Schema_optionalKey(EncryptionSummary),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastBackup: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceBegin: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceEnd: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeLocalDataGuardEnabled: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDataGuardRoleChanged: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastSwitchover: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastFailover: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastRefresh: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastRefreshPoint: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfNextRefresh: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfAutoRefreshStart: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDeletionOfFreeAutonomousDatabase: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeReclamationOfFreeAutonomousDatabase: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDisasterRecoveryRoleChanged: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeUntilReconnectCloneEnabled: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    nextLongTermBackupTimeStamp: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeUndeleted: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    adminPasswordSourceSummary: Schema_optionalKey(AdminPasswordSourceSummary),
  }).annotate({ identifier: "AutonomousDatabaseSummary" }),
);

export type AutonomousDatabaseSummary = typeof AutonomousDatabaseSummary.Type;

export const AutonomousDatabaseWalletDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(AutonomousDatabaseWalletStatus),
      timeRotated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      passwordSourceSummary: Schema_optionalKey(WalletPasswordSourceSummary),
    }).annotate({ identifier: "AutonomousDatabaseWalletDetails" }),
);

export type AutonomousDatabaseWalletDetails =
  typeof AutonomousDatabaseWalletDetails.Type;

export const GetCloudAutonomousVmClusterOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudAutonomousVmCluster: Schema_optionalKey(CloudAutonomousVmCluster),
    }),
  );

export type GetCloudAutonomousVmClusterOutput =
  typeof GetCloudAutonomousVmClusterOutput.Type;

export const GetCloudExadataInfrastructureOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudExadataInfrastructure: Schema_optionalKey(
        CloudExadataInfrastructure,
      ),
    }),
  );

export type GetCloudExadataInfrastructureOutput =
  typeof GetCloudExadataInfrastructureOutput.Type;

export const ListCloudAutonomousVmClustersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      cloudAutonomousVmClusters: Schema_Array(CloudAutonomousVmClusterSummary),
    }),
  );

export type ListCloudAutonomousVmClustersOutput =
  typeof ListCloudAutonomousVmClustersOutput.Type;

export const ListCloudExadataInfrastructuresOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      cloudExadataInfrastructures: Schema_Array(
        CloudExadataInfrastructureSummary,
      ),
    }),
  );

export type ListCloudExadataInfrastructuresOutput =
  typeof ListCloudExadataInfrastructuresOutput.Type;

export const GetOdbNetworkOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    odbNetwork: Schema_optionalKey(OdbNetwork),
  }),
);

export type GetOdbNetworkOutput = typeof GetOdbNetworkOutput.Type;

export const ListOdbNetworksOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    odbNetworks: Schema_Array(OdbNetworkSummary),
  }),
);

export type ListOdbNetworksOutput = typeof ListOdbNetworksOutput.Type;

export const GetAutonomousDatabaseOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autonomousDatabase: AutonomousDatabase,
    }),
);

export type GetAutonomousDatabaseOutput =
  typeof GetAutonomousDatabaseOutput.Type;

export const ListAutonomousDatabaseClonesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      autonomousDatabaseClones: Schema_Array(AutonomousDatabaseSummary),
    }),
  );

export type ListAutonomousDatabaseClonesOutput =
  typeof ListAutonomousDatabaseClonesOutput.Type;

export const ListAutonomousDatabasesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      autonomousDatabases: Schema_Array(AutonomousDatabaseSummary),
    }),
);

export type ListAutonomousDatabasesOutput =
  typeof ListAutonomousDatabasesOutput.Type;

export const GetAutonomousDatabaseWalletDetailsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autonomousDatabaseWalletDetails: AutonomousDatabaseWalletDetails,
    }),
  );

export type GetAutonomousDatabaseWalletDetailsOutput =
  typeof GetAutonomousDatabaseWalletDetailsOutput.Type;
