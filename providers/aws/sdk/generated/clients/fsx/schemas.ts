// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type AliasLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "CREATE_FAILED"
  | "DELETE_FAILED";

export const AliasLifecycle = Schema.Literals([
  "AVAILABLE",
  "CREATING",
  "DELETING",
  "CREATE_FAILED",
  "DELETE_FAILED",
]).annotate({ identifier: "AliasLifecycle" });

export type Alias = {
  readonly Name?: string;
  readonly Lifecycle?: AliasLifecycle;
};

export const Alias = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(AliasLifecycle),
}).annotate({ identifier: "Alias" });

export type DataRepositoryTaskLifecycle =
  | "PENDING"
  | "EXECUTING"
  | "FAILED"
  | "SUCCEEDED"
  | "CANCELED"
  | "CANCELING";

export const DataRepositoryTaskLifecycle = Schema.Literals([
  "PENDING",
  "EXECUTING",
  "FAILED",
  "SUCCEEDED",
  "CANCELED",
  "CANCELING",
]).annotate({ identifier: "DataRepositoryTaskLifecycle" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({ identifier: "Tag" });

export type BackupLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "TRANSFERRING"
  | "DELETED"
  | "FAILED"
  | "PENDING"
  | "COPYING";

export const BackupLifecycle = Schema.Literals([
  "AVAILABLE",
  "CREATING",
  "TRANSFERRING",
  "DELETED",
  "FAILED",
  "PENDING",
  "COPYING",
]).annotate({ identifier: "BackupLifecycle" });

export type BackupFailureDetails = { readonly Message?: string };

export const BackupFailureDetails = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "BackupFailureDetails" });

export type BackupType = "AUTOMATIC" | "USER_INITIATED" | "AWS_BACKUP";

export const BackupType = Schema.Literals([
  "AUTOMATIC",
  "USER_INITIATED",
  "AWS_BACKUP",
]).annotate({ identifier: "BackupType" });

export type FileSystemType = "WINDOWS" | "LUSTRE" | "ONTAP" | "OPENZFS";

export const FileSystemType = Schema.Literals([
  "WINDOWS",
  "LUSTRE",
  "ONTAP",
  "OPENZFS",
]).annotate({ identifier: "FileSystemType" });

export type FileSystemLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "FAILED"
  | "DELETING"
  | "MISCONFIGURED"
  | "UPDATING"
  | "MISCONFIGURED_UNAVAILABLE";

export const FileSystemLifecycle = Schema.Literals([
  "AVAILABLE",
  "CREATING",
  "FAILED",
  "DELETING",
  "MISCONFIGURED",
  "UPDATING",
  "MISCONFIGURED_UNAVAILABLE",
]).annotate({ identifier: "FileSystemLifecycle" });

export type FileSystemFailureDetails = { readonly Message?: string };

export const FileSystemFailureDetails = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FileSystemFailureDetails" });

export type StorageType = "SSD" | "HDD" | "INTELLIGENT_TIERING";

export const StorageType = Schema.Literals([
  "SSD",
  "HDD",
  "INTELLIGENT_TIERING",
]).annotate({ identifier: "StorageType" });

export type SelfManagedActiveDirectoryAttributes = {
  readonly DomainName?: string;
  readonly OrganizationalUnitDistinguishedName?: string;
  readonly FileSystemAdministratorsGroup?: string;
  readonly UserName?: string;
  readonly DnsIps?: globalThis.ReadonlyArray<string>;
  readonly DomainJoinServiceAccountSecret?: string;
};

export const SelfManagedActiveDirectoryAttributes = Schema.Struct({
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
        }),
      ),
  ),
  OrganizationalUnitDistinguishedName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$",
        }),
      ),
  ),
  FileSystemAdministratorsGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
        }),
      ),
  ),
  UserName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
        }),
      ),
  ),
  DnsIps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  DomainJoinServiceAccountSecret: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
        }),
      ),
  ),
}).annotate({ identifier: "SelfManagedActiveDirectoryAttributes" });

export type WindowsDeploymentType =
  | "MULTI_AZ_1"
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2";

export const WindowsDeploymentType = Schema.Literals([
  "MULTI_AZ_1",
  "SINGLE_AZ_1",
  "SINGLE_AZ_2",
]).annotate({ identifier: "WindowsDeploymentType" });

export type FileSystemMaintenanceOperation = "PATCHING" | "BACKING_UP";

export const FileSystemMaintenanceOperation = Schema.Literals([
  "PATCHING",
  "BACKING_UP",
]).annotate({ identifier: "FileSystemMaintenanceOperation" });

export type WindowsAccessAuditLogLevel =
  | "DISABLED"
  | "SUCCESS_ONLY"
  | "FAILURE_ONLY"
  | "SUCCESS_AND_FAILURE";

export const WindowsAccessAuditLogLevel = Schema.Literals([
  "DISABLED",
  "SUCCESS_ONLY",
  "FAILURE_ONLY",
  "SUCCESS_AND_FAILURE",
]).annotate({ identifier: "WindowsAccessAuditLogLevel" });

export type WindowsAuditLogConfiguration = {
  readonly FileAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly AuditLogDestination?: string;
};

export const WindowsAuditLogConfiguration = Schema.Struct({
  FileAccessAuditLogLevel: WindowsAccessAuditLogLevel,
  FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel,
  AuditLogDestination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
        }),
      ),
  ),
}).annotate({ identifier: "WindowsAuditLogConfiguration" });

export type DiskIopsConfigurationMode = "AUTOMATIC" | "USER_PROVISIONED";

export const DiskIopsConfigurationMode = Schema.Literals([
  "AUTOMATIC",
  "USER_PROVISIONED",
]).annotate({ identifier: "DiskIopsConfigurationMode" });

export type DiskIopsConfiguration = {
  readonly Mode?: DiskIopsConfigurationMode;
  readonly Iops?: number;
};

export const DiskIopsConfiguration = Schema.Struct({
  Mode: Schema.optionalKey(DiskIopsConfigurationMode),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
}).annotate({ identifier: "DiskIopsConfiguration" });

export type WindowsFsrmConfiguration = {
  readonly FsrmServiceEnabled: boolean;
  readonly EventLogDestination?: string;
};

export const WindowsFsrmConfiguration = Schema.Struct({
  FsrmServiceEnabled: Schema.Boolean,
  EventLogDestination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
        }),
      ),
  ),
}).annotate({ identifier: "WindowsFsrmConfiguration" });

export type WindowsFileSystemConfiguration = {
  readonly ActiveDirectoryId?: string;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryAttributes;
  readonly DeploymentType?: WindowsDeploymentType;
  readonly RemoteAdministrationEndpoint?: string;
  readonly PreferredSubnetId?: string;
  readonly PreferredFileServerIp?: string;
  readonly ThroughputCapacity?: number;
  readonly MaintenanceOperationsInProgress?: globalThis.ReadonlyArray<FileSystemMaintenanceOperation>;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly AutomaticBackupRetentionDays?: number;
  readonly CopyTagsToBackups?: boolean;
  readonly Aliases?: globalThis.ReadonlyArray<Alias>;
  readonly AuditLogConfiguration?: WindowsAuditLogConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredFileServerIpv6?: string;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const WindowsFileSystemConfiguration = Schema.Struct({
  ActiveDirectoryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^d-[0-9a-f]{10}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^d-[0-9a-f]{10}$",
        }),
      ),
  ),
  SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
    SelfManagedActiveDirectoryAttributes,
  ),
  DeploymentType: Schema.optionalKey(WindowsDeploymentType),
  RemoteAdministrationEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(275).annotate({
          expected: "a string with at most 275 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$",
        }),
      ),
  ),
  PreferredSubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  ),
  PreferredFileServerIp: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  MaintenanceOperationsInProgress: Schema.optionalKey(
    Schema.Array(FileSystemMaintenanceOperation)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  Aliases: Schema.optionalKey(
    Schema.Array(Alias)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  AuditLogConfiguration: Schema.optionalKey(WindowsAuditLogConfiguration),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  PreferredFileServerIpv6: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  FsrmConfiguration: Schema.optionalKey(WindowsFsrmConfiguration),
}).annotate({ identifier: "WindowsFileSystemConfiguration" });

export type DataRepositoryLifecycle =
  | "CREATING"
  | "AVAILABLE"
  | "MISCONFIGURED"
  | "UPDATING"
  | "DELETING"
  | "FAILED";

export const DataRepositoryLifecycle = Schema.Literals([
  "CREATING",
  "AVAILABLE",
  "MISCONFIGURED",
  "UPDATING",
  "DELETING",
  "FAILED",
]).annotate({ identifier: "DataRepositoryLifecycle" });

export type AutoImportPolicyType =
  | "NONE"
  | "NEW"
  | "NEW_CHANGED"
  | "NEW_CHANGED_DELETED";

export const AutoImportPolicyType = Schema.Literals([
  "NONE",
  "NEW",
  "NEW_CHANGED",
  "NEW_CHANGED_DELETED",
]).annotate({ identifier: "AutoImportPolicyType" });

export type DataRepositoryFailureDetails = { readonly Message?: string };

export const DataRepositoryFailureDetails = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "DataRepositoryFailureDetails" });

export type DataRepositoryConfiguration = {
  readonly Lifecycle?: DataRepositoryLifecycle;
  readonly ImportPath?: string;
  readonly ExportPath?: string;
  readonly ImportedFileChunkSize?: number;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly FailureDetails?: DataRepositoryFailureDetails;
};

export const DataRepositoryConfiguration = Schema.Struct({
  Lifecycle: Schema.optionalKey(DataRepositoryLifecycle),
  ImportPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4357).annotate({
          expected: "a string with at most 4357 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
        }),
      ),
  ),
  ExportPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4357).annotate({
          expected: "a string with at most 4357 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
        }),
      ),
  ),
  ImportedFileChunkSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(512000).annotate({
          expected: "a value less than or equal to 512000",
        }),
      ),
  ),
  AutoImportPolicy: Schema.optionalKey(AutoImportPolicyType),
  FailureDetails: Schema.optionalKey(DataRepositoryFailureDetails),
}).annotate({ identifier: "DataRepositoryConfiguration" });

export type LustreDeploymentType =
  | "SCRATCH_1"
  | "SCRATCH_2"
  | "PERSISTENT_1"
  | "PERSISTENT_2";

export const LustreDeploymentType = Schema.Literals([
  "SCRATCH_1",
  "SCRATCH_2",
  "PERSISTENT_1",
  "PERSISTENT_2",
]).annotate({ identifier: "LustreDeploymentType" });

export type DriveCacheType = "NONE" | "READ";

export const DriveCacheType = Schema.Literals(["NONE", "READ"]).annotate({
  identifier: "DriveCacheType",
});

export type DataCompressionType = "NONE" | "LZ4";

export const DataCompressionType = Schema.Literals(["NONE", "LZ4"]).annotate({
  identifier: "DataCompressionType",
});

export type LustreAccessAuditLogLevel =
  | "DISABLED"
  | "WARN_ONLY"
  | "ERROR_ONLY"
  | "WARN_ERROR";

export const LustreAccessAuditLogLevel = Schema.Literals([
  "DISABLED",
  "WARN_ONLY",
  "ERROR_ONLY",
  "WARN_ERROR",
]).annotate({ identifier: "LustreAccessAuditLogLevel" });

export type LustreLogConfiguration = {
  readonly Level: LustreAccessAuditLogLevel;
  readonly Destination?: string;
};

export const LustreLogConfiguration = Schema.Struct({
  Level: LustreAccessAuditLogLevel,
  Destination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
        }),
      ),
  ),
}).annotate({ identifier: "LustreLogConfiguration" });

export type LustreRootSquashConfiguration = {
  readonly RootSquash?: string;
  readonly NoSquashNids?: globalThis.ReadonlyArray<string>;
};

export const LustreRootSquashConfiguration = Schema.Struct({
  RootSquash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([0-9]{1,10}):([0-9]{1,10})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([0-9]{1,10}):([0-9]{1,10})$",
        }),
      ),
  ),
  NoSquashNids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11).annotate({
          expected: "a string with at least 11 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(43).annotate({
            expected: "a string with at most 43 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^([0-9\\[\\]\\-]*\\.){3}([0-9\\[\\]\\-]*)@tcp$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([0-9\\[\\]\\-]*\\.){3}([0-9\\[\\]\\-]*)@tcp$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(64).annotate({
          expected: "a value with a length of at most 64",
        }),
      ),
  ),
}).annotate({ identifier: "LustreRootSquashConfiguration" });

export type MetadataConfigurationMode = "AUTOMATIC" | "USER_PROVISIONED";

export const MetadataConfigurationMode = Schema.Literals([
  "AUTOMATIC",
  "USER_PROVISIONED",
]).annotate({ identifier: "MetadataConfigurationMode" });

export type FileSystemLustreMetadataConfiguration = {
  readonly Iops?: number;
  readonly Mode: MetadataConfigurationMode;
};

export const FileSystemLustreMetadataConfiguration = Schema.Struct({
  Iops: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1500).annotate({
          expected: "a value greater than or equal to 1500",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(192000).annotate({
          expected: "a value less than or equal to 192000",
        }),
      ),
  ),
  Mode: MetadataConfigurationMode,
}).annotate({ identifier: "FileSystemLustreMetadataConfiguration" });

export type LustreReadCacheSizingMode =
  | "NO_CACHE"
  | "USER_PROVISIONED"
  | "PROPORTIONAL_TO_THROUGHPUT_CAPACITY";

export const LustreReadCacheSizingMode = Schema.Literals([
  "NO_CACHE",
  "USER_PROVISIONED",
  "PROPORTIONAL_TO_THROUGHPUT_CAPACITY",
]).annotate({ identifier: "LustreReadCacheSizingMode" });

export type LustreReadCacheConfiguration = {
  readonly SizingMode?: LustreReadCacheSizingMode;
  readonly SizeGiB?: number;
};

export const LustreReadCacheConfiguration = Schema.Struct({
  SizingMode: Schema.optionalKey(LustreReadCacheSizingMode),
  SizeGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
}).annotate({ identifier: "LustreReadCacheConfiguration" });

export type LustreFileSystemConfiguration = {
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DataRepositoryConfiguration?: DataRepositoryConfiguration;
  readonly DeploymentType?: LustreDeploymentType;
  readonly PerUnitStorageThroughput?: number;
  readonly MountName?: string;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly AutomaticBackupRetentionDays?: number;
  readonly CopyTagsToBackups?: boolean;
  readonly DriveCacheType?: DriveCacheType;
  readonly DataCompressionType?: DataCompressionType;
  readonly LogConfiguration?: LustreLogConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly MetadataConfiguration?: FileSystemLustreMetadataConfiguration;
  readonly EfaEnabled?: boolean;
  readonly ThroughputCapacity?: number;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const LustreFileSystemConfiguration = Schema.Struct({
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DataRepositoryConfiguration: Schema.optionalKey(DataRepositoryConfiguration),
  DeploymentType: Schema.optionalKey(LustreDeploymentType),
  PerUnitStorageThroughput: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(12).annotate({
          expected: "a value greater than or equal to 12",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  MountName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(8).annotate({
          expected: "a string with at most 8 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([A-Za-z0-9_-]{1,8})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([A-Za-z0-9_-]{1,8})$",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  DriveCacheType: Schema.optionalKey(DriveCacheType),
  DataCompressionType: Schema.optionalKey(DataCompressionType),
  LogConfiguration: Schema.optionalKey(LustreLogConfiguration),
  RootSquashConfiguration: Schema.optionalKey(LustreRootSquashConfiguration),
  MetadataConfiguration: Schema.optionalKey(
    FileSystemLustreMetadataConfiguration,
  ),
  EfaEnabled: Schema.optionalKey(Schema.Boolean),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(4000).annotate({
          expected: "a value greater than or equal to 4000",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2000000).annotate({
          expected: "a value less than or equal to 2000000",
        }),
      ),
  ),
  DataReadCacheConfiguration: Schema.optionalKey(LustreReadCacheConfiguration),
}).annotate({ identifier: "LustreFileSystemConfiguration" });

export type AdministrativeActionType =
  | "FILE_SYSTEM_UPDATE"
  | "STORAGE_OPTIMIZATION"
  | "FILE_SYSTEM_ALIAS_ASSOCIATION"
  | "FILE_SYSTEM_ALIAS_DISASSOCIATION"
  | "VOLUME_UPDATE"
  | "SNAPSHOT_UPDATE"
  | "RELEASE_NFS_V3_LOCKS"
  | "VOLUME_RESTORE"
  | "THROUGHPUT_OPTIMIZATION"
  | "IOPS_OPTIMIZATION"
  | "STORAGE_TYPE_OPTIMIZATION"
  | "MISCONFIGURED_STATE_RECOVERY"
  | "VOLUME_UPDATE_WITH_SNAPSHOT"
  | "VOLUME_INITIALIZE_WITH_SNAPSHOT"
  | "DOWNLOAD_DATA_FROM_BACKUP";

export const AdministrativeActionType = Schema.Literals([
  "FILE_SYSTEM_UPDATE",
  "STORAGE_OPTIMIZATION",
  "FILE_SYSTEM_ALIAS_ASSOCIATION",
  "FILE_SYSTEM_ALIAS_DISASSOCIATION",
  "VOLUME_UPDATE",
  "SNAPSHOT_UPDATE",
  "RELEASE_NFS_V3_LOCKS",
  "VOLUME_RESTORE",
  "THROUGHPUT_OPTIMIZATION",
  "IOPS_OPTIMIZATION",
  "STORAGE_TYPE_OPTIMIZATION",
  "MISCONFIGURED_STATE_RECOVERY",
  "VOLUME_UPDATE_WITH_SNAPSHOT",
  "VOLUME_INITIALIZE_WITH_SNAPSHOT",
  "DOWNLOAD_DATA_FROM_BACKUP",
]).annotate({ identifier: "AdministrativeActionType" });

export type Status =
  | "FAILED"
  | "IN_PROGRESS"
  | "PENDING"
  | "COMPLETED"
  | "UPDATED_OPTIMIZING"
  | "OPTIMIZING"
  | "PAUSED"
  | "CANCELLED";

export const Status = Schema.Literals([
  "FAILED",
  "IN_PROGRESS",
  "PENDING",
  "COMPLETED",
  "UPDATED_OPTIMIZING",
  "OPTIMIZING",
  "PAUSED",
  "CANCELLED",
]).annotate({ identifier: "Status" });

export type AdministrativeActionFailureDetails = { readonly Message?: string };

export const AdministrativeActionFailureDetails = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AdministrativeActionFailureDetails" });

export type VolumeLifecycle =
  | "CREATING"
  | "CREATED"
  | "DELETING"
  | "FAILED"
  | "MISCONFIGURED"
  | "PENDING"
  | "AVAILABLE";

export const VolumeLifecycle = Schema.Literals([
  "CREATING",
  "CREATED",
  "DELETING",
  "FAILED",
  "MISCONFIGURED",
  "PENDING",
  "AVAILABLE",
]).annotate({ identifier: "VolumeLifecycle" });

export type FlexCacheEndpointType = "NONE" | "ORIGIN" | "CACHE";

export const FlexCacheEndpointType = Schema.Literals([
  "NONE",
  "ORIGIN",
  "CACHE",
]).annotate({ identifier: "FlexCacheEndpointType" });

export type SecurityStyle = "UNIX" | "NTFS" | "MIXED";

export const SecurityStyle = Schema.Literals([
  "UNIX",
  "NTFS",
  "MIXED",
]).annotate({ identifier: "SecurityStyle" });

export type TieringPolicyName = "SNAPSHOT_ONLY" | "AUTO" | "ALL" | "NONE";

export const TieringPolicyName = Schema.Literals([
  "SNAPSHOT_ONLY",
  "AUTO",
  "ALL",
  "NONE",
]).annotate({ identifier: "TieringPolicyName" });

export type TieringPolicy = {
  readonly CoolingPeriod?: number;
  readonly Name?: TieringPolicyName;
};

export const TieringPolicy = Schema.Struct({
  CoolingPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(183).annotate({
          expected: "a value less than or equal to 183",
        }),
      ),
  ),
  Name: Schema.optionalKey(TieringPolicyName),
}).annotate({ identifier: "TieringPolicy" });

export type OntapVolumeType = "RW" | "DP" | "LS";

export const OntapVolumeType = Schema.Literals(["RW", "DP", "LS"]).annotate({
  identifier: "OntapVolumeType",
});

export type AutocommitPeriodType =
  | "MINUTES"
  | "HOURS"
  | "DAYS"
  | "MONTHS"
  | "YEARS"
  | "NONE";

export const AutocommitPeriodType = Schema.Literals([
  "MINUTES",
  "HOURS",
  "DAYS",
  "MONTHS",
  "YEARS",
  "NONE",
]).annotate({ identifier: "AutocommitPeriodType" });

export type AutocommitPeriod = {
  readonly Type: AutocommitPeriodType;
  readonly Value?: number;
};

export const AutocommitPeriod = Schema.Struct({
  Type: AutocommitPeriodType,
  Value: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
  ),
}).annotate({ identifier: "AutocommitPeriod" });

export type PrivilegedDelete = "DISABLED" | "ENABLED" | "PERMANENTLY_DISABLED";

export const PrivilegedDelete = Schema.Literals([
  "DISABLED",
  "ENABLED",
  "PERMANENTLY_DISABLED",
]).annotate({ identifier: "PrivilegedDelete" });

export type RetentionPeriodType =
  | "SECONDS"
  | "MINUTES"
  | "HOURS"
  | "DAYS"
  | "MONTHS"
  | "YEARS"
  | "INFINITE"
  | "UNSPECIFIED";

export const RetentionPeriodType = Schema.Literals([
  "SECONDS",
  "MINUTES",
  "HOURS",
  "DAYS",
  "MONTHS",
  "YEARS",
  "INFINITE",
  "UNSPECIFIED",
]).annotate({ identifier: "RetentionPeriodType" });

export type RetentionPeriod = {
  readonly Type: RetentionPeriodType;
  readonly Value?: number;
};

export const RetentionPeriod = Schema.Struct({
  Type: RetentionPeriodType,
  Value: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
  ),
}).annotate({ identifier: "RetentionPeriod" });

