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
  isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-[a-z]?|aws-iso):odb:[a-z0-9-]+:\\d{12}:(?:cloud-vm-cluster|cloud-autonomous-vm-cluster|exadb-vm-cluster)\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\/.=-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{12}:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_~.-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+\\/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_](?!.*--)[a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:(?:\\d|[01]?\\d\\d|2[0-4]\\d|25[0-5])\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d|\\d)\\/(?:[1-2][0-9]|3[0-2]|[0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rtb-[a-z0-9]{8,17}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+\\/[a-z0-9-_]{6,64}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:./-]+$", "u")),
);

export const AcceptMarketplaceRegistrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      marketplaceRegistrationToken: Schema_String,
    }),
  );

export type AcceptMarketplaceRegistrationInput =
  typeof AcceptMarketplaceRegistrationInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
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
    Struct({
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
    Struct({
      autonomousDatabaseWalletFile: Schema_String,
    }),
  );

export type CreateAutonomousDatabaseWalletOutput =
  typeof CreateAutonomousDatabaseWalletOutput.Type;

export const GetOciOnboardingStatusInput = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type GetOciOnboardingStatusInput =
  typeof GetOciOnboardingStatusInput.Type;

export const ListAutonomousDatabasesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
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
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
    availabilityZone: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    availabilityZoneId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    shapeFamily: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
  }),
);

export type ListDbSystemShapesInput = typeof ListDbSystemShapesInput.Type;

export const ListFlexComponentsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
    shape: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
  }),
);

export type ListFlexComponentsInput = typeof ListFlexComponentsInput.Type;

export const ListGiMinorVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    giVersion: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
    shapeFamily: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    availabilityZone: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    availabilityZoneId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
  }),
);

export type ListGiMinorVersionsInput = typeof ListGiMinorVersionsInput.Type;

export const ListGiVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
    shape: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
  }),
);

export type ListGiVersionsInput = typeof ListGiVersionsInput.Type;

export const ListOdbNetworksInput = ListAutonomousDatabasesInput;

export type ListOdbNetworksInput = typeof ListOdbNetworksInput.Type;

export const ListSystemVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
    giVersion: Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
    shape: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }),
);

export type ListSystemVersionsInput = typeof ListSystemVersionsInput.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unknownOperation"),
    Literal("cannotParse"),
    Literal("fieldValidationFailed"),
    Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const SupportedAwsIntegration = /* @__PURE__ */ initializeSchema(() =>
  Literal("KmsTde").annotate({ identifier: "SupportedAwsIntegration" }),
);

export type SupportedAwsIntegration = typeof SupportedAwsIntegration.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("FAILED"),
    Literal("PROVISIONING"),
    Literal("TERMINATED"),
    Literal("TERMINATING"),
    Literal("UPDATING"),
    Literal("MAINTENANCE_IN_PROGRESS"),
  ]).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const ResourceIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "ResourceIdOrArn" }),
  ),
);

export type ResourceIdOrArn = typeof ResourceIdOrArn.Type;

export const ResourceDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_7.annotate({ identifier: "ResourceDisplayName" }),
  ),
);

export type ResourceDisplayName = typeof ResourceDisplayName.Type;

export const DbWorkload = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OLTP"),
    Literal("AJD"),
    Literal("APEX"),
    Literal("LH"),
  ]).annotate({ identifier: "DbWorkload" }),
);

export type DbWorkload = typeof DbWorkload.Type;

export const LicenseModel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BRING_YOUR_OWN_LICENSE"),
    Literal("LICENSE_INCLUDED"),
  ]).annotate({ identifier: "LicenseModel" }),
);

export type LicenseModel = typeof LicenseModel.Type;

export const DatabaseEdition = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD_EDITION"), Literal("ENTERPRISE_EDITION")]).annotate({
    identifier: "DatabaseEdition",
  }),
);

export type DatabaseEdition = typeof DatabaseEdition.Type;

export const StandbyAllowlistedIpsSource = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PRIMARY"),
      Literal("SEPARATE"),
      Literal("NOT_APPLICABLE"),
    ]).annotate({ identifier: "StandbyAllowlistedIpsSource" }),
);

export type StandbyAllowlistedIpsSource =
  typeof StandbyAllowlistedIpsSource.Type;

export const AutonomousMaintenanceScheduleType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("EARLY"), Literal("REGULAR")]).annotate({
      identifier: "AutonomousMaintenanceScheduleType",
    }),
  );

export type AutonomousMaintenanceScheduleType =
  typeof AutonomousMaintenanceScheduleType.Type;

export const CustomerContact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    email: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(320),
      ),
    ),
  }).annotate({ identifier: "CustomerContact" }),
);

export type CustomerContact = typeof CustomerContact.Type;

export const ResourcePoolSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isDisabled: optionalKey(Schema_Boolean),
    poolSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    poolStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableStorageCapacityInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    totalComputeCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableComputeCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ResourcePoolSummary" }),
);

export type ResourcePoolSummary = typeof ResourcePoolSummary.Type;

export const TransportableTablespace = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ttsBundleUrl: optionalKey(Schema_String),
  }).annotate({ identifier: "TransportableTablespace" }),
);

export type TransportableTablespace = typeof TransportableTablespace.Type;

export const DatabaseTool = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isEnabled: optionalKey(Schema_Boolean),
    name: optionalKey(Schema_String),
    computeCount: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    maxIdleTimeInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "DatabaseTool" }),
);

export type DatabaseTool = typeof DatabaseTool.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NONE"),
    Literal("DATABASE"),
    Literal("BACKUP_FROM_ID"),
    Literal("BACKUP_FROM_TIMESTAMP"),
    Literal("CROSS_REGION_DATAGUARD"),
    Literal("CROSS_REGION_DISASTER_RECOVERY"),
    Literal("CLONE_TO_REFRESHABLE"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const EncryptionKeyProviderInput = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ORACLE_MANAGED"), Literal("AWS_KMS")]).annotate({
    identifier: "EncryptionKeyProviderInput",
  }),
);

export type EncryptionKeyProviderInput = typeof EncryptionKeyProviderInput.Type;

export const AdminPasswordSource = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CUSTOMER_MANAGED_AWS_SECRET"),
    Literal("API_REQUEST_PARAMETER"),
  ]).annotate({ identifier: "AdminPasswordSource" }),
);

export type AdminPasswordSource = typeof AdminPasswordSource.Type;

export const AutonomousDatabaseResourceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("AVAILABLE"),
      Literal("FAILED"),
      Literal("PROVISIONING"),
      Literal("TERMINATED"),
      Literal("TERMINATING"),
      Literal("UPDATING"),
      Literal("MAINTENANCE_IN_PROGRESS"),
      Literal("STOPPING"),
      Literal("STOPPED"),
      Literal("STARTING"),
      Literal("UNAVAILABLE"),
      Literal("RESTORE_IN_PROGRESS"),
      Literal("RESTORE_FAILED"),
      Literal("BACKUP_IN_PROGRESS"),
      Literal("SCALE_IN_PROGRESS"),
      Literal("AVAILABLE_NEEDS_ATTENTION"),
      Literal("RESTARTING"),
      Literal("RECREATING"),
      Literal("ROLE_CHANGE_IN_PROGRESS"),
      Literal("UPGRADING"),
      Literal("INACCESSIBLE"),
      Literal("STANDBY"),
    ]).annotate({ identifier: "AutonomousDatabaseResourceStatus" }),
  );

export type AutonomousDatabaseResourceStatus =
  typeof AutonomousDatabaseResourceStatus.Type;

export const WalletType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REGIONAL"), Literal("INSTANCE")]).annotate({
    identifier: "WalletType",
  }),
);

export type WalletType = typeof WalletType.Type;

export const WalletPasswordSource = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CUSTOMER_MANAGED_AWS_SECRET"),
    Literal("API_REQUEST_PARAMETER"),
  ]).annotate({ identifier: "WalletPasswordSource" }),
);

export type WalletPasswordSource = typeof WalletPasswordSource.Type;

export const VmStorageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LOCAL"), Literal("EXASCALE")]).annotate({
    identifier: "VmStorageType",
  }),
);

export type VmStorageType = typeof VmStorageType.Type;

export const FileSystemConfigurationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      mountPoint: optionalKey(Schema_String),
      fileSystemSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "FileSystemConfigurationDetails" }),
);

export type FileSystemConfigurationDetails =
  typeof FileSystemConfigurationDetails.Type;

export const Hostname = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(12),
    schemaPattern_8.annotate({ identifier: "Hostname" }),
  ),
);

export type Hostname = typeof Hostname.Type;

export const ClusterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(11),
    schemaPattern_9.annotate({ identifier: "ClusterName" }),
  ),
);

export type ClusterName = typeof ClusterName.Type;

export const DataCollectionOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isDiagnosticsEventsEnabled: optionalKey(Schema_Boolean),
    isHealthMonitoringEnabled: optionalKey(Schema_Boolean),
    isIncidentLogsEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DataCollectionOptions" }),
);

export type DataCollectionOptions = typeof DataCollectionOptions.Type;

export const ShapeAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SMART_STORAGE"), Literal("BLOCK_STORAGE")]).annotate({
    identifier: "ShapeAttribute",
  }),
);

export type ShapeAttribute = typeof ShapeAttribute.Type;

export const Access = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "Access",
  }),
);

export type Access = typeof Access.Type;

export const PolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(20480).annotate({ identifier: "PolicyDocument" }),
  ),
);

export type PolicyDocument = typeof PolicyDocument.Type;

export const PeeredCidr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(18),
    schemaPattern_10.annotate({ identifier: "PeeredCidr" }),
  ),
);

export type PeeredCidr = typeof PeeredCidr.Type;

export const PeerNetworkRouteTableId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "PeerNetworkRouteTableId" }),
  ),
);

export type PeerNetworkRouteTableId = typeof PeerNetworkRouteTableId.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const OciOnboardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOT_STARTED"),
    Literal("PENDING_LINK_GENERATION"),
    Literal("PENDING_CUSTOMER_ACTION"),
    Literal("PENDING_INITIALIZATION"),
    Literal("ACTIVATING"),
    Literal("ACTIVE_IN_HOME_REGION"),
    Literal("ACTIVE"),
    Literal("ACTIVE_LIMITED"),
    Literal("FAILED"),
    Literal("PUBLIC_OFFER_UNSUPPORTED"),
    Literal("SUSPENDED"),
    Literal("CANCELED"),
  ]).annotate({ identifier: "OciOnboardingStatus" }),
);

export type OciOnboardingStatus = typeof OciOnboardingStatus.Type;

export const SubscriptionError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "SubscriptionError" }),
);

export type SubscriptionError = typeof SubscriptionError.Type;

export const AutonomousDatabaseBackupStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ACTIVE"),
      Literal("CREATING"),
      Literal("UPDATING"),
      Literal("DELETING"),
      Literal("FAILED"),
    ]).annotate({ identifier: "AutonomousDatabaseBackupStatus" }),
);

export type AutonomousDatabaseBackupStatus =
  typeof AutonomousDatabaseBackupStatus.Type;

export const AutonomousDatabaseBackupType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INCREMENTAL"),
      Literal("FULL"),
      Literal("LONGTERM"),
      Literal("VIRTUAL_FULL"),
      Literal("CUMULATIVE_INCREMENTAL"),
      Literal("ROLL_FORWARD_IMAGE_COPY"),
    ]).annotate({ identifier: "AutonomousDatabaseBackupType" }),
);

export type AutonomousDatabaseBackupType =
  typeof AutonomousDatabaseBackupType.Type;

export const CharacterSetType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DATABASE"), Literal("NATIONAL")]).annotate({
    identifier: "characterSetType",
  }),
);

export type CharacterSetType = typeof CharacterSetType.Type;

export const AutonomousDatabaseCharacterSetSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      characterSet: optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabaseCharacterSetSummary" }),
  );

export type AutonomousDatabaseCharacterSetSummary =
  typeof AutonomousDatabaseCharacterSetSummary.Type;

export const ExascaleDbStorageVaultType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EXASCALE_INFRASTRUCTURE"),
    Literal("DEDICATED_INFRASTRUCTURE"),
  ]).annotate({ identifier: "ExascaleDbStorageVaultType" }),
);

export type ExascaleDbStorageVaultType = typeof ExascaleDbStorageVaultType.Type;

export const GiMinorVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String,
    gridImageId: optionalKey(Schema_String),
  }).annotate({ identifier: "GiMinorVersionSummary" }),
);

export type GiMinorVersionSummary = typeof GiMinorVersionSummary.Type;

export const GiVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(Schema_String),
  }).annotate({ identifier: "GiVersionSummary" }),
);

export type GiVersionSummary = typeof GiVersionSummary.Type;

export const SystemVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    giVersion: optionalKey(Schema_String),
    shape: optionalKey(Schema_String),
    systemVersions: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
  }).annotate({ identifier: "SystemVersionSummary" }),
);

export type SystemVersionSummary = typeof SystemVersionSummary.Type;

export const DbNodeResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("FAILED"),
    Literal("PROVISIONING"),
    Literal("TERMINATED"),
    Literal("TERMINATING"),
    Literal("UPDATING"),
    Literal("STOPPING"),
    Literal("STOPPED"),
    Literal("STARTING"),
  ]).annotate({ identifier: "DbNodeResourceStatus" }),
);

export type DbNodeResourceStatus = typeof DbNodeResourceStatus.Type;

export const RefreshableStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REFRESHING"), Literal("NOT_REFRESHING")]).annotate({
    identifier: "RefreshableStatus",
  }),
);

export type RefreshableStatus = typeof RefreshableStatus.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const OpenMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("READ_ONLY"), Literal("READ_WRITE")]).annotate({
    identifier: "OpenMode",
  }),
);

export type OpenMode = typeof OpenMode.Type;

export const PermissionLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RESTRICTED"), Literal("UNRESTRICTED")]).annotate({
    identifier: "PermissionLevel",
  }),
);

export type PermissionLevel = typeof PermissionLevel.Type;

export const RefreshableMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTOMATIC"), Literal("MANUAL")]).annotate({
    identifier: "RefreshableMode",
  }),
);

export type RefreshableMode = typeof RefreshableMode.Type;

export const UpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ROLLING_APPLY"),
    Literal("NON_ROLLING_APPLY"),
    Literal("PRECHECK"),
    Literal("ROLLBACK"),
  ]).annotate({ identifier: "UpdateAction" }),
);

export type UpdateAction = typeof UpdateAction.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const PatchingModeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ROLLING"), Literal("NONROLLING")]).annotate({
    identifier: "PatchingModeType",
  }),
);

export type PatchingModeType = typeof PatchingModeType.Type;

export const PreferenceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NO_PREFERENCE"), Literal("CUSTOM_PREFERENCE")]).annotate({
    identifier: "PreferenceType",
  }),
);

export type PreferenceType = typeof PreferenceType.Type;

export const DatabaseType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REGULAR"), Literal("CLONE")]).annotate({
    identifier: "DatabaseType",
  }),
);

export type DatabaseType = typeof DatabaseType.Type;

export const NetServicesArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DEDICATED"), Literal("SHARED")]).annotate({
    identifier: "NetServicesArchitecture",
  }),
);

export type NetServicesArchitecture = typeof NetServicesArchitecture.Type;

export const AutonomousDatabaseApex = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apexVersion: optionalKey(Schema_String),
    ordsVersion: optionalKey(Schema_String),
  }).annotate({ identifier: "AutonomousDatabaseApex" }),
);

export type AutonomousDatabaseApex = typeof AutonomousDatabaseApex.Type;

export const DataSafeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REGISTERING"),
    Literal("REGISTERED"),
    Literal("DEREGISTERING"),
    Literal("NOT_REGISTERED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "DataSafeStatus" }),
);