export type SnaplockRetentionPeriod = {
  readonly DefaultRetention: RetentionPeriod;
  readonly MinimumRetention: RetentionPeriod;
  readonly MaximumRetention: RetentionPeriod;
};

export const SnaplockRetentionPeriod = Schema.Struct({
  DefaultRetention: RetentionPeriod,
  MinimumRetention: RetentionPeriod,
  MaximumRetention: RetentionPeriod,
}).annotate({ identifier: "SnaplockRetentionPeriod" });

export type SnaplockType = "COMPLIANCE" | "ENTERPRISE";

export const SnaplockType = Schema.Literals([
  "COMPLIANCE",
  "ENTERPRISE",
]).annotate({ identifier: "SnaplockType" });

export type SnaplockConfiguration = {
  readonly AuditLogVolume?: boolean;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly SnaplockType?: SnaplockType;
  readonly VolumeAppendModeEnabled?: boolean;
};

export const SnaplockConfiguration = Schema.Struct({
  AuditLogVolume: Schema.optionalKey(Schema.Boolean),
  AutocommitPeriod: Schema.optionalKey(AutocommitPeriod),
  PrivilegedDelete: Schema.optionalKey(PrivilegedDelete),
  RetentionPeriod: Schema.optionalKey(SnaplockRetentionPeriod),
  SnaplockType: Schema.optionalKey(SnaplockType),
  VolumeAppendModeEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SnaplockConfiguration" });

export type VolumeStyle = "FLEXVOL" | "FLEXGROUP";

export const VolumeStyle = Schema.Literals(["FLEXVOL", "FLEXGROUP"]).annotate({
  identifier: "VolumeStyle",
});

export type AggregateConfiguration = {
  readonly Aggregates?: globalThis.ReadonlyArray<string>;
  readonly TotalConstituents?: number;
};

export const AggregateConfiguration = Schema.Struct({
  Aggregates: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(6).annotate({
            expected: "a string with at most 6 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(aggr[0-9]{1,2})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(aggr[0-9]{1,2})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
  ),
  TotalConstituents: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
}).annotate({ identifier: "AggregateConfiguration" });

export type OntapVolumeConfiguration = {
  readonly FlexCacheEndpointType?: FlexCacheEndpointType;
  readonly JunctionPath?: string;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: number;
  readonly StorageEfficiencyEnabled?: boolean;
  readonly StorageVirtualMachineId?: string;
  readonly StorageVirtualMachineRoot?: boolean;
  readonly TieringPolicy?: TieringPolicy;
  readonly UUID?: string;
  readonly OntapVolumeType?: OntapVolumeType;
  readonly SnapshotPolicy?: string;
  readonly CopyTagsToBackups?: boolean;
  readonly SnaplockConfiguration?: SnaplockConfiguration;
  readonly VolumeStyle?: VolumeStyle;
  readonly AggregateConfiguration?: AggregateConfiguration;
  readonly SizeInBytes?: number;
};

export const OntapVolumeConfiguration = Schema.Struct({
  FlexCacheEndpointType: Schema.optionalKey(FlexCacheEndpointType),
  JunctionPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
        }),
      ),
  ),
  SecurityStyle: Schema.optionalKey(SecurityStyle),
  SizeInMegabytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  StorageEfficiencyEnabled: Schema.optionalKey(Schema.Boolean),
  StorageVirtualMachineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21).annotate({
        expected: "a string with at least 21 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(svm-[0-9a-f]{17,})$",
        }),
      ),
  ),
  StorageVirtualMachineRoot: Schema.optionalKey(Schema.Boolean),
  TieringPolicy: Schema.optionalKey(TieringPolicy),
  UUID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,36}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,36}$",
        }),
      ),
  ),
  OntapVolumeType: Schema.optionalKey(OntapVolumeType),
  SnapshotPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  SnaplockConfiguration: Schema.optionalKey(SnaplockConfiguration),
  VolumeStyle: Schema.optionalKey(VolumeStyle),
  AggregateConfiguration: Schema.optionalKey(AggregateConfiguration),
  SizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(22517998000000000).annotate({
          expected: "a value less than or equal to 22517998000000000",
        }),
      ),
  ),
}).annotate({ identifier: "OntapVolumeConfiguration" });

export type VolumeType = "ONTAP" | "OPENZFS";

export const VolumeType = Schema.Literals(["ONTAP", "OPENZFS"]).annotate({
  identifier: "VolumeType",
});

export type LifecycleTransitionReason = { readonly Message?: string };

export const LifecycleTransitionReason = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "LifecycleTransitionReason" });

export type OpenZFSDataCompressionType = "NONE" | "ZSTD" | "LZ4";

export const OpenZFSDataCompressionType = Schema.Literals([
  "NONE",
  "ZSTD",
  "LZ4",
]).annotate({ identifier: "OpenZFSDataCompressionType" });

export type OpenZFSCopyStrategy = "CLONE" | "FULL_COPY" | "INCREMENTAL_COPY";

export const OpenZFSCopyStrategy = Schema.Literals([
  "CLONE",
  "FULL_COPY",
  "INCREMENTAL_COPY",
]).annotate({ identifier: "OpenZFSCopyStrategy" });

export type OpenZFSOriginSnapshotConfiguration = {
  readonly SnapshotARN?: string;
  readonly CopyStrategy?: OpenZFSCopyStrategy;
};

export const OpenZFSOriginSnapshotConfiguration = Schema.Struct({
  SnapshotARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  CopyStrategy: Schema.optionalKey(OpenZFSCopyStrategy),
}).annotate({ identifier: "OpenZFSOriginSnapshotConfiguration" });

export type OpenZFSClientConfiguration = {
  readonly Clients: string;
  readonly Options: globalThis.ReadonlyArray<string>;
};

export const OpenZFSClientConfiguration = Schema.Struct({
  Clients: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]{1,128}$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]{1,128}$",
      }),
    ),
  Options: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[ -~]{1,128}$", "u")).annotate(
          { expected: "a string matching the RegExp ^[ -~]{1,128}$" },
        ),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
}).annotate({ identifier: "OpenZFSClientConfiguration" });

export type OpenZFSNfsExport = {
  readonly ClientConfigurations: globalThis.ReadonlyArray<OpenZFSClientConfiguration>;
};

export const OpenZFSNfsExport = Schema.Struct({
  ClientConfigurations: Schema.Array(OpenZFSClientConfiguration)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
}).annotate({ identifier: "OpenZFSNfsExport" });

export type OpenZFSQuotaType = "USER" | "GROUP";

export const OpenZFSQuotaType = Schema.Literals(["USER", "GROUP"]).annotate({
  identifier: "OpenZFSQuotaType",
});

export type OpenZFSUserOrGroupQuota = {
  readonly Type: OpenZFSQuotaType;
  readonly Id: number;
  readonly StorageCapacityQuotaGiB: number;
};

export const OpenZFSUserOrGroupQuota = Schema.Struct({
  Type: OpenZFSQuotaType,
  Id: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  StorageCapacityQuotaGiB: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
}).annotate({ identifier: "OpenZFSUserOrGroupQuota" });

export type OpenZFSVolumeConfiguration = {
  readonly ParentVolumeId?: string;
  readonly VolumePath?: string;
  readonly StorageCapacityReservationGiB?: number;
  readonly StorageCapacityQuotaGiB?: number;
  readonly RecordSizeKiB?: number;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly CopyTagsToSnapshots?: boolean;
  readonly OriginSnapshot?: OpenZFSOriginSnapshotConfiguration;
  readonly ReadOnly?: boolean;
  readonly NfsExports?: globalThis.ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: globalThis.ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly RestoreToSnapshot?: string;
  readonly DeleteIntermediateSnaphots?: boolean;
  readonly DeleteClonedVolumes?: boolean;
  readonly DeleteIntermediateData?: boolean;
  readonly SourceSnapshotARN?: string;
  readonly DestinationSnapshot?: string;
  readonly CopyStrategy?: OpenZFSCopyStrategy;
};

export const OpenZFSVolumeConfiguration = Schema.Struct({
  ParentVolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  VolumePath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_\\.:\\-\\/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_\\.:\\-\\/]*$",
        }),
      ),
  ),
  StorageCapacityReservationGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  StorageCapacityQuotaGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  RecordSizeKiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
  ),
  DataCompressionType: Schema.optionalKey(OpenZFSDataCompressionType),
  CopyTagsToSnapshots: Schema.optionalKey(Schema.Boolean),
  OriginSnapshot: Schema.optionalKey(OpenZFSOriginSnapshotConfiguration),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  NfsExports: Schema.optionalKey(
    Schema.Array(OpenZFSNfsExport)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  UserAndGroupQuotas: Schema.optionalKey(
    Schema.Array(OpenZFSUserOrGroupQuota)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(500).annotate({
          expected: "a value with a length of at most 500",
        }),
      ),
  ),
  RestoreToSnapshot: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(28).annotate({
          expected: "a string with at most 28 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs)?volsnap-[0-9a-f]{8,})$",
        }),
      ),
  ),
  DeleteIntermediateSnaphots: Schema.optionalKey(Schema.Boolean),
  DeleteClonedVolumes: Schema.optionalKey(Schema.Boolean),
  DeleteIntermediateData: Schema.optionalKey(Schema.Boolean),
  SourceSnapshotARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  DestinationSnapshot: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(28).annotate({
          expected: "a string with at most 28 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs)?volsnap-[0-9a-f]{8,})$",
        }),
      ),
  ),
  CopyStrategy: Schema.optionalKey(OpenZFSCopyStrategy),
}).annotate({ identifier: "OpenZFSVolumeConfiguration" });

export type Volume = {
  readonly CreationTime?: number;
  readonly FileSystemId?: string;
  readonly Lifecycle?: VolumeLifecycle;
  readonly Name?: string;
  readonly OntapConfiguration?: OntapVolumeConfiguration;
  readonly ResourceARN?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly VolumeId?: string;
  readonly VolumeType?: VolumeType;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly AdministrativeActions?: globalThis.ReadonlyArray<AdministrativeAction>;
  readonly OpenZFSConfiguration?: OpenZFSVolumeConfiguration;
};

export const Volume = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(VolumeLifecycle),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(203).annotate({
          expected: "a string with at most 203 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
        }),
      ),
  ),
  OntapConfiguration: Schema.optionalKey(OntapVolumeConfiguration),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  VolumeType: Schema.optionalKey(VolumeType),
  LifecycleTransitionReason: Schema.optionalKey(LifecycleTransitionReason),
  AdministrativeActions: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<AdministrativeAction> => AdministrativeAction,
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  OpenZFSConfiguration: Schema.optionalKey(OpenZFSVolumeConfiguration),
}).annotate({ identifier: "Volume" });

export type SnapshotLifecycle =
  | "PENDING"
  | "CREATING"
  | "DELETING"
  | "AVAILABLE";

export const SnapshotLifecycle = Schema.Literals([
  "PENDING",
  "CREATING",
  "DELETING",
  "AVAILABLE",
]).annotate({ identifier: "SnapshotLifecycle" });

export type Snapshot = {
  readonly ResourceARN?: string;
  readonly SnapshotId?: string;
  readonly Name?: string;
  readonly VolumeId?: string;
  readonly CreationTime?: number;
  readonly Lifecycle?: SnapshotLifecycle;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AdministrativeActions?: globalThis.ReadonlyArray<AdministrativeAction>;
};

export const Snapshot = Schema.Struct({
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  SnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(28).annotate({
          expected: "a string with at most 28 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs)?volsnap-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(203).annotate({
          expected: "a string with at most 203 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_:.-]{1,203}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_:.-]{1,203}$",
        }),
      ),
  ),
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Lifecycle: Schema.optionalKey(SnapshotLifecycle),
  LifecycleTransitionReason: Schema.optionalKey(LifecycleTransitionReason),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  AdministrativeActions: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<AdministrativeAction> => AdministrativeAction,
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "Snapshot" });

export type AdministrativeAction = {
  readonly AdministrativeActionType?: AdministrativeActionType;
  readonly ProgressPercent?: number;
  readonly RequestTime?: number;
  readonly Status?: Status;
  readonly TargetFileSystemValues?: FileSystem;
  readonly FailureDetails?: AdministrativeActionFailureDetails;
  readonly TargetVolumeValues?: Volume;
  readonly TargetSnapshotValues?: Snapshot;
  readonly TotalTransferBytes?: number;
  readonly RemainingTransferBytes?: number;
  readonly Message?: string;
};

export const AdministrativeAction = Schema.Struct({
  AdministrativeActionType: Schema.optionalKey(AdministrativeActionType),
  ProgressPercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  RequestTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(Status),
  TargetFileSystemValues: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<FileSystem> => FileSystem),
  ),
  FailureDetails: Schema.optionalKey(AdministrativeActionFailureDetails),
  TargetVolumeValues: Schema.optionalKey(Volume),
  TargetSnapshotValues: Schema.optionalKey(Snapshot),
  TotalTransferBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  RemainingTransferBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AdministrativeAction" });

export type OntapDeploymentType =
  | "MULTI_AZ_1"
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2"
  | "MULTI_AZ_2";

export const OntapDeploymentType = Schema.Literals([
  "MULTI_AZ_1",
  "SINGLE_AZ_1",
  "SINGLE_AZ_2",
  "MULTI_AZ_2",
]).annotate({ identifier: "OntapDeploymentType" });

export type FileSystemEndpoint = {
  readonly DNSName?: string;
  readonly IpAddresses?: globalThis.ReadonlyArray<string>;
  readonly Ipv6Addresses?: globalThis.ReadonlyArray<string>;
};

export const FileSystemEndpoint = Schema.Struct({
  DNSName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(275).annotate({
          expected: "a string with at most 275 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$",
        }),
      ),
  ),
  IpAddresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(24).annotate({
          expected: "a value with a length of at most 24",
        }),
      ),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(24).annotate({
          expected: "a value with a length of at most 24",
        }),
      ),
  ),
}).annotate({ identifier: "FileSystemEndpoint" });

export type FileSystemEndpoints = {
  readonly Intercluster?: FileSystemEndpoint;
  readonly Management?: FileSystemEndpoint;
};

export const FileSystemEndpoints = Schema.Struct({
  Intercluster: Schema.optionalKey(FileSystemEndpoint),
  Management: Schema.optionalKey(FileSystemEndpoint),
}).annotate({ identifier: "FileSystemEndpoints" });

export type OntapFileSystemConfiguration = {
  readonly AutomaticBackupRetentionDays?: number;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly DeploymentType?: OntapDeploymentType;
  readonly EndpointIpAddressRange?: string;
  readonly Endpoints?: FileSystemEndpoints;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredSubnetId?: string;
  readonly RouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly ThroughputCapacity?: number;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly FsxAdminPassword?: string;
  readonly HAPairs?: number;
  readonly ThroughputCapacityPerHAPair?: number;
  readonly EndpointIpv6AddressRange?: string;
};

export const OntapFileSystemConfiguration = Schema.Struct({
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DeploymentType: Schema.optionalKey(OntapDeploymentType),
  EndpointIpAddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(17).annotate({
          expected: "a string with at most 17 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$",
        }),
      ),
  ),
  Endpoints: Schema.optionalKey(FileSystemEndpoints),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  PreferredSubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  ),
  RouteTableIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  FsxAdminPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(8).annotate({
          expected: "a string with at least 8 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
        }),
      ),
  ),
  HAPairs: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(12).annotate({
          expected: "a value less than or equal to 12",
        }),
      ),
  ),
  ThroughputCapacityPerHAPair: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  EndpointIpv6AddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(43).annotate({
          expected: "a string with at most 43 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
        }),
      ),
  ),
}).annotate({ identifier: "OntapFileSystemConfiguration" });

export type OpenZFSDeploymentType =
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2"
  | "SINGLE_AZ_HA_1"
  | "SINGLE_AZ_HA_2"
  | "MULTI_AZ_1";

export const OpenZFSDeploymentType = Schema.Literals([
  "SINGLE_AZ_1",
  "SINGLE_AZ_2",
  "SINGLE_AZ_HA_1",
  "SINGLE_AZ_HA_2",
  "MULTI_AZ_1",
]).annotate({ identifier: "OpenZFSDeploymentType" });

export type OpenZFSReadCacheSizingMode =
  | "NO_CACHE"
  | "USER_PROVISIONED"
  | "PROPORTIONAL_TO_THROUGHPUT_CAPACITY";

export const OpenZFSReadCacheSizingMode = Schema.Literals([
  "NO_CACHE",
  "USER_PROVISIONED",
  "PROPORTIONAL_TO_THROUGHPUT_CAPACITY",
]).annotate({ identifier: "OpenZFSReadCacheSizingMode" });

export type OpenZFSReadCacheConfiguration = {
  readonly SizingMode?: OpenZFSReadCacheSizingMode;
  readonly SizeGiB?: number;
};

export const OpenZFSReadCacheConfiguration = Schema.Struct({
  SizingMode: Schema.optionalKey(OpenZFSReadCacheSizingMode),
  SizeGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
}).annotate({ identifier: "OpenZFSReadCacheConfiguration" });

export type OpenZFSFileSystemConfiguration = {
  readonly AutomaticBackupRetentionDays?: number;
  readonly CopyTagsToBackups?: boolean;
  readonly CopyTagsToVolumes?: boolean;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly DeploymentType?: OpenZFSDeploymentType;
  readonly ThroughputCapacity?: number;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly RootVolumeId?: string;
  readonly PreferredSubnetId?: string;
  readonly EndpointIpAddressRange?: string;
  readonly EndpointIpv6AddressRange?: string;
  readonly RouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly EndpointIpAddress?: string;
  readonly EndpointIpv6Address?: string;
  readonly ReadCacheConfiguration?: OpenZFSReadCacheConfiguration;
};

export const OpenZFSFileSystemConfiguration = Schema.Struct({
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  CopyTagsToVolumes: Schema.optionalKey(Schema.Boolean),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DeploymentType: Schema.optionalKey(OpenZFSDeploymentType),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  RootVolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  PreferredSubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  ),
  EndpointIpAddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(17).annotate({
          expected: "a string with at most 17 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$",
        }),
      ),
  ),
  EndpointIpv6AddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(43).annotate({
          expected: "a string with at most 43 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
        }),
      ),
  ),
  RouteTableIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  EndpointIpAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  EndpointIpv6Address: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  ReadCacheConfiguration: Schema.optionalKey(OpenZFSReadCacheConfiguration),
}).annotate({ identifier: "OpenZFSFileSystemConfiguration" });

export type NetworkType = "IPV4" | "DUAL";

export const NetworkType = Schema.Literals(["IPV4", "DUAL"]).annotate({
  identifier: "NetworkType",
});

export type FileSystem = {
  readonly OwnerId?: string;
  readonly CreationTime?: number;
  readonly FileSystemId?: string;
  readonly FileSystemType?: FileSystemType;
  readonly Lifecycle?: FileSystemLifecycle;
  readonly FailureDetails?: FileSystemFailureDetails;
  readonly StorageCapacity?: number;
  readonly StorageType?: StorageType;
  readonly VpcId?: string;
  readonly SubnetIds?: globalThis.ReadonlyArray<string>;
  readonly NetworkInterfaceIds?: globalThis.ReadonlyArray<string>;
  readonly DNSName?: string;
  readonly KmsKeyId?: string;
  readonly ResourceARN?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly WindowsConfiguration?: WindowsFileSystemConfiguration;
  readonly LustreConfiguration?: LustreFileSystemConfiguration;
  readonly AdministrativeActions?: globalThis.ReadonlyArray<AdministrativeAction>;
  readonly OntapConfiguration?: OntapFileSystemConfiguration;
  readonly FileSystemTypeVersion?: string;
  readonly OpenZFSConfiguration?: OpenZFSFileSystemConfiguration;
  readonly NetworkType?: NetworkType;
};

export const FileSystem = Schema.Struct({
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
        }),
      ),
  ),
  FileSystemType: Schema.optionalKey(FileSystemType),
  Lifecycle: Schema.optionalKey(FileSystemLifecycle),
  FailureDetails: Schema.optionalKey(FileSystemFailureDetails),
  StorageCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  StorageType: Schema.optionalKey(StorageType),
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(vpc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(vpc-[0-9a-f]{8,})$",
        }),
      ),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(15).annotate({
          expected: "a string with at least 15 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(24).annotate({
            expected: "a string with at most 24 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NetworkInterfaceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(eni-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(eni-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  DNSName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(275).annotate({
          expected: "a string with at most 275 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,2048}$",
        }),
      ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  WindowsConfiguration: Schema.optionalKey(WindowsFileSystemConfiguration),
  LustreConfiguration: Schema.optionalKey(LustreFileSystemConfiguration),
  AdministrativeActions: Schema.optionalKey(
    Schema.Array(AdministrativeAction)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  OntapConfiguration: Schema.optionalKey(OntapFileSystemConfiguration),
  FileSystemTypeVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9](.[0-9]*)*$",
        }),
      ),
  ),
  OpenZFSConfiguration: Schema.optionalKey(OpenZFSFileSystemConfiguration),
  NetworkType: Schema.optionalKey(NetworkType),
}).annotate({ identifier: "FileSystem" });

export type ActiveDirectoryBackupAttributes = {
  readonly DomainName?: string;
  readonly ActiveDirectoryId?: string;
  readonly ResourceARN?: string;
};

export const ActiveDirectoryBackupAttributes = Schema.Struct({
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
        }),
      ),
  ),
  ActiveDirectoryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^d-[0-9a-f]{10}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^d-[0-9a-f]{10}$",
        }),
      ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
}).annotate({ identifier: "ActiveDirectoryBackupAttributes" });

export type ResourceType = "FILE_SYSTEM" | "VOLUME";

export const ResourceType = Schema.Literals(["FILE_SYSTEM", "VOLUME"]).annotate(
  { identifier: "ResourceType" },
);

export type Backup = {
  readonly BackupId: string;
  readonly Lifecycle: BackupLifecycle;
  readonly FailureDetails?: BackupFailureDetails;
  readonly Type: BackupType;
  readonly ProgressPercent?: number;
  readonly CreationTime: number;
  readonly KmsKeyId?: string;
  readonly ResourceARN?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly FileSystem: FileSystem;
  readonly DirectoryInformation?: ActiveDirectoryBackupAttributes;
  readonly OwnerId?: string;
  readonly SourceBackupId?: string;
  readonly SourceBackupRegion?: string;
  readonly ResourceType?: ResourceType;
  readonly Volume?: Volume;
  readonly SizeInBytes?: number;
};

export const Backup = Schema.Struct({
  BackupId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
      }),
    ),
  Lifecycle: BackupLifecycle,
  FailureDetails: Schema.optionalKey(BackupFailureDetails),
  Type: BackupType,
  ProgressPercent: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,2048}$",
        }),
      ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  FileSystem: FileSystem,
  DirectoryInformation: Schema.optionalKey(ActiveDirectoryBackupAttributes),
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  SourceBackupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
        }),
      ),
  ),
  SourceBackupRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z0-9-]{1,20}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z0-9-]{1,20}$",
        }),
      ),
  ),
  ResourceType: Schema.optionalKey(ResourceType),
  Volume: Schema.optionalKey(Volume),
  SizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "Backup" });

export type ServiceLimit =
  | "FILE_SYSTEM_COUNT"
  | "TOTAL_THROUGHPUT_CAPACITY"
  | "TOTAL_STORAGE"
  | "TOTAL_USER_INITIATED_BACKUPS"
  | "TOTAL_USER_TAGS"
  | "TOTAL_IN_PROGRESS_COPY_BACKUPS"
  | "STORAGE_VIRTUAL_MACHINES_PER_FILE_SYSTEM"
  | "VOLUMES_PER_FILE_SYSTEM"
  | "TOTAL_SSD_IOPS"
  | "FILE_CACHE_COUNT";

export const ServiceLimit = Schema.Literals([
  "FILE_SYSTEM_COUNT",
  "TOTAL_THROUGHPUT_CAPACITY",
  "TOTAL_STORAGE",
  "TOTAL_USER_INITIATED_BACKUPS",
  "TOTAL_USER_TAGS",
  "TOTAL_IN_PROGRESS_COPY_BACKUPS",
  "STORAGE_VIRTUAL_MACHINES_PER_FILE_SYSTEM",
  "VOLUMES_PER_FILE_SYSTEM",
  "TOTAL_SSD_IOPS",
  "FILE_CACHE_COUNT",
]).annotate({ identifier: "ServiceLimit" });

export type UpdateOpenZFSVolumeOption =
  | "DELETE_INTERMEDIATE_SNAPSHOTS"
  | "DELETE_CLONED_VOLUMES"
  | "DELETE_INTERMEDIATE_DATA";

export const UpdateOpenZFSVolumeOption = Schema.Literals([
  "DELETE_INTERMEDIATE_SNAPSHOTS",
  "DELETE_CLONED_VOLUMES",
  "DELETE_INTERMEDIATE_DATA",
]).annotate({ identifier: "UpdateOpenZFSVolumeOption" });

export type S3AccessPointAttachmentType = "OPENZFS" | "ONTAP";

export const S3AccessPointAttachmentType = Schema.Literals([
  "OPENZFS",
  "ONTAP",
]).annotate({ identifier: "S3AccessPointAttachmentType" });

export type OpenZFSFileSystemUserType = "POSIX";

export const OpenZFSFileSystemUserType = Schema.Literal("POSIX").annotate({
  identifier: "OpenZFSFileSystemUserType",
});

export type OpenZFSPosixFileSystemUser = {
  readonly Uid: number;
  readonly Gid: number;
  readonly SecondaryGids?: globalThis.ReadonlyArray<number>;
};

export const OpenZFSPosixFileSystemUser = Schema.Struct({
  Uid: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
  Gid: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
  SecondaryGids: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "int64" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(15).annotate({
          expected: "a value with a length of at most 15",
        }),
      ),
  ),
}).annotate({ identifier: "OpenZFSPosixFileSystemUser" });

export type OpenZFSFileSystemIdentity = {
  readonly Type: OpenZFSFileSystemUserType;
  readonly PosixUser?: OpenZFSPosixFileSystemUser;
};

export const OpenZFSFileSystemIdentity = Schema.Struct({
  Type: OpenZFSFileSystemUserType,
  PosixUser: Schema.optionalKey(OpenZFSPosixFileSystemUser),
}).annotate({ identifier: "OpenZFSFileSystemIdentity" });

export type CreateAndAttachS3AccessPointOpenZFSConfiguration = {
  readonly VolumeId: string;
  readonly FileSystemIdentity: OpenZFSFileSystemIdentity;
};

export const CreateAndAttachS3AccessPointOpenZFSConfiguration = Schema.Struct({
  VolumeId: Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
      }),
    ),
  FileSystemIdentity: OpenZFSFileSystemIdentity,
}).annotate({ identifier: "CreateAndAttachS3AccessPointOpenZFSConfiguration" });

export type OntapFileSystemUserType = "UNIX" | "WINDOWS";

export const OntapFileSystemUserType = Schema.Literals([
  "UNIX",
  "WINDOWS",
]).annotate({ identifier: "OntapFileSystemUserType" });

export type OntapUnixFileSystemUser = { readonly Name: string };

export const OntapUnixFileSystemUser = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
      }),
    ),
}).annotate({ identifier: "OntapUnixFileSystemUser" });

export type OntapWindowsFileSystemUser = { readonly Name: string };

export const OntapWindowsFileSystemUser = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
      }),
    ),
}).annotate({ identifier: "OntapWindowsFileSystemUser" });

export type OntapFileSystemIdentity = {
  readonly Type: OntapFileSystemUserType;
  readonly UnixUser?: OntapUnixFileSystemUser;
  readonly WindowsUser?: OntapWindowsFileSystemUser;
};

export const OntapFileSystemIdentity = Schema.Struct({
  Type: OntapFileSystemUserType,
  UnixUser: Schema.optionalKey(OntapUnixFileSystemUser),
  WindowsUser: Schema.optionalKey(OntapWindowsFileSystemUser),
}).annotate({ identifier: "OntapFileSystemIdentity" });

export type CreateAndAttachS3AccessPointOntapConfiguration = {
  readonly VolumeId: string;
  readonly FileSystemIdentity: OntapFileSystemIdentity;
};

export const CreateAndAttachS3AccessPointOntapConfiguration = Schema.Struct({
  VolumeId: Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
      }),
    ),
  FileSystemIdentity: OntapFileSystemIdentity,
}).annotate({ identifier: "CreateAndAttachS3AccessPointOntapConfiguration" });

export type S3AccessPointVpcConfiguration = { readonly VpcId?: string };

export const S3AccessPointVpcConfiguration = Schema.Struct({
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(vpc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(vpc-[0-9a-f]{8,})$",
        }),
      ),
  ),
}).annotate({ identifier: "S3AccessPointVpcConfiguration" });

export type CreateAndAttachS3AccessPointS3Configuration = {
  readonly VpcConfiguration?: S3AccessPointVpcConfiguration;
  readonly Policy?: string;
};

export const CreateAndAttachS3AccessPointS3Configuration = Schema.Struct({
  VpcConfiguration: Schema.optionalKey(S3AccessPointVpcConfiguration),
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(200000).annotate({
        expected: "a string with at most 200000 code points",
      }),
    ),
  ),
}).annotate({ identifier: "CreateAndAttachS3AccessPointS3Configuration" });

export type S3AccessPointAttachmentLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "UPDATING"
  | "FAILED"
  | "MISCONFIGURED";

export const S3AccessPointAttachmentLifecycle = Schema.Literals([
  "AVAILABLE",
  "CREATING",
  "DELETING",
  "UPDATING",
  "FAILED",
  "MISCONFIGURED",
]).annotate({ identifier: "S3AccessPointAttachmentLifecycle" });

export type S3AccessPointOpenZFSConfiguration = {
  readonly VolumeId?: string;
  readonly FileSystemIdentity?: OpenZFSFileSystemIdentity;
};

export const S3AccessPointOpenZFSConfiguration = Schema.Struct({
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  FileSystemIdentity: Schema.optionalKey(OpenZFSFileSystemIdentity),
}).annotate({ identifier: "S3AccessPointOpenZFSConfiguration" });

export type S3AccessPointOntapConfiguration = {
  readonly VolumeId?: string;
  readonly FileSystemIdentity?: OntapFileSystemIdentity;
};

export const S3AccessPointOntapConfiguration = Schema.Struct({
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  FileSystemIdentity: Schema.optionalKey(OntapFileSystemIdentity),
}).annotate({ identifier: "S3AccessPointOntapConfiguration" });

export type S3AccessPoint = {
  readonly ResourceARN?: string;
  readonly Alias?: string;
  readonly VpcConfiguration?: S3AccessPointVpcConfiguration;
};

export const S3AccessPoint = Schema.Struct({
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
        }),
      ),
  ),
  Alias: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9a-z\\\\-]{1,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9a-z\\\\-]{1,63}$",
        }),
      ),
  ),
  VpcConfiguration: Schema.optionalKey(S3AccessPointVpcConfiguration),
}).annotate({ identifier: "S3AccessPoint" });

export type S3AccessPointAttachment = {
  readonly Lifecycle?: S3AccessPointAttachmentLifecycle;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly CreationTime?: number;
  readonly Name?: string;
  readonly Type?: S3AccessPointAttachmentType;
  readonly OpenZFSConfiguration?: S3AccessPointOpenZFSConfiguration;
  readonly OntapConfiguration?: S3AccessPointOntapConfiguration;
  readonly S3AccessPoint?: S3AccessPoint;
};

export const S3AccessPointAttachment = Schema.Struct({
  Lifecycle: Schema.optionalKey(S3AccessPointAttachmentLifecycle),
  LifecycleTransitionReason: Schema.optionalKey(LifecycleTransitionReason),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$",
        }),
      ),
  ),
  Type: Schema.optionalKey(S3AccessPointAttachmentType),
  OpenZFSConfiguration: Schema.optionalKey(S3AccessPointOpenZFSConfiguration),
  OntapConfiguration: Schema.optionalKey(S3AccessPointOntapConfiguration),
  S3AccessPoint: Schema.optionalKey(S3AccessPoint),
}).annotate({ identifier: "S3AccessPointAttachment" });

export type EventType = "NEW" | "CHANGED" | "DELETED";

export const EventType = Schema.Literals([
  "NEW",
  "CHANGED",
  "DELETED",
]).annotate({ identifier: "EventType" });

export type AutoImportPolicy = {
  readonly Events?: globalThis.ReadonlyArray<EventType>;
};

export const AutoImportPolicy = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(EventType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
}).annotate({ identifier: "AutoImportPolicy" });

export type AutoExportPolicy = {
  readonly Events?: globalThis.ReadonlyArray<EventType>;
};

export const AutoExportPolicy = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(EventType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
}).annotate({ identifier: "AutoExportPolicy" });

export type S3DataRepositoryConfiguration = {
  readonly AutoImportPolicy?: AutoImportPolicy;
  readonly AutoExportPolicy?: AutoExportPolicy;
};

export const S3DataRepositoryConfiguration = Schema.Struct({
  AutoImportPolicy: Schema.optionalKey(AutoImportPolicy),
  AutoExportPolicy: Schema.optionalKey(AutoExportPolicy),
}).annotate({ identifier: "S3DataRepositoryConfiguration" });

export type NfsVersion = "NFS3";

export const NfsVersion = Schema.Literal("NFS3").annotate({
  identifier: "NfsVersion",
});

export type NFSDataRepositoryConfiguration = {
  readonly Version: NfsVersion;
  readonly DnsIps?: globalThis.ReadonlyArray<string>;
  readonly AutoExportPolicy?: AutoExportPolicy;
};