export type DataSafeStatus = typeof DataSafeStatus.Type;

export const DatabaseManagementStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("ENABLED"),
    Literal("DISABLING"),
    Literal("NOT_ENABLED"),
    Literal("FAILED_ENABLING"),
    Literal("FAILED_DISABLING"),
  ]).annotate({ identifier: "DatabaseManagementStatus" }),
);

export type DatabaseManagementStatus = typeof DatabaseManagementStatus.Type;

export const OperationsInsightsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("ENABLED"),
    Literal("DISABLING"),
    Literal("NOT_ENABLED"),
    Literal("FAILED_ENABLING"),
    Literal("FAILED_DISABLING"),
  ]).annotate({ identifier: "OperationsInsightsStatus" }),
);

export type OperationsInsightsStatus = typeof OperationsInsightsStatus.Type;

export const AutonomousDatabaseConnectionUrls =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      apexUrl: optionalKey(Schema_String),
      databaseTransformsUrl: optionalKey(Schema_String),
      graphStudioUrl: optionalKey(Schema_String),
      machineLearningNotebookUrl: optionalKey(Schema_String),
      machineLearningUserManagementUrl: optionalKey(Schema_String),
      mongoDbUrl: optionalKey(Schema_String),
      ordsUrl: optionalKey(Schema_String),
      spatialStudioUrl: optionalKey(Schema_String),
      sqlDevWebUrl: optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabaseConnectionUrls" }),
  );

export type AutonomousDatabaseConnectionUrls =
  typeof AutonomousDatabaseConnectionUrls.Type;

export const ComputeModel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ECPU"), Literal("OCPU")]).annotate({
    identifier: "ComputeModel",
  }),
);

export type ComputeModel = typeof ComputeModel.Type;

export const DisasterRecoveryType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ADG"), Literal("BACKUP_BASED")]).annotate({
    identifier: "DisasterRecoveryType",
  }),
);

export type DisasterRecoveryType = typeof DisasterRecoveryType.Type;

export const DataGuardRole = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PRIMARY"),
    Literal("STANDBY"),
    Literal("DISABLED_STANDBY"),
    Literal("BACKUP_COPY"),
    Literal("SNAPSHOT_STANDBY"),
  ]).annotate({ identifier: "DataGuardRole" }),
);

export type DataGuardRole = typeof DataGuardRole.Type;

export const AutonomousDatabaseWalletStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ACTIVE"), Literal("UPDATING")]).annotate({
      identifier: "AutonomousDatabaseWalletStatus",
    }),
);

export type AutonomousDatabaseWalletStatus =
  typeof AutonomousDatabaseWalletStatus.Type;

export const ExascaleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    totalVmStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableVmStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ExascaleConfiguration" }),
);

export type ExascaleConfiguration = typeof ExascaleConfiguration.Type;

export const StorageManagementType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASM"), Literal("EXASCALE")]).annotate({
    identifier: "StorageManagementType",
  }),
);

export type StorageManagementType = typeof StorageManagementType.Type;

export const DiskRedundancy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HIGH"), Literal("NORMAL")]).annotate({
    identifier: "DiskRedundancy",
  }),
);

export type DiskRedundancy = typeof DiskRedundancy.Type;

export const DbNodeMaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("VMDB_REBOOT_MIGRATION").annotate({
    identifier: "DbNodeMaintenanceType",
  }),
);

export type DbNodeMaintenanceType = typeof DbNodeMaintenanceType.Type;

export const GridImageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RELEASE_UPDATE"), Literal("CUSTOM_IMAGE")]).annotate({
    identifier: "GridImageType",
  }),
);

export type GridImageType = typeof GridImageType.Type;

export const ExadbVmClusterStorageDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      totalSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "ExadbVmClusterStorageDetails" }),
);

export type ExadbVmClusterStorageDetails =
  typeof ExadbVmClusterStorageDetails.Type;

export const ExascaleDbStorageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availableSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    totalSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ExascaleDbStorageDetails" }),
);

export type ExascaleDbStorageDetails = typeof ExascaleDbStorageDetails.Type;

export const OciAwsIntegration = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("KmsTde"), Literal("SecretsManager")]).annotate({
    identifier: "OciAwsIntegration",
  }),
);

export type OciAwsIntegration = typeof OciAwsIntegration.Type;

export const OciIamRoleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROVISIONING"),
    Literal("AVAILABLE"),
    Literal("PROVISION_FAILED"),
    Literal("TERMINATING"),
    Literal("TERMINATE_FAILED"),
  ]).annotate({ identifier: "OciIamRoleStatus" }),
);

export type OciIamRoleStatus = typeof OciIamRoleStatus.Type;

export const OciDnsForwardingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    ociDnsListenerIp: optionalKey(Schema_String),
  }).annotate({ identifier: "OciDnsForwardingConfig" }),
);

export type OciDnsForwardingConfig = typeof OciDnsForwardingConfig.Type;

export const ShapeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AMD"),
    Literal("INTEL"),
    Literal("INTEL_FLEX_X9"),
    Literal("AMPERE_FLEX_A1"),
  ]).annotate({ identifier: "ShapeType" }),
);

export type ShapeType = typeof ShapeType.Type;

export const HardwareType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPUTE"), Literal("CELL")]).annotate({
    identifier: "HardwareType",
  }),
);

export type HardwareType = typeof HardwareType.Type;

export const RepeatCadence = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ONE_TIME"),
    Literal("WEEKLY"),
    Literal("MONTHLY"),
    Literal("YEARLY"),
  ]).annotate({ identifier: "RepeatCadence" }),
);

export type RepeatCadence = typeof RepeatCadence.Type;

export const DayOfWeekName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MONDAY"),
    Literal("TUESDAY"),
    Literal("WEDNESDAY"),
    Literal("THURSDAY"),
    Literal("FRIDAY"),
    Literal("SATURDAY"),
    Literal("SUNDAY"),
  ]).annotate({ identifier: "DayOfWeekName" }),
);

export type DayOfWeekName = typeof DayOfWeekName.Type;

export const CloneType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FULL"), Literal("METADATA"), Literal("PARTIAL")]).annotate({
    identifier: "CloneType",
  }),
);

export type CloneType = typeof CloneType.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const ExternalIdType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("database_ocid"),
    Literal("compartment_ocid"),
    Literal("tenant_ocid"),
  ]).annotate({ identifier: "ExternalIdType" }),
);

export type ExternalIdType = typeof ExternalIdType.Type;

export const KmsKeyIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_13.annotate({ identifier: "KmsKeyIdOrArn" }),
  ),
);

export type KmsKeyIdOrArn = typeof KmsKeyIdOrArn.Type;

export const SecretIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "SecretIdOrArn" }),
  ),
);

export type SecretIdOrArn = typeof SecretIdOrArn.Type;

export const MonthName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("JANUARY"),
    Literal("FEBRUARY"),
    Literal("MARCH"),
    Literal("APRIL"),
    Literal("MAY"),
    Literal("JUNE"),
    Literal("JULY"),
    Literal("AUGUST"),
    Literal("SEPTEMBER"),
    Literal("OCTOBER"),
    Literal("NOVEMBER"),
    Literal("DECEMBER"),
  ]).annotate({ identifier: "MonthName" }),
);

export type MonthName = typeof MonthName.Type;

export const DatabaseConnectionStringMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "DatabaseConnectionStringMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DatabaseConnectionStringMap =
  typeof DatabaseConnectionStringMap.Type;

export const DatabaseConnectionStringProfile = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      consumerGroup: optionalKey(Schema_String),
      displayName: optionalKey(Schema_String),
      hostFormat: optionalKey(Schema_String),
      isRegional: optionalKey(Schema_Boolean),
      protocol: optionalKey(Schema_String),
      sessionMode: optionalKey(Schema_String),
      syntaxFormat: optionalKey(Schema_String),
      tlsAuthentication: optionalKey(Schema_String),
      value: optionalKey(Schema_String),
    }).annotate({ identifier: "DatabaseConnectionStringProfile" }),
);

export type DatabaseConnectionStringProfile =
  typeof DatabaseConnectionStringProfile.Type;

export const EncryptionKeyProvider = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ORACLE_MANAGED"),
    Literal("AWS_KMS"),
    Literal("OKV"),
    Literal("OCI"),
  ]).annotate({ identifier: "EncryptionKeyProvider" }),
);

export type EncryptionKeyProvider = typeof EncryptionKeyProvider.Type;

export const IamRoleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ASSOCIATING"),
    Literal("DISASSOCIATING"),
    Literal("FAILED"),
    Literal("CONNECTED"),
    Literal("DISCONNECTED"),
    Literal("PARTIALLY_CONNECTED"),
    Literal("UNKNOWN"),
  ]).annotate({ identifier: "IamRoleStatus" }),
);

export type IamRoleStatus = typeof IamRoleStatus.Type;

export const DbIormConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbName: optionalKey(Schema_String),
    flashCacheLimit: optionalKey(Schema_String),
    share: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "DbIormConfig" }),
);

export type DbIormConfig = typeof DbIormConfig.Type;

export const IormLifecycleState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BOOTSTRAPPING"),
    Literal("DISABLED"),
    Literal("ENABLED"),
    Literal("FAILED"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "IormLifecycleState" }),
);

export type IormLifecycleState = typeof IormLifecycleState.Type;

export const Objective = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AUTO"),
    Literal("BALANCED"),
    Literal("BASIC"),
    Literal("HIGH_THROUGHPUT"),
    Literal("LOW_LATENCY"),
  ]).annotate({ identifier: "Objective" }),
);

export type Objective = typeof Objective.Type;

export const DbServerPatchingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETE"),
    Literal("FAILED"),
    Literal("MAINTENANCE_IN_PROGRESS"),
    Literal("SCHEDULED"),
  ]).annotate({ identifier: "DbServerPatchingStatus" }),
);

export type DbServerPatchingStatus = typeof DbServerPatchingStatus.Type;

export const OciEncryptionKeyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      kmsKeyId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      vaultId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    }).annotate({ identifier: "OciEncryptionKeyConfiguration" }),
);

export type OciEncryptionKeyConfiguration =
  typeof OciEncryptionKeyConfiguration.Type;

export const OkvEncryptionKeyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      certificateDirectoryName: Schema_String,
      certificateId: optionalKey(Schema_String),
      directoryName: Schema_String,
      okvKmsKey: Schema_String,
      okvUri: Schema_String,
    }).annotate({ identifier: "OkvEncryptionKeyConfiguration" }),
);

export type OkvEncryptionKeyConfiguration =
  typeof OkvEncryptionKeyConfiguration.Type;

export const VpcEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SERVICENETWORK").annotate({ identifier: "VpcEndpointType" }),
);

export type VpcEndpointType = typeof VpcEndpointType.Type;

export const ManagedResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED"),
    Literal("ENABLING"),
    Literal("DISABLED"),
    Literal("DISABLING"),
  ]).annotate({ identifier: "ManagedResourceStatus" }),
);

export type ManagedResourceStatus = typeof ManagedResourceStatus.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AssociateIamRoleToResourceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      iamRoleArn: RoleArn,
      awsIntegration: SupportedAwsIntegration,
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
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

export const AssociateVirtualMachinesToCloudVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudVmClusterId: ResourceId,
      dbServers: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(1024),
      ),
    }),
  );

export type AssociateVirtualMachinesToCloudVmClusterInput =
  typeof AssociateVirtualMachinesToCloudVmClusterInput.Type;

export const DeleteAutonomousDatabaseBackupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autonomousDatabaseBackupId: ResourceId,
    }),
  );

export type DeleteAutonomousDatabaseBackupInput =
  typeof DeleteAutonomousDatabaseBackupInput.Type;

export const DeleteCloudAutonomousVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudAutonomousVmClusterId: ResourceId,
    }),
  );

export type DeleteCloudAutonomousVmClusterInput =
  typeof DeleteCloudAutonomousVmClusterInput.Type;

export const DeleteCloudVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudVmClusterId: ResourceId,
  }),
);

export type DeleteCloudVmClusterInput = typeof DeleteCloudVmClusterInput.Type;

export const DisassociateVirtualMachinesFromCloudVmClusterInput =
  AssociateVirtualMachinesToCloudVmClusterInput;

export type DisassociateVirtualMachinesFromCloudVmClusterInput =
  typeof DisassociateVirtualMachinesFromCloudVmClusterInput.Type;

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
  Struct({
    cloudVmClusterId: optionalKey(ResourceId),
    exadbVmClusterId: optionalKey(ResourceId),
    dbNodeId: ResourceId,
  }),
);

export type GetDbNodeInput = typeof GetDbNodeInput.Type;

export const ListAutonomousVirtualMachinesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
      cloudAutonomousVmClusterId: ResourceId,
    }),
  );

export type ListAutonomousVirtualMachinesInput =
  typeof ListAutonomousVirtualMachinesInput.Type;

export const ListDbNodesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
    cloudVmClusterId: optionalKey(ResourceId),
    exadbVmClusterId: optionalKey(ResourceId),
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
    Struct({
      autonomousDatabaseBackupId: ResourceId,
      retentionPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(90).annotate({
            expected: "a value greater than or equal to 90",
          }),
          isLessThanOrEqualTo(3650).annotate({
            expected: "a value less than or equal to 3650",
          }),
        ),
      ),
    }),
  );

export type UpdateAutonomousDatabaseBackupInput =
  typeof UpdateAutonomousDatabaseBackupInput.Type;

export const CloudAutonomousVmClusterResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudAutonomousVmClusterId: optionalKey(ResourceId),
      unallocatedAdbStorageInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "CloudAutonomousVmClusterResourceDetails" }),
  );

export type CloudAutonomousVmClusterResourceDetails =
  typeof CloudAutonomousVmClusterResourceDetails.Type;

export const AssociateVirtualMachinesToCloudVmClusterOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      cloudVmClusterId: Schema_String,
    }),
  );

export type AssociateVirtualMachinesToCloudVmClusterOutput =
  typeof AssociateVirtualMachinesToCloudVmClusterOutput.Type;

export const AssociateVirtualMachinesToExadbVmClusterOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      exadbVmClusterId: Schema_String,
    }),
  );

export type AssociateVirtualMachinesToExadbVmClusterOutput =
  typeof AssociateVirtualMachinesToExadbVmClusterOutput.Type;

export const CreateAutonomousDatabaseBackupOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      autonomousDatabaseBackupId: Schema_String,
    }),
  );

export type CreateAutonomousDatabaseBackupOutput =
  typeof CreateAutonomousDatabaseBackupOutput.Type;

export const CreateCloudAutonomousVmClusterOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      cloudAutonomousVmClusterId: Schema_String,
    }),
  );

export type CreateCloudAutonomousVmClusterOutput =
  typeof CreateCloudAutonomousVmClusterOutput.Type;

export const CreateCloudExadataInfrastructureOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      cloudExadataInfrastructureId: Schema_String,
    }),
  );

export type CreateCloudExadataInfrastructureOutput =
  typeof CreateCloudExadataInfrastructureOutput.Type;

export const CreateCloudVmClusterOutput =
  AssociateVirtualMachinesToCloudVmClusterOutput;

export type CreateCloudVmClusterOutput = typeof CreateCloudVmClusterOutput.Type;

export const CreateExadbVmClusterOutput =
  AssociateVirtualMachinesToExadbVmClusterOutput;

export type CreateExadbVmClusterOutput = typeof CreateExadbVmClusterOutput.Type;

export const CreateExascaleDbStorageVaultOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      exascaleDbStorageVaultId: Schema_String,
    }),
  );

export type CreateExascaleDbStorageVaultOutput =
  typeof CreateExascaleDbStorageVaultOutput.Type;

export const CreateOdbNetworkOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: optionalKey(Schema_String),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    odbNetworkId: Schema_String,
  }),
);