export const NFSDataRepositoryConfiguration = Schema.Struct({
  Version: NfsVersion,
  DnsIps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  AutoExportPolicy: Schema.optionalKey(AutoExportPolicy),
}).annotate({ identifier: "NFSDataRepositoryConfiguration" });

export type DataRepositoryAssociation = {
  readonly AssociationId?: string;
  readonly ResourceARN?: string;
  readonly FileSystemId?: string;
  readonly Lifecycle?: DataRepositoryLifecycle;
  readonly FailureDetails?: DataRepositoryFailureDetails;
  readonly FileSystemPath?: string;
  readonly DataRepositoryPath?: string;
  readonly BatchImportMetaDataOnCreate?: boolean;
  readonly ImportedFileChunkSize?: number;
  readonly S3?: S3DataRepositoryConfiguration;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CreationTime?: number;
  readonly FileCacheId?: string;
  readonly FileCachePath?: string;
  readonly DataRepositorySubdirectories?: globalThis.ReadonlyArray<string>;
  readonly NFS?: NFSDataRepositoryConfiguration;
};

export const DataRepositoryAssociation = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(13).annotate({
        expected: "a string with at least 13 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(dra-[0-9a-f]{8,})$",
        }),
      ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  FileSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(DataRepositoryLifecycle),
  FailureDetails: Schema.optionalKey(DataRepositoryFailureDetails),
  FileSystemPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
        }),
      ),
  ),
  DataRepositoryPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4357).annotate({
          expected: "a string with at most 4357 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
        }),
      ),
  ),
  BatchImportMetaDataOnCreate: Schema.optionalKey(Schema.Boolean),
  ImportedFileChunkSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(512000).annotate({
          expected: "a value less than or equal to 512000",
        }),
      ),
  ),
  S3: Schema.optionalKey(S3DataRepositoryConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  FileCacheId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fc-[0-9a-f]{8,})$",
        }),
      ),
  ),
  FileCachePath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
        }),
      ),
  ),
  DataRepositorySubdirectories: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(4096).annotate({
            expected: "a string with at most 4096 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(500).annotate({
          expected: "a value with a length of at most 500",
        }),
      ),
  ),
  NFS: Schema.optionalKey(NFSDataRepositoryConfiguration),
}).annotate({ identifier: "DataRepositoryAssociation" });

export type DataRepositoryTaskType =
  | "EXPORT_TO_REPOSITORY"
  | "IMPORT_METADATA_FROM_REPOSITORY"
  | "RELEASE_DATA_FROM_FILESYSTEM"
  | "AUTO_RELEASE_DATA";

export const DataRepositoryTaskType = Schema.Literals([
  "EXPORT_TO_REPOSITORY",
  "IMPORT_METADATA_FROM_REPOSITORY",
  "RELEASE_DATA_FROM_FILESYSTEM",
  "AUTO_RELEASE_DATA",
]).annotate({ identifier: "DataRepositoryTaskType" });

export type ReportFormat = "REPORT_CSV_20191124";

export const ReportFormat = Schema.Literal("REPORT_CSV_20191124").annotate({
  identifier: "ReportFormat",
});

export type ReportScope = "FAILED_FILES_ONLY";

export const ReportScope = Schema.Literal("FAILED_FILES_ONLY").annotate({
  identifier: "ReportScope",
});

export type CompletionReport = {
  readonly Enabled: boolean;
  readonly Path?: string;
  readonly Format?: ReportFormat;
  readonly Scope?: ReportScope;
};

export const CompletionReport = Schema.Struct({
  Enabled: Schema.Boolean,
  Path: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4357).annotate({
          expected: "a string with at most 4357 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
        }),
      ),
  ),
  Format: Schema.optionalKey(ReportFormat),
  Scope: Schema.optionalKey(ReportScope),
}).annotate({ identifier: "CompletionReport" });

export type Unit = "DAYS";

export const Unit = Schema.Literal("DAYS").annotate({ identifier: "Unit" });

export type DurationSinceLastAccess = {
  readonly Unit?: Unit;
  readonly Value?: number;
};

export const DurationSinceLastAccess = Schema.Struct({
  Unit: Schema.optionalKey(Unit),
  Value: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "DurationSinceLastAccess" });

export type ReleaseConfiguration = {
  readonly DurationSinceLastAccess?: DurationSinceLastAccess;
};

export const ReleaseConfiguration = Schema.Struct({
  DurationSinceLastAccess: Schema.optionalKey(DurationSinceLastAccess),
}).annotate({ identifier: "ReleaseConfiguration" });

export type DataRepositoryTaskFailureDetails = { readonly Message?: string };

export const DataRepositoryTaskFailureDetails = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "DataRepositoryTaskFailureDetails" });

export type DataRepositoryTaskStatus = {
  readonly TotalCount?: number;
  readonly SucceededCount?: number;
  readonly FailedCount?: number;
  readonly LastUpdatedTime?: number;
  readonly ReleasedCapacity?: number;
};

export const DataRepositoryTaskStatus = Schema.Struct({
  TotalCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  SucceededCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FailedCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReleasedCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DataRepositoryTaskStatus" });

export type DataRepositoryTask = {
  readonly TaskId: string;
  readonly Lifecycle: DataRepositoryTaskLifecycle;
  readonly Type: DataRepositoryTaskType;
  readonly CreationTime: number;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly ResourceARN?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly FileSystemId?: string;
  readonly Paths?: globalThis.ReadonlyArray<string>;
  readonly FailureDetails?: DataRepositoryTaskFailureDetails;
  readonly Status?: DataRepositoryTaskStatus;
  readonly Report?: CompletionReport;
  readonly CapacityToRelease?: number;
  readonly FileCacheId?: string;
  readonly ReleaseConfiguration?: ReleaseConfiguration;
};

export const DataRepositoryTask = Schema.Struct({
  TaskId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(task-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(task-[0-9a-f]{17,})$",
      }),
    ),
  Lifecycle: DataRepositoryTaskLifecycle,
  Type: DataRepositoryTaskType,
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  FileSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Paths: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(4096).annotate({
            expected: "a string with at most 4096 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{0,4096}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{0,4096}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  FailureDetails: Schema.optionalKey(DataRepositoryTaskFailureDetails),
  Status: Schema.optionalKey(DataRepositoryTaskStatus),
  Report: Schema.optionalKey(CompletionReport),
  CapacityToRelease: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  FileCacheId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fc-[0-9a-f]{8,})$",
        }),
      ),
  ),
  ReleaseConfiguration: Schema.optionalKey(ReleaseConfiguration),
}).annotate({ identifier: "DataRepositoryTask" });

export type FileCacheType = "LUSTRE";

export const FileCacheType = Schema.Literal("LUSTRE").annotate({
  identifier: "FileCacheType",
});

export type FileCacheLustreDeploymentType = "CACHE_1";

export const FileCacheLustreDeploymentType = Schema.Literal("CACHE_1").annotate(
  { identifier: "FileCacheLustreDeploymentType" },
);

export type FileCacheLustreMetadataConfiguration = {
  readonly StorageCapacity: number;
};

export const FileCacheLustreMetadataConfiguration = Schema.Struct({
  StorageCapacity: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
}).annotate({ identifier: "FileCacheLustreMetadataConfiguration" });

export type CreateFileCacheLustreConfiguration = {
  readonly PerUnitStorageThroughput: number;
  readonly DeploymentType: FileCacheLustreDeploymentType;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly MetadataConfiguration: FileCacheLustreMetadataConfiguration;
};

export const CreateFileCacheLustreConfiguration = Schema.Struct({
  PerUnitStorageThroughput: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(12).annotate({
        expected: "a value greater than or equal to 12",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  DeploymentType: FileCacheLustreDeploymentType,
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  MetadataConfiguration: FileCacheLustreMetadataConfiguration,
}).annotate({ identifier: "CreateFileCacheLustreConfiguration" });

export type FileCacheNFSConfiguration = {
  readonly Version: NfsVersion;
  readonly DnsIps?: globalThis.ReadonlyArray<string>;
};

export const FileCacheNFSConfiguration = Schema.Struct({
  Version: NfsVersion,
  DnsIps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
}).annotate({ identifier: "FileCacheNFSConfiguration" });

export type FileCacheDataRepositoryAssociation = {
  readonly FileCachePath: string;
  readonly DataRepositoryPath: string;
  readonly DataRepositorySubdirectories?: globalThis.ReadonlyArray<string>;
  readonly NFS?: FileCacheNFSConfiguration;
};

export const FileCacheDataRepositoryAssociation = Schema.Struct({
  FileCachePath: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
      }),
    ),
  DataRepositoryPath: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(4357).annotate({
        expected: "a string with at most 4357 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
      }),
    ),
  DataRepositorySubdirectories: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(4096).annotate({
            expected: "a string with at most 4096 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(500).annotate({
          expected: "a value with a length of at most 500",
        }),
      ),
  ),
  NFS: Schema.optionalKey(FileCacheNFSConfiguration),
}).annotate({ identifier: "FileCacheDataRepositoryAssociation" });

export type FileCacheLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "UPDATING"
  | "FAILED";

export const FileCacheLifecycle = Schema.Literals([
  "AVAILABLE",
  "CREATING",
  "DELETING",
  "UPDATING",
  "FAILED",
]).annotate({ identifier: "FileCacheLifecycle" });

export type FileCacheFailureDetails = { readonly Message?: string };

export const FileCacheFailureDetails = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FileCacheFailureDetails" });

export type FileCacheLustreConfiguration = {
  readonly PerUnitStorageThroughput?: number;
  readonly DeploymentType?: FileCacheLustreDeploymentType;
  readonly MountName?: string;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly MetadataConfiguration?: FileCacheLustreMetadataConfiguration;
  readonly LogConfiguration?: LustreLogConfiguration;
};

export const FileCacheLustreConfiguration = Schema.Struct({
  PerUnitStorageThroughput: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(12).annotate({
          expected: "a value greater than or equal to 12",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  DeploymentType: Schema.optionalKey(FileCacheLustreDeploymentType),
  MountName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(8).annotate({
          expected: "a string with at most 8 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([A-Za-z0-9_-]{1,8})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([A-Za-z0-9_-]{1,8})$",
        }),
      ),
  ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  MetadataConfiguration: Schema.optionalKey(
    FileCacheLustreMetadataConfiguration,
  ),
  LogConfiguration: Schema.optionalKey(LustreLogConfiguration),
}).annotate({ identifier: "FileCacheLustreConfiguration" });

export type FileCacheCreating = {
  readonly OwnerId?: string;
  readonly CreationTime?: number;
  readonly FileCacheId?: string;
  readonly FileCacheType?: FileCacheType;
  readonly FileCacheTypeVersion?: string;
  readonly Lifecycle?: FileCacheLifecycle;
  readonly FailureDetails?: FileCacheFailureDetails;
  readonly StorageCapacity?: number;
  readonly VpcId?: string;
  readonly SubnetIds?: globalThis.ReadonlyArray<string>;
  readonly NetworkInterfaceIds?: globalThis.ReadonlyArray<string>;
  readonly DNSName?: string;
  readonly KmsKeyId?: string;
  readonly ResourceARN?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CopyTagsToDataRepositoryAssociations?: boolean;
  readonly LustreConfiguration?: FileCacheLustreConfiguration;
  readonly DataRepositoryAssociationIds?: globalThis.ReadonlyArray<string>;
};

export const FileCacheCreating = Schema.Struct({
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  FileCacheId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fc-[0-9a-f]{8,})$",
        }),
      ),
  ),
  FileCacheType: Schema.optionalKey(FileCacheType),
  FileCacheTypeVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9](.[0-9]*)*$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(FileCacheLifecycle),
  FailureDetails: Schema.optionalKey(FileCacheFailureDetails),
  StorageCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(vpc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(vpc-[0-9a-f]{8,})$",
        }),
      ),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(15).annotate({
          expected: "a string with at least 15 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(24).annotate({
            expected: "a string with at most 24 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NetworkInterfaceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(eni-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(eni-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  DNSName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(275).annotate({
          expected: "a string with at most 275 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,2048}$",
        }),
      ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  CopyTagsToDataRepositoryAssociations: Schema.optionalKey(Schema.Boolean),
  LustreConfiguration: Schema.optionalKey(FileCacheLustreConfiguration),
  DataRepositoryAssociationIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(13).annotate({
          expected: "a string with at least 13 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(23).annotate({
            expected: "a string with at most 23 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(dra-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "FileCacheCreating" });

export type SelfManagedActiveDirectoryConfiguration = {
  readonly DomainName: string;
  readonly OrganizationalUnitDistinguishedName?: string;
  readonly FileSystemAdministratorsGroup?: string;
  readonly UserName?: string;
  readonly Password?: string;
  readonly DnsIps: globalThis.ReadonlyArray<string>;
  readonly DomainJoinServiceAccountSecret?: string;
};

export const SelfManagedActiveDirectoryConfiguration = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
      }),
    ),
  OrganizationalUnitDistinguishedName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$",
        }),
      ),
  ),
  FileSystemAdministratorsGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
        }),
      ),
  ),
  UserName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
        }),
      ),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,256}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,256}$",
        }),
      ),
  ),
  DnsIps: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(3).annotate({
        expected: "a value with a length of at most 3",
      }),
    ),
  DomainJoinServiceAccountSecret: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
        }),
      ),
  ),
}).annotate({ identifier: "SelfManagedActiveDirectoryConfiguration" });

export type WindowsAuditLogCreateConfiguration = {
  readonly FileAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly AuditLogDestination?: string;
};

export const WindowsAuditLogCreateConfiguration = Schema.Struct({
  FileAccessAuditLogLevel: WindowsAccessAuditLogLevel,
  FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel,
  AuditLogDestination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
        }),
      ),
  ),
}).annotate({ identifier: "WindowsAuditLogCreateConfiguration" });

export type CreateFileSystemWindowsConfiguration = {
  readonly ActiveDirectoryId?: string;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfiguration;
  readonly DeploymentType?: WindowsDeploymentType;
  readonly PreferredSubnetId?: string;
  readonly ThroughputCapacity: number;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly AutomaticBackupRetentionDays?: number;
  readonly CopyTagsToBackups?: boolean;
  readonly Aliases?: globalThis.ReadonlyArray<string>;
  readonly AuditLogConfiguration?: WindowsAuditLogCreateConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const CreateFileSystemWindowsConfiguration = Schema.Struct({
  ActiveDirectoryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^d-[0-9a-f]{10}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^d-[0-9a-f]{10}$",
        }),
      ),
  ),
  SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
    SelfManagedActiveDirectoryConfiguration,
  ),
  DeploymentType: Schema.optionalKey(WindowsDeploymentType),
  PreferredSubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  ),
  ThroughputCapacity: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(8).annotate({
        expected: "a value greater than or equal to 8",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  Aliases: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  AuditLogConfiguration: Schema.optionalKey(WindowsAuditLogCreateConfiguration),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  FsrmConfiguration: Schema.optionalKey(WindowsFsrmConfiguration),
}).annotate({ identifier: "CreateFileSystemWindowsConfiguration" });

export type LustreLogCreateConfiguration = {
  readonly Level: LustreAccessAuditLogLevel;
  readonly Destination?: string;
};

export const LustreLogCreateConfiguration = Schema.Struct({
  Level: LustreAccessAuditLogLevel,
  Destination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
        }),
      ),
  ),
}).annotate({ identifier: "LustreLogCreateConfiguration" });

export type CreateFileSystemLustreMetadataConfiguration = {
  readonly Iops?: number;
  readonly Mode: MetadataConfigurationMode;
};

export const CreateFileSystemLustreMetadataConfiguration = Schema.Struct({
  Iops: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1500).annotate({
          expected: "a value greater than or equal to 1500",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(192000).annotate({
          expected: "a value less than or equal to 192000",
        }),
      ),
  ),
  Mode: MetadataConfigurationMode,
}).annotate({ identifier: "CreateFileSystemLustreMetadataConfiguration" });

export type CreateFileSystemLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: string;
  readonly ImportPath?: string;
  readonly ExportPath?: string;
  readonly ImportedFileChunkSize?: number;
  readonly DeploymentType?: LustreDeploymentType;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly PerUnitStorageThroughput?: number;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly AutomaticBackupRetentionDays?: number;
  readonly CopyTagsToBackups?: boolean;
  readonly DriveCacheType?: DriveCacheType;
  readonly DataCompressionType?: DataCompressionType;
  readonly EfaEnabled?: boolean;
  readonly LogConfiguration?: LustreLogCreateConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly MetadataConfiguration?: CreateFileSystemLustreMetadataConfiguration;
  readonly ThroughputCapacity?: number;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const CreateFileSystemLustreConfiguration = Schema.Struct({
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  ImportPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4357).annotate({
          expected: "a string with at most 4357 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
        }),
      ),
  ),
  ExportPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4357).annotate({
          expected: "a string with at most 4357 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
        }),
      ),
  ),
  ImportedFileChunkSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(512000).annotate({
          expected: "a value less than or equal to 512000",
        }),
      ),
  ),
  DeploymentType: Schema.optionalKey(LustreDeploymentType),
  AutoImportPolicy: Schema.optionalKey(AutoImportPolicyType),
  PerUnitStorageThroughput: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(12).annotate({
          expected: "a value greater than or equal to 12",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  DriveCacheType: Schema.optionalKey(DriveCacheType),
  DataCompressionType: Schema.optionalKey(DataCompressionType),
  EfaEnabled: Schema.optionalKey(Schema.Boolean),
  LogConfiguration: Schema.optionalKey(LustreLogCreateConfiguration),
  RootSquashConfiguration: Schema.optionalKey(LustreRootSquashConfiguration),
  MetadataConfiguration: Schema.optionalKey(
    CreateFileSystemLustreMetadataConfiguration,
  ),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(4000).annotate({
          expected: "a value greater than or equal to 4000",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2000000).annotate({
          expected: "a value less than or equal to 2000000",
        }),
      ),
  ),
  DataReadCacheConfiguration: Schema.optionalKey(LustreReadCacheConfiguration),
}).annotate({ identifier: "CreateFileSystemLustreConfiguration" });

export type CreateFileSystemOntapConfiguration = {
  readonly AutomaticBackupRetentionDays?: number;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly DeploymentType: OntapDeploymentType;
  readonly EndpointIpAddressRange?: string;
  readonly FsxAdminPassword?: string;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredSubnetId?: string;
  readonly RouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly ThroughputCapacity?: number;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly HAPairs?: number;
  readonly ThroughputCapacityPerHAPair?: number;
  readonly EndpointIpv6AddressRange?: string;
};

export const CreateFileSystemOntapConfiguration = Schema.Struct({
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DeploymentType: OntapDeploymentType,
  EndpointIpAddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(17).annotate({
          expected: "a string with at most 17 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$",
        }),
      ),
  ),
  FsxAdminPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(8).annotate({
          expected: "a string with at least 8 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
        }),
      ),
  ),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  PreferredSubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  ),
  RouteTableIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  HAPairs: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(12).annotate({
          expected: "a value less than or equal to 12",
        }),
      ),
  ),
  ThroughputCapacityPerHAPair: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  EndpointIpv6AddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(43).annotate({
          expected: "a string with at most 43 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
        }),
      ),
  ),
}).annotate({ identifier: "CreateFileSystemOntapConfiguration" });

export type OpenZFSCreateRootVolumeConfiguration = {
  readonly RecordSizeKiB?: number;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly NfsExports?: globalThis.ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: globalThis.ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly CopyTagsToSnapshots?: boolean;
  readonly ReadOnly?: boolean;
};

export const OpenZFSCreateRootVolumeConfiguration = Schema.Struct({
  RecordSizeKiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
  ),
  DataCompressionType: Schema.optionalKey(OpenZFSDataCompressionType),
  NfsExports: Schema.optionalKey(
    Schema.Array(OpenZFSNfsExport)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  UserAndGroupQuotas: Schema.optionalKey(
    Schema.Array(OpenZFSUserOrGroupQuota)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(500).annotate({
          expected: "a value with a length of at most 500",
        }),
      ),
  ),
  CopyTagsToSnapshots: Schema.optionalKey(Schema.Boolean),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OpenZFSCreateRootVolumeConfiguration" });

export type CreateFileSystemOpenZFSConfiguration = {
  readonly AutomaticBackupRetentionDays?: number;
  readonly CopyTagsToBackups?: boolean;
  readonly CopyTagsToVolumes?: boolean;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly DeploymentType: OpenZFSDeploymentType;
  readonly ThroughputCapacity: number;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly RootVolumeConfiguration?: OpenZFSCreateRootVolumeConfiguration;
  readonly PreferredSubnetId?: string;
  readonly EndpointIpAddressRange?: string;
  readonly EndpointIpv6AddressRange?: string;
  readonly RouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly ReadCacheConfiguration?: OpenZFSReadCacheConfiguration;
};

export const CreateFileSystemOpenZFSConfiguration = Schema.Struct({
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  CopyTagsToVolumes: Schema.optionalKey(Schema.Boolean),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DeploymentType: OpenZFSDeploymentType,
  ThroughputCapacity: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(8).annotate({
        expected: "a value greater than or equal to 8",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  RootVolumeConfiguration: Schema.optionalKey(
    OpenZFSCreateRootVolumeConfiguration,
  ),
  PreferredSubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  ),
  EndpointIpAddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(17).annotate({
          expected: "a string with at most 17 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$",
        }),
      ),
  ),
  EndpointIpv6AddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(43).annotate({
          expected: "a string with at most 43 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
        }),
      ),
  ),
  RouteTableIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ReadCacheConfiguration: Schema.optionalKey(OpenZFSReadCacheConfiguration),
}).annotate({ identifier: "CreateFileSystemOpenZFSConfiguration" });

export type ActiveDirectoryErrorType =
  | "DOMAIN_NOT_FOUND"
  | "INCOMPATIBLE_DOMAIN_MODE"
  | "WRONG_VPC"
  | "INVALID_NETWORK_TYPE"
  | "INVALID_DOMAIN_STAGE";

export const ActiveDirectoryErrorType = Schema.Literals([
  "DOMAIN_NOT_FOUND",
  "INCOMPATIBLE_DOMAIN_MODE",
  "WRONG_VPC",
  "INVALID_NETWORK_TYPE",
  "INVALID_DOMAIN_STAGE",
]).annotate({ identifier: "ActiveDirectoryErrorType" });

export type CreateSvmActiveDirectoryConfiguration = {
  readonly NetBiosName: string;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfiguration;
};

export const CreateSvmActiveDirectoryConfiguration = Schema.Struct({
  NetBiosName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(15).annotate({
        expected: "a string with at most 15 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
      }),
    ),
  SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
    SelfManagedActiveDirectoryConfiguration,
  ),
}).annotate({ identifier: "CreateSvmActiveDirectoryConfiguration" });

export type StorageVirtualMachineRootVolumeSecurityStyle =
  | "UNIX"
  | "NTFS"
  | "MIXED";

export const StorageVirtualMachineRootVolumeSecurityStyle = Schema.Literals([
  "UNIX",
  "NTFS",
  "MIXED",
]).annotate({ identifier: "StorageVirtualMachineRootVolumeSecurityStyle" });

export type SvmActiveDirectoryConfiguration = {
  readonly NetBiosName?: string;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryAttributes;
};

export const SvmActiveDirectoryConfiguration = Schema.Struct({
  NetBiosName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(15).annotate({
          expected: "a string with at most 15 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
        }),
      ),
  ),
  SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
    SelfManagedActiveDirectoryAttributes,
  ),
}).annotate({ identifier: "SvmActiveDirectoryConfiguration" });

export type SvmEndpoint = {
  readonly DNSName?: string;
  readonly IpAddresses?: globalThis.ReadonlyArray<string>;
  readonly Ipv6Addresses?: globalThis.ReadonlyArray<string>;
};

export const SvmEndpoint = Schema.Struct({
  DNSName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(275).annotate({
          expected: "a string with at most 275 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$",
        }),
      ),
  ),
  IpAddresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(24).annotate({
          expected: "a value with a length of at most 24",
        }),
      ),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(24).annotate({
          expected: "a value with a length of at most 24",
        }),
      ),
  ),
}).annotate({ identifier: "SvmEndpoint" });

export type SvmEndpoints = {
  readonly Iscsi?: SvmEndpoint;
  readonly Management?: SvmEndpoint;
  readonly Nfs?: SvmEndpoint;
  readonly Smb?: SvmEndpoint;
};

export const SvmEndpoints = Schema.Struct({
  Iscsi: Schema.optionalKey(SvmEndpoint),
  Management: Schema.optionalKey(SvmEndpoint),
  Nfs: Schema.optionalKey(SvmEndpoint),
  Smb: Schema.optionalKey(SvmEndpoint),
}).annotate({ identifier: "SvmEndpoints" });

export type StorageVirtualMachineLifecycle =
  | "CREATED"
  | "CREATING"
  | "DELETING"
  | "FAILED"
  | "MISCONFIGURED"
  | "PENDING";

export const StorageVirtualMachineLifecycle = Schema.Literals([
  "CREATED",
  "CREATING",
  "DELETING",
  "FAILED",
  "MISCONFIGURED",
  "PENDING",
]).annotate({ identifier: "StorageVirtualMachineLifecycle" });

export type StorageVirtualMachineSubtype =
  | "DEFAULT"
  | "DP_DESTINATION"
  | "SYNC_DESTINATION"
  | "SYNC_SOURCE";

export const StorageVirtualMachineSubtype = Schema.Literals([
  "DEFAULT",
  "DP_DESTINATION",
  "SYNC_DESTINATION",
  "SYNC_SOURCE",
]).annotate({ identifier: "StorageVirtualMachineSubtype" });

export type StorageVirtualMachine = {
  readonly ActiveDirectoryConfiguration?: SvmActiveDirectoryConfiguration;
  readonly CreationTime?: number;
  readonly Endpoints?: SvmEndpoints;
  readonly FileSystemId?: string;
  readonly Lifecycle?: StorageVirtualMachineLifecycle;
  readonly Name?: string;
  readonly ResourceARN?: string;
  readonly StorageVirtualMachineId?: string;
  readonly Subtype?: StorageVirtualMachineSubtype;
  readonly UUID?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly RootVolumeSecurityStyle?: StorageVirtualMachineRootVolumeSecurityStyle;
};

export const StorageVirtualMachine = Schema.Struct({
  ActiveDirectoryConfiguration: Schema.optionalKey(
    SvmActiveDirectoryConfiguration,
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Endpoints: Schema.optionalKey(SvmEndpoints),
  FileSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(StorageVirtualMachineLifecycle),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(47).annotate({
          expected: "a string with at most 47 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,47}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,47}$",
        }),
      ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  StorageVirtualMachineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21).annotate({
        expected: "a string with at least 21 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(svm-[0-9a-f]{17,})$",
        }),
      ),
  ),
  Subtype: Schema.optionalKey(StorageVirtualMachineSubtype),
  UUID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,36}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,36}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  LifecycleTransitionReason: Schema.optionalKey(LifecycleTransitionReason),
  RootVolumeSecurityStyle: Schema.optionalKey(
    StorageVirtualMachineRootVolumeSecurityStyle,
  ),
}).annotate({ identifier: "StorageVirtualMachine" });

export type InputOntapVolumeType = "RW" | "DP";

export const InputOntapVolumeType = Schema.Literals(["RW", "DP"]).annotate({
  identifier: "InputOntapVolumeType",
});

export type CreateSnaplockConfiguration = {
  readonly AuditLogVolume?: boolean;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly SnaplockType: SnaplockType;
  readonly VolumeAppendModeEnabled?: boolean;
};

export const CreateSnaplockConfiguration = Schema.Struct({
  AuditLogVolume: Schema.optionalKey(Schema.Boolean),
  AutocommitPeriod: Schema.optionalKey(AutocommitPeriod),
  PrivilegedDelete: Schema.optionalKey(PrivilegedDelete),
  RetentionPeriod: Schema.optionalKey(SnaplockRetentionPeriod),
  SnaplockType: SnaplockType,
  VolumeAppendModeEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CreateSnaplockConfiguration" });

export type CreateAggregateConfiguration = {
  readonly Aggregates?: globalThis.ReadonlyArray<string>;
  readonly ConstituentsPerAggregate?: number;
};

export const CreateAggregateConfiguration = Schema.Struct({
  Aggregates: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(6).annotate({
            expected: "a string with at most 6 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(aggr[0-9]{1,2})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(aggr[0-9]{1,2})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
  ),
  ConstituentsPerAggregate: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
}).annotate({ identifier: "CreateAggregateConfiguration" });

export type CreateOntapVolumeConfiguration = {
  readonly JunctionPath?: string;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: number;
  readonly StorageEfficiencyEnabled?: boolean;
  readonly StorageVirtualMachineId: string;
  readonly TieringPolicy?: TieringPolicy;
  readonly OntapVolumeType?: InputOntapVolumeType;
  readonly SnapshotPolicy?: string;
  readonly CopyTagsToBackups?: boolean;
  readonly SnaplockConfiguration?: CreateSnaplockConfiguration;
  readonly VolumeStyle?: VolumeStyle;
  readonly AggregateConfiguration?: CreateAggregateConfiguration;
  readonly SizeInBytes?: number;
};

export const CreateOntapVolumeConfiguration = Schema.Struct({
  JunctionPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
        }),
      ),
  ),
  SecurityStyle: Schema.optionalKey(SecurityStyle),
  SizeInMegabytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  StorageEfficiencyEnabled: Schema.optionalKey(Schema.Boolean),
  StorageVirtualMachineId: Schema.String.check(
    Schema.isMinCodePoints(21).annotate({
      expected: "a string with at least 21 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(svm-[0-9a-f]{17,})$",
      }),
    ),
  TieringPolicy: Schema.optionalKey(TieringPolicy),
  OntapVolumeType: Schema.optionalKey(InputOntapVolumeType),
  SnapshotPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  SnaplockConfiguration: Schema.optionalKey(CreateSnaplockConfiguration),
  VolumeStyle: Schema.optionalKey(VolumeStyle),
  AggregateConfiguration: Schema.optionalKey(CreateAggregateConfiguration),
  SizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(22517998000000000).annotate({
          expected: "a value less than or equal to 22517998000000000",
        }),
      ),
  ),
}).annotate({ identifier: "CreateOntapVolumeConfiguration" });

export type CreateOpenZFSOriginSnapshotConfiguration = {
  readonly SnapshotARN: string;
  readonly CopyStrategy: OpenZFSCopyStrategy;
};

export const CreateOpenZFSOriginSnapshotConfiguration = Schema.Struct({
  SnapshotARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      }),
    ),
  CopyStrategy: OpenZFSCopyStrategy,
}).annotate({ identifier: "CreateOpenZFSOriginSnapshotConfiguration" });

export type CreateOpenZFSVolumeConfiguration = {
  readonly ParentVolumeId: string;
  readonly StorageCapacityReservationGiB?: number;
  readonly StorageCapacityQuotaGiB?: number;
  readonly RecordSizeKiB?: number;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly CopyTagsToSnapshots?: boolean;
  readonly OriginSnapshot?: CreateOpenZFSOriginSnapshotConfiguration;
  readonly ReadOnly?: boolean;
  readonly NfsExports?: globalThis.ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: globalThis.ReadonlyArray<OpenZFSUserOrGroupQuota>;
};

export const CreateOpenZFSVolumeConfiguration = Schema.Struct({
  ParentVolumeId: Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
      }),
    ),
  StorageCapacityReservationGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  StorageCapacityQuotaGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  RecordSizeKiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
  ),
  DataCompressionType: Schema.optionalKey(OpenZFSDataCompressionType),
  CopyTagsToSnapshots: Schema.optionalKey(Schema.Boolean),
  OriginSnapshot: Schema.optionalKey(CreateOpenZFSOriginSnapshotConfiguration),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  NfsExports: Schema.optionalKey(
    Schema.Array(OpenZFSNfsExport)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  UserAndGroupQuotas: Schema.optionalKey(
    Schema.Array(OpenZFSUserOrGroupQuota)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(500).annotate({
          expected: "a value with a length of at most 500",
        }),
      ),
  ),
}).annotate({ identifier: "CreateOpenZFSVolumeConfiguration" });

export type DeleteFileSystemWindowsConfiguration = {
  readonly SkipFinalBackup?: boolean;
  readonly FinalBackupTags?: globalThis.ReadonlyArray<Tag>;
};

export const DeleteFileSystemWindowsConfiguration = Schema.Struct({
  SkipFinalBackup: Schema.optionalKey(Schema.Boolean),
  FinalBackupTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "DeleteFileSystemWindowsConfiguration" });

export type DeleteFileSystemLustreConfiguration = {
  readonly SkipFinalBackup?: boolean;
  readonly FinalBackupTags?: globalThis.ReadonlyArray<Tag>;
};

export const DeleteFileSystemLustreConfiguration = Schema.Struct({
  SkipFinalBackup: Schema.optionalKey(Schema.Boolean),
  FinalBackupTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "DeleteFileSystemLustreConfiguration" });

export type DeleteFileSystemOpenZFSOption =
  "DELETE_CHILD_VOLUMES_AND_SNAPSHOTS";

export const DeleteFileSystemOpenZFSOption = Schema.Literal(
  "DELETE_CHILD_VOLUMES_AND_SNAPSHOTS",
).annotate({ identifier: "DeleteFileSystemOpenZFSOption" });

export type DeleteFileSystemOpenZFSConfiguration = {
  readonly SkipFinalBackup?: boolean;
  readonly FinalBackupTags?: globalThis.ReadonlyArray<Tag>;
  readonly Options?: globalThis.ReadonlyArray<DeleteFileSystemOpenZFSOption>;
};

export const DeleteFileSystemOpenZFSConfiguration = Schema.Struct({
  SkipFinalBackup: Schema.optionalKey(Schema.Boolean),
  FinalBackupTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Options: Schema.optionalKey(
    Schema.Array(DeleteFileSystemOpenZFSOption)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "DeleteFileSystemOpenZFSConfiguration" });

export type DeleteFileSystemWindowsResponse = {
  readonly FinalBackupId?: string;
  readonly FinalBackupTags?: globalThis.ReadonlyArray<Tag>;
};

export const DeleteFileSystemWindowsResponse = Schema.Struct({
  FinalBackupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
        }),
      ),
  ),
  FinalBackupTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "DeleteFileSystemWindowsResponse" });

export type DeleteFileSystemLustreResponse = {
  readonly FinalBackupId?: string;
  readonly FinalBackupTags?: globalThis.ReadonlyArray<Tag>;
};

export const DeleteFileSystemLustreResponse = Schema.Struct({
  FinalBackupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
        }),
      ),
  ),
  FinalBackupTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "DeleteFileSystemLustreResponse" });

export type DeleteFileSystemOpenZFSResponse = {
  readonly FinalBackupId?: string;
  readonly FinalBackupTags?: globalThis.ReadonlyArray<Tag>;
};

export const DeleteFileSystemOpenZFSResponse = Schema.Struct({
  FinalBackupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
        }),
      ),
  ),
  FinalBackupTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "DeleteFileSystemOpenZFSResponse" });

export type DeleteVolumeOntapConfiguration = {
  readonly SkipFinalBackup?: boolean;
  readonly FinalBackupTags?: globalThis.ReadonlyArray<Tag>;
  readonly BypassSnaplockEnterpriseRetention?: boolean;
};

export const DeleteVolumeOntapConfiguration = Schema.Struct({
  SkipFinalBackup: Schema.optionalKey(Schema.Boolean),
  FinalBackupTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  BypassSnaplockEnterpriseRetention: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DeleteVolumeOntapConfiguration" });

export type DeleteOpenZFSVolumeOption = "DELETE_CHILD_VOLUMES_AND_SNAPSHOTS";

export const DeleteOpenZFSVolumeOption = Schema.Literal(
  "DELETE_CHILD_VOLUMES_AND_SNAPSHOTS",
).annotate({ identifier: "DeleteOpenZFSVolumeOption" });

export type DeleteVolumeOpenZFSConfiguration = {
  readonly Options?: globalThis.ReadonlyArray<DeleteOpenZFSVolumeOption>;
};

export const DeleteVolumeOpenZFSConfiguration = Schema.Struct({
  Options: Schema.optionalKey(
    Schema.Array(DeleteOpenZFSVolumeOption)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "DeleteVolumeOpenZFSConfiguration" });

export type DeleteVolumeOntapResponse = {
  readonly FinalBackupId?: string;
  readonly FinalBackupTags?: globalThis.ReadonlyArray<Tag>;
};

export const DeleteVolumeOntapResponse = Schema.Struct({
  FinalBackupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
        }),
      ),
  ),
  FinalBackupTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "DeleteVolumeOntapResponse" });

export type FilterName =
  | "file-system-id"
  | "backup-type"
  | "file-system-type"
  | "volume-id"
  | "data-repository-type"
  | "file-cache-id"
  | "file-cache-type";

export const FilterName = Schema.Literals([
  "file-system-id",
  "backup-type",
  "file-system-type",
  "volume-id",
  "data-repository-type",
  "file-cache-id",
  "file-cache-type",
]).annotate({ identifier: "FilterName" });