export type CreateOdbNetworkOutput = typeof CreateOdbNetworkOutput.Type;

export const CreateOdbPeeringConnectionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      odbPeeringConnectionId: Schema_String,
    }),
  );

export type CreateOdbPeeringConnectionOutput =
  typeof CreateOdbPeeringConnectionOutput.Type;

export const DisassociateVirtualMachinesFromCloudVmClusterOutput =
  AssociateVirtualMachinesToCloudVmClusterOutput;

export type DisassociateVirtualMachinesFromCloudVmClusterOutput =
  typeof DisassociateVirtualMachinesFromCloudVmClusterOutput.Type;

export const DisassociateVirtualMachinesFromExadbVmClusterOutput =
  AssociateVirtualMachinesToExadbVmClusterOutput;

export type DisassociateVirtualMachinesFromExadbVmClusterOutput =
  typeof DisassociateVirtualMachinesFromExadbVmClusterOutput.Type;

export const UpdateAutonomousDatabaseBackupOutput =
  CreateAutonomousDatabaseBackupOutput;

export type UpdateAutonomousDatabaseBackupOutput =
  typeof UpdateAutonomousDatabaseBackupOutput.Type;

export const UpdateCloudAutonomousVmClusterOutput =
  CreateCloudAutonomousVmClusterOutput;

export type UpdateCloudAutonomousVmClusterOutput =
  typeof UpdateCloudAutonomousVmClusterOutput.Type;

export const UpdateCloudExadataInfrastructureOutput =
  CreateCloudExadataInfrastructureOutput;

export type UpdateCloudExadataInfrastructureOutput =
  typeof UpdateCloudExadataInfrastructureOutput.Type;

export const UpdateCloudExadataInfrastructureStorageCapacityOutput =
  CreateCloudExadataInfrastructureOutput;

export type UpdateCloudExadataInfrastructureStorageCapacityOutput =
  typeof UpdateCloudExadataInfrastructureStorageCapacityOutput.Type;

export const UpdateCloudVmClusterOutput =
  AssociateVirtualMachinesToCloudVmClusterOutput;

export type UpdateCloudVmClusterOutput = typeof UpdateCloudVmClusterOutput.Type;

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
  Struct({
    ociIdentityDomainId: optionalKey(Schema_String),
    ociIdentityDomainResourceUrl: optionalKey(Schema_String),
    ociIdentityDomainUrl: optionalKey(Schema_String),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    accountSetupCloudFormationUrl: optionalKey(Schema_String),
  }).annotate({ identifier: "OciIdentityDomain" }),
);

export type OciIdentityDomain = typeof OciIdentityDomain.Type;

export const AutonomousVirtualMachineSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousVirtualMachineId: optionalKey(ResourceId),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      vmName: optionalKey(Schema_String),
      dbServerId: optionalKey(ResourceId),
      dbServerDisplayName: optionalKey(Schema_String),
      cpuCoreCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      memorySizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      dbNodeStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      clientIpAddress: optionalKey(Schema_String),
      cloudAutonomousVmClusterId: optionalKey(Schema_String),
      ocid: optionalKey(Schema_String),
      ociResourceAnchorName: optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousVirtualMachineSummary" }),
);

export type AutonomousVirtualMachineSummary =
  typeof AutonomousVirtualMachineSummary.Type;

export const AssociateVirtualMachinesToExadbVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      exadbVmClusterId: ResourceIdOrArn,
      desiredNodeCount: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type AssociateVirtualMachinesToExadbVmClusterInput =
  typeof AssociateVirtualMachinesToExadbVmClusterInput.Type;

export const DeleteAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousDatabaseId: ResourceIdOrArn,
    }),
);

export type DeleteAutonomousDatabaseInput =
  typeof DeleteAutonomousDatabaseInput.Type;

export const DeleteCloudExadataInfrastructureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
    }),
  );

export type DeleteCloudExadataInfrastructureInput =
  typeof DeleteCloudExadataInfrastructureInput.Type;

export const DeleteExadbVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exadbVmClusterId: ResourceIdOrArn,
  }),
);

export type DeleteExadbVmClusterInput = typeof DeleteExadbVmClusterInput.Type;

export const DeleteExascaleDbStorageVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      exascaleDbStorageVaultId: ResourceIdOrArn,
    }),
  );

export type DeleteExascaleDbStorageVaultInput =
  typeof DeleteExascaleDbStorageVaultInput.Type;

export const DeleteOdbNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    odbNetworkId: ResourceIdOrArn,
    deleteAssociatedResources: Schema_Boolean,
  }),
);

export type DeleteOdbNetworkInput = typeof DeleteOdbNetworkInput.Type;

export const DeleteOdbPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      odbPeeringConnectionId: ResourceIdOrArn,
    }),
);

export type DeleteOdbPeeringConnectionInput =
  typeof DeleteOdbPeeringConnectionInput.Type;

export const DisassociateVirtualMachinesFromExadbVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      exadbVmClusterId: ResourceIdOrArn,
      dbNodeIds: Schema_Array(ResourceId),
    }),
  );

export type DisassociateVirtualMachinesFromExadbVmClusterInput =
  typeof DisassociateVirtualMachinesFromExadbVmClusterInput.Type;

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
    Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      dbServers: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
      ),
    }),
  );

export type GetCloudExadataInfrastructureUnallocatedResourcesInput =
  typeof GetCloudExadataInfrastructureUnallocatedResourcesInput.Type;

export const GetDbServerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudExadataInfrastructureId: ResourceIdOrArn,
    dbServerId: ResourceId,
  }),
);

export type GetDbServerInput = typeof GetDbServerInput.Type;

export const GetExadbVmClusterInput = DeleteExadbVmClusterInput;

export type GetExadbVmClusterInput = typeof GetExadbVmClusterInput.Type;

export const GetExascaleDbStorageVaultInput = DeleteExascaleDbStorageVaultInput;

export type GetExascaleDbStorageVaultInput =
  typeof GetExascaleDbStorageVaultInput.Type;

export const GetOdbNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    odbNetworkId: ResourceIdOrArn,
  }),
);

export type GetOdbNetworkInput = typeof GetOdbNetworkInput.Type;

export const GetOdbPeeringConnectionInput = DeleteOdbPeeringConnectionInput;

export type GetOdbPeeringConnectionInput =
  typeof GetOdbPeeringConnectionInput.Type;

export const ListAutonomousDatabaseClonesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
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

export const ListAutonomousDatabaseRefreshableClonesInput =
  ListAutonomousDatabaseClonesInput;

export type ListAutonomousDatabaseRefreshableClonesInput =
  typeof ListAutonomousDatabaseRefreshableClonesInput.Type;

export const ListCloudAutonomousVmClustersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
      cloudExadataInfrastructureId: optionalKey(ResourceIdOrArn),
    }),
  );

export type ListCloudAutonomousVmClustersInput =
  typeof ListCloudAutonomousVmClustersInput.Type;

export const ListCloudVmClustersInput = ListCloudAutonomousVmClustersInput;

export type ListCloudVmClustersInput = typeof ListCloudVmClustersInput.Type;

export const ListDbServersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudExadataInfrastructureId: ResourceIdOrArn,
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
  }),
);

export type ListDbServersInput = typeof ListDbServersInput.Type;

export const ListExadbVmClustersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exascaleDbStorageVaultId: optionalKey(ResourceIdOrArn),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
  }),
);

export type ListExadbVmClustersInput = typeof ListExadbVmClustersInput.Type;

export const ListOdbPeeringConnectionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
      odbNetworkId: optionalKey(ResourceIdOrArn),
    }),
);

export type ListOdbPeeringConnectionsInput =
  typeof ListOdbPeeringConnectionsInput.Type;

export const RebootAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      isOnlineReboot: optionalKey(Schema_Boolean),
    }),
);

export type RebootAutonomousDatabaseInput =
  typeof RebootAutonomousDatabaseInput.Type;

export const RestoreAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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

export const StartAutonomousDatabaseRefreshInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      timeOfRefreshCutoff: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  );

export type StartAutonomousDatabaseRefreshInput =
  typeof StartAutonomousDatabaseRefreshInput.Type;

export const StopAutonomousDatabaseInput = DeleteAutonomousDatabaseInput;

export type StopAutonomousDatabaseInput =
  typeof StopAutonomousDatabaseInput.Type;

export const UpdateCloudExadataInfrastructureStorageCapacityInput =
  DeleteCloudExadataInfrastructureInput;

export type UpdateCloudExadataInfrastructureStorageCapacityInput =
  typeof UpdateCloudExadataInfrastructureStorageCapacityInput.Type;

export const UpdateExascaleCloudExadataInfrastructureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      totalStorageSizeInGBs: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
      totalVmStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
  );

export type UpdateExascaleCloudExadataInfrastructureInput =
  typeof UpdateExascaleCloudExadataInfrastructureInput.Type;

export const UpdateExascaleDbStorageVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      exascaleDbStorageVaultId: ResourceIdOrArn,
      additionalFlashCacheInPercent: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      autoscaleLimitInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      description: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
      ),
      displayName: optionalKey(ResourceDisplayName),
      highCapacityDatabaseStorageTotalSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      isAutoscaleEnabled: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateExascaleDbStorageVaultInput =
  typeof UpdateExascaleDbStorageVaultInput.Type;

export const ListAutonomousDatabaseVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
      dbWorkload: optionalKey(DbWorkload),
    }),
  );

export type ListAutonomousDatabaseVersionsInput =
  typeof ListAutonomousDatabaseVersionsInput.Type;

export const AutonomousDatabaseVersionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dbWorkload: optionalKey(DbWorkload),
      details: optionalKey(Schema_String),
      version: optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabaseVersionSummary" }),
  );

export type AutonomousDatabaseVersionSummary =
  typeof AutonomousDatabaseVersionSummary.Type;

export const CreateAutonomousDatabaseOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousDatabaseId: Schema_String,
      displayName: optionalKey(Schema_String),
      status: optionalKey(AutonomousDatabaseResourceStatus),
      statusReason: optionalKey(Schema_String),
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
  Struct({
    availabilityDomain: optionalKey(Schema_String),
    lagTimeInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    status: optionalKey(AutonomousDatabaseResourceStatus),
    statusReason: optionalKey(Schema_String),
    maintenanceTargetComponent: optionalKey(Schema_String),
    timeDataGuardRoleChanged: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDisasterRecoveryRoleChanged: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceBegin: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceEnd: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "DatabaseStandbySummary" }),
);

export type DatabaseStandbySummary = typeof DatabaseStandbySummary.Type;

export const UpdateCloudVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudVmClusterId: ResourceId,
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    dataCollectionOptions: optionalKey(DataCollectionOptions),
    dataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    displayName: optionalKey(ResourceDisplayName),
    sshPublicKeys: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    licenseModel: optionalKey(LicenseModel),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    storageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateCloudVmClusterInput = typeof UpdateCloudVmClusterInput.Type;

export const InitializeServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ociIdentityDomain: optionalKey(Schema_Boolean.annotate({ default: true })),
    autonomousDatabaseOciAwsSecretsManagerIntegration: optionalKey(Access),
  }),
);

export type InitializeServiceInput = typeof InitializeServiceInput.Type;

export const UpdateOdbNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    odbNetworkId: ResourceIdOrArn,
    displayName: optionalKey(ResourceDisplayName),
    peeredCidrsToBeAdded: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    peeredCidrsToBeRemoved: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    s3Access: optionalKey(Access),
    zeroEtlAccess: optionalKey(Access),
    stsAccess: optionalKey(Access),
    kmsAccess: optionalKey(Access),
    s3PolicyDocument: optionalKey(PolicyDocument),
    stsPolicyDocument: optionalKey(PolicyDocument),
    kmsPolicyDocument: optionalKey(PolicyDocument),
    crossRegionS3RestoreSourcesToEnable: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    crossRegionS3RestoreSourcesToDisable: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
  }),
);

export type UpdateOdbNetworkInput = typeof UpdateOdbNetworkInput.Type;

export const UpdateOdbPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      odbPeeringConnectionId: ResourceIdOrArn,
      displayName: optionalKey(ResourceDisplayName),
      peerNetworkCidrsToBeAdded: optionalKey(Schema_Array(PeeredCidr)),
      peerNetworkCidrsToBeRemoved: optionalKey(Schema_Array(PeeredCidr)),
    }),
);

export type UpdateOdbPeeringConnectionInput =
  typeof UpdateOdbPeeringConnectionInput.Type;

export const OdbPeeringConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    odbPeeringConnectionId: ResourceIdOrArn,
    displayName: optionalKey(Schema_String),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    odbPeeringConnectionArn: optionalKey(Schema_String),
    odbNetworkArn: optionalKey(Schema_String),
    peerNetworkArn: optionalKey(Schema_String),
    odbPeeringConnectionType: optionalKey(Schema_String),
    peerNetworkCidrs: optionalKey(Schema_Array(PeeredCidr)),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OdbPeeringConnection" }),
);

export type OdbPeeringConnection = typeof OdbPeeringConnection.Type;

export const OdbPeeringConnectionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      odbPeeringConnectionId: ResourceIdOrArn,
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      odbPeeringConnectionArn: optionalKey(Schema_String),
      odbNetworkArn: optionalKey(Schema_String),
      peerNetworkArn: optionalKey(Schema_String),
      odbPeeringConnectionType: optionalKey(Schema_String),
      peerNetworkCidrs: optionalKey(Schema_Array(PeeredCidr)),
      createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      percentProgress: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "OdbPeeringConnectionSummary" }),
);

export type OdbPeeringConnectionSummary =
  typeof OdbPeeringConnectionSummary.Type;

export const FailoverAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      peerDbArn: optionalKey(ResourceArn),
    }),
);

export type FailoverAutonomousDatabaseInput =
  typeof FailoverAutonomousDatabaseInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      autonomousDatabaseId: optionalKey(ResourceId),
      autonomousDatabaseArn: optionalKey(ResourceArn),
      ocid: optionalKey(Schema_String),
      region: optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabasePeerSummary" }),
);

export type AutonomousDatabasePeerSummary =
  typeof AutonomousDatabasePeerSummary.Type;

export const AutonomousDatabaseRefreshableCloneSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autonomousDatabaseId: optionalKey(ResourceId),
      autonomousDatabaseArn: optionalKey(ResourceArn),
      ocid: optionalKey(Schema_String),
      region: optionalKey(Schema_String),
    }).annotate({ identifier: "AutonomousDatabaseRefreshableCloneSummary" }),
  );

export type AutonomousDatabaseRefreshableCloneSummary =
  typeof AutonomousDatabaseRefreshableCloneSummary.Type;

export const ListAutonomousDatabaseBackupsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
      autonomousDatabaseId: ResourceId,
      status: optionalKey(AutonomousDatabaseBackupStatus),
      type: optionalKey(AutonomousDatabaseBackupType),
    }),
  );

export type ListAutonomousDatabaseBackupsInput =
  typeof ListAutonomousDatabaseBackupsInput.Type;

export const AutonomousDatabaseBackup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autonomousDatabaseBackupId: optionalKey(ResourceId),
    autonomousDatabaseBackupArn: optionalKey(ResourceArn),
    autonomousDatabaseId: optionalKey(ResourceId),
    ocid: optionalKey(Schema_String),
    displayName: optionalKey(Schema_String),
    dbVersion: optionalKey(Schema_String),
    status: optionalKey(AutonomousDatabaseBackupStatus),
    statusReason: optionalKey(Schema_String),
    isAutomatic: optionalKey(Schema_Boolean),
    retentionPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    sizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    timeAvailableTill: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeStarted: optionalKey(Schema_String.annotate({ format: "date-time" })),
    timeEnded: optionalKey(Schema_String.annotate({ format: "date-time" })),
    type: optionalKey(AutonomousDatabaseBackupType),
  }).annotate({ identifier: "AutonomousDatabaseBackup" }),
);