export type Filter = {
  readonly Name?: FilterName;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const Filter = Schema.Struct({
  Name: Schema.optionalKey(FilterName),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
}).annotate({ identifier: "Filter" });

export type DataRepositoryTaskFilterName =
  | "file-system-id"
  | "task-lifecycle"
  | "data-repository-association-id"
  | "file-cache-id";

export const DataRepositoryTaskFilterName = Schema.Literals([
  "file-system-id",
  "task-lifecycle",
  "data-repository-association-id",
  "file-cache-id",
]).annotate({ identifier: "DataRepositoryTaskFilterName" });

export type DataRepositoryTaskFilter = {
  readonly Name?: DataRepositoryTaskFilterName;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const DataRepositoryTaskFilter = Schema.Struct({
  Name: Schema.optionalKey(DataRepositoryTaskFilterName),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
}).annotate({ identifier: "DataRepositoryTaskFilter" });

export type FileCache = {
  readonly OwnerId?: string;
  readonly CreationTime?: number;
  readonly FileCacheId?: string;
  readonly FileCacheType?: FileCacheType;
  readonly FileCacheTypeVersion?: string;
  readonly Lifecycle?: FileCacheLifecycle;
  readonly FailureDetails?: FileCacheFailureDetails;
  readonly StorageCapacity?: number;
  readonly VpcId?: string;
  readonly SubnetIds?: globalThis.ReadonlyArray<string>;
  readonly NetworkInterfaceIds?: globalThis.ReadonlyArray<string>;
  readonly DNSName?: string;
  readonly KmsKeyId?: string;
  readonly ResourceARN?: string;
  readonly LustreConfiguration?: FileCacheLustreConfiguration;
  readonly DataRepositoryAssociationIds?: globalThis.ReadonlyArray<string>;
};

export const FileCache = Schema.Struct({
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  FileCacheId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fc-[0-9a-f]{8,})$",
        }),
      ),
  ),
  FileCacheType: Schema.optionalKey(FileCacheType),
  FileCacheTypeVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9](.[0-9]*)*$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(FileCacheLifecycle),
  FailureDetails: Schema.optionalKey(FileCacheFailureDetails),
  StorageCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(vpc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(vpc-[0-9a-f]{8,})$",
        }),
      ),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(15).annotate({
          expected: "a string with at least 15 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(24).annotate({
            expected: "a string with at most 24 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NetworkInterfaceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(eni-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(eni-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  DNSName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(275).annotate({
          expected: "a string with at most 275 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,2048}$",
        }),
      ),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
        }),
      ),
  ),
  LustreConfiguration: Schema.optionalKey(FileCacheLustreConfiguration),
  DataRepositoryAssociationIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(13).annotate({
          expected: "a string with at least 13 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(23).annotate({
            expected: "a string with at most 23 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(dra-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "FileCache" });

export type S3AccessPointAttachmentsFilterName =
  | "file-system-id"
  | "volume-id"
  | "type";

export const S3AccessPointAttachmentsFilterName = Schema.Literals([
  "file-system-id",
  "volume-id",
  "type",
]).annotate({ identifier: "S3AccessPointAttachmentsFilterName" });

export type S3AccessPointAttachmentsFilter = {
  readonly Name?: S3AccessPointAttachmentsFilterName;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const S3AccessPointAttachmentsFilter = Schema.Struct({
  Name: Schema.optionalKey(S3AccessPointAttachmentsFilterName),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
}).annotate({ identifier: "S3AccessPointAttachmentsFilter" });

export type SnapshotFilterName = "file-system-id" | "volume-id";

export const SnapshotFilterName = Schema.Literals([
  "file-system-id",
  "volume-id",
]).annotate({ identifier: "SnapshotFilterName" });

export type SnapshotFilter = {
  readonly Name?: SnapshotFilterName;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const SnapshotFilter = Schema.Struct({
  Name: Schema.optionalKey(SnapshotFilterName),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
}).annotate({ identifier: "SnapshotFilter" });

export type StorageVirtualMachineFilterName = "file-system-id";

export const StorageVirtualMachineFilterName = Schema.Literal(
  "file-system-id",
).annotate({ identifier: "StorageVirtualMachineFilterName" });

export type StorageVirtualMachineFilter = {
  readonly Name?: StorageVirtualMachineFilterName;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const StorageVirtualMachineFilter = Schema.Struct({
  Name: Schema.optionalKey(StorageVirtualMachineFilterName),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
}).annotate({ identifier: "StorageVirtualMachineFilter" });

export type VolumeFilterName = "file-system-id" | "storage-virtual-machine-id";

export const VolumeFilterName = Schema.Literals([
  "file-system-id",
  "storage-virtual-machine-id",
]).annotate({ identifier: "VolumeFilterName" });

export type VolumeFilter = {
  readonly Name?: VolumeFilterName;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const VolumeFilter = Schema.Struct({
  Name: Schema.optionalKey(VolumeFilterName),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
}).annotate({ identifier: "VolumeFilter" });

export type RestoreOpenZFSVolumeOption =
  | "DELETE_INTERMEDIATE_SNAPSHOTS"
  | "DELETE_CLONED_VOLUMES";

export const RestoreOpenZFSVolumeOption = Schema.Literals([
  "DELETE_INTERMEDIATE_SNAPSHOTS",
  "DELETE_CLONED_VOLUMES",
]).annotate({ identifier: "RestoreOpenZFSVolumeOption" });

export type UpdateFileCacheLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: string;
};

export const UpdateFileCacheLustreConfiguration = Schema.Struct({
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
}).annotate({ identifier: "UpdateFileCacheLustreConfiguration" });

export type SelfManagedActiveDirectoryConfigurationUpdates = {
  readonly UserName?: string;
  readonly Password?: string;
  readonly DnsIps?: globalThis.ReadonlyArray<string>;
  readonly DomainName?: string;
  readonly OrganizationalUnitDistinguishedName?: string;
  readonly FileSystemAdministratorsGroup?: string;
  readonly DomainJoinServiceAccountSecret?: string;
};

export const SelfManagedActiveDirectoryConfigurationUpdates = Schema.Struct({
  UserName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
        }),
      ),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,256}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,256}$",
        }),
      ),
  ),
  DnsIps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
        }),
      ),
  ),
  OrganizationalUnitDistinguishedName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$",
        }),
      ),
  ),
  FileSystemAdministratorsGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
        }),
      ),
  ),
  DomainJoinServiceAccountSecret: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]{1,63}:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]{1,63}:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
        }),
      ),
  ),
}).annotate({ identifier: "SelfManagedActiveDirectoryConfigurationUpdates" });

export type UpdateFileSystemWindowsConfiguration = {
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly AutomaticBackupRetentionDays?: number;
  readonly ThroughputCapacity?: number;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfigurationUpdates;
  readonly AuditLogConfiguration?: WindowsAuditLogCreateConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const UpdateFileSystemWindowsConfiguration = Schema.Struct({
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
    SelfManagedActiveDirectoryConfigurationUpdates,
  ),
  AuditLogConfiguration: Schema.optionalKey(WindowsAuditLogCreateConfiguration),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  FsrmConfiguration: Schema.optionalKey(WindowsFsrmConfiguration),
}).annotate({ identifier: "UpdateFileSystemWindowsConfiguration" });

export type UpdateFileSystemLustreMetadataConfiguration = {
  readonly Iops?: number;
  readonly Mode?: MetadataConfigurationMode;
};

export const UpdateFileSystemLustreMetadataConfiguration = Schema.Struct({
  Iops: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1500).annotate({
          expected: "a value greater than or equal to 1500",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(192000).annotate({
          expected: "a value less than or equal to 192000",
        }),
      ),
  ),
  Mode: Schema.optionalKey(MetadataConfigurationMode),
}).annotate({ identifier: "UpdateFileSystemLustreMetadataConfiguration" });

export type UpdateFileSystemLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly AutomaticBackupRetentionDays?: number;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly DataCompressionType?: DataCompressionType;
  readonly LogConfiguration?: LustreLogCreateConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly PerUnitStorageThroughput?: number;
  readonly MetadataConfiguration?: UpdateFileSystemLustreMetadataConfiguration;
  readonly ThroughputCapacity?: number;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const UpdateFileSystemLustreConfiguration = Schema.Struct({
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  AutoImportPolicy: Schema.optionalKey(AutoImportPolicyType),
  DataCompressionType: Schema.optionalKey(DataCompressionType),
  LogConfiguration: Schema.optionalKey(LustreLogCreateConfiguration),
  RootSquashConfiguration: Schema.optionalKey(LustreRootSquashConfiguration),
  PerUnitStorageThroughput: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(12).annotate({
          expected: "a value greater than or equal to 12",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  MetadataConfiguration: Schema.optionalKey(
    UpdateFileSystemLustreMetadataConfiguration,
  ),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(4000).annotate({
          expected: "a value greater than or equal to 4000",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2000000).annotate({
          expected: "a value less than or equal to 2000000",
        }),
      ),
  ),
  DataReadCacheConfiguration: Schema.optionalKey(LustreReadCacheConfiguration),
}).annotate({ identifier: "UpdateFileSystemLustreConfiguration" });

export type UpdateFileSystemOntapConfiguration = {
  readonly AutomaticBackupRetentionDays?: number;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly FsxAdminPassword?: string;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly ThroughputCapacity?: number;
  readonly AddRouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly RemoveRouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly ThroughputCapacityPerHAPair?: number;
  readonly HAPairs?: number;
  readonly EndpointIpv6AddressRange?: string;
};

export const UpdateFileSystemOntapConfiguration = Schema.Struct({
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  FsxAdminPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(8).annotate({
          expected: "a string with at least 8 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
        }),
      ),
  ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  AddRouteTableIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RemoveRouteTableIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ThroughputCapacityPerHAPair: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  HAPairs: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(12).annotate({
          expected: "a value less than or equal to 12",
        }),
      ),
  ),
  EndpointIpv6AddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(43).annotate({
          expected: "a string with at most 43 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
        }),
      ),
  ),
}).annotate({ identifier: "UpdateFileSystemOntapConfiguration" });

export type UpdateFileSystemOpenZFSConfiguration = {
  readonly AutomaticBackupRetentionDays?: number;
  readonly CopyTagsToBackups?: boolean;
  readonly CopyTagsToVolumes?: boolean;
  readonly DailyAutomaticBackupStartTime?: string;
  readonly ThroughputCapacity?: number;
  readonly WeeklyMaintenanceStartTime?: string;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly AddRouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly RemoveRouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly ReadCacheConfiguration?: OpenZFSReadCacheConfiguration;
  readonly EndpointIpv6AddressRange?: string;
};

export const UpdateFileSystemOpenZFSConfiguration = Schema.Struct({
  AutomaticBackupRetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  CopyTagsToVolumes: Schema.optionalKey(Schema.Boolean),
  DailyAutomaticBackupStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  ThroughputCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  WeeklyMaintenanceStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$",
        }),
      ),
  ),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  AddRouteTableIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RemoveRouteTableIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ReadCacheConfiguration: Schema.optionalKey(OpenZFSReadCacheConfiguration),
  EndpointIpv6AddressRange: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(43).annotate({
          expected: "a string with at most 43 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$",
        }),
      ),
  ),
}).annotate({ identifier: "UpdateFileSystemOpenZFSConfiguration" });

export type UpdateSvmActiveDirectoryConfiguration = {
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfigurationUpdates;
  readonly NetBiosName?: string;
};

export const UpdateSvmActiveDirectoryConfiguration = Schema.Struct({
  SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
    SelfManagedActiveDirectoryConfigurationUpdates,
  ),
  NetBiosName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(15).annotate({
          expected: "a string with at most 15 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
        }),
      ),
  ),
}).annotate({ identifier: "UpdateSvmActiveDirectoryConfiguration" });

export type UpdateSnaplockConfiguration = {
  readonly AuditLogVolume?: boolean;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly VolumeAppendModeEnabled?: boolean;
};

export const UpdateSnaplockConfiguration = Schema.Struct({
  AuditLogVolume: Schema.optionalKey(Schema.Boolean),
  AutocommitPeriod: Schema.optionalKey(AutocommitPeriod),
  PrivilegedDelete: Schema.optionalKey(PrivilegedDelete),
  RetentionPeriod: Schema.optionalKey(SnaplockRetentionPeriod),
  VolumeAppendModeEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "UpdateSnaplockConfiguration" });

export type UpdateOntapVolumeConfiguration = {
  readonly JunctionPath?: string;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: number;
  readonly StorageEfficiencyEnabled?: boolean;
  readonly TieringPolicy?: TieringPolicy;
  readonly SnapshotPolicy?: string;
  readonly CopyTagsToBackups?: boolean;
  readonly SnaplockConfiguration?: UpdateSnaplockConfiguration;
  readonly SizeInBytes?: number;
};

export const UpdateOntapVolumeConfiguration = Schema.Struct({
  JunctionPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
        }),
      ),
  ),
  SecurityStyle: Schema.optionalKey(SecurityStyle),
  SizeInMegabytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  StorageEfficiencyEnabled: Schema.optionalKey(Schema.Boolean),
  TieringPolicy: Schema.optionalKey(TieringPolicy),
  SnapshotPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  SnaplockConfiguration: Schema.optionalKey(UpdateSnaplockConfiguration),
  SizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(22517998000000000).annotate({
          expected: "a value less than or equal to 22517998000000000",
        }),
      ),
  ),
}).annotate({ identifier: "UpdateOntapVolumeConfiguration" });

export type UpdateOpenZFSVolumeConfiguration = {
  readonly StorageCapacityReservationGiB?: number;
  readonly StorageCapacityQuotaGiB?: number;
  readonly RecordSizeKiB?: number;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly NfsExports?: globalThis.ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: globalThis.ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly ReadOnly?: boolean;
};

export const UpdateOpenZFSVolumeConfiguration = Schema.Struct({
  StorageCapacityReservationGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  StorageCapacityQuotaGiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  RecordSizeKiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
  ),
  DataCompressionType: Schema.optionalKey(OpenZFSDataCompressionType),
  NfsExports: Schema.optionalKey(
    Schema.Array(OpenZFSNfsExport)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  UserAndGroupQuotas: Schema.optionalKey(
    Schema.Array(OpenZFSUserOrGroupQuota)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(500).annotate({
          expected: "a value with a length of at most 500",
        }),
      ),
  ),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "UpdateOpenZFSVolumeConfiguration" });

export type AssociateFileSystemAliasesRequest = {
  readonly ClientRequestToken?: string;
  readonly FileSystemId: string;
  readonly Aliases: globalThis.ReadonlyArray<string>;
};

export const AssociateFileSystemAliasesRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  Aliases: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type AssociateFileSystemAliasesResponse = {
  readonly Aliases?: globalThis.ReadonlyArray<Alias>;
};

export const AssociateFileSystemAliasesResponse = Schema.Struct({
  Aliases: Schema.optionalKey(
    Schema.Array(Alias)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type BadRequest = { readonly Message?: string };

export const BadRequest = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type FileSystemNotFound = { readonly Message?: string };

export const FileSystemNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type InternalServerError = { readonly Message?: string };

export const InternalServerError = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CancelDataRepositoryTaskRequest = { readonly TaskId: string };

export const CancelDataRepositoryTaskRequest = Schema.Struct({
  TaskId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(task-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(task-[0-9a-f]{17,})$",
      }),
    ),
});

export type CancelDataRepositoryTaskResponse = {
  readonly Lifecycle?: DataRepositoryTaskLifecycle;
  readonly TaskId?: string;
};

export const CancelDataRepositoryTaskResponse = Schema.Struct({
  Lifecycle: Schema.optionalKey(DataRepositoryTaskLifecycle),
  TaskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(task-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(task-[0-9a-f]{17,})$",
        }),
      ),
  ),
});

export type DataRepositoryTaskEnded = { readonly Message?: string };

export const DataRepositoryTaskEnded = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type DataRepositoryTaskNotFound = { readonly Message?: string };

export const DataRepositoryTaskNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type UnsupportedOperation = { readonly Message?: string };

export const UnsupportedOperation = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CopyBackupRequest = {
  readonly ClientRequestToken?: string;
  readonly SourceBackupId: string;
  readonly SourceRegion?: string;
  readonly KmsKeyId?: string;
  readonly CopyTags?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CopyBackupRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  SourceBackupId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
      }),
    ),
  SourceRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z0-9-]{1,20}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z0-9-]{1,20}$",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,2048}$",
        }),
      ),
  ),
  CopyTags: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CopyBackupResponse = { readonly Backup?: Backup };

export const CopyBackupResponse = Schema.Struct({
  Backup: Schema.optionalKey(Backup),
});

export type BackupNotFound = { readonly Message?: string };

export const BackupNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type IncompatibleParameterError = {
  readonly Parameter: string;
  readonly Message?: string;
};

export const IncompatibleParameterError = Schema.Struct({
  Parameter: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type IncompatibleRegionForMultiAZ = { readonly Message?: string };

export const IncompatibleRegionForMultiAZ = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type InvalidDestinationKmsKey = { readonly Message?: string };

export const InvalidDestinationKmsKey = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type InvalidRegion = { readonly Message?: string };

export const InvalidRegion = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type InvalidSourceKmsKey = { readonly Message?: string };

export const InvalidSourceKmsKey = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type ServiceLimitExceeded = {
  readonly Limit: ServiceLimit;
  readonly Message?: string;
};

export const ServiceLimitExceeded = Schema.Struct({
  Limit: ServiceLimit,
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type SourceBackupUnavailable = {
  readonly Message?: string;
  readonly BackupId?: string;
};

export const SourceBackupUnavailable = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  BackupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
        }),
      ),
  ),
});

export type CopySnapshotAndUpdateVolumeRequest = {
  readonly ClientRequestToken?: string;
  readonly VolumeId: string;
  readonly SourceSnapshotARN: string;
  readonly CopyStrategy?: OpenZFSCopyStrategy;
  readonly Options?: globalThis.ReadonlyArray<UpdateOpenZFSVolumeOption>;
};

export const CopySnapshotAndUpdateVolumeRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  VolumeId: Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
      }),
    ),
  SourceSnapshotARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      }),
    ),
  CopyStrategy: Schema.optionalKey(OpenZFSCopyStrategy),
  Options: Schema.optionalKey(Schema.Array(UpdateOpenZFSVolumeOption)),
});

export type CopySnapshotAndUpdateVolumeResponse = {
  readonly VolumeId?: string;
  readonly Lifecycle?: VolumeLifecycle;
  readonly AdministrativeActions?: globalThis.ReadonlyArray<AdministrativeAction>;
};