export type AutonomousDatabaseBackup = typeof AutonomousDatabaseBackup.Type;

export const AutonomousDatabaseBackupSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousDatabaseBackupId: optionalKey(ResourceId),
      autonomousDatabaseBackupArn: optionalKey(ResourceArn),
      autonomousDatabaseId: optionalKey(ResourceId),
      ocid: optionalKey(Schema_String),
      displayName: optionalKey(Schema_String),
      dbVersion: optionalKey(Schema_String),
      status: optionalKey(AutonomousDatabaseBackupStatus),
      statusReason: optionalKey(Schema_String),
      isAutomatic: optionalKey(Schema_Boolean),
      retentionPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      sizeInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      timeAvailableTill: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      timeStarted: optionalKey(Schema_String.annotate({ format: "date-time" })),
      timeEnded: optionalKey(Schema_String.annotate({ format: "date-time" })),
      type: optionalKey(AutonomousDatabaseBackupType),
    }).annotate({ identifier: "AutonomousDatabaseBackupSummary" }),
);

export type AutonomousDatabaseBackupSummary =
  typeof AutonomousDatabaseBackupSummary.Type;

export const ListAutonomousDatabaseCharacterSetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
      characterSetType: optionalKey(CharacterSetType),
    }),
  );

export type ListAutonomousDatabaseCharacterSetsInput =
  typeof ListAutonomousDatabaseCharacterSetsInput.Type;

export const ListAutonomousDatabaseCharacterSetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autonomousDatabaseCharacterSets: Schema_Array(
        AutonomousDatabaseCharacterSetSummary,
      ),
    }),
  );

export type ListAutonomousDatabaseCharacterSetsOutput =
  typeof ListAutonomousDatabaseCharacterSetsOutput.Type;

export const ListExascaleDbStorageVaultsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
      cloudExadataInfrastructureId: optionalKey(ResourceIdOrArn),
      vaultType: optionalKey(ExascaleDbStorageVaultType),
    }),
  );

export type ListExascaleDbStorageVaultsInput =
  typeof ListExascaleDbStorageVaultsInput.Type;

export const ListGiMinorVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    giMinorVersions: Schema_Array(GiMinorVersionSummary),
  }),
);

export type ListGiMinorVersionsOutput = typeof ListGiMinorVersionsOutput.Type;

export const ListGiVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    giVersions: Schema_Array(GiVersionSummary),
  }),
);

export type ListGiVersionsOutput = typeof ListGiVersionsOutput.Type;

export const ListSystemVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    systemVersions: Schema_Array(SystemVersionSummary),
  }),
);

export type ListSystemVersionsOutput = typeof ListSystemVersionsOutput.Type;

export const RebootDbNodeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbNodeId: Schema_String,
    status: optionalKey(DbNodeResourceStatus),
    statusReason: optionalKey(Schema_String),
  }),
);

export type RebootDbNodeOutput = typeof RebootDbNodeOutput.Type;

export const StartDbNodeOutput = RebootDbNodeOutput;

export type StartDbNodeOutput = typeof StartDbNodeOutput.Type;

export const StopDbNodeOutput = RebootDbNodeOutput;

export type StopDbNodeOutput = typeof StopDbNodeOutput.Type;

export const StartAutonomousDatabaseRefreshOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autonomousDatabaseId: Schema_String,
      displayName: optionalKey(Schema_String),
      status: optionalKey(AutonomousDatabaseResourceStatus),
      statusReason: optionalKey(Schema_String),
      refreshableStatus: optionalKey(RefreshableStatus),
    }),
  );

export type StartAutonomousDatabaseRefreshOutput =
  typeof StartAutonomousDatabaseRefreshOutput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
    tagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateExadbVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exadbVmClusterId: ResourceIdOrArn,
    dataCollectionOptions: optionalKey(DataCollectionOptions),
    displayName: optionalKey(ResourceDisplayName),
    enabledEcpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    gridImageId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    licenseModel: optionalKey(LicenseModel),
    sshPublicKeys: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    systemVersion: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    totalEcpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
    ),
    updateAction: optionalKey(UpdateAction),
    vmFileSystemStorageTotalSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateExadbVmClusterInput = typeof UpdateExadbVmClusterInput.Type;

export const RequestTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "RequestTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequestTagMap = typeof RequestTagMap.Type;

export const ResponseTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "ResponseTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResponseTagMap = typeof ResponseTagMap.Type;

export const DisasterRecoveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      disasterRecoveryType: optionalKey(DisasterRecoveryType),
      isReplicateAutomaticBackups: optionalKey(Schema_Boolean),
      isSnapshotStandby: optionalKey(Schema_Boolean),
      timeSnapshotStandbyEnabledTill: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DisasterRecoveryConfiguration" }),
);

export type DisasterRecoveryConfiguration =
  typeof DisasterRecoveryConfiguration.Type;

export const DbNode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbNodeId: optionalKey(ResourceId),
    dbNodeArn: optionalKey(ResourceArn),
    status: optionalKey(DbNodeResourceStatus),
    statusReason: optionalKey(Schema_String),
    additionalDetails: optionalKey(Schema_String),
    backupIpId: optionalKey(Schema_String),
    backupVnic2Id: optionalKey(Schema_String),
    backupVnicId: optionalKey(Schema_String),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServerId: optionalKey(ResourceId),
    dbSystemId: optionalKey(Schema_String),
    faultDomain: optionalKey(Schema_String),
    hostIpId: optionalKey(Schema_String),
    hostname: optionalKey(Schema_String),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    maintenanceType: optionalKey(DbNodeMaintenanceType),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    softwareStorageSizeInGB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    timeMaintenanceWindowEnd: optionalKey(Schema_String),
    timeMaintenanceWindowStart: optionalKey(Schema_String),
    totalCpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    vnic2Id: optionalKey(Schema_String),
    vnicId: optionalKey(Schema_String),
    privateIpAddress: optionalKey(Schema_String),
    floatingIpAddress: optionalKey(Schema_String),
  }).annotate({ identifier: "DbNode" }),
);

export type DbNode = typeof DbNode.Type;

export const DbNodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbNodeId: optionalKey(ResourceId),
    dbNodeArn: optionalKey(ResourceArn),
    status: optionalKey(DbNodeResourceStatus),
    statusReason: optionalKey(Schema_String),
    additionalDetails: optionalKey(Schema_String),
    backupIpId: optionalKey(Schema_String),
    backupVnic2Id: optionalKey(Schema_String),
    backupVnicId: optionalKey(Schema_String),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServerId: optionalKey(ResourceId),
    dbSystemId: optionalKey(Schema_String),
    faultDomain: optionalKey(Schema_String),
    hostIpId: optionalKey(Schema_String),
    hostname: optionalKey(Schema_String),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    maintenanceType: optionalKey(DbNodeMaintenanceType),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    softwareStorageSizeInGB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    timeMaintenanceWindowEnd: optionalKey(Schema_String),
    timeMaintenanceWindowStart: optionalKey(Schema_String),
    totalCpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    vnic2Id: optionalKey(Schema_String),
    vnicId: optionalKey(Schema_String),
  }).annotate({ identifier: "DbNodeSummary" }),
);

export type DbNodeSummary = typeof DbNodeSummary.Type;

export const ExascaleDbStorageVault = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exascaleDbStorageVaultId: ResourceIdOrArn,
    additionalFlashCacheInPercent: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    attachedShapeAttributes: optionalKey(Schema_Array(ShapeAttribute)),
    autoscaleLimitInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availabilityZone: optionalKey(Schema_String),
    availabilityZoneId: optionalKey(Schema_String),
    cloudExadataInfrastructureArn: optionalKey(ResourceArn),
    cloudExadataInfrastructureId: optionalKey(ResourceId),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    description: optionalKey(Schema_String),
    displayName: optionalKey(Schema_String),
    vmClusterArns: optionalKey(Schema_Array(ResourceArn)),
    vmClusterCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    vmClusterIds: optionalKey(Schema_Array(ResourceId)),
    exascaleDbStorageVaultArn: optionalKey(ResourceArn),
    highCapacityDatabaseStorage: optionalKey(ExascaleDbStorageDetails),
    isAutoscaleEnabled: optionalKey(Schema_Boolean),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    timeZone: optionalKey(Schema_String),
    vaultType: optionalKey(ExascaleDbStorageVaultType),
  }).annotate({ identifier: "ExascaleDbStorageVault" }),
);

export type ExascaleDbStorageVault = typeof ExascaleDbStorageVault.Type;

export const ExascaleDbStorageVaultSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      exascaleDbStorageVaultId: ResourceIdOrArn,
      additionalFlashCacheInPercent: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      attachedShapeAttributes: optionalKey(Schema_Array(ShapeAttribute)),
      autoscaleLimitInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      availabilityZone: optionalKey(Schema_String),
      availabilityZoneId: optionalKey(Schema_String),
      cloudExadataInfrastructureArn: optionalKey(ResourceArn),
      cloudExadataInfrastructureId: optionalKey(ResourceId),
      createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      description: optionalKey(Schema_String),
      displayName: optionalKey(Schema_String),
      vmClusterArns: optionalKey(Schema_Array(ResourceArn)),
      vmClusterCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      vmClusterIds: optionalKey(Schema_Array(ResourceId)),
      exascaleDbStorageVaultArn: optionalKey(ResourceArn),
      highCapacityDatabaseStorage: optionalKey(ExascaleDbStorageDetails),
      isAutoscaleEnabled: optionalKey(Schema_Boolean),
      ocid: optionalKey(Schema_String),
      ociResourceAnchorName: optionalKey(Schema_String),
      ociUrl: optionalKey(Schema_String),
      percentProgress: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      timeZone: optionalKey(Schema_String),
      vaultType: optionalKey(ExascaleDbStorageVaultType),
    }).annotate({ identifier: "ExascaleDbStorageVaultSummary" }),
);

export type ExascaleDbStorageVaultSummary =
  typeof ExascaleDbStorageVaultSummary.Type;

export const OciIamRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    iamRoleArn: optionalKey(RoleArn),
    awsIntegration: optionalKey(OciAwsIntegration),
    status: optionalKey(OciIamRoleStatus),
    statusReason: optionalKey(Schema_String),
  }).annotate({ identifier: "OciIamRole" }),
);

export type OciIamRole = typeof OciIamRole.Type;

export const DbSystemShapeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availableCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableCoreCountPerNode: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableDataStorageInTBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableDataStoragePerServerInTBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableDbNodePerNodeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableDbNodeStorageInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableMemoryInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableMemoryPerNodeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    coreCountIncrement: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxStorageCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maximumNodeCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    minCoreCountPerNode: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    minDataStorageInTBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    minDbNodeStoragePerNodeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    minMemoryPerNodeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    minStorageCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    minimumCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    minimumNodeCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    runtimeMinimumCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    shapeFamily: optionalKey(Schema_String),
    shapeType: optionalKey(ShapeType),
    shapeAttributes: optionalKey(Schema_Array(ShapeAttribute)),
    name: optionalKey(Schema_String),
    computeModel: optionalKey(ComputeModel),
    areServerTypesSupported: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DbSystemShapeSummary" }),
);

export type DbSystemShapeSummary = typeof DbSystemShapeSummary.Type;

export const FlexComponentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availableCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableDbStorageInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableLocalStorageInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableMemoryInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    computeModel: optionalKey(ComputeModel),
    descriptionSummary: optionalKey(Schema_String),
    hardwareType: optionalKey(HardwareType),
    minimumCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    name: optionalKey(Schema_String),
    runtimeMinimumCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    shape: optionalKey(Schema_String),
  }).annotate({ identifier: "FlexComponentSummary" }),
);

export type FlexComponentSummary = typeof FlexComponentSummary.Type;

export const LongTermBackupSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isDisabled: optionalKey(Schema_Boolean),
    repeatCadence: optionalKey(RepeatCadence),
    retentionPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(90).annotate({
          expected: "a value greater than or equal to 90",
        }),
        isLessThanOrEqualTo(3650).annotate({
          expected: "a value less than or equal to 3650",
        }),
      ),
    ),
    timeOfBackup: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "LongTermBackupSchedule" }),
);

export type LongTermBackupSchedule = typeof LongTermBackupSchedule.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(DayOfWeekName),
  }).annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const DatabaseCloneConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceAutonomousDatabaseId: ResourceIdOrArn,
    cloneType: CloneType,
  }).annotate({ identifier: "DatabaseCloneConfiguration" }),
);

export type DatabaseCloneConfiguration = typeof DatabaseCloneConfiguration.Type;

export const RestoreFromBackupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousDatabaseBackupId: ResourceIdOrArn,
      cloneType: CloneType,
      cloneTableSpaceList: optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
        ),
      ),
    }).annotate({ identifier: "RestoreFromBackupConfiguration" }),
);

export type RestoreFromBackupConfiguration =
  typeof RestoreFromBackupConfiguration.Type;

export const PointInTimeRestoreConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceAutonomousDatabaseId: ResourceIdOrArn,
      cloneType: CloneType,
      timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
      useLatestAvailableBackupTimestamp: optionalKey(Schema_Boolean),
      cloneTableSpaceList: optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32" }).check(isInt()),
        ),
      ),
    }).annotate({ identifier: "PointInTimeRestoreConfiguration" }),
);

export type PointInTimeRestoreConfiguration =
  typeof PointInTimeRestoreConfiguration.Type;

export const CloneToRefreshableConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceAutonomousDatabaseId: ResourceIdOrArn,
      refreshableMode: optionalKey(RefreshableMode),
      autoRefreshFrequencyInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(3600).annotate({
            expected: "a value greater than or equal to 3600",
          }),
          isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
      autoRefreshPointLagInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
      timeOfAutoRefreshStart: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      openMode: optionalKey(OpenMode),
      cloneType: optionalKey(CloneType),
    }).annotate({ identifier: "CloneToRefreshableConfiguration" }),
);

export type CloneToRefreshableConfiguration =
  typeof CloneToRefreshableConfiguration.Type;

export const CrossRegionDataGuardConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceAutonomousDatabaseArn: Arn,
    }).annotate({ identifier: "CrossRegionDataGuardConfiguration" }),
  );

export type CrossRegionDataGuardConfiguration =
  typeof CrossRegionDataGuardConfiguration.Type;

export const CrossRegionDisasterRecoveryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceAutonomousDatabaseArn: Arn,
      remoteDisasterRecoveryType: DisasterRecoveryType,
      isReplicateAutomaticBackups: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "CrossRegionDisasterRecoveryConfiguration" }),
  );

export type CrossRegionDisasterRecoveryConfiguration =
  typeof CrossRegionDisasterRecoveryConfiguration.Type;

export const AwsEncryptionKeyConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      iamRoleArn: optionalKey(RoleArn),
      externalIdType: optionalKey(ExternalIdType),
      kmsKeyId: optionalKey(KmsKeyIdOrArn),
    }).annotate({ identifier: "AwsEncryptionKeyConfigurationInput" }),
  );

export type AwsEncryptionKeyConfigurationInput =
  typeof AwsEncryptionKeyConfigurationInput.Type;

export const AwsEncryptionKeyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      iamRoleArn: optionalKey(RoleArn),
      externalIdType: optionalKey(ExternalIdType),
      kmsKeyId: optionalKey(KmsKeyIdOrArn),
    }).annotate({ identifier: "AwsEncryptionKeyConfiguration" }),
);

export type AwsEncryptionKeyConfiguration =
  typeof AwsEncryptionKeyConfiguration.Type;

export const CustomerManagedAwsSecretConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      secretId: optionalKey(SecretIdOrArn),
      iamRoleArn: optionalKey(RoleArn),
      externalIdType: optionalKey(ExternalIdType),
    }).annotate({ identifier: "CustomerManagedAwsSecretConfigurationInput" }),
  );

export type CustomerManagedAwsSecretConfigurationInput =
  typeof CustomerManagedAwsSecretConfigurationInput.Type;

export const CustomerManagedAwsSecretConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      iamRoleArn: optionalKey(RoleArn),
      secretId: optionalKey(SecretIdOrArn),
      externalIdType: optionalKey(ExternalIdType),
    }).annotate({ identifier: "CustomerManagedAwsSecretConfiguration" }),
  );

export type CustomerManagedAwsSecretConfiguration =
  typeof CustomerManagedAwsSecretConfiguration.Type;

export const Month = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(MonthName),
  }).annotate({ identifier: "Month" }),
);

export type Month = typeof Month.Type;

export const AutonomousDatabaseConnectionStrings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      allConnectionStrings: optionalKey(DatabaseConnectionStringMap),
      dedicated: optionalKey(Schema_String),
      high: optionalKey(Schema_String),
      medium: optionalKey(Schema_String),
      low: optionalKey(Schema_String),
      profiles: optionalKey(Schema_Array(DatabaseConnectionStringProfile)),
    }).annotate({ identifier: "AutonomousDatabaseConnectionStrings" }),
  );

export type AutonomousDatabaseConnectionStrings =
  typeof AutonomousDatabaseConnectionStrings.Type;

export const IamRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    iamRoleArn: optionalKey(RoleArn),
    status: optionalKey(IamRoleStatus),
    statusReason: optionalKey(Schema_String),
    awsIntegration: optionalKey(SupportedAwsIntegration),
  }).annotate({ identifier: "IamRole" }),
);

export type IamRole = typeof IamRole.Type;

export const ExadataIormConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbPlans: optionalKey(Schema_Array(DbIormConfig)),
    lifecycleDetails: optionalKey(Schema_String),
    lifecycleState: optionalKey(IormLifecycleState),
    objective: optionalKey(Objective),
  }).annotate({ identifier: "ExadataIormConfig" }),
);

export type ExadataIormConfig = typeof ExadataIormConfig.Type;

export const DbServerPatchingDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    estimatedPatchDuration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    patchingStatus: optionalKey(DbServerPatchingStatus),
    timePatchingEnded: optionalKey(Schema_String),
    timePatchingStarted: optionalKey(Schema_String),
  }).annotate({ identifier: "DbServerPatchingDetails" }),
);

export type DbServerPatchingDetails = typeof DbServerPatchingDetails.Type;

export const ServiceNetworkEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcEndpointId: optionalKey(Schema_String),
    vpcEndpointType: optionalKey(VpcEndpointType),
  }).annotate({ identifier: "ServiceNetworkEndpoint" }),
);

export type ServiceNetworkEndpoint = typeof ServiceNetworkEndpoint.Type;

export const ManagedS3BackupAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ManagedResourceStatus),
    ipv4Addresses: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
  }).annotate({ identifier: "ManagedS3BackupAccess" }),
);

export type ManagedS3BackupAccess = typeof ManagedS3BackupAccess.Type;

export const ZeroEtlAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ManagedResourceStatus),
    cidr: optionalKey(Schema_String),
  }).annotate({ identifier: "ZeroEtlAccess" }),
);

export type ZeroEtlAccess = typeof ZeroEtlAccess.Type;

export const S3Access = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ManagedResourceStatus),
    ipv4Addresses: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    domainName: optionalKey(Schema_String),
    s3PolicyDocument: optionalKey(Schema_String),
  }).annotate({ identifier: "S3Access" }),
);

export type S3Access = typeof S3Access.Type;

export const StsAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ManagedResourceStatus),
    ipv4Addresses: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    domainName: optionalKey(Schema_String),
    stsPolicyDocument: optionalKey(Schema_String),
  }).annotate({ identifier: "StsAccess" }),
);

export type StsAccess = typeof StsAccess.Type;

export const KmsAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ManagedResourceStatus),
    ipv4Addresses: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    domainName: optionalKey(Schema_String),
    kmsPolicyDocument: optionalKey(Schema_String),
  }).annotate({ identifier: "KmsAccess" }),
);

export type KmsAccess = typeof KmsAccess.Type;

export const CrossRegionS3RestoreSourcesAccess =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      region: optionalKey(Schema_String),
      ipv4Addresses: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
      ),
      status: optionalKey(ManagedResourceStatus),
    }).annotate({ identifier: "CrossRegionS3RestoreSourcesAccess" }),
  );

export type CrossRegionS3RestoreSourcesAccess =
  typeof CrossRegionS3RestoreSourcesAccess.Type;

export const CloudExadataInfrastructureUnallocatedResources =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudAutonomousVmClusters: optionalKey(
        Schema_Array(CloudAutonomousVmClusterResourceDetails),
      ),
      cloudExadataInfrastructureDisplayName: optionalKey(Schema_String),
      exadataStorageInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      cloudExadataInfrastructureId: optionalKey(ResourceIdOrArn),
      localStorageInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      memoryInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      ocpus: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({
      identifier: "CloudExadataInfrastructureUnallocatedResources",
    }),
  );

export type CloudExadataInfrastructureUnallocatedResources =
  typeof CloudExadataInfrastructureUnallocatedResources.Type;

export const ListAutonomousVirtualMachinesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autonomousVirtualMachines: Schema_Array(AutonomousVirtualMachineSummary),
    }),
  );

export type ListAutonomousVirtualMachinesOutput =
  typeof ListAutonomousVirtualMachinesOutput.Type;

export const ListAutonomousDatabaseVersionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autonomousDatabaseVersions: Schema_Array(
        AutonomousDatabaseVersionSummary,
      ),
    }),
  );

export type ListAutonomousDatabaseVersionsOutput =
  typeof ListAutonomousDatabaseVersionsOutput.Type;

export const GetOdbPeeringConnectionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      odbPeeringConnection: optionalKey(OdbPeeringConnection),
    }),
);

export type GetOdbPeeringConnectionOutput =
  typeof GetOdbPeeringConnectionOutput.Type;

export const ListOdbPeeringConnectionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(Schema_String),
      odbPeeringConnections: Schema_Array(OdbPeeringConnectionSummary),
    }),
);

export type ListOdbPeeringConnectionsOutput =
  typeof ListOdbPeeringConnectionsOutput.Type;

export const ListAutonomousDatabasePeersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autonomousDatabasePeers: Schema_Array(AutonomousDatabasePeerSummary),
    }),
  );

export type ListAutonomousDatabasePeersOutput =
  typeof ListAutonomousDatabasePeersOutput.Type;

export const ListAutonomousDatabaseRefreshableClonesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autonomousDatabaseRefreshableClones: Schema_Array(
        AutonomousDatabaseRefreshableCloneSummary,
      ),
    }),
  );

export type ListAutonomousDatabaseRefreshableClonesOutput =
  typeof ListAutonomousDatabaseRefreshableClonesOutput.Type;

export const GetAutonomousDatabaseBackupOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autonomousDatabaseBackup: optionalKey(AutonomousDatabaseBackup),
    }),
  );

export type GetAutonomousDatabaseBackupOutput =
  typeof GetAutonomousDatabaseBackupOutput.Type;

export const ListAutonomousDatabaseBackupsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autonomousDatabaseBackups: Schema_Array(AutonomousDatabaseBackupSummary),
    }),
  );

export type ListAutonomousDatabaseBackupsOutput =
  typeof ListAutonomousDatabaseBackupsOutput.Type;

export const CreateAutonomousDatabaseBackupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      displayName: optionalKey(ResourceDisplayName),
      retentionPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(90).annotate({
            expected: "a value greater than or equal to 90",
          }),
          isLessThanOrEqualTo(3650).annotate({
            expected: "a value less than or equal to 3650",
          }),
        ),
      ),
      clientToken: optionalKey(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      tags: optionalKey(RequestTagMap),
    }),
  );

export type CreateAutonomousDatabaseBackupInput =
  typeof CreateAutonomousDatabaseBackupInput.Type;

export const CreateCloudVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudExadataInfrastructureId: ResourceIdOrArn,
    exascaleDbStorageVaultId: optionalKey(ResourceIdOrArn),
    vmFileSystemStorageType: optionalKey(VmStorageType),
    vmBackupStorageType: optionalKey(VmStorageType),
    fileSystemConfigurationDetails: optionalKey(
      Schema_Array(FileSystemConfigurationDetails),
    ),
    cpuCoreCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    displayName: ResourceDisplayName,
    giVersion: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    hostname: Hostname,
    sshPublicKeys: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(1024),
    ),
    odbNetworkId: ResourceIdOrArn,
    clusterName: optionalKey(ClusterName),
    dataCollectionOptions: optionalKey(DataCollectionOptions),
    dataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServers: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    tags: optionalKey(RequestTagMap),
    isLocalBackupEnabled: optionalKey(Schema_Boolean),
    isSparseDiskgroupEnabled: optionalKey(Schema_Boolean),
    licenseModel: optionalKey(LicenseModel),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    systemVersion: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    timeZone: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    clientToken: optionalKey(
      Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    ),
    scanListenerPortTcp: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(8999).annotate({
          expected: "a value less than or equal to 8999",
        }),
      ),
    ),
  }),
);

export type CreateCloudVmClusterInput = typeof CreateCloudVmClusterInput.Type;

export const CreateExadbVmClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: ResourceDisplayName,
    enabledEcpuCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    exascaleDbStorageVaultId: ResourceIdOrArn,
    gridImageId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    hostname: Hostname,
    nodeCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    odbNetworkId: ResourceIdOrArn,
    shape: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    sshPublicKeys: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(1024),
    ),
    totalEcpuCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ),
    vmFileSystemStorageTotalSizeInGBs: Schema_Number.annotate({
      format: "int32",
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    clusterName: optionalKey(ClusterName),
    dataCollectionOptions: optionalKey(DataCollectionOptions),
    licenseModel: optionalKey(LicenseModel),
    scanListenerPortTcp: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(8999).annotate({
          expected: "a value less than or equal to 8999",
        }),
      ),
    ),
    scanListenerPortTcpSsl: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(8999).annotate({
          expected: "a value less than or equal to 8999",
        }),
      ),
    ),
    shapeAttribute: optionalKey(ShapeAttribute),
    systemVersion: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    tags: optionalKey(RequestTagMap),
    timeZone: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    clientToken: optionalKey(
      Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    ),
  }),
);

export type CreateExadbVmClusterInput = typeof CreateExadbVmClusterInput.Type;

export const CreateExascaleDbStorageVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: ResourceDisplayName,
      highCapacityDatabaseStorageTotalSizeInGBs: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      additionalFlashCacheInPercent: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      autoscaleLimitInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      cloudExadataInfrastructureId: optionalKey(ResourceIdOrArn),
      availabilityZoneId: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      availabilityZone: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      description: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
      ),
      isAutoscaleEnabled: optionalKey(Schema_Boolean),
      tags: optionalKey(RequestTagMap),
      timeZone: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      clientToken: optionalKey(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    }),
  );

export type CreateExascaleDbStorageVaultInput =
  typeof CreateExascaleDbStorageVaultInput.Type;

export const CreateOdbNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: ResourceDisplayName,
    availabilityZone: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    availabilityZoneId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    clientSubnetCidr: Schema_String.check(isMinLength(1), isMaxCodePoints(43)),
    backupSubnetCidr: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(43)),
    ),
    customDomainName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    defaultDnsPrefix: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(15), schemaPattern_3),
    ),
    clientToken: optionalKey(
      Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    ),
    s3Access: optionalKey(Access),
    zeroEtlAccess: optionalKey(Access),
    stsAccess: optionalKey(Access),
    kmsAccess: optionalKey(Access),
    s3PolicyDocument: optionalKey(PolicyDocument),
    stsPolicyDocument: optionalKey(PolicyDocument),
    kmsPolicyDocument: optionalKey(PolicyDocument),
    crossRegionS3RestoreSourcesToEnable: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    tags: optionalKey(RequestTagMap),
  }),
);

export type CreateOdbNetworkInput = typeof CreateOdbNetworkInput.Type;

export const CreateOdbPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      odbNetworkId: ResourceIdOrArn,
      peerNetworkId: ResourceIdOrArn,
      displayName: optionalKey(ResourceDisplayName),
      peerNetworkCidrsToBeAdded: optionalKey(Schema_Array(PeeredCidr)),
      peerNetworkRouteTableIds: optionalKey(
        Schema_Array(PeerNetworkRouteTableId).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
      clientToken: optionalKey(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      tags: optionalKey(RequestTagMap),
    }),
);

export type CreateOdbPeeringConnectionInput =
  typeof CreateOdbPeeringConnectionInput.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
    tags: RequestTagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(ResponseTagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const GetDbNodeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbNode: optionalKey(DbNode),
  }),
);

export type GetDbNodeOutput = typeof GetDbNodeOutput.Type;

export const ListDbNodesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    dbNodes: Schema_Array(DbNodeSummary),
  }),
);

export type ListDbNodesOutput = typeof ListDbNodesOutput.Type;

export const GetExascaleDbStorageVaultOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      exascaleDbStorageVault: ExascaleDbStorageVault,
    }),
);

export type GetExascaleDbStorageVaultOutput =
  typeof GetExascaleDbStorageVaultOutput.Type;

export const ListExascaleDbStorageVaultsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      exascaleDbStorageVaults: Schema_Array(ExascaleDbStorageVaultSummary),
    }),
  );

export type ListExascaleDbStorageVaultsOutput =
  typeof ListExascaleDbStorageVaultsOutput.Type;

export const GetOciOnboardingStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(OciOnboardingStatus),
      existingTenancyActivationLink: optionalKey(Schema_String),
      newTenancyActivationLink: optionalKey(Schema_String),
      ociIdentityDomain: optionalKey(OciIdentityDomain),
      autonomousDatabaseOciIntegrationIamRoles: optionalKey(
        Schema_Array(OciIamRole).check(isMaxLength(10)),
      ),
      linkedOciTenancyId: optionalKey(Schema_String),
      linkedOciCompartmentId: optionalKey(Schema_String),
      subscriptionErrors: optionalKey(Schema_Array(SubscriptionError)),
    }),
);

export type GetOciOnboardingStatusOutput =
  typeof GetOciOnboardingStatusOutput.Type;

export const ListDbSystemShapesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    dbSystemShapes: Schema_Array(DbSystemShapeSummary),
  }),
);

export type ListDbSystemShapesOutput = typeof ListDbSystemShapesOutput.Type;

export const ListFlexComponentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    flexComponents: Schema_Array(FlexComponentSummary),
  }),
);

export type ListFlexComponentsOutput = typeof ListFlexComponentsOutput.Type;

export const ScheduledOperationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dayOfWeek: DayOfWeek,
    scheduledStartTime: optionalKey(Schema_String),
    scheduledStopTime: optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduledOperationDetails" }),
);