export const CopySnapshotAndUpdateVolumeResponse = Schema.Struct({
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(VolumeLifecycle),
  AdministrativeActions: Schema.optionalKey(
    Schema.Array(AdministrativeAction)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateAndAttachS3AccessPointRequest = {
  readonly ClientRequestToken?: string;
  readonly Name: string;
  readonly Type: S3AccessPointAttachmentType;
  readonly OpenZFSConfiguration?: CreateAndAttachS3AccessPointOpenZFSConfiguration;
  readonly OntapConfiguration?: CreateAndAttachS3AccessPointOntapConfiguration;
  readonly S3AccessPoint?: CreateAndAttachS3AccessPointS3Configuration;
};

export const CreateAndAttachS3AccessPointRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$",
      }),
    ),
  Type: S3AccessPointAttachmentType,
  OpenZFSConfiguration: Schema.optionalKey(
    CreateAndAttachS3AccessPointOpenZFSConfiguration,
  ),
  OntapConfiguration: Schema.optionalKey(
    CreateAndAttachS3AccessPointOntapConfiguration,
  ),
  S3AccessPoint: Schema.optionalKey(
    CreateAndAttachS3AccessPointS3Configuration,
  ),
});

export type CreateAndAttachS3AccessPointResponse = {
  readonly S3AccessPointAttachment?: S3AccessPointAttachment;
};

export const CreateAndAttachS3AccessPointResponse = Schema.Struct({
  S3AccessPointAttachment: Schema.optionalKey(S3AccessPointAttachment),
});

export type InvalidAccessPoint = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const InvalidAccessPoint = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type InvalidRequest = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const InvalidRequest = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type TooManyAccessPoints = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const TooManyAccessPoints = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type VolumeNotFound = { readonly Message?: string };

export const VolumeNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type AccessPointAlreadyOwnedByYou = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const AccessPointAlreadyOwnedByYou = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CreateBackupRequest = {
  readonly FileSystemId?: string;
  readonly ClientRequestToken?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly VolumeId?: string;
};

export const CreateBackupRequest = Schema.Struct({
  FileSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
        }),
      ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
});

export type CreateBackupResponse = { readonly Backup?: Backup };

export const CreateBackupResponse = Schema.Struct({
  Backup: Schema.optionalKey(Backup),
});

export type BackupInProgress = { readonly Message?: string };

export const BackupInProgress = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CreateDataRepositoryAssociationRequest = {
  readonly FileSystemId: string;
  readonly FileSystemPath?: string;
  readonly DataRepositoryPath: string;
  readonly BatchImportMetaDataOnCreate?: boolean;
  readonly ImportedFileChunkSize?: number;
  readonly S3?: S3DataRepositoryConfiguration;
  readonly ClientRequestToken?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDataRepositoryAssociationRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  FileSystemPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
        }),
      ),
  ),
  DataRepositoryPath: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(4357).annotate({
        expected: "a string with at most 4357 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
      }),
    ),
  BatchImportMetaDataOnCreate: Schema.optionalKey(Schema.Boolean),
  ImportedFileChunkSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(512000).annotate({
          expected: "a value less than or equal to 512000",
        }),
      ),
  ),
  S3: Schema.optionalKey(S3DataRepositoryConfiguration),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateDataRepositoryAssociationResponse = {
  readonly Association?: DataRepositoryAssociation;
};

export const CreateDataRepositoryAssociationResponse = Schema.Struct({
  Association: Schema.optionalKey(DataRepositoryAssociation),
});

export type CreateDataRepositoryTaskRequest = {
  readonly Type: DataRepositoryTaskType;
  readonly Paths?: globalThis.ReadonlyArray<string>;
  readonly FileSystemId: string;
  readonly Report: CompletionReport;
  readonly ClientRequestToken?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CapacityToRelease?: number;
  readonly ReleaseConfiguration?: ReleaseConfiguration;
};

export const CreateDataRepositoryTaskRequest = Schema.Struct({
  Type: DataRepositoryTaskType,
  Paths: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(4096).annotate({
            expected: "a string with at most 4096 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{0,4096}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{0,4096}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  Report: CompletionReport,
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  CapacityToRelease: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  ReleaseConfiguration: Schema.optionalKey(ReleaseConfiguration),
});

export type CreateDataRepositoryTaskResponse = {
  readonly DataRepositoryTask?: DataRepositoryTask;
};

export const CreateDataRepositoryTaskResponse = Schema.Struct({
  DataRepositoryTask: Schema.optionalKey(DataRepositoryTask),
});

export type DataRepositoryTaskExecuting = { readonly Message?: string };

export const DataRepositoryTaskExecuting = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CreateFileCacheRequest = {
  readonly ClientRequestToken?: string;
  readonly FileCacheType: FileCacheType;
  readonly FileCacheTypeVersion: string;
  readonly StorageCapacity: number;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CopyTagsToDataRepositoryAssociations?: boolean;
  readonly KmsKeyId?: string;
  readonly LustreConfiguration?: CreateFileCacheLustreConfiguration;
  readonly DataRepositoryAssociations?: globalThis.ReadonlyArray<FileCacheDataRepositoryAssociation>;
};

export const CreateFileCacheRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  FileCacheType: FileCacheType,
  FileCacheTypeVersion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9](.[0-9]*)*$",
      }),
    ),
  StorageCapacity: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  SubnetIds: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11).annotate({
          expected: "a string with at least 11 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(20).annotate({
            expected: "a string with at most 20 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(sg-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(sg-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  CopyTagsToDataRepositoryAssociations: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,2048}$",
        }),
      ),
  ),
  LustreConfiguration: Schema.optionalKey(CreateFileCacheLustreConfiguration),
  DataRepositoryAssociations: Schema.optionalKey(
    Schema.Array(FileCacheDataRepositoryAssociation)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
});

export type CreateFileCacheResponse = {
  readonly FileCache?: FileCacheCreating;
};

export const CreateFileCacheResponse = Schema.Struct({
  FileCache: Schema.optionalKey(FileCacheCreating),
});

export type InvalidNetworkSettings = {
  readonly Message?: string;
  readonly InvalidSubnetId?: string;
  readonly InvalidSecurityGroupId?: string;
  readonly InvalidRouteTableId?: string;
};

export const InvalidNetworkSettings = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  InvalidSubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  ),
  InvalidSecurityGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(sg-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(sg-[0-9a-f]{8,})$",
        }),
      ),
  ),
  InvalidRouteTableId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(rtb-[0-9a-f]{8,})$",
        }),
      ),
  ),
});

export type InvalidPerUnitStorageThroughput = { readonly Message?: string };

export const InvalidPerUnitStorageThroughput = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type MissingFileCacheConfiguration = { readonly Message?: string };

export const MissingFileCacheConfiguration = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CreateFileSystemRequest = {
  readonly ClientRequestToken?: string;
  readonly FileSystemType: FileSystemType;
  readonly StorageCapacity?: number;
  readonly StorageType?: StorageType;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly KmsKeyId?: string;
  readonly WindowsConfiguration?: CreateFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: CreateFileSystemLustreConfiguration;
  readonly OntapConfiguration?: CreateFileSystemOntapConfiguration;
  readonly FileSystemTypeVersion?: string;
  readonly OpenZFSConfiguration?: CreateFileSystemOpenZFSConfiguration;
  readonly NetworkType?: NetworkType;
};

export const CreateFileSystemRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  FileSystemType: FileSystemType,
  StorageCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  StorageType: Schema.optionalKey(StorageType),
  SubnetIds: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11).annotate({
          expected: "a string with at least 11 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(20).annotate({
            expected: "a string with at most 20 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(sg-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(sg-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,2048}$",
        }),
      ),
  ),
  WindowsConfiguration: Schema.optionalKey(
    CreateFileSystemWindowsConfiguration,
  ),
  LustreConfiguration: Schema.optionalKey(CreateFileSystemLustreConfiguration),
  OntapConfiguration: Schema.optionalKey(CreateFileSystemOntapConfiguration),
  FileSystemTypeVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9](.[0-9]*)*$",
        }),
      ),
  ),
  OpenZFSConfiguration: Schema.optionalKey(
    CreateFileSystemOpenZFSConfiguration,
  ),
  NetworkType: Schema.optionalKey(NetworkType),
});

export type CreateFileSystemResponse = { readonly FileSystem?: FileSystem };

export const CreateFileSystemResponse = Schema.Struct({
  FileSystem: Schema.optionalKey(FileSystem),
});

export type ActiveDirectoryError = {
  readonly ActiveDirectoryId: string;
  readonly Type?: ActiveDirectoryErrorType;
  readonly Message?: string;
};

export const ActiveDirectoryError = Schema.Struct({
  ActiveDirectoryId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^d-[0-9a-f]{10}$", "u")).annotate(
        { expected: "a string matching the RegExp ^d-[0-9a-f]{10}$" },
      ),
    ),
  Type: Schema.optionalKey(ActiveDirectoryErrorType),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type InvalidExportPath = { readonly Message?: string };

export const InvalidExportPath = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type InvalidImportPath = { readonly Message?: string };

export const InvalidImportPath = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type MissingFileSystemConfiguration = { readonly Message?: string };

export const MissingFileSystemConfiguration = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CreateFileSystemFromBackupRequest = {
  readonly BackupId: string;
  readonly ClientRequestToken?: string;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly WindowsConfiguration?: CreateFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: CreateFileSystemLustreConfiguration;
  readonly StorageType?: StorageType;
  readonly KmsKeyId?: string;
  readonly FileSystemTypeVersion?: string;
  readonly OpenZFSConfiguration?: CreateFileSystemOpenZFSConfiguration;
  readonly StorageCapacity?: number;
  readonly NetworkType?: NetworkType;
};

export const CreateFileSystemFromBackupRequest = Schema.Struct({
  BackupId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  SubnetIds: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(subnet-[0-9a-f]{8,})$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11).annotate({
          expected: "a string with at least 11 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(20).annotate({
            expected: "a string with at most 20 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(sg-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(sg-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  WindowsConfiguration: Schema.optionalKey(
    CreateFileSystemWindowsConfiguration,
  ),
  LustreConfiguration: Schema.optionalKey(CreateFileSystemLustreConfiguration),
  StorageType: Schema.optionalKey(StorageType),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,2048}$",
        }),
      ),
  ),
  FileSystemTypeVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9](.[0-9]*)*$",
        }),
      ),
  ),
  OpenZFSConfiguration: Schema.optionalKey(
    CreateFileSystemOpenZFSConfiguration,
  ),
  StorageCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NetworkType: Schema.optionalKey(NetworkType),
});

export type CreateFileSystemFromBackupResponse = {
  readonly FileSystem?: FileSystem;
};

export const CreateFileSystemFromBackupResponse = Schema.Struct({
  FileSystem: Schema.optionalKey(FileSystem),
});

export type CreateSnapshotRequest = {
  readonly ClientRequestToken?: string;
  readonly Name: string;
  readonly VolumeId: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateSnapshotRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(203).annotate({
        expected: "a string with at most 203 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_:.-]{1,203}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_:.-]{1,203}$",
      }),
    ),
  VolumeId: Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateSnapshotResponse = { readonly Snapshot?: Snapshot };

export const CreateSnapshotResponse = Schema.Struct({
  Snapshot: Schema.optionalKey(Snapshot),
});

export type CreateStorageVirtualMachineRequest = {
  readonly ActiveDirectoryConfiguration?: CreateSvmActiveDirectoryConfiguration;
  readonly ClientRequestToken?: string;
  readonly FileSystemId: string;
  readonly Name: string;
  readonly SvmAdminPassword?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly RootVolumeSecurityStyle?: StorageVirtualMachineRootVolumeSecurityStyle;
};

export const CreateStorageVirtualMachineRequest = Schema.Struct({
  ActiveDirectoryConfiguration: Schema.optionalKey(
    CreateSvmActiveDirectoryConfiguration,
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,47}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,47}$",
      }),
    ),
  SvmAdminPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(8).annotate({
          expected: "a string with at least 8 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RootVolumeSecurityStyle: Schema.optionalKey(
    StorageVirtualMachineRootVolumeSecurityStyle,
  ),
});

export type CreateStorageVirtualMachineResponse = {
  readonly StorageVirtualMachine?: StorageVirtualMachine;
};

export const CreateStorageVirtualMachineResponse = Schema.Struct({
  StorageVirtualMachine: Schema.optionalKey(StorageVirtualMachine),
});

export type CreateVolumeRequest = {
  readonly ClientRequestToken?: string;
  readonly VolumeType: VolumeType;
  readonly Name: string;
  readonly OntapConfiguration?: CreateOntapVolumeConfiguration;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly OpenZFSConfiguration?: CreateOpenZFSVolumeConfiguration;
};

export const CreateVolumeRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  VolumeType: VolumeType,
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(203).annotate({
        expected: "a string with at most 203 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
      }),
    ),
  OntapConfiguration: Schema.optionalKey(CreateOntapVolumeConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  OpenZFSConfiguration: Schema.optionalKey(CreateOpenZFSVolumeConfiguration),
});

export type CreateVolumeResponse = { readonly Volume?: Volume };

export const CreateVolumeResponse = Schema.Struct({
  Volume: Schema.optionalKey(Volume),
});

export type MissingVolumeConfiguration = { readonly Message?: string };

export const MissingVolumeConfiguration = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type StorageVirtualMachineNotFound = { readonly Message?: string };

export const StorageVirtualMachineNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CreateVolumeFromBackupRequest = {
  readonly BackupId: string;
  readonly ClientRequestToken?: string;
  readonly Name: string;
  readonly OntapConfiguration?: CreateOntapVolumeConfiguration;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateVolumeFromBackupRequest = Schema.Struct({
  BackupId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(203).annotate({
        expected: "a string with at most 203 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
      }),
    ),
  OntapConfiguration: Schema.optionalKey(CreateOntapVolumeConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateVolumeFromBackupResponse = { readonly Volume?: Volume };

export const CreateVolumeFromBackupResponse = Schema.Struct({
  Volume: Schema.optionalKey(Volume),
});

export type DeleteBackupRequest = {
  readonly BackupId: string;
  readonly ClientRequestToken?: string;
};

export const DeleteBackupRequest = Schema.Struct({
  BackupId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
});

export type DeleteBackupResponse = {
  readonly BackupId?: string;
  readonly Lifecycle?: BackupLifecycle;
};

export const DeleteBackupResponse = Schema.Struct({
  BackupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(BackupLifecycle),
});

export type BackupBeingCopied = {
  readonly Message?: string;
  readonly BackupId?: string;
};

export const BackupBeingCopied = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  BackupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
        }),
      ),
  ),
});

export type BackupRestoring = {
  readonly Message?: string;
  readonly FileSystemId?: string;
};

export const BackupRestoring = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
        }),
      ),
  ),
});

export type DeleteDataRepositoryAssociationRequest = {
  readonly AssociationId: string;
  readonly ClientRequestToken?: string;
  readonly DeleteDataInFileSystem?: boolean;
};

export const DeleteDataRepositoryAssociationRequest = Schema.Struct({
  AssociationId: Schema.String.check(
    Schema.isMinCodePoints(13).annotate({
      expected: "a string with at least 13 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(dra-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  DeleteDataInFileSystem: Schema.optionalKey(Schema.Boolean),
});

export type DeleteDataRepositoryAssociationResponse = {
  readonly AssociationId?: string;
  readonly Lifecycle?: DataRepositoryLifecycle;
  readonly DeleteDataInFileSystem?: boolean;
};

export const DeleteDataRepositoryAssociationResponse = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(13).annotate({
        expected: "a string with at least 13 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(dra-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(DataRepositoryLifecycle),
  DeleteDataInFileSystem: Schema.optionalKey(Schema.Boolean),
});

export type DataRepositoryAssociationNotFound = { readonly Message?: string };

export const DataRepositoryAssociationNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type DeleteFileCacheRequest = {
  readonly FileCacheId: string;
  readonly ClientRequestToken?: string;
};

export const DeleteFileCacheRequest = Schema.Struct({
  FileCacheId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fc-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
});

export type DeleteFileCacheResponse = {
  readonly FileCacheId?: string;
  readonly Lifecycle?: FileCacheLifecycle;
};

export const DeleteFileCacheResponse = Schema.Struct({
  FileCacheId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fc-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(FileCacheLifecycle),
});

export type FileCacheNotFound = { readonly Message?: string };

export const FileCacheNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type DeleteFileSystemRequest = {
  readonly FileSystemId: string;
  readonly ClientRequestToken?: string;
  readonly WindowsConfiguration?: DeleteFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: DeleteFileSystemLustreConfiguration;
  readonly OpenZFSConfiguration?: DeleteFileSystemOpenZFSConfiguration;
};

export const DeleteFileSystemRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  WindowsConfiguration: Schema.optionalKey(
    DeleteFileSystemWindowsConfiguration,
  ),
  LustreConfiguration: Schema.optionalKey(DeleteFileSystemLustreConfiguration),
  OpenZFSConfiguration: Schema.optionalKey(
    DeleteFileSystemOpenZFSConfiguration,
  ),
});

export type DeleteFileSystemResponse = {
  readonly FileSystemId?: string;
  readonly Lifecycle?: FileSystemLifecycle;
  readonly WindowsResponse?: DeleteFileSystemWindowsResponse;
  readonly LustreResponse?: DeleteFileSystemLustreResponse;
  readonly OpenZFSResponse?: DeleteFileSystemOpenZFSResponse;
};

export const DeleteFileSystemResponse = Schema.Struct({
  FileSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(FileSystemLifecycle),
  WindowsResponse: Schema.optionalKey(DeleteFileSystemWindowsResponse),
  LustreResponse: Schema.optionalKey(DeleteFileSystemLustreResponse),
  OpenZFSResponse: Schema.optionalKey(DeleteFileSystemOpenZFSResponse),
});

export type DeleteSnapshotRequest = {
  readonly ClientRequestToken?: string;
  readonly SnapshotId: string;
};

export const DeleteSnapshotRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  SnapshotId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(28).annotate({
        expected: "a string with at most 28 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^((fs)?volsnap-[0-9a-f]{8,})$",
      }),
    ),
});

export type DeleteSnapshotResponse = {
  readonly SnapshotId?: string;
  readonly Lifecycle?: SnapshotLifecycle;
};

export const DeleteSnapshotResponse = Schema.Struct({
  SnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(11).annotate({
        expected: "a string with at least 11 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(28).annotate({
          expected: "a string with at most 28 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^((fs)?volsnap-[0-9a-f]{8,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(SnapshotLifecycle),
});

export type SnapshotNotFound = { readonly Message?: string };

export const SnapshotNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type DeleteStorageVirtualMachineRequest = {
  readonly ClientRequestToken?: string;
  readonly StorageVirtualMachineId: string;
};

export const DeleteStorageVirtualMachineRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  StorageVirtualMachineId: Schema.String.check(
    Schema.isMinCodePoints(21).annotate({
      expected: "a string with at least 21 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(svm-[0-9a-f]{17,})$",
      }),
    ),
});

export type DeleteStorageVirtualMachineResponse = {
  readonly StorageVirtualMachineId?: string;
  readonly Lifecycle?: StorageVirtualMachineLifecycle;
};

export const DeleteStorageVirtualMachineResponse = Schema.Struct({
  StorageVirtualMachineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21).annotate({
        expected: "a string with at least 21 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21).annotate({
          expected: "a string with at most 21 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(svm-[0-9a-f]{17,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(StorageVirtualMachineLifecycle),
});

export type DeleteVolumeRequest = {
  readonly ClientRequestToken?: string;
  readonly VolumeId: string;
  readonly OntapConfiguration?: DeleteVolumeOntapConfiguration;
  readonly OpenZFSConfiguration?: DeleteVolumeOpenZFSConfiguration;
};

export const DeleteVolumeRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  VolumeId: Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
      }),
    ),
  OntapConfiguration: Schema.optionalKey(DeleteVolumeOntapConfiguration),
  OpenZFSConfiguration: Schema.optionalKey(DeleteVolumeOpenZFSConfiguration),
});

export type DeleteVolumeResponse = {
  readonly VolumeId?: string;
  readonly Lifecycle?: VolumeLifecycle;
  readonly OntapResponse?: DeleteVolumeOntapResponse;
};

export const DeleteVolumeResponse = Schema.Struct({
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(VolumeLifecycle),
  OntapResponse: Schema.optionalKey(DeleteVolumeOntapResponse),
});

export type DescribeBackupsRequest = {
  readonly BackupIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeBackupsRequest = Schema.Struct({
  BackupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(backup-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeBackupsResponse = {
  readonly Backups?: globalThis.ReadonlyArray<Backup>;
  readonly NextToken?: string;
};

export const DescribeBackupsResponse = Schema.Struct({
  Backups: Schema.optionalKey(
    Schema.Array(Backup)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeDataRepositoryAssociationsRequest = {
  readonly AssociationIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeDataRepositoryAssociationsRequest = Schema.Struct({
  AssociationIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(13).annotate({
          expected: "a string with at least 13 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(23).annotate({
            expected: "a string with at most 23 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(dra-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeDataRepositoryAssociationsResponse = {
  readonly Associations?: globalThis.ReadonlyArray<DataRepositoryAssociation>;
  readonly NextToken?: string;
};

export const DescribeDataRepositoryAssociationsResponse = Schema.Struct({
  Associations: Schema.optionalKey(
    Schema.Array(DataRepositoryAssociation)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type InvalidDataRepositoryType = { readonly Message?: string };

export const InvalidDataRepositoryType = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type DescribeDataRepositoryTasksRequest = {
  readonly TaskIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<DataRepositoryTaskFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeDataRepositoryTasksRequest = Schema.Struct({
  TaskIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(task-[0-9a-f]{17,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(task-[0-9a-f]{17,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(DataRepositoryTaskFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeDataRepositoryTasksResponse = {
  readonly DataRepositoryTasks?: globalThis.ReadonlyArray<DataRepositoryTask>;
  readonly NextToken?: string;
};

export const DescribeDataRepositoryTasksResponse = Schema.Struct({
  DataRepositoryTasks: Schema.optionalKey(
    Schema.Array(DataRepositoryTask)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeFileCachesRequest = {
  readonly FileCacheIds?: globalThis.ReadonlyArray<string>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeFileCachesRequest = Schema.Struct({
  FileCacheIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11).annotate({
          expected: "a string with at least 11 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(fc-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeFileCachesResponse = {
  readonly FileCaches?: globalThis.ReadonlyArray<FileCache>;
  readonly NextToken?: string;
};

export const DescribeFileCachesResponse = Schema.Struct({
  FileCaches: Schema.optionalKey(
    Schema.Array(FileCache)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeFileSystemAliasesRequest = {
  readonly ClientRequestToken?: string;
  readonly FileSystemId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeFileSystemAliasesRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeFileSystemAliasesResponse = {
  readonly Aliases?: globalThis.ReadonlyArray<Alias>;
  readonly NextToken?: string;
};

export const DescribeFileSystemAliasesResponse = Schema.Struct({
  Aliases: Schema.optionalKey(
    Schema.Array(Alias)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeFileSystemsRequest = {
  readonly FileSystemIds?: globalThis.ReadonlyArray<string>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeFileSystemsRequest = Schema.Struct({
  FileSystemIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11).annotate({
          expected: "a string with at least 11 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeFileSystemsResponse = {
  readonly FileSystems?: globalThis.ReadonlyArray<FileSystem>;
  readonly NextToken?: string;
};

export const DescribeFileSystemsResponse = Schema.Struct({
  FileSystems: Schema.optionalKey(
    Schema.Array(FileSystem)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeS3AccessPointAttachmentsRequest = {
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<S3AccessPointAttachmentsFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeS3AccessPointAttachmentsRequest = Schema.Struct({
  Names: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(S3AccessPointAttachmentsFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeS3AccessPointAttachmentsResponse = {
  readonly S3AccessPointAttachments?: globalThis.ReadonlyArray<S3AccessPointAttachment>;
  readonly NextToken?: string;
};

export const DescribeS3AccessPointAttachmentsResponse = Schema.Struct({
  S3AccessPointAttachments: Schema.optionalKey(
    Schema.Array(S3AccessPointAttachment)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type S3AccessPointAttachmentNotFound = { readonly Message?: string };

export const S3AccessPointAttachmentNotFound = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type DescribeSharedVpcConfigurationRequest = {
  readonly [x: string]: never;
};

export const DescribeSharedVpcConfigurationRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeSharedVpcConfigurationResponse = {
  readonly EnableFsxRouteTableUpdatesFromParticipantAccounts?: string;
};

export const DescribeSharedVpcConfigurationResponse = Schema.Struct({
  EnableFsxRouteTableUpdatesFromParticipantAccounts: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee])$",
        }),
      ),
  ),
});

export type DescribeSnapshotsRequest = {
  readonly SnapshotIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<SnapshotFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly IncludeShared?: boolean;
};

export const DescribeSnapshotsRequest = Schema.Struct({
  SnapshotIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11).annotate({
          expected: "a string with at least 11 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(28).annotate({
            expected: "a string with at most 28 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^((fs)?volsnap-[0-9a-f]{8,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(SnapshotFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
  IncludeShared: Schema.optionalKey(Schema.Boolean),
});

export type DescribeSnapshotsResponse = {
  readonly Snapshots?: globalThis.ReadonlyArray<Snapshot>;
  readonly NextToken?: string;
};

export const DescribeSnapshotsResponse = Schema.Struct({
  Snapshots: Schema.optionalKey(
    Schema.Array(Snapshot)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeStorageVirtualMachinesRequest = {
  readonly StorageVirtualMachineIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<StorageVirtualMachineFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeStorageVirtualMachinesRequest = Schema.Struct({
  StorageVirtualMachineIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(21).annotate({
          expected: "a string with at least 21 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(svm-[0-9a-f]{17,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(StorageVirtualMachineFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeStorageVirtualMachinesResponse = {
  readonly StorageVirtualMachines?: globalThis.ReadonlyArray<StorageVirtualMachine>;
  readonly NextToken?: string;
};

export const DescribeStorageVirtualMachinesResponse = Schema.Struct({
  StorageVirtualMachines: Schema.optionalKey(
    Schema.Array(StorageVirtualMachine)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeVolumesRequest = {
  readonly VolumeIds?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<VolumeFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeVolumesRequest = Schema.Struct({
  VolumeIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(23).annotate({
          expected: "a string with at least 23 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(23).annotate({
            expected: "a string with at most 23 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(VolumeFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DescribeVolumesResponse = {
  readonly Volumes?: globalThis.ReadonlyArray<Volume>;
  readonly NextToken?: string;
};

export const DescribeVolumesResponse = Schema.Struct({
  Volumes: Schema.optionalKey(
    Schema.Array(Volume)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type DetachAndDeleteS3AccessPointRequest = {
  readonly ClientRequestToken?: string;
  readonly Name: string;
};

export const DetachAndDeleteS3AccessPointRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$",
      }),
    ),
});

export type DetachAndDeleteS3AccessPointResponse = {
  readonly Lifecycle?: S3AccessPointAttachmentLifecycle;
  readonly Name?: string;
};

export const DetachAndDeleteS3AccessPointResponse = Schema.Struct({
  Lifecycle: Schema.optionalKey(S3AccessPointAttachmentLifecycle),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$",
        }),
      ),
  ),
});

export type DisassociateFileSystemAliasesRequest = {
  readonly ClientRequestToken?: string;
  readonly FileSystemId: string;
  readonly Aliases: globalThis.ReadonlyArray<string>;
};

export const DisassociateFileSystemAliasesRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  Aliases: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type DisassociateFileSystemAliasesResponse = {
  readonly Aliases?: globalThis.ReadonlyArray<Alias>;
};

export const DisassociateFileSystemAliasesResponse = Schema.Struct({
  Aliases: Schema.optionalKey(
    Schema.Array(Alias)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type ListTagsForResourceRequest = {
  readonly ResourceARN: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextToken?: string;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
        }),
      ),
  ),
});

export type NotServiceResourceError = {
  readonly ResourceARN: string;
  readonly Message?: string;
};

export const NotServiceResourceError = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      }),
    ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type ResourceDoesNotSupportTagging = {
  readonly ResourceARN: string;
  readonly Message?: string;
};

export const ResourceDoesNotSupportTagging = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      }),
    ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type ResourceNotFound = {
  readonly ResourceARN: string;
  readonly Message?: string;
};

export const ResourceNotFound = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      }),
    ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type ReleaseFileSystemNfsV3LocksRequest = {
  readonly FileSystemId: string;
  readonly ClientRequestToken?: string;
};

export const ReleaseFileSystemNfsV3LocksRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
});

export type ReleaseFileSystemNfsV3LocksResponse = {
  readonly FileSystem?: FileSystem;
};

export const ReleaseFileSystemNfsV3LocksResponse = Schema.Struct({
  FileSystem: Schema.optionalKey(FileSystem),
});

export type RestoreVolumeFromSnapshotRequest = {
  readonly ClientRequestToken?: string;
  readonly VolumeId: string;
  readonly SnapshotId: string;
  readonly Options?: globalThis.ReadonlyArray<RestoreOpenZFSVolumeOption>;
};

export const RestoreVolumeFromSnapshotRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  VolumeId: Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
      }),
    ),
  SnapshotId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(28).annotate({
        expected: "a string with at most 28 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^((fs)?volsnap-[0-9a-f]{8,})$",
      }),
    ),
  Options: Schema.optionalKey(
    Schema.Array(RestoreOpenZFSVolumeOption)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
});

export type RestoreVolumeFromSnapshotResponse = {
  readonly VolumeId?: string;
  readonly Lifecycle?: VolumeLifecycle;
  readonly AdministrativeActions?: globalThis.ReadonlyArray<AdministrativeAction>;
};

export const RestoreVolumeFromSnapshotResponse = Schema.Struct({
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(23).annotate({
        expected: "a string with at least 23 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(23).annotate({
          expected: "a string with at most 23 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
        }),
      ),
  ),
  Lifecycle: Schema.optionalKey(VolumeLifecycle),
  AdministrativeActions: Schema.optionalKey(
    Schema.Array(AdministrativeAction)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type StartMisconfiguredStateRecoveryRequest = {
  readonly ClientRequestToken?: string;
  readonly FileSystemId: string;
};

export const StartMisconfiguredStateRecoveryRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
});

export type StartMisconfiguredStateRecoveryResponse = {
  readonly FileSystem?: FileSystem;
};

export const StartMisconfiguredStateRecoveryResponse = Schema.Struct({
  FileSystem: Schema.optionalKey(FileSystem),
});

export type TagResourceRequest = {
  readonly ResourceARN: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      }),
    ),
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type UntagResourceRequest = {
  readonly ResourceARN: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      }),
    ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type UpdateDataRepositoryAssociationRequest = {
  readonly AssociationId: string;
  readonly ClientRequestToken?: string;
  readonly ImportedFileChunkSize?: number;
  readonly S3?: S3DataRepositoryConfiguration;
};

export const UpdateDataRepositoryAssociationRequest = Schema.Struct({
  AssociationId: Schema.String.check(
    Schema.isMinCodePoints(13).annotate({
      expected: "a string with at least 13 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(dra-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  ImportedFileChunkSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(512000).annotate({
          expected: "a value less than or equal to 512000",
        }),
      ),
  ),
  S3: Schema.optionalKey(S3DataRepositoryConfiguration),
});

export type UpdateDataRepositoryAssociationResponse = {
  readonly Association?: DataRepositoryAssociation;
};

export const UpdateDataRepositoryAssociationResponse = Schema.Struct({
  Association: Schema.optionalKey(DataRepositoryAssociation),
});

export type UpdateFileCacheRequest = {
  readonly FileCacheId: string;
  readonly ClientRequestToken?: string;
  readonly LustreConfiguration?: UpdateFileCacheLustreConfiguration;
};

export const UpdateFileCacheRequest = Schema.Struct({
  FileCacheId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fc-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  LustreConfiguration: Schema.optionalKey(UpdateFileCacheLustreConfiguration),
});

export type UpdateFileCacheResponse = { readonly FileCache?: FileCache };

export const UpdateFileCacheResponse = Schema.Struct({
  FileCache: Schema.optionalKey(FileCache),
});

export type UpdateFileSystemRequest = {
  readonly FileSystemId: string;
  readonly ClientRequestToken?: string;
  readonly StorageCapacity?: number;
  readonly WindowsConfiguration?: UpdateFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: UpdateFileSystemLustreConfiguration;
  readonly OntapConfiguration?: UpdateFileSystemOntapConfiguration;
  readonly OpenZFSConfiguration?: UpdateFileSystemOpenZFSConfiguration;
  readonly StorageType?: StorageType;
  readonly FileSystemTypeVersion?: string;
  readonly NetworkType?: NetworkType;
};

export const UpdateFileSystemRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fs-[0-9a-f]{8,})$",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  StorageCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  ),
  WindowsConfiguration: Schema.optionalKey(
    UpdateFileSystemWindowsConfiguration,
  ),
  LustreConfiguration: Schema.optionalKey(UpdateFileSystemLustreConfiguration),
  OntapConfiguration: Schema.optionalKey(UpdateFileSystemOntapConfiguration),
  OpenZFSConfiguration: Schema.optionalKey(
    UpdateFileSystemOpenZFSConfiguration,
  ),
  StorageType: Schema.optionalKey(StorageType),
  FileSystemTypeVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9](.[0-9]*)*$",
        }),
      ),
  ),
  NetworkType: Schema.optionalKey(NetworkType),
});

export type UpdateFileSystemResponse = { readonly FileSystem?: FileSystem };

export const UpdateFileSystemResponse = Schema.Struct({
  FileSystem: Schema.optionalKey(FileSystem),
});

export type UpdateSharedVpcConfigurationRequest = {
  readonly EnableFsxRouteTableUpdatesFromParticipantAccounts?: string;
  readonly ClientRequestToken?: string;
};

export const UpdateSharedVpcConfigurationRequest = Schema.Struct({
  EnableFsxRouteTableUpdatesFromParticipantAccounts: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee])$",
        }),
      ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
});

export type UpdateSharedVpcConfigurationResponse = {
  readonly EnableFsxRouteTableUpdatesFromParticipantAccounts?: string;
};

export const UpdateSharedVpcConfigurationResponse = Schema.Struct({
  EnableFsxRouteTableUpdatesFromParticipantAccounts: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee])$",
        }),
      ),
  ),
});

export type UpdateSnapshotRequest = {
  readonly ClientRequestToken?: string;
  readonly Name: string;
  readonly SnapshotId: string;
};

export const UpdateSnapshotRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(203).annotate({
        expected: "a string with at most 203 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_:.-]{1,203}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_:.-]{1,203}$",
      }),
    ),
  SnapshotId: Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(28).annotate({
        expected: "a string with at most 28 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^((fs)?volsnap-[0-9a-f]{8,})$",
      }),
    ),
});

export type UpdateSnapshotResponse = { readonly Snapshot?: Snapshot };

export const UpdateSnapshotResponse = Schema.Struct({
  Snapshot: Schema.optionalKey(Snapshot),
});

export type UpdateStorageVirtualMachineRequest = {
  readonly ActiveDirectoryConfiguration?: UpdateSvmActiveDirectoryConfiguration;
  readonly ClientRequestToken?: string;
  readonly StorageVirtualMachineId: string;
  readonly SvmAdminPassword?: string;
};

export const UpdateStorageVirtualMachineRequest = Schema.Struct({
  ActiveDirectoryConfiguration: Schema.optionalKey(
    UpdateSvmActiveDirectoryConfiguration,
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  StorageVirtualMachineId: Schema.String.check(
    Schema.isMinCodePoints(21).annotate({
      expected: "a string with at least 21 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(21).annotate({
        expected: "a string with at most 21 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(svm-[0-9a-f]{17,})$",
      }),
    ),
  SvmAdminPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(8).annotate({
          expected: "a string with at least 8 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$",
        }),
      ),
  ),
});

export type UpdateStorageVirtualMachineResponse = {
  readonly StorageVirtualMachine?: StorageVirtualMachine;
};

export const UpdateStorageVirtualMachineResponse = Schema.Struct({
  StorageVirtualMachine: Schema.optionalKey(StorageVirtualMachine),
});

export type UpdateVolumeRequest = {
  readonly ClientRequestToken?: string;
  readonly VolumeId: string;
  readonly OntapConfiguration?: UpdateOntapVolumeConfiguration;
  readonly Name?: string;
  readonly OpenZFSConfiguration?: UpdateOpenZFSVolumeConfiguration;
};

export const UpdateVolumeRequest = Schema.Struct({
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-za-z0-9_.-]{0,63}$",
        }),
      ),
  ),
  VolumeId: Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(fsvol-[0-9a-f]{17,})$",
      }),
    ),
  OntapConfiguration: Schema.optionalKey(UpdateOntapVolumeConfiguration),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(203).annotate({
          expected: "a string with at most 203 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
        }),
      ),
  ),
  OpenZFSConfiguration: Schema.optionalKey(UpdateOpenZFSVolumeConfiguration),
});

export type UpdateVolumeResponse = { readonly Volume?: Volume };

export const UpdateVolumeResponse = Schema.Struct({
  Volume: Schema.optionalKey(Volume),
});