export type ScheduledOperationDetails = typeof ScheduledOperationDetails.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        databaseClone: DatabaseCloneConfiguration,
      }).annotate({ title: "databaseClone" }),
      Struct({
        restoreFromBackup: RestoreFromBackupConfiguration,
      }).annotate({ title: "restoreFromBackup" }),
      Struct({
        pointInTimeRestore: PointInTimeRestoreConfiguration,
      }).annotate({ title: "pointInTimeRestore" }),
      Struct({
        crossRegionDataGuard: CrossRegionDataGuardConfiguration,
      }).annotate({ title: "crossRegionDataGuard" }),
      Struct({
        crossRegionDisasterRecovery: CrossRegionDisasterRecoveryConfiguration,
      }).annotate({ title: "crossRegionDisasterRecovery" }),
      Struct({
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
    Union(
      [
        Struct({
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
  Union(
    [
      Struct({
        awsEncryptionKey: AwsEncryptionKeyConfiguration,
      }).annotate({ title: "awsEncryptionKey" }),
      Struct({
        ociEncryptionKey: OciEncryptionKeyConfiguration,
      }).annotate({ title: "ociEncryptionKey" }),
      Struct({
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
    Union(
      [
        Struct({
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
    Union(
      [
        Struct({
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
    Union(
      [
        Struct({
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
    Union(
      [
        Struct({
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
  Struct({
    customActionTimeoutInMins: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(15).annotate({
          expected: "a value greater than or equal to 15",
        }),
        isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    daysOfWeek: optionalKey(Schema_Array(DayOfWeek)),
    hoursOfDay: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
    isCustomActionTimeoutEnabled: optionalKey(Schema_Boolean),
    leadTimeInWeeks: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(4).annotate({
          expected: "a value less than or equal to 4",
        }),
      ),
    ),
    months: optionalKey(Schema_Array(Month)),
    patchingMode: optionalKey(PatchingModeType),
    preference: optionalKey(PreferenceType),
    skipRu: optionalKey(Schema_Boolean),
    weeksOfMonth: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
  }).annotate({ identifier: "MaintenanceWindow" }),
);

export type MaintenanceWindow = typeof MaintenanceWindow.Type;

export const CloudVmCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudVmClusterId: ResourceId,
    displayName: optionalKey(Schema_String),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    cloudVmClusterArn: optionalKey(Schema_String),
    cloudExadataInfrastructureId: optionalKey(Schema_String),
    cloudExadataInfrastructureArn: optionalKey(ResourceArn),
    exascaleDbStorageVaultId: optionalKey(ResourceId),
    exascaleDbStorageVaultArn: optionalKey(ResourceArn),
    storageManagementType: optionalKey(StorageManagementType),
    vmFileSystemStorageType: optionalKey(VmStorageType),
    vmBackupStorageType: optionalKey(VmStorageType),
    fileSystemConfigurationDetails: optionalKey(
      Schema_Array(FileSystemConfigurationDetails),
    ),
    clusterName: optionalKey(Schema_String),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dataCollectionOptions: optionalKey(DataCollectionOptions),
    dataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServers: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    diskRedundancy: optionalKey(DiskRedundancy),
    giVersion: optionalKey(Schema_String),
    hostname: optionalKey(Schema_String),
    iormConfigCache: optionalKey(ExadataIormConfig),
    isLocalBackupEnabled: optionalKey(Schema_Boolean),
    isSparseDiskgroupEnabled: optionalKey(Schema_Boolean),
    lastUpdateHistoryEntryId: optionalKey(Schema_String),
    licenseModel: optionalKey(LicenseModel),
    listenerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nodeCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    domain: optionalKey(Schema_String),
    scanDnsName: optionalKey(Schema_String),
    scanDnsRecordId: optionalKey(Schema_String),
    scanIpIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    shape: optionalKey(Schema_String),
    sshPublicKeys: optionalKey(
      Schema_Array(Schema_String.annotate({ format: "password" })),
    ),
    storageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    systemVersion: optionalKey(Schema_String),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    timeZone: optionalKey(Schema_String),
    vipIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    odbNetworkId: optionalKey(ResourceIdOrArn),
    odbNetworkArn: optionalKey(ResourceArn),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: optionalKey(ComputeModel),
    iamRoles: optionalKey(Schema_Array(IamRole)),
  }).annotate({ identifier: "CloudVmCluster" }),
);

export type CloudVmCluster = typeof CloudVmCluster.Type;

export const ExadbVmCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exadbVmClusterId: ResourceIdOrArn,
    clusterName: optionalKey(ClusterName),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    dataCollectionOptions: optionalKey(DataCollectionOptions),
    displayName: optionalKey(ResourceDisplayName),
    domain: optionalKey(Schema_String),
    enabledEcpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    exadbVmClusterArn: optionalKey(ResourceArn),
    exascaleDbStorageVaultArn: optionalKey(ResourceArn),
    exascaleDbStorageVaultId: optionalKey(ResourceIdOrArn),
    giVersion: optionalKey(Schema_String),
    gridImageId: optionalKey(Schema_String),
    gridImageType: optionalKey(GridImageType),
    hostname: optionalKey(Hostname),
    iamRoles: optionalKey(Schema_Array(IamRole)),
    iormConfigCache: optionalKey(ExadataIormConfig),
    lastUpdateHistoryEntryId: optionalKey(Schema_String),
    licenseModel: optionalKey(LicenseModel),
    listenerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nodeCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    odbNetworkArn: optionalKey(ResourceArn),
    odbNetworkId: optionalKey(ResourceIdOrArn),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    scanDnsName: optionalKey(Schema_String),
    scanDnsRecordId: optionalKey(Schema_String),
    scanIpIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    scanListenerPortTcp: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    scanListenerPortTcpSsl: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    shape: optionalKey(Schema_String),
    shapeAttribute: optionalKey(ShapeAttribute),
    snapshotFileSystemStorage: optionalKey(ExadbVmClusterStorageDetails),
    sshPublicKeys: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    systemVersion: optionalKey(Schema_String),
    timeZone: optionalKey(Schema_String),
    totalEcpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    totalFileSystemStorage: optionalKey(ExadbVmClusterStorageDetails),
    vipIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    vmFileSystemStorage: optionalKey(ExadbVmClusterStorageDetails),
  }).annotate({ identifier: "ExadbVmCluster" }),
);

export type ExadbVmCluster = typeof ExadbVmCluster.Type;

export const CloudVmClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudVmClusterId: ResourceId,
    displayName: optionalKey(Schema_String),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    cloudVmClusterArn: optionalKey(Schema_String),
    cloudExadataInfrastructureId: optionalKey(Schema_String),
    cloudExadataInfrastructureArn: optionalKey(ResourceArn),
    exascaleDbStorageVaultId: optionalKey(ResourceId),
    exascaleDbStorageVaultArn: optionalKey(ResourceArn),
    storageManagementType: optionalKey(StorageManagementType),
    vmFileSystemStorageType: optionalKey(VmStorageType),
    vmBackupStorageType: optionalKey(VmStorageType),
    fileSystemConfigurationDetails: optionalKey(
      Schema_Array(FileSystemConfigurationDetails),
    ),
    clusterName: optionalKey(Schema_String),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dataCollectionOptions: optionalKey(DataCollectionOptions),
    dataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServers: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    diskRedundancy: optionalKey(DiskRedundancy),
    giVersion: optionalKey(Schema_String),
    hostname: optionalKey(Schema_String),
    iormConfigCache: optionalKey(ExadataIormConfig),
    isLocalBackupEnabled: optionalKey(Schema_Boolean),
    isSparseDiskgroupEnabled: optionalKey(Schema_Boolean),
    lastUpdateHistoryEntryId: optionalKey(Schema_String),
    licenseModel: optionalKey(LicenseModel),
    listenerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nodeCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    domain: optionalKey(Schema_String),
    scanDnsName: optionalKey(Schema_String),
    scanDnsRecordId: optionalKey(Schema_String),
    scanIpIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    shape: optionalKey(Schema_String),
    sshPublicKeys: optionalKey(
      Schema_Array(Schema_String.annotate({ format: "password" })),
    ),
    storageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    systemVersion: optionalKey(Schema_String),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    timeZone: optionalKey(Schema_String),
    vipIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    odbNetworkId: optionalKey(ResourceIdOrArn),
    odbNetworkArn: optionalKey(ResourceArn),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: optionalKey(ComputeModel),
    iamRoles: optionalKey(Schema_Array(IamRole)),
  }).annotate({ identifier: "CloudVmClusterSummary" }),
);

export type CloudVmClusterSummary = typeof CloudVmClusterSummary.Type;

export const ExadbVmClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exadbVmClusterId: ResourceIdOrArn,
    clusterName: optionalKey(ClusterName),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    dataCollectionOptions: optionalKey(DataCollectionOptions),
    displayName: optionalKey(ResourceDisplayName),
    domain: optionalKey(Schema_String),
    enabledEcpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    exadbVmClusterArn: optionalKey(ResourceArn),
    exascaleDbStorageVaultArn: optionalKey(ResourceArn),
    exascaleDbStorageVaultId: optionalKey(ResourceIdOrArn),
    giVersion: optionalKey(Schema_String),
    gridImageId: optionalKey(Schema_String),
    gridImageType: optionalKey(GridImageType),
    hostname: optionalKey(Hostname),
    iamRoles: optionalKey(Schema_Array(IamRole)),
    iormConfigCache: optionalKey(ExadataIormConfig),
    lastUpdateHistoryEntryId: optionalKey(Schema_String),
    licenseModel: optionalKey(LicenseModel),
    listenerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nodeCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    odbNetworkArn: optionalKey(ResourceArn),
    odbNetworkId: optionalKey(ResourceIdOrArn),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    scanDnsName: optionalKey(Schema_String),
    scanDnsRecordId: optionalKey(Schema_String),
    scanIpIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    scanListenerPortTcp: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    scanListenerPortTcpSsl: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    shape: optionalKey(Schema_String),
    shapeAttribute: optionalKey(ShapeAttribute),
    snapshotFileSystemStorage: optionalKey(ExadbVmClusterStorageDetails),
    sshPublicKeys: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    systemVersion: optionalKey(Schema_String),
    timeZone: optionalKey(Schema_String),
    totalEcpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    totalFileSystemStorage: optionalKey(ExadbVmClusterStorageDetails),
    vipIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    vmFileSystemStorage: optionalKey(ExadbVmClusterStorageDetails),
  }).annotate({ identifier: "ExadbVmClusterSummary" }),
);

export type ExadbVmClusterSummary = typeof ExadbVmClusterSummary.Type;

export const DbServer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbServerId: optionalKey(ResourceId),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServerPatchingDetails: optionalKey(DbServerPatchingDetails),
    displayName: optionalKey(Schema_String),
    exadataInfrastructureId: optionalKey(Schema_String),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    maxCpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxDbNodeStorageInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxMemoryInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    shape: optionalKey(Schema_String),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    vmClusterIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    computeModel: optionalKey(ComputeModel),
    autonomousVmClusterIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    autonomousVirtualMachineIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
  }).annotate({ identifier: "DbServer" }),
);

export type DbServer = typeof DbServer.Type;

export const DbServerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbServerId: optionalKey(ResourceId),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServerPatchingDetails: optionalKey(DbServerPatchingDetails),
    displayName: optionalKey(Schema_String),
    exadataInfrastructureId: optionalKey(Schema_String),
    ocid: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    maxCpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxDbNodeStorageInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxMemoryInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    shape: optionalKey(Schema_String),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    vmClusterIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    computeModel: optionalKey(ComputeModel),
    autonomousVmClusterIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    autonomousVirtualMachineIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
  }).annotate({ identifier: "DbServerSummary" }),
);

export type DbServerSummary = typeof DbServerSummary.Type;

export const ManagedServices = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceNetworkArn: optionalKey(ResourceArn),
    resourceGatewayArn: optionalKey(ResourceArn),
    managedServicesIpv4Cidrs: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    serviceNetworkEndpoint: optionalKey(ServiceNetworkEndpoint),
    managedS3BackupAccess: optionalKey(ManagedS3BackupAccess),
    zeroEtlAccess: optionalKey(ZeroEtlAccess),
    s3Access: optionalKey(S3Access),
    stsAccess: optionalKey(StsAccess),
    kmsAccess: optionalKey(KmsAccess),
    crossRegionS3RestoreSourcesAccess: optionalKey(
      Schema_Array(CrossRegionS3RestoreSourcesAccess),
    ),
  }).annotate({ identifier: "ManagedServices" }),
);

export type ManagedServices = typeof ManagedServices.Type;

export const GetCloudExadataInfrastructureUnallocatedResourcesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudExadataInfrastructureUnallocatedResources: optionalKey(
        CloudExadataInfrastructureUnallocatedResources,
      ),
    }),
  );

export type GetCloudExadataInfrastructureUnallocatedResourcesOutput =
  typeof GetCloudExadataInfrastructureUnallocatedResourcesOutput.Type;

export const EncryptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionKeyProvider: optionalKey(EncryptionKeyProvider),
    encryptionKeyConfiguration: optionalKey(EncryptionKeyConfiguration),
  }).annotate({ identifier: "EncryptionSummary" }),
);

export type EncryptionSummary = typeof EncryptionSummary.Type;

export const CreateAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      odbNetworkId: optionalKey(ResourceIdOrArn),
      displayName: optionalKey(ResourceDisplayName),
      dbName: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
      ),
      adminPassword: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(12),
          isMaxCodePoints(30),
        ),
      ),
      computeCount: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.1).annotate({
            expected: "a value greater than or equal to 0.1",
          }),
          isLessThanOrEqualTo(512).annotate({
            expected: "a value less than or equal to 512",
          }),
        ),
      ),
      dataStorageSizeInTBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(384).annotate({
            expected: "a value less than or equal to 384",
          }),
        ),
      ),
      dataStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          isLessThanOrEqualTo(393216).annotate({
            expected: "a value less than or equal to 393216",
          }),
        ),
      ),
      dbWorkload: optionalKey(DbWorkload),
      isAutoScalingEnabled: optionalKey(Schema_Boolean),
      isAutoScalingForStorageEnabled: optionalKey(Schema_Boolean),
      licenseModel: optionalKey(LicenseModel),
      characterSet: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      ncharacterSet: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      dbVersion: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      databaseEdition: optionalKey(DatabaseEdition),
      standbyAllowlistedIpsSource: optionalKey(StandbyAllowlistedIpsSource),
      autonomousMaintenanceScheduleType: optionalKey(
        AutonomousMaintenanceScheduleType,
      ),
      backupRetentionPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      byolComputeCountLimit: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
        ),
      ),
      cpuCoreCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
      customerContactsToSendToOCI: optionalKey(Schema_Array(CustomerContact)),
      privateEndpointIp: optionalKey(Schema_String),
      privateEndpointLabel: optionalKey(Schema_String),
      resourcePoolLeaderId: optionalKey(ResourceIdOrArn),
      resourcePoolSummary: optionalKey(ResourcePoolSummary),
      scheduledOperations: optionalKey(Schema_Array(ScheduledOperationDetails)),
      standbyAllowlistedIps: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
      ),
      allowlistedIps: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
      ),
      transportableTablespace: optionalKey(TransportableTablespace),
      isBackupRetentionLocked: optionalKey(Schema_Boolean),
      isLocalDataGuardEnabled: optionalKey(Schema_Boolean),
      isMtlsConnectionRequired: optionalKey(Schema_Boolean),
      dbToolsDetails: optionalKey(Schema_Array(DatabaseTool)),
      source: optionalKey(SourceType),
      sourceConfiguration: optionalKey(SourceConfiguration),
      encryptionKeyProvider: optionalKey(EncryptionKeyProviderInput),
      encryptionKeyConfiguration: optionalKey(EncryptionKeyConfigurationInput),
      adminPasswordSource: optionalKey(AdminPasswordSource),
      adminPasswordSourceConfiguration: optionalKey(
        AdminPasswordSourceConfigurationInput,
      ),
      clientToken: optionalKey(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      tags: optionalKey(RequestTagMap),
    }),
);

export type CreateAutonomousDatabaseInput =
  typeof CreateAutonomousDatabaseInput.Type;

export const UpdateAutonomousDatabaseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      adminPassword: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(12),
          isMaxCodePoints(30),
        ),
      ),
      computeCount: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.1).annotate({
            expected: "a value greater than or equal to 0.1",
          }),
          isLessThanOrEqualTo(512).annotate({
            expected: "a value less than or equal to 512",
          }),
        ),
      ),
      cpuCoreCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
      dataStorageSizeInTBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(384).annotate({
            expected: "a value less than or equal to 384",
          }),
        ),
      ),
      dataStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          isLessThanOrEqualTo(393216).annotate({
            expected: "a value less than or equal to 393216",
          }),
        ),
      ),
      displayName: optionalKey(ResourceDisplayName),
      dbName: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
      ),
      dbVersion: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      dbWorkload: optionalKey(DbWorkload),
      dbToolsDetails: optionalKey(Schema_Array(DatabaseTool)),
      databaseEdition: optionalKey(DatabaseEdition),
      licenseModel: optionalKey(LicenseModel),
      isAutoScalingEnabled: optionalKey(Schema_Boolean),
      isAutoScalingForStorageEnabled: optionalKey(Schema_Boolean),
      isBackupRetentionLocked: optionalKey(Schema_Boolean),
      isLocalDataGuardEnabled: optionalKey(Schema_Boolean),
      isMtlsConnectionRequired: optionalKey(Schema_Boolean),
      isRefreshableClone: optionalKey(Schema_Boolean),
      isDisconnectPeer: optionalKey(Schema_Boolean),
      backupRetentionPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      byolComputeCountLimit: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
        ),
      ),
      localAdgAutoFailoverMaxDataLossLimit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
      autonomousMaintenanceScheduleType: optionalKey(
        AutonomousMaintenanceScheduleType,
      ),
      customerContactsToSendToOCI: optionalKey(Schema_Array(CustomerContact)),
      scheduledOperations: optionalKey(Schema_Array(ScheduledOperationDetails)),
      longTermBackupSchedule: optionalKey(LongTermBackupSchedule),
      openMode: optionalKey(OpenMode),
      permissionLevel: optionalKey(PermissionLevel),
      refreshableMode: optionalKey(RefreshableMode),
      privateEndpointIp: optionalKey(Schema_String),
      privateEndpointLabel: optionalKey(Schema_String),
      peerDbId: optionalKey(ResourceIdOrArn),
      resourcePoolLeaderId: optionalKey(ResourceIdOrArn),
      resourcePoolSummary: optionalKey(ResourcePoolSummary),
      standbyAllowlistedIpsSource: optionalKey(StandbyAllowlistedIpsSource),
      standbyAllowlistedIps: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
      ),
      allowlistedIps: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
      ),
      autoRefreshFrequencyInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(3600).annotate({
            expected: "a value greater than or equal to 3600",
          }),
          isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
      autoRefreshPointLagInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
      timeOfAutoRefreshStart: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      encryptionKeyProvider: optionalKey(EncryptionKeyProviderInput),
      encryptionKeyConfiguration: optionalKey(EncryptionKeyConfigurationInput),
      adminPasswordSource: optionalKey(AdminPasswordSource),
      adminPasswordSourceConfiguration: optionalKey(
        AdminPasswordSourceConfigurationInput,
      ),
    }),
);

export type UpdateAutonomousDatabaseInput =
  typeof UpdateAutonomousDatabaseInput.Type;

export const CreateAutonomousDatabaseWalletInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autonomousDatabaseId: ResourceIdOrArn,
      walletType: optionalKey(WalletType),
      password: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(8),
        ),
      ),
      passwordSource: optionalKey(WalletPasswordSource),
      passwordSourceConfiguration: optionalKey(
        WalletPasswordSourceConfigurationInput,
      ),
      clientToken: optionalKey(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    }),
  );

export type CreateAutonomousDatabaseWalletInput =
  typeof CreateAutonomousDatabaseWalletInput.Type;

export const AdminPasswordSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adminPasswordSource: optionalKey(AdminPasswordSource),
    adminPasswordSourceConfiguration: optionalKey(
      AdminPasswordSourceConfiguration,
    ),
  }).annotate({ identifier: "AdminPasswordSourceSummary" }),
);

export type AdminPasswordSourceSummary = typeof AdminPasswordSourceSummary.Type;

export const WalletPasswordSourceSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      passwordSource: optionalKey(WalletPasswordSource),
      passwordSourceConfiguration: optionalKey(
        WalletPasswordSourceConfiguration,
      ),
    }).annotate({ identifier: "WalletPasswordSourceSummary" }),
);

export type WalletPasswordSourceSummary =
  typeof WalletPasswordSourceSummary.Type;

export const CreateCloudAutonomousVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      odbNetworkId: ResourceIdOrArn,
      displayName: ResourceDisplayName,
      clientToken: optionalKey(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      autonomousDataStorageSizeInTBs: Schema_Number.annotate({
        format: "double",
      }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      cpuCoreCountPerNode: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      dbServers: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
      ),
      description: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
      ),
      isMtlsEnabledVmCluster: optionalKey(Schema_Boolean),
      licenseModel: optionalKey(LicenseModel),
      maintenanceWindow: optionalKey(MaintenanceWindow),
      memoryPerOracleComputeUnitInGBs: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      scanListenerPortNonTls: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 1521 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1024).annotate({
            expected: "a value greater than or equal to 1024",
          }),
          isLessThanOrEqualTo(8999).annotate({
            expected: "a value less than or equal to 8999",
          }),
        ),
      ),
      scanListenerPortTls: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 2484 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1024).annotate({
            expected: "a value greater than or equal to 1024",
          }),
          isLessThanOrEqualTo(8999).annotate({
            expected: "a value less than or equal to 8999",
          }),
        ),
      ),
      tags: optionalKey(RequestTagMap),
      timeZone: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      totalContainerDatabases: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
  );

export type CreateCloudAutonomousVmClusterInput =
  typeof CreateCloudAutonomousVmClusterInput.Type;

export const CreateCloudExadataInfrastructureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      displayName: ResourceDisplayName,
      shape: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      availabilityZone: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      availabilityZoneId: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      tags: optionalKey(RequestTagMap),
      computeCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      customerContactsToSendToOCI: optionalKey(Schema_Array(CustomerContact)),
      maintenanceWindow: optionalKey(MaintenanceWindow),
      storageCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      clientToken: optionalKey(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      databaseServerType: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
      storageServerType: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    }),
  );

export type CreateCloudExadataInfrastructureInput =
  typeof CreateCloudExadataInfrastructureInput.Type;

export const UpdateCloudAutonomousVmClusterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudAutonomousVmClusterId: ResourceId,
      autonomousDataStorageSizeInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      cpuCoreCountPerNode: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      description: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
      ),
      displayName: optionalKey(ResourceDisplayName),
      licenseModel: optionalKey(LicenseModel),
      maintenanceWindow: optionalKey(MaintenanceWindow),
      totalContainerDatabases: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  );

export type UpdateCloudAutonomousVmClusterInput =
  typeof UpdateCloudAutonomousVmClusterInput.Type;

export const UpdateCloudExadataInfrastructureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      displayName: optionalKey(ResourceDisplayName),
      computeCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      maintenanceWindow: optionalKey(MaintenanceWindow),
      storageCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
  );

export type UpdateCloudExadataInfrastructureInput =
  typeof UpdateCloudExadataInfrastructureInput.Type;

export const CloudAutonomousVmCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudAutonomousVmClusterId: ResourceId,
    cloudAutonomousVmClusterArn: optionalKey(Schema_String),
    odbNetworkId: optionalKey(ResourceIdOrArn),
    odbNetworkArn: optionalKey(ResourceArn),
    ociResourceAnchorName: optionalKey(Schema_String),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    displayName: optionalKey(ResourceDisplayName),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    cloudExadataInfrastructureId: optionalKey(ResourceIdOrArn),
    cloudExadataInfrastructureArn: optionalKey(ResourceArn),
    autonomousDataStoragePercentage: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    autonomousDataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    availableAutonomousDataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    availableContainerDatabases: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableCpus: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: optionalKey(ComputeModel),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    cpuCoreCountPerNode: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    cpuPercentage: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    dataStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServers: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    description: optionalKey(Schema_String),
    domain: optionalKey(Schema_String),
    exadataStorageInTBsLowestScaledValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    hostname: optionalKey(Schema_String),
    ocid: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    isMtlsEnabledVmCluster: optionalKey(Schema_Boolean),
    licenseModel: optionalKey(LicenseModel),
    maintenanceWindow: optionalKey(MaintenanceWindow),
    maxAcdsLowestScaledValue: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memoryPerOracleComputeUnitInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nodeCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nonProvisionableAutonomousContainerDatabases: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ocpusLowestScaledValue: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    provisionableAutonomousContainerDatabases: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    provisionedAutonomousContainerDatabases: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    provisionedCpus: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    reclaimableCpus: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    reservedCpus: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    scanListenerPortNonTls: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    scanListenerPortTls: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    shape: optionalKey(Schema_String),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    timeDatabaseSslCertificateExpires: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOrdsCertificateExpires: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeZone: optionalKey(Schema_String),
    totalContainerDatabases: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    iamRoles: optionalKey(Schema_Array(IamRole)),
  }).annotate({ identifier: "CloudAutonomousVmCluster" }),
);

export type CloudAutonomousVmCluster = typeof CloudAutonomousVmCluster.Type;

export const CloudExadataInfrastructure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudExadataInfrastructureId: ResourceIdOrArn,
    displayName: optionalKey(Schema_String),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    cloudExadataInfrastructureArn: optionalKey(Schema_String),
    activatedStorageCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    additionalStorageCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availableStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    availabilityZone: optionalKey(Schema_String),
    availabilityZoneId: optionalKey(Schema_String),
    computeCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    cpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    customerContactsToSendToOCI: optionalKey(Schema_Array(CustomerContact)),
    dataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    dbServerVersion: optionalKey(Schema_String),
    lastMaintenanceRunId: optionalKey(Schema_String),
    maintenanceWindow: optionalKey(MaintenanceWindow),
    maxCpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxDataStorageInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    maxDbNodeStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxMemoryInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memorySizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    monthlyDbServerVersion: optionalKey(Schema_String),
    monthlyStorageServerVersion: optionalKey(Schema_String),
    nextMaintenanceRunId: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    ocid: optionalKey(Schema_String),
    shape: optionalKey(Schema_String),
    storageCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    storageServerVersion: optionalKey(Schema_String),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    totalStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    databaseServerType: optionalKey(Schema_String),
    storageServerType: optionalKey(Schema_String),
    computeModel: optionalKey(ComputeModel),
    exascaleConfiguration: optionalKey(ExascaleConfiguration),
  }).annotate({ identifier: "CloudExadataInfrastructure" }),
);

export type CloudExadataInfrastructure = typeof CloudExadataInfrastructure.Type;

export const CloudAutonomousVmClusterSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cloudAutonomousVmClusterId: ResourceId,
      cloudAutonomousVmClusterArn: optionalKey(Schema_String),
      odbNetworkId: optionalKey(ResourceIdOrArn),
      odbNetworkArn: optionalKey(ResourceArn),
      ociResourceAnchorName: optionalKey(Schema_String),
      percentProgress: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      displayName: optionalKey(ResourceDisplayName),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      cloudExadataInfrastructureId: optionalKey(ResourceIdOrArn),
      cloudExadataInfrastructureArn: optionalKey(ResourceArn),
      autonomousDataStoragePercentage: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      autonomousDataStorageSizeInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      availableAutonomousDataStorageSizeInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      availableContainerDatabases: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      availableCpus: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      computeModel: optionalKey(ComputeModel),
      cpuCoreCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      cpuCoreCountPerNode: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      cpuPercentage: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      dataStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      dataStorageSizeInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      dbNodeStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      dbServers: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
      ),
      description: optionalKey(Schema_String),
      domain: optionalKey(Schema_String),
      exadataStorageInTBsLowestScaledValue: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      hostname: optionalKey(Schema_String),
      ocid: optionalKey(Schema_String),
      ociUrl: optionalKey(Schema_String),
      isMtlsEnabledVmCluster: optionalKey(Schema_Boolean),
      licenseModel: optionalKey(LicenseModel),
      maintenanceWindow: optionalKey(MaintenanceWindow),
      maxAcdsLowestScaledValue: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      memoryPerOracleComputeUnitInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      memorySizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nodeCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nonProvisionableAutonomousContainerDatabases: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      ocpusLowestScaledValue: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      provisionableAutonomousContainerDatabases: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      provisionedAutonomousContainerDatabases: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      provisionedCpus: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      reclaimableCpus: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      reservedCpus: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      scanListenerPortNonTls: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      scanListenerPortTls: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      shape: optionalKey(Schema_String),
      createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      timeDatabaseSslCertificateExpires: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      timeOrdsCertificateExpires: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      timeZone: optionalKey(Schema_String),
      totalContainerDatabases: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      iamRoles: optionalKey(Schema_Array(IamRole)),
    }).annotate({ identifier: "CloudAutonomousVmClusterSummary" }),
);

export type CloudAutonomousVmClusterSummary =
  typeof CloudAutonomousVmClusterSummary.Type;

export const CloudExadataInfrastructureSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudExadataInfrastructureId: ResourceIdOrArn,
      displayName: optionalKey(Schema_String),
      status: optionalKey(ResourceStatus),
      statusReason: optionalKey(Schema_String),
      cloudExadataInfrastructureArn: optionalKey(Schema_String),
      activatedStorageCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      additionalStorageCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      availableStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      availabilityZone: optionalKey(Schema_String),
      availabilityZoneId: optionalKey(Schema_String),
      computeCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      cpuCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      customerContactsToSendToOCI: optionalKey(Schema_Array(CustomerContact)),
      dataStorageSizeInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      dbNodeStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      dbServerVersion: optionalKey(Schema_String),
      lastMaintenanceRunId: optionalKey(Schema_String),
      maintenanceWindow: optionalKey(MaintenanceWindow),
      maxCpuCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      maxDataStorageInTBs: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxDbNodeStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      maxMemoryInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      memorySizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      monthlyDbServerVersion: optionalKey(Schema_String),
      monthlyStorageServerVersion: optionalKey(Schema_String),
      nextMaintenanceRunId: optionalKey(Schema_String),
      ociResourceAnchorName: optionalKey(Schema_String),
      ociUrl: optionalKey(Schema_String),
      ocid: optionalKey(Schema_String),
      shape: optionalKey(Schema_String),
      storageCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      storageServerVersion: optionalKey(Schema_String),
      createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      totalStorageSizeInGBs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      percentProgress: optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
      databaseServerType: optionalKey(Schema_String),
      storageServerType: optionalKey(Schema_String),
      computeModel: optionalKey(ComputeModel),
      exascaleConfiguration: optionalKey(ExascaleConfiguration),
    }).annotate({ identifier: "CloudExadataInfrastructureSummary" }),
  );

export type CloudExadataInfrastructureSummary =
  typeof CloudExadataInfrastructureSummary.Type;

export const GetCloudVmClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudVmCluster: optionalKey(CloudVmCluster),
  }),
);

export type GetCloudVmClusterOutput = typeof GetCloudVmClusterOutput.Type;

export const GetExadbVmClusterOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exadbVmCluster: ExadbVmCluster,
  }),
);

export type GetExadbVmClusterOutput = typeof GetExadbVmClusterOutput.Type;

export const ListCloudVmClustersOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    cloudVmClusters: Schema_Array(CloudVmClusterSummary),
  }),
);

export type ListCloudVmClustersOutput = typeof ListCloudVmClustersOutput.Type;

export const ListExadbVmClustersOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    exadbVmClusters: Schema_Array(ExadbVmClusterSummary),
  }),
);

export type ListExadbVmClustersOutput = typeof ListExadbVmClustersOutput.Type;

export const GetDbServerOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbServer: optionalKey(DbServer),
  }),
);

export type GetDbServerOutput = typeof GetDbServerOutput.Type;

export const ListDbServersOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    dbServers: Schema_Array(DbServerSummary),
  }),
);

export type ListDbServersOutput = typeof ListDbServersOutput.Type;

export const OdbNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    odbNetworkId: ResourceIdOrArn,
    displayName: optionalKey(Schema_String),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    odbNetworkArn: optionalKey(Schema_String),
    availabilityZone: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    availabilityZoneId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    clientSubnetCidr: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    backupSubnetCidr: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    customDomainName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    defaultDnsPrefix: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    peeredCidrs: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    ociNetworkAnchorId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    ociNetworkAnchorUrl: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    ociVcnId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    ociVcnUrl: optionalKey(Schema_String),
    ociDnsForwardingConfigs: optionalKey(Schema_Array(OciDnsForwardingConfig)),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    managedServices: optionalKey(ManagedServices),
    ec2PlacementGroupIds: optionalKey(Schema_Array(ResourceId)),
  }).annotate({ identifier: "OdbNetwork" }),
);

export type OdbNetwork = typeof OdbNetwork.Type;

export const OdbNetworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    odbNetworkId: ResourceIdOrArn,
    displayName: optionalKey(Schema_String),
    status: optionalKey(ResourceStatus),
    statusReason: optionalKey(Schema_String),
    odbNetworkArn: optionalKey(Schema_String),
    availabilityZone: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    availabilityZoneId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    clientSubnetCidr: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    backupSubnetCidr: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    customDomainName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    defaultDnsPrefix: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    peeredCidrs: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    ociNetworkAnchorId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    ociNetworkAnchorUrl: optionalKey(Schema_String),
    ociResourceAnchorName: optionalKey(Schema_String),
    ociVcnId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    ociVcnUrl: optionalKey(Schema_String),
    ociDnsForwardingConfigs: optionalKey(Schema_Array(OciDnsForwardingConfig)),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    managedServices: optionalKey(ManagedServices),
    ec2PlacementGroupIds: optionalKey(Schema_Array(ResourceId)),
  }).annotate({ identifier: "OdbNetworkSummary" }),
);

export type OdbNetworkSummary = typeof OdbNetworkSummary.Type;

export const AutonomousDatabase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autonomousDatabaseId: optionalKey(ResourceIdOrArn),
    autonomousDatabaseArn: optionalKey(ResourceArn),
    ociResourceAnchorName: optionalKey(Schema_String),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ocid: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    displayName: optionalKey(Schema_String),
    dbName: optionalKey(Schema_String),
    sourceId: optionalKey(Schema_String),
    status: optionalKey(AutonomousDatabaseResourceStatus),
    statusReason: optionalKey(Schema_String),
    databaseType: optionalKey(DatabaseType),
    dbVersion: optionalKey(Schema_String),
    dbWorkload: optionalKey(DbWorkload),
    characterSet: optionalKey(Schema_String),
    ncharacterSet: optionalKey(Schema_String),
    databaseEdition: optionalKey(DatabaseEdition),
    licenseModel: optionalKey(LicenseModel),
    openMode: optionalKey(OpenMode),
    permissionLevel: optionalKey(PermissionLevel),
    isMtlsConnectionRequired: optionalKey(Schema_Boolean),
    autonomousMaintenanceScheduleType: optionalKey(
      AutonomousMaintenanceScheduleType,
    ),
    netServicesArchitecture: optionalKey(NetServicesArchitecture),
    availableUpgradeVersions: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    byolComputeCountLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    connectionStringDetails: optionalKey(AutonomousDatabaseConnectionStrings),
    serviceConsoleUrl: optionalKey(Schema_String),
    sqlWebDeveloperUrl: optionalKey(Schema_String),
    customerContacts: optionalKey(Schema_Array(CustomerContact)),
    apexDetails: optionalKey(AutonomousDatabaseApex),
    standbyDb: optionalKey(DatabaseStandbySummary),
    localStandbyDb: optionalKey(DatabaseStandbySummary),
    dataSafeStatus: optionalKey(DataSafeStatus),
    databaseManagementStatus: optionalKey(DatabaseManagementStatus),
    operationsInsightsStatus: optionalKey(OperationsInsightsStatus),
    availabilityZone: optionalKey(Schema_String),
    availabilityZoneId: optionalKey(Schema_String),
    maintenanceTargetComponent: optionalKey(Schema_String),
    connectionUrls: optionalKey(AutonomousDatabaseConnectionUrls),
    dbToolsDetails: optionalKey(Schema_Array(DatabaseTool)),
    scheduledOperations: optionalKey(Schema_Array(ScheduledOperationDetails)),
    resourcePoolLeaderId: optionalKey(Schema_String),
    computeCount: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: optionalKey(ComputeModel),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memoryPerOracleComputeUnitInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    provisionableCpus: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
    isAutoScalingEnabled: optionalKey(Schema_Boolean),
    dataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dataStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    usedDataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    usedDataStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    actualUsedDataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    allocatedStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    inMemoryAreaInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isAutoScalingForStorageEnabled: optionalKey(Schema_Boolean),
    odbNetworkId: optionalKey(ResourceId),
    odbNetworkArn: optionalKey(ResourceArn),
    privateEndpoint: optionalKey(Schema_String),
    privateEndpointIp: optionalKey(Schema_String),
    privateEndpointLabel: optionalKey(Schema_String),
    allowlistedIps: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    standbyAllowlistedIps: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    standbyAllowlistedIpsSource: optionalKey(StandbyAllowlistedIpsSource),
    isLocalDataGuardEnabled: optionalKey(Schema_Boolean),
    isRemoteDataGuardEnabled: optionalKey(Schema_Boolean),
    localDisasterRecoveryType: optionalKey(DisasterRecoveryType),
    role: optionalKey(DataGuardRole),
    peerDbIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    failedDataRecoveryInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    localAdgAutoFailoverMaxDataLossLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    remoteDisasterRecoveryConfiguration: optionalKey(
      DisasterRecoveryConfiguration,
    ),
    isRefreshableClone: optionalKey(Schema_Boolean),
    refreshableMode: optionalKey(RefreshableMode),
    refreshableStatus: optionalKey(RefreshableStatus),
    autoRefreshFrequencyInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    autoRefreshPointLagInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isReconnectCloneEnabled: optionalKey(Schema_Boolean),
    cloneTableSpaceList: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
    backupRetentionPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    longTermBackupSchedule: optionalKey(LongTermBackupSchedule),
    isBackupRetentionLocked: optionalKey(Schema_Boolean),
    totalBackupStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    resourcePoolSummary: optionalKey(ResourcePoolSummary),
    encryptionSummary: optionalKey(EncryptionSummary),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    timeOfLastBackup: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceBegin: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceEnd: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeLocalDataGuardEnabled: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDataGuardRoleChanged: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastSwitchover: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastFailover: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastRefresh: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastRefreshPoint: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfNextRefresh: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfAutoRefreshStart: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDeletionOfFreeAutonomousDatabase: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeReclamationOfFreeAutonomousDatabase: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDisasterRecoveryRoleChanged: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeUntilReconnectCloneEnabled: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    nextLongTermBackupTimeStamp: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeUndeleted: optionalKey(Schema_String.annotate({ format: "date-time" })),
    adminPasswordSourceSummary: optionalKey(AdminPasswordSourceSummary),
  }).annotate({ identifier: "AutonomousDatabase" }),
);

export type AutonomousDatabase = typeof AutonomousDatabase.Type;

export const AutonomousDatabaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autonomousDatabaseId: optionalKey(ResourceIdOrArn),
    autonomousDatabaseArn: optionalKey(ResourceArn),
    ociResourceAnchorName: optionalKey(Schema_String),
    percentProgress: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ocid: optionalKey(Schema_String),
    ociUrl: optionalKey(Schema_String),
    displayName: optionalKey(Schema_String),
    dbName: optionalKey(Schema_String),
    sourceId: optionalKey(Schema_String),
    status: optionalKey(AutonomousDatabaseResourceStatus),
    statusReason: optionalKey(Schema_String),
    databaseType: optionalKey(DatabaseType),
    dbVersion: optionalKey(Schema_String),
    dbWorkload: optionalKey(DbWorkload),
    characterSet: optionalKey(Schema_String),
    ncharacterSet: optionalKey(Schema_String),
    databaseEdition: optionalKey(DatabaseEdition),
    licenseModel: optionalKey(LicenseModel),
    openMode: optionalKey(OpenMode),
    permissionLevel: optionalKey(PermissionLevel),
    isMtlsConnectionRequired: optionalKey(Schema_Boolean),
    autonomousMaintenanceScheduleType: optionalKey(
      AutonomousMaintenanceScheduleType,
    ),
    netServicesArchitecture: optionalKey(NetServicesArchitecture),
    availableUpgradeVersions: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    byolComputeCountLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    connectionStringDetails: optionalKey(AutonomousDatabaseConnectionStrings),
    serviceConsoleUrl: optionalKey(Schema_String),
    sqlWebDeveloperUrl: optionalKey(Schema_String),
    customerContacts: optionalKey(Schema_Array(CustomerContact)),
    apexDetails: optionalKey(AutonomousDatabaseApex),
    standbyDb: optionalKey(DatabaseStandbySummary),
    localStandbyDb: optionalKey(DatabaseStandbySummary),
    dataSafeStatus: optionalKey(DataSafeStatus),
    databaseManagementStatus: optionalKey(DatabaseManagementStatus),
    operationsInsightsStatus: optionalKey(OperationsInsightsStatus),
    availabilityZone: optionalKey(Schema_String),
    availabilityZoneId: optionalKey(Schema_String),
    maintenanceTargetComponent: optionalKey(Schema_String),
    connectionUrls: optionalKey(AutonomousDatabaseConnectionUrls),
    dbToolsDetails: optionalKey(Schema_Array(DatabaseTool)),
    scheduledOperations: optionalKey(Schema_Array(ScheduledOperationDetails)),
    resourcePoolLeaderId: optionalKey(Schema_String),
    computeCount: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    computeModel: optionalKey(ComputeModel),
    cpuCoreCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memoryPerOracleComputeUnitInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    provisionableCpus: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
    isAutoScalingEnabled: optionalKey(Schema_Boolean),
    dataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dataStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    usedDataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    usedDataStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    actualUsedDataStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    allocatedStorageSizeInTBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    inMemoryAreaInGBs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isAutoScalingForStorageEnabled: optionalKey(Schema_Boolean),
    odbNetworkId: optionalKey(ResourceId),
    odbNetworkArn: optionalKey(ResourceArn),
    privateEndpoint: optionalKey(Schema_String),
    privateEndpointIp: optionalKey(Schema_String),
    privateEndpointLabel: optionalKey(Schema_String),
    allowlistedIps: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    standbyAllowlistedIps: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    standbyAllowlistedIpsSource: optionalKey(StandbyAllowlistedIpsSource),
    isLocalDataGuardEnabled: optionalKey(Schema_Boolean),
    isRemoteDataGuardEnabled: optionalKey(Schema_Boolean),
    localDisasterRecoveryType: optionalKey(DisasterRecoveryType),
    role: optionalKey(DataGuardRole),
    peerDbIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1024)),
    ),
    failedDataRecoveryInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    localAdgAutoFailoverMaxDataLossLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    remoteDisasterRecoveryConfiguration: optionalKey(
      DisasterRecoveryConfiguration,
    ),
    isRefreshableClone: optionalKey(Schema_Boolean),
    refreshableMode: optionalKey(RefreshableMode),
    refreshableStatus: optionalKey(RefreshableStatus),
    autoRefreshFrequencyInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    autoRefreshPointLagInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    isReconnectCloneEnabled: optionalKey(Schema_Boolean),
    cloneTableSpaceList: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
    backupRetentionPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    longTermBackupSchedule: optionalKey(LongTermBackupSchedule),
    isBackupRetentionLocked: optionalKey(Schema_Boolean),
    totalBackupStorageSizeInGBs: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    resourcePoolSummary: optionalKey(ResourcePoolSummary),
    encryptionSummary: optionalKey(EncryptionSummary),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    timeOfLastBackup: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceBegin: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeMaintenanceEnd: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeLocalDataGuardEnabled: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDataGuardRoleChanged: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastSwitchover: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastFailover: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastRefresh: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfLastRefreshPoint: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfNextRefresh: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeOfAutoRefreshStart: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDeletionOfFreeAutonomousDatabase: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeReclamationOfFreeAutonomousDatabase: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeDisasterRecoveryRoleChanged: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeUntilReconnectCloneEnabled: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    nextLongTermBackupTimeStamp: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    timeUndeleted: optionalKey(Schema_String.annotate({ format: "date-time" })),
    adminPasswordSourceSummary: optionalKey(AdminPasswordSourceSummary),
  }).annotate({ identifier: "AutonomousDatabaseSummary" }),
);

export type AutonomousDatabaseSummary = typeof AutonomousDatabaseSummary.Type;

export const AutonomousDatabaseWalletDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(AutonomousDatabaseWalletStatus),
      timeRotated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      passwordSourceSummary: optionalKey(WalletPasswordSourceSummary),
    }).annotate({ identifier: "AutonomousDatabaseWalletDetails" }),
);

export type AutonomousDatabaseWalletDetails =
  typeof AutonomousDatabaseWalletDetails.Type;

export const GetCloudAutonomousVmClusterOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudAutonomousVmCluster: optionalKey(CloudAutonomousVmCluster),
    }),
  );

export type GetCloudAutonomousVmClusterOutput =
  typeof GetCloudAutonomousVmClusterOutput.Type;

export const GetCloudExadataInfrastructureOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudExadataInfrastructure: optionalKey(CloudExadataInfrastructure),
    }),
  );

export type GetCloudExadataInfrastructureOutput =
  typeof GetCloudExadataInfrastructureOutput.Type;

export const ListCloudAutonomousVmClustersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      cloudAutonomousVmClusters: Schema_Array(CloudAutonomousVmClusterSummary),
    }),
  );

export type ListCloudAutonomousVmClustersOutput =
  typeof ListCloudAutonomousVmClustersOutput.Type;

export const ListCloudExadataInfrastructuresOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      cloudExadataInfrastructures: Schema_Array(
        CloudExadataInfrastructureSummary,
      ),
    }),
  );

export type ListCloudExadataInfrastructuresOutput =
  typeof ListCloudExadataInfrastructuresOutput.Type;

export const GetOdbNetworkOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    odbNetwork: optionalKey(OdbNetwork),
  }),
);

export type GetOdbNetworkOutput = typeof GetOdbNetworkOutput.Type;

export const ListOdbNetworksOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    odbNetworks: Schema_Array(OdbNetworkSummary),
  }),
);

export type ListOdbNetworksOutput = typeof ListOdbNetworksOutput.Type;

export const GetAutonomousDatabaseOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autonomousDatabase: AutonomousDatabase,
    }),
);

export type GetAutonomousDatabaseOutput =
  typeof GetAutonomousDatabaseOutput.Type;

export const ListAutonomousDatabaseClonesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autonomousDatabaseClones: Schema_Array(AutonomousDatabaseSummary),
    }),
  );

export type ListAutonomousDatabaseClonesOutput =
  typeof ListAutonomousDatabaseClonesOutput.Type;

export const ListAutonomousDatabasesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autonomousDatabases: Schema_Array(AutonomousDatabaseSummary),
    }),
);

export type ListAutonomousDatabasesOutput =
  typeof ListAutonomousDatabasesOutput.Type;

export const GetAutonomousDatabaseWalletDetailsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autonomousDatabaseWalletDetails: AutonomousDatabaseWalletDetails,
    }),
  );

export type GetAutonomousDatabaseWalletDetailsOutput =
  typeof GetAutonomousDatabaseWalletDetailsOutput.Type;
