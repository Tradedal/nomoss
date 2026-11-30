// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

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
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type ErrorCode =
  | "ActivationKeyExpired"
  | "ActivationKeyInvalid"
  | "ActivationKeyNotFound"
  | "GatewayInternalError"
  | "GatewayNotConnected"
  | "GatewayNotFound"
  | "GatewayProxyNetworkConnectionBusy"
  | "AuthenticationFailure"
  | "BandwidthThrottleScheduleNotFound"
  | "Blocked"
  | "CannotExportSnapshot"
  | "ChapCredentialNotFound"
  | "DiskAlreadyAllocated"
  | "DiskDoesNotExist"
  | "DiskSizeGreaterThanVolumeMaxSize"
  | "DiskSizeLessThanVolumeSize"
  | "DiskSizeNotGigAligned"
  | "DuplicateCertificateInfo"
  | "DuplicateSchedule"
  | "EndpointNotFound"
  | "IAMNotSupported"
  | "InitiatorInvalid"
  | "InitiatorNotFound"
  | "InternalError"
  | "InvalidGateway"
  | "InvalidEndpoint"
  | "InvalidParameters"
  | "InvalidSchedule"
  | "LocalStorageLimitExceeded"
  | "LunAlreadyAllocated "
  | "LunInvalid"
  | "JoinDomainInProgress"
  | "MaximumContentLengthExceeded"
  | "MaximumTapeCartridgeCountExceeded"
  | "MaximumVolumeCountExceeded"
  | "NetworkConfigurationChanged"
  | "NoDisksAvailable"
  | "NotImplemented"
  | "NotSupported"
  | "OperationAborted"
  | "OutdatedGateway"
  | "ParametersNotImplemented"
  | "RegionInvalid"
  | "RequestTimeout"
  | "ServiceUnavailable"
  | "SnapshotDeleted"
  | "SnapshotIdInvalid"
  | "SnapshotInProgress"
  | "SnapshotNotFound"
  | "SnapshotScheduleNotFound"
  | "StagingAreaFull"
  | "StorageFailure"
  | "TapeCartridgeNotFound"
  | "TargetAlreadyExists"
  | "TargetInvalid"
  | "TargetNotFound"
  | "UnauthorizedOperation"
  | "VolumeAlreadyExists"
  | "VolumeIdInvalid"
  | "VolumeInUse"
  | "VolumeNotFound"
  | "VolumeNotReady";

export const ErrorCode = Schema.Literals([
  "ActivationKeyExpired",
  "ActivationKeyInvalid",
  "ActivationKeyNotFound",
  "GatewayInternalError",
  "GatewayNotConnected",
  "GatewayNotFound",
  "GatewayProxyNetworkConnectionBusy",
  "AuthenticationFailure",
  "BandwidthThrottleScheduleNotFound",
  "Blocked",
  "CannotExportSnapshot",
  "ChapCredentialNotFound",
  "DiskAlreadyAllocated",
  "DiskDoesNotExist",
  "DiskSizeGreaterThanVolumeMaxSize",
  "DiskSizeLessThanVolumeSize",
  "DiskSizeNotGigAligned",
  "DuplicateCertificateInfo",
  "DuplicateSchedule",
  "EndpointNotFound",
  "IAMNotSupported",
  "InitiatorInvalid",
  "InitiatorNotFound",
  "InternalError",
  "InvalidGateway",
  "InvalidEndpoint",
  "InvalidParameters",
  "InvalidSchedule",
  "LocalStorageLimitExceeded",
  "LunAlreadyAllocated ",
  "LunInvalid",
  "JoinDomainInProgress",
  "MaximumContentLengthExceeded",
  "MaximumTapeCartridgeCountExceeded",
  "MaximumVolumeCountExceeded",
  "NetworkConfigurationChanged",
  "NoDisksAvailable",
  "NotImplemented",
  "NotSupported",
  "OperationAborted",
  "OutdatedGateway",
  "ParametersNotImplemented",
  "RegionInvalid",
  "RequestTimeout",
  "ServiceUnavailable",
  "SnapshotDeleted",
  "SnapshotIdInvalid",
  "SnapshotInProgress",
  "SnapshotNotFound",
  "SnapshotScheduleNotFound",
  "StagingAreaFull",
  "StorageFailure",
  "TapeCartridgeNotFound",
  "TargetAlreadyExists",
  "TargetInvalid",
  "TargetNotFound",
  "UnauthorizedOperation",
  "VolumeAlreadyExists",
  "VolumeIdInvalid",
  "VolumeInUse",
  "VolumeNotFound",
  "VolumeNotReady",
]).annotate({ identifier: "ErrorCode" });

export type ErrorDetails = { readonly [x: string]: string };

export const ErrorDetails = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "errorDetails",
  }),
);

export type StorageGatewayError = {
  readonly errorCode?: ErrorCode;
  readonly errorDetails?: ErrorDetails;
};

export const StorageGatewayError = Schema.Struct({
  errorCode: Schema.optionalKey(ErrorCode),
  errorDetails: Schema.optionalKey(ErrorDetails),
}).annotate({ identifier: "StorageGatewayError" });

export type CacheAttributes = { readonly CacheStaleTimeoutInSeconds?: number };

export const CacheAttributes = Schema.Struct({
  CacheStaleTimeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "CacheAttributes" });

export type EndpointNetworkConfiguration = {
  readonly IpAddresses?: globalThis.ReadonlyArray<string>;
};

export const EndpointNetworkConfiguration = Schema.Struct({
  IpAddresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(7).annotate({
          expected: "a string with at least 7 code points",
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
              "^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\\.(?!$)|$)){4}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\\.(?!$)|$)){4}$",
          }),
        ),
    )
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
}).annotate({ identifier: "EndpointNetworkConfiguration" });

export type NFSFileShareDefaults = {
  readonly FileMode?: string;
  readonly DirectoryMode?: string;
  readonly GroupId?: number;
  readonly OwnerId?: number;
};

export const NFSFileShareDefaults = Schema.Struct({
  FileMode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4).annotate({
          expected: "a string with at most 4 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-7]{4}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-7]{4}$",
        }),
      ),
  ),
  DirectoryMode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4).annotate({
          expected: "a string with at most 4 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-7]{4}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-7]{4}$",
        }),
      ),
  ),
  GroupId: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(4294967294).annotate({
          expected: "a value less than or equal to 4294967294",
        }),
      ),
  ),
  OwnerId: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(4294967294).annotate({
          expected: "a value less than or equal to 4294967294",
        }),
      ),
  ),
}).annotate({ identifier: "NFSFileShareDefaults" });

export type EncryptionType = "SseS3" | "SseKms" | "DsseKms";

export const EncryptionType = Schema.Literals([
  "SseS3",
  "SseKms",
  "DsseKms",
]).annotate({ identifier: "EncryptionType" });

export type ObjectACL =
  | "private"
  | "public-read"
  | "public-read-write"
  | "authenticated-read"
  | "bucket-owner-read"
  | "bucket-owner-full-control"
  | "aws-exec-read";

export const ObjectACL = Schema.Literals([
  "private",
  "public-read",
  "public-read-write",
  "authenticated-read",
  "bucket-owner-read",
  "bucket-owner-full-control",
  "aws-exec-read",
]).annotate({ identifier: "ObjectACL" });

export type CaseSensitivity = "ClientSpecified" | "CaseSensitive";

export const CaseSensitivity = Schema.Literals([
  "ClientSpecified",
  "CaseSensitive",
]).annotate({ identifier: "CaseSensitivity" });

export type TapeStorageClass = "DEEP_ARCHIVE" | "GLACIER";

export const TapeStorageClass = Schema.Literals([
  "DEEP_ARCHIVE",
  "GLACIER",
]).annotate({ identifier: "TapeStorageClass" });

export type RetentionLockType = "COMPLIANCE" | "GOVERNANCE" | "NONE";

export const RetentionLockType = Schema.Literals([
  "COMPLIANCE",
  "GOVERNANCE",
  "NONE",
]).annotate({ identifier: "RetentionLockType" });

export type AvailabilityMonitorTestStatus = "COMPLETE" | "FAILED" | "PENDING";

export const AvailabilityMonitorTestStatus = Schema.Literals([
  "COMPLETE",
  "FAILED",
  "PENDING",
]).annotate({ identifier: "AvailabilityMonitorTestStatus" });

export type BandwidthRateLimitInterval = {
  readonly StartHourOfDay: number;
  readonly StartMinuteOfHour: number;
  readonly EndHourOfDay: number;
  readonly EndMinuteOfHour: number;
  readonly DaysOfWeek: globalThis.ReadonlyArray<number>;
  readonly AverageUploadRateLimitInBitsPerSec?: number;
  readonly AverageDownloadRateLimitInBitsPerSec?: number;
};

export const BandwidthRateLimitInterval = Schema.Struct({
  StartHourOfDay: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
  StartMinuteOfHour: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
  EndHourOfDay: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
  EndMinuteOfHour: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
  DaysOfWeek: Schema.Array(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(7).annotate({
        expected: "a value with a length of at most 7",
      }),
    ),
  AverageUploadRateLimitInBitsPerSec: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(51200).annotate({
          expected: "a value greater than or equal to 51200",
        }),
      ),
  ),
  AverageDownloadRateLimitInBitsPerSec: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(102400).annotate({
          expected: "a value greater than or equal to 102400",
        }),
      ),
  ),
}).annotate({ identifier: "BandwidthRateLimitInterval" });

export type CacheReportStatus =
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELED"
  | "FAILED"
  | "ERROR";

export const CacheReportStatus = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELED",
  "FAILED",
  "ERROR",
]).annotate({ identifier: "CacheReportStatus" });

export type CacheReportFilterName = "UploadState" | "UploadFailureReason";

export const CacheReportFilterName = Schema.Literals([
  "UploadState",
  "UploadFailureReason",
]).annotate({ identifier: "CacheReportFilterName" });

export type CacheReportFilter = {
  readonly Name: CacheReportFilterName;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const CacheReportFilter = Schema.Struct({
  Name: CacheReportFilterName,
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
}).annotate({ identifier: "CacheReportFilter" });

export type CacheReportInfo = {
  readonly CacheReportARN?: string;
  readonly CacheReportStatus?: CacheReportStatus;
  readonly ReportCompletionPercent?: number;
  readonly EndTime?: number;
  readonly Role?: string;
  readonly FileShareARN?: string;
  readonly LocationARN?: string;
  readonly StartTime?: number;
  readonly InclusionFilters?: globalThis.ReadonlyArray<CacheReportFilter>;
  readonly ExclusionFilters?: globalThis.ReadonlyArray<CacheReportFilter>;
  readonly ReportName?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CacheReportInfo = Schema.Struct({
  CacheReportARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  CacheReportStatus: Schema.optionalKey(CacheReportStatus),
  ReportCompletionPercent: Schema.optionalKey(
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
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Role: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
        }),
      ),
  ),
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  LocationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1400).annotate({
        expected: "a string with at most 1400 code points",
      }),
    ),
  ),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  InclusionFilters: Schema.optionalKey(Schema.Array(CacheReportFilter)),
  ExclusionFilters: Schema.optionalKey(Schema.Array(CacheReportFilter)),
  ReportName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "CacheReportInfo" });

export type VolumeiSCSIAttributes = {
  readonly TargetARN?: string;
  readonly NetworkInterfaceId?: string;
  readonly NetworkInterfacePort?: number;
  readonly LunNumber?: number;
  readonly ChapEnabled?: boolean;
};

export const VolumeiSCSIAttributes = Schema.Struct({
  TargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(800).annotate({
        expected: "a string with at most 800 code points",
      }),
    ),
  ),
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  NetworkInterfacePort: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LunNumber: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ChapEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "VolumeiSCSIAttributes" });

export type CachediSCSIVolume = {
  readonly VolumeARN?: string;
  readonly VolumeId?: string;
  readonly VolumeType?: string;
  readonly VolumeStatus?: string;
  readonly VolumeAttachmentStatus?: string;
  readonly VolumeSizeInBytes?: number;
  readonly VolumeProgress?: number;
  readonly SourceSnapshotId?: string;
  readonly VolumeiSCSIAttributes?: VolumeiSCSIAttributes;
  readonly CreatedDate?: number;
  readonly VolumeUsedInBytes?: number;
  readonly KMSKey?: string;
  readonly TargetName?: string;
};

export const CachediSCSIVolume = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  VolumeType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  VolumeStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  VolumeAttachmentStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  VolumeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  VolumeProgress: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  SourceSnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$",
      }),
    ),
  ),
  VolumeiSCSIAttributes: Schema.optionalKey(VolumeiSCSIAttributes),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  VolumeUsedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  TargetName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-\\.;a-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-\\.;a-z0-9]+$",
        }),
      ),
  ),
}).annotate({ identifier: "CachediSCSIVolume" });

export type ChapInfo = {
  readonly TargetARN?: string;
  readonly SecretToAuthenticateInitiator?: string;
  readonly InitiatorName?: string;
  readonly SecretToAuthenticateTarget?: string;
};

export const ChapInfo = Schema.Struct({
  TargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(800).annotate({
        expected: "a string with at most 800 code points",
      }),
    ),
  ),
  SecretToAuthenticateInitiator: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
  ),
  InitiatorName: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z:.-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[0-9a-z:.-]+$" },
        ),
      ),
  ),
  SecretToAuthenticateTarget: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
  ),
}).annotate({ identifier: "ChapInfo" });

export type FileSystemAssociationStatusDetail = { readonly ErrorCode?: string };

export const FileSystemAssociationStatusDetail = Schema.Struct({
  ErrorCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FileSystemAssociationStatusDetail" });

export type FileSystemAssociationInfo = {
  readonly FileSystemAssociationARN?: string;
  readonly LocationARN?: string;
  readonly FileSystemAssociationStatus?: string;
  readonly AuditDestinationARN?: string;
  readonly GatewayARN?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CacheAttributes?: CacheAttributes;
  readonly EndpointNetworkConfiguration?: EndpointNetworkConfiguration;
  readonly FileSystemAssociationStatusDetails?: globalThis.ReadonlyArray<FileSystemAssociationStatusDetail>;
};

export const FileSystemAssociationInfo = Schema.Struct({
  FileSystemAssociationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  LocationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8).annotate({
        expected: "a string with at least 8 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  FileSystemAssociationStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  CacheAttributes: Schema.optionalKey(CacheAttributes),
  EndpointNetworkConfiguration: Schema.optionalKey(
    EndpointNetworkConfiguration,
  ),
  FileSystemAssociationStatusDetails: Schema.optionalKey(
    Schema.Array(FileSystemAssociationStatusDetail),
  ),
}).annotate({ identifier: "FileSystemAssociationInfo" });

export type NetworkInterface = {
  readonly Ipv4Address?: string;
  readonly MacAddress?: string;
  readonly Ipv6Address?: string;
};

export const NetworkInterface = Schema.Struct({
  Ipv4Address: Schema.optionalKey(Schema.String),
  MacAddress: Schema.optionalKey(Schema.String),
  Ipv6Address: Schema.optionalKey(Schema.String),
}).annotate({ format: "password", identifier: "NetworkInterface" });

export type HostEnvironment =
  | "VMWARE"
  | "HYPER-V"
  | "EC2"
  | "KVM"
  | "OTHER"
  | "SNOWBALL";

export const HostEnvironment = Schema.Literals([
  "VMWARE",
  "HYPER-V",
  "EC2",
  "KVM",
  "OTHER",
  "SNOWBALL",
]).annotate({ identifier: "HostEnvironment" });

export type GatewayCapacity = "Small" | "Medium" | "Large";

export const GatewayCapacity = Schema.Literals([
  "Small",
  "Medium",
  "Large",
]).annotate({ identifier: "GatewayCapacity" });

export type AutomaticUpdatePolicy = "ALL_VERSIONS" | "EMERGENCY_VERSIONS_ONLY";

export const AutomaticUpdatePolicy = Schema.Literals([
  "ALL_VERSIONS",
  "EMERGENCY_VERSIONS_ONLY",
]).annotate({ identifier: "AutomaticUpdatePolicy" });

export type SoftwareUpdatePreferences = {
  readonly AutomaticUpdatePolicy?: AutomaticUpdatePolicy;
};

export const SoftwareUpdatePreferences = Schema.Struct({
  AutomaticUpdatePolicy: Schema.optionalKey(AutomaticUpdatePolicy),
}).annotate({ identifier: "SoftwareUpdatePreferences" });

export type NFSFileShareInfo = {
  readonly NFSFileShareDefaults?: NFSFileShareDefaults;
  readonly FileShareARN?: string;
  readonly FileShareId?: string;
  readonly FileShareStatus?: string;
  readonly GatewayARN?: string;
  readonly EncryptionType?: EncryptionType;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly Path?: string;
  readonly Role?: string;
  readonly LocationARN?: string;
  readonly DefaultStorageClass?: string;
  readonly ObjectACL?: ObjectACL;
  readonly ClientList?: globalThis.ReadonlyArray<string>;
  readonly Squash?: string;
  readonly ReadOnly?: boolean;
  readonly GuessMIMETypeEnabled?: boolean;
  readonly RequesterPays?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly FileShareName?: string;
  readonly CacheAttributes?: CacheAttributes;
  readonly NotificationPolicy?: string;
  readonly VPCEndpointDNSName?: string;
  readonly BucketRegion?: string;
  readonly AuditDestinationARN?: string;
};

export const NFSFileShareInfo = Schema.Struct({
  NFSFileShareDefaults: Schema.optionalKey(NFSFileShareDefaults),
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  FileShareId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  FileShareStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  EncryptionType: Schema.optionalKey(EncryptionType),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  Path: Schema.optionalKey(Schema.String),
  Role: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
        }),
      ),
  ),
  LocationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1400).annotate({
        expected: "a string with at most 1400 code points",
      }),
    ),
  ),
  DefaultStorageClass: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  ObjectACL: Schema.optionalKey(ObjectACL),
  ClientList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(?:\\/(?:[0-9]|[1-2][0-9]|3[0-2]))?$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})(?:\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9]))?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(?:\\/(?:[0-9]|[1-2][0-9]|3[0-2]))?$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})(?:\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9]))?$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  Squash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(15).annotate({
        expected: "a string with at most 15 code points",
      }),
    ),
  ),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
  RequesterPays: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  FileShareName: Schema.optionalKey(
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
  CacheAttributes: Schema.optionalKey(CacheAttributes),
  NotificationPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp('^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$', "u"),
        ).annotate({
          expected:
            'a string matching the RegExp ^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$',
        }),
      ),
  ),
  VPCEndpointDNSName: Schema.optionalKey(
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
            "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
        }),
      ),
  ),
  BucketRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "NFSFileShareInfo" });

export type SMBFileShareInfo = {
  readonly FileShareARN?: string;
  readonly FileShareId?: string;
  readonly FileShareStatus?: string;
  readonly GatewayARN?: string;
  readonly EncryptionType?: EncryptionType;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly Path?: string;
  readonly Role?: string;
  readonly LocationARN?: string;
  readonly DefaultStorageClass?: string;
  readonly ObjectACL?: ObjectACL;
  readonly ReadOnly?: boolean;
  readonly GuessMIMETypeEnabled?: boolean;
  readonly RequesterPays?: boolean;
  readonly SMBACLEnabled?: boolean;
  readonly AccessBasedEnumeration?: boolean;
  readonly AdminUserList?: globalThis.ReadonlyArray<string>;
  readonly ValidUserList?: globalThis.ReadonlyArray<string>;
  readonly InvalidUserList?: globalThis.ReadonlyArray<string>;
  readonly AuditDestinationARN?: string;
  readonly Authentication?: string;
  readonly CaseSensitivity?: CaseSensitivity;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly FileShareName?: string;
  readonly CacheAttributes?: CacheAttributes;
  readonly NotificationPolicy?: string;
  readonly VPCEndpointDNSName?: string;
  readonly BucketRegion?: string;
  readonly OplocksEnabled?: boolean;
};

export const SMBFileShareInfo = Schema.Struct({
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  FileShareId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  FileShareStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  EncryptionType: Schema.optionalKey(EncryptionType),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  Path: Schema.optionalKey(Schema.String),
  Role: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
        }),
      ),
  ),
  LocationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1400).annotate({
        expected: "a string with at most 1400 code points",
      }),
    ),
  ),
  DefaultStorageClass: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  ObjectACL: Schema.optionalKey(ObjectACL),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
  RequesterPays: Schema.optionalKey(Schema.Boolean),
  SMBACLEnabled: Schema.optionalKey(Schema.Boolean),
  AccessBasedEnumeration: Schema.optionalKey(Schema.Boolean),
  AdminUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  ValidUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  InvalidUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Authentication: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(15).annotate({
        expected: "a string with at most 15 code points",
      }),
    ),
  ),
  CaseSensitivity: Schema.optionalKey(CaseSensitivity),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  FileShareName: Schema.optionalKey(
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
  CacheAttributes: Schema.optionalKey(CacheAttributes),
  NotificationPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp('^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$', "u"),
        ).annotate({
          expected:
            'a string matching the RegExp ^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$',
        }),
      ),
  ),
  VPCEndpointDNSName: Schema.optionalKey(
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
            "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
        }),
      ),
  ),
  BucketRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  OplocksEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SMBFileShareInfo" });

export type ActiveDirectoryStatus =
  | "ACCESS_DENIED"
  | "DETACHED"
  | "JOINED"
  | "JOINING"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "UNKNOWN_ERROR"
  | "INSUFFICIENT_PERMISSIONS";

export const ActiveDirectoryStatus = Schema.Literals([
  "ACCESS_DENIED",
  "DETACHED",
  "JOINED",
  "JOINING",
  "NETWORK_ERROR",
  "TIMEOUT",
  "UNKNOWN_ERROR",
  "INSUFFICIENT_PERMISSIONS",
]).annotate({ identifier: "ActiveDirectoryStatus" });

export type SMBSecurityStrategy =
  | "ClientSpecified"
  | "MandatorySigning"
  | "MandatoryEncryption"
  | "MandatoryEncryptionNoAes128";

export const SMBSecurityStrategy = Schema.Literals([
  "ClientSpecified",
  "MandatorySigning",
  "MandatoryEncryption",
  "MandatoryEncryptionNoAes128",
]).annotate({ identifier: "SMBSecurityStrategy" });

export type SMBLocalGroups = {
  readonly GatewayAdmins?: globalThis.ReadonlyArray<string>;
};

export const SMBLocalGroups = Schema.Struct({
  GatewayAdmins: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
}).annotate({ identifier: "SMBLocalGroups" });

export type StorediSCSIVolume = {
  readonly VolumeARN?: string;
  readonly VolumeId?: string;
  readonly VolumeType?: string;
  readonly VolumeStatus?: string;
  readonly VolumeAttachmentStatus?: string;
  readonly VolumeSizeInBytes?: number;
  readonly VolumeProgress?: number;
  readonly VolumeDiskId?: string;
  readonly SourceSnapshotId?: string;
  readonly PreservedExistingData?: boolean;
  readonly VolumeiSCSIAttributes?: VolumeiSCSIAttributes;
  readonly CreatedDate?: number;
  readonly VolumeUsedInBytes?: number;
  readonly KMSKey?: string;
  readonly TargetName?: string;
};

export const StorediSCSIVolume = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  VolumeType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  VolumeStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  VolumeAttachmentStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  VolumeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  VolumeProgress: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  VolumeDiskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  SourceSnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$",
      }),
    ),
  ),
  PreservedExistingData: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  VolumeiSCSIAttributes: Schema.optionalKey(VolumeiSCSIAttributes),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  VolumeUsedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  TargetName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-\\.;a-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-\\.;a-z0-9]+$",
        }),
      ),
  ),
}).annotate({ identifier: "StorediSCSIVolume" });

export type TapeArchive = {
  readonly TapeARN?: string;
  readonly TapeBarcode?: string;
  readonly TapeCreatedDate?: number;
  readonly TapeSizeInBytes?: number;
  readonly CompletionTime?: number;
  readonly RetrievedTo?: string;
  readonly TapeStatus?: string;
  readonly TapeUsedInBytes?: number;
  readonly KMSKey?: string;
  readonly PoolId?: string;
  readonly Worm?: boolean;
  readonly RetentionStartDate?: number;
  readonly PoolEntryDate?: number;
};

export const TapeArchive = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
  TapeBarcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[A-Z0-9]*$",
        }),
      ),
  ),
  TapeCreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  TapeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CompletionTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RetrievedTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  TapeStatus: Schema.optionalKey(Schema.String),
  TapeUsedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  PoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  RetentionStartDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PoolEntryDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "TapeArchive" });

export type TapeRecoveryPointInfo = {
  readonly TapeARN?: string;
  readonly TapeRecoveryPointTime?: number;
  readonly TapeSizeInBytes?: number;
  readonly TapeStatus?: string;
};

export const TapeRecoveryPointInfo = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
  TapeRecoveryPointTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  TapeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TapeStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TapeRecoveryPointInfo" });

export type Tape = {
  readonly TapeARN?: string;
  readonly TapeBarcode?: string;
  readonly TapeCreatedDate?: number;
  readonly TapeSizeInBytes?: number;
  readonly TapeStatus?: string;
  readonly VTLDevice?: string;
  readonly Progress?: number;
  readonly TapeUsedInBytes?: number;
  readonly KMSKey?: string;
  readonly PoolId?: string;
  readonly Worm?: boolean;
  readonly RetentionStartDate?: number;
  readonly PoolEntryDate?: number;
};

export const Tape = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
  TapeBarcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[A-Z0-9]*$",
        }),
      ),
  ),
  TapeCreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  TapeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TapeStatus: Schema.optionalKey(Schema.String),
  VTLDevice: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Progress: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  TapeUsedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  PoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  RetentionStartDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PoolEntryDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Tape" });

export type DeviceiSCSIAttributes = {
  readonly TargetARN?: string;
  readonly NetworkInterfaceId?: string;
  readonly NetworkInterfacePort?: number;
  readonly ChapEnabled?: boolean;
};

export const DeviceiSCSIAttributes = Schema.Struct({
  TargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(800).annotate({
        expected: "a string with at most 800 code points",
      }),
    ),
  ),
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  NetworkInterfacePort: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ChapEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "DeviceiSCSIAttributes" });

export type VTLDevice = {
  readonly VTLDeviceARN?: string;
  readonly VTLDeviceType?: string;
  readonly VTLDeviceVendor?: string;
  readonly VTLDeviceProductIdentifier?: string;
  readonly DeviceiSCSIAttributes?: DeviceiSCSIAttributes;
};

export const VTLDevice = Schema.Struct({
  VTLDeviceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  VTLDeviceType: Schema.optionalKey(Schema.String),
  VTLDeviceVendor: Schema.optionalKey(Schema.String),
  VTLDeviceProductIdentifier: Schema.optionalKey(Schema.String),
  DeviceiSCSIAttributes: Schema.optionalKey(DeviceiSCSIAttributes),
}).annotate({ identifier: "VTLDevice" });

export type AutomaticTapeCreationRule = {
  readonly TapeBarcodePrefix: string;
  readonly PoolId: string;
  readonly TapeSizeInBytes: number;
  readonly MinimumNumTapes: number;
  readonly Worm?: boolean;
};

export const AutomaticTapeCreationRule = Schema.Struct({
  TapeBarcodePrefix: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(4).annotate({
        expected: "a string with at most 4 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Z]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Z]*$",
      }),
    ),
  PoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  TapeSizeInBytes: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  MinimumNumTapes: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "AutomaticTapeCreationRule" });

export type AutomaticTapeCreationPolicyInfo = {
  readonly AutomaticTapeCreationRules?: globalThis.ReadonlyArray<AutomaticTapeCreationRule>;
  readonly GatewayARN?: string;
};

export const AutomaticTapeCreationPolicyInfo = Schema.Struct({
  AutomaticTapeCreationRules: Schema.optionalKey(
    Schema.Array(AutomaticTapeCreationRule)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AutomaticTapeCreationPolicyInfo" });

export type FileShareType = "NFS" | "SMB";

export const FileShareType = Schema.Literals(["NFS", "SMB"]).annotate({
  identifier: "FileShareType",
});

export type FileShareInfo = {
  readonly FileShareType?: FileShareType;
  readonly FileShareARN?: string;
  readonly FileShareId?: string;
  readonly FileShareStatus?: string;
  readonly GatewayARN?: string;
};

export const FileShareInfo = Schema.Struct({
  FileShareType: Schema.optionalKey(FileShareType),
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  FileShareId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  FileShareStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FileShareInfo" });

export type FileSystemAssociationSummary = {
  readonly FileSystemAssociationId?: string;
  readonly FileSystemAssociationARN?: string;
  readonly FileSystemAssociationStatus?: string;
  readonly GatewayARN?: string;
};

export const FileSystemAssociationSummary = Schema.Struct({
  FileSystemAssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  FileSystemAssociationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  FileSystemAssociationStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FileSystemAssociationSummary" });

export type GatewayInfo = {
  readonly GatewayId?: string;
  readonly GatewayARN?: string;
  readonly GatewayType?: string;
  readonly GatewayOperationalState?: string;
  readonly GatewayName?: string;
  readonly Ec2InstanceId?: string;
  readonly Ec2InstanceRegion?: string;
  readonly HostEnvironment?: HostEnvironment;
  readonly HostEnvironmentId?: string;
  readonly DeprecationDate?: string;
  readonly SoftwareVersion?: string;
};

export const GatewayInfo = Schema.Struct({
  GatewayId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  GatewayType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  GatewayOperationalState: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  GatewayName: Schema.optionalKey(Schema.String),
  Ec2InstanceId: Schema.optionalKey(Schema.String),
  Ec2InstanceRegion: Schema.optionalKey(Schema.String),
  HostEnvironment: Schema.optionalKey(HostEnvironment),
  HostEnvironmentId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  DeprecationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  SoftwareVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GatewayInfo" });

export type Disk = {
  readonly DiskId?: string;
  readonly DiskPath?: string;
  readonly DiskNode?: string;
  readonly DiskStatus?: string;
  readonly DiskSizeInBytes?: number;
  readonly DiskAllocationType?: string;
  readonly DiskAllocationResource?: string;
  readonly DiskAttributeList?: globalThis.ReadonlyArray<string>;
};

export const Disk = Schema.Struct({
  DiskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  DiskPath: Schema.optionalKey(Schema.String),
  DiskNode: Schema.optionalKey(Schema.String),
  DiskStatus: Schema.optionalKey(Schema.String),
  DiskSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  DiskAllocationType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  DiskAllocationResource: Schema.optionalKey(Schema.String),
  DiskAttributeList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
}).annotate({ identifier: "Disk" });

export type PoolStatus = "ACTIVE" | "DELETED";

export const PoolStatus = Schema.Literals(["ACTIVE", "DELETED"]).annotate({
  identifier: "PoolStatus",
});

export type PoolInfo = {
  readonly PoolARN?: string;
  readonly PoolName?: string;
  readonly StorageClass?: TapeStorageClass;
  readonly RetentionLockType?: RetentionLockType;
  readonly RetentionLockTimeInDays?: number;
  readonly PoolStatus?: PoolStatus;
};

export const PoolInfo = Schema.Struct({
  PoolARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  PoolName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
        }),
      ),
  ),
  StorageClass: Schema.optionalKey(TapeStorageClass),
  RetentionLockType: Schema.optionalKey(RetentionLockType),
  RetentionLockTimeInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
  ),
  PoolStatus: Schema.optionalKey(PoolStatus),
}).annotate({ identifier: "PoolInfo" });

export type TapeInfo = {
  readonly TapeARN?: string;
  readonly TapeBarcode?: string;
  readonly TapeSizeInBytes?: number;
  readonly TapeStatus?: string;
  readonly GatewayARN?: string;
  readonly PoolId?: string;
  readonly RetentionStartDate?: number;
  readonly PoolEntryDate?: number;
};

export const TapeInfo = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
  TapeBarcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[A-Z0-9]*$",
        }),
      ),
  ),
  TapeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TapeStatus: Schema.optionalKey(Schema.String),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  PoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  RetentionStartDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PoolEntryDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "TapeInfo" });

export type VolumeRecoveryPointInfo = {
  readonly VolumeARN?: string;
  readonly VolumeSizeInBytes?: number;
  readonly VolumeUsageInBytes?: number;
  readonly VolumeRecoveryPointTime?: string;
};

export const VolumeRecoveryPointInfo = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  VolumeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  VolumeUsageInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  VolumeRecoveryPointTime: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VolumeRecoveryPointInfo" });

export type VolumeInfo = {
  readonly VolumeARN?: string;
  readonly VolumeId?: string;
  readonly GatewayARN?: string;
  readonly GatewayId?: string;
  readonly VolumeType?: string;
  readonly VolumeSizeInBytes?: number;
  readonly VolumeAttachmentStatus?: string;
};

export const VolumeInfo = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  VolumeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  GatewayId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  VolumeType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  VolumeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  VolumeAttachmentStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
}).annotate({ identifier: "VolumeInfo" });

export type ActivateGatewayInput = {
  readonly ActivationKey: string;
  readonly GatewayName: string;
  readonly GatewayTimezone: string;
  readonly GatewayRegion: string;
  readonly GatewayType?: string;
  readonly TapeDriveType?: string;
  readonly MediumChangerType?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ActivateGatewayInput = Schema.Struct({
  ActivationKey: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
  GatewayName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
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
          "^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
      }),
    ),
  GatewayTimezone: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10).annotate({
      expected: "a string with at most 10 code points",
    }),
  ),
  GatewayRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(25).annotate({
      expected: "a string with at most 25 code points",
    }),
  ),
  GatewayType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  TapeDriveType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  MediumChangerType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type ActivateGatewayOutput = { readonly GatewayARN?: string };

export const ActivateGatewayOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type InvalidGatewayRequestException = {
  readonly message?: string;
  readonly error?: StorageGatewayError;
};

export const InvalidGatewayRequestException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(StorageGatewayError),
});

export type InternalServerError = {
  readonly message?: string;
  readonly error?: StorageGatewayError;
};

export const InternalServerError = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(StorageGatewayError),
});

export type AddCacheInput = {
  readonly GatewayARN: string;
  readonly DiskIds: globalThis.ReadonlyArray<string>;
};

export const AddCacheInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  DiskIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
});

export type AddCacheOutput = { readonly GatewayARN?: string };

export const AddCacheOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type AddTagsToResourceInput = {
  readonly ResourceARN: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsToResourceInput = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  Tags: Schema.Array(Tag),
});

export type AddTagsToResourceOutput = { readonly ResourceARN?: string };

export const AddTagsToResourceOutput = Schema.Struct({
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type AddUploadBufferInput = {
  readonly GatewayARN: string;
  readonly DiskIds: globalThis.ReadonlyArray<string>;
};

export const AddUploadBufferInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  DiskIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
});

export type AddUploadBufferOutput = { readonly GatewayARN?: string };

export const AddUploadBufferOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type AddWorkingStorageInput = {
  readonly GatewayARN: string;
  readonly DiskIds: globalThis.ReadonlyArray<string>;
};

export const AddWorkingStorageInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  DiskIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
});

export type AddWorkingStorageOutput = { readonly GatewayARN?: string };

export const AddWorkingStorageOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type AssignTapePoolInput = {
  readonly TapeARN: string;
  readonly PoolId: string;
  readonly BypassGovernanceRetention?: boolean;
};

export const AssignTapePoolInput = Schema.Struct({
  TapeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      }),
    ),
  PoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  BypassGovernanceRetention: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type AssignTapePoolOutput = { readonly TapeARN?: string };

export const AssignTapePoolOutput = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
});

export type AssociateFileSystemInput = {
  readonly UserName: string;
  readonly Password: string;
  readonly ClientToken: string;
  readonly GatewayARN: string;
  readonly LocationARN: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AuditDestinationARN?: string;
  readonly CacheAttributes?: CacheAttributes;
  readonly EndpointNetworkConfiguration?: EndpointNetworkConfiguration;
};

export const AssociateFileSystemInput = Schema.Struct({
  UserName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^\\w[\\w\\.\\- ]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^\\w[\\w\\.\\- ]*$",
      }),
    ),
  Password: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
  ClientToken: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  LocationARN: Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CacheAttributes: Schema.optionalKey(CacheAttributes),
  EndpointNetworkConfiguration: Schema.optionalKey(
    EndpointNetworkConfiguration,
  ),
});

export type AssociateFileSystemOutput = {
  readonly FileSystemAssociationARN?: string;
};

export const AssociateFileSystemOutput = Schema.Struct({
  FileSystemAssociationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type AttachVolumeInput = {
  readonly GatewayARN: string;
  readonly TargetName?: string;
  readonly VolumeARN: string;
  readonly NetworkInterfaceId: string;
  readonly DiskId?: string;
};

export const AttachVolumeInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  TargetName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-\\.;a-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-\\.;a-z0-9]+$",
        }),
      ),
  ),
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
  NetworkInterfaceId: Schema.String,
  DiskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
});

export type AttachVolumeOutput = {
  readonly VolumeARN?: string;
  readonly TargetARN?: string;
};

export const AttachVolumeOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  TargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(800).annotate({
        expected: "a string with at most 800 code points",
      }),
    ),
  ),
});

export type CancelArchivalInput = {
  readonly GatewayARN: string;
  readonly TapeARN: string;
};

export const CancelArchivalInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  TapeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      }),
    ),
});

export type CancelArchivalOutput = { readonly TapeARN?: string };

export const CancelArchivalOutput = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
});

export type CancelCacheReportInput = { readonly CacheReportARN: string };

export const CancelCacheReportInput = Schema.Struct({
  CacheReportARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type CancelCacheReportOutput = { readonly CacheReportARN?: string };

export const CancelCacheReportOutput = Schema.Struct({
  CacheReportARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type CancelRetrievalInput = {
  readonly GatewayARN: string;
  readonly TapeARN: string;
};

export const CancelRetrievalInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  TapeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      }),
    ),
});

export type CancelRetrievalOutput = { readonly TapeARN?: string };

export const CancelRetrievalOutput = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
});

export type CreateCachediSCSIVolumeInput = {
  readonly GatewayARN: string;
  readonly VolumeSizeInBytes: number;
  readonly SnapshotId?: string;
  readonly TargetName: string;
  readonly SourceVolumeARN?: string;
  readonly NetworkInterfaceId: string;
  readonly ClientToken: string;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateCachediSCSIVolumeInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  VolumeSizeInBytes: Schema.Number.annotate({
    default: 0,
    format: "int64",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  SnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$",
      }),
    ),
  ),
  TargetName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[-\\.;a-z0-9]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[-\\.;a-z0-9]+$" },
      ),
    ),
  SourceVolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  NetworkInterfaceId: Schema.String,
  ClientToken: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateCachediSCSIVolumeOutput = {
  readonly VolumeARN?: string;
  readonly TargetARN?: string;
};

export const CreateCachediSCSIVolumeOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  TargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(800).annotate({
        expected: "a string with at most 800 code points",
      }),
    ),
  ),
});

export type CreateNFSFileShareInput = {
  readonly ClientToken: string;
  readonly NFSFileShareDefaults?: NFSFileShareDefaults;
  readonly GatewayARN: string;
  readonly EncryptionType?: EncryptionType;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly Role: string;
  readonly LocationARN: string;
  readonly DefaultStorageClass?: string;
  readonly ObjectACL?: ObjectACL;
  readonly ClientList?: globalThis.ReadonlyArray<string>;
  readonly Squash?: string;
  readonly ReadOnly?: boolean;
  readonly GuessMIMETypeEnabled?: boolean;
  readonly RequesterPays?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly FileShareName?: string;
  readonly CacheAttributes?: CacheAttributes;
  readonly NotificationPolicy?: string;
  readonly VPCEndpointDNSName?: string;
  readonly BucketRegion?: string;
  readonly AuditDestinationARN?: string;
};

export const CreateNFSFileShareInput = Schema.Struct({
  ClientToken: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  NFSFileShareDefaults: Schema.optionalKey(NFSFileShareDefaults),
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  EncryptionType: Schema.optionalKey(EncryptionType),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  Role: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
      }),
    ),
  LocationARN: Schema.String.check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1400).annotate({
      expected: "a string with at most 1400 code points",
    }),
  ),
  DefaultStorageClass: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  ObjectACL: Schema.optionalKey(ObjectACL),
  ClientList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(?:\\/(?:[0-9]|[1-2][0-9]|3[0-2]))?$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})(?:\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9]))?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(?:\\/(?:[0-9]|[1-2][0-9]|3[0-2]))?$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})(?:\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9]))?$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  Squash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(15).annotate({
        expected: "a string with at most 15 code points",
      }),
    ),
  ),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
  RequesterPays: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  FileShareName: Schema.optionalKey(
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
  CacheAttributes: Schema.optionalKey(CacheAttributes),
  NotificationPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp('^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$', "u"),
        ).annotate({
          expected:
            'a string matching the RegExp ^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$',
        }),
      ),
  ),
  VPCEndpointDNSName: Schema.optionalKey(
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
            "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
        }),
      ),
  ),
  BucketRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type CreateNFSFileShareOutput = { readonly FileShareARN?: string };

export const CreateNFSFileShareOutput = Schema.Struct({
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type CreateSMBFileShareInput = {
  readonly ClientToken: string;
  readonly GatewayARN: string;
  readonly EncryptionType?: EncryptionType;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly Role: string;
  readonly LocationARN: string;
  readonly DefaultStorageClass?: string;
  readonly ObjectACL?: ObjectACL;
  readonly ReadOnly?: boolean;
  readonly GuessMIMETypeEnabled?: boolean;
  readonly RequesterPays?: boolean;
  readonly SMBACLEnabled?: boolean;
  readonly AccessBasedEnumeration?: boolean;
  readonly AdminUserList?: globalThis.ReadonlyArray<string>;
  readonly ValidUserList?: globalThis.ReadonlyArray<string>;
  readonly InvalidUserList?: globalThis.ReadonlyArray<string>;
  readonly AuditDestinationARN?: string;
  readonly Authentication?: string;
  readonly CaseSensitivity?: CaseSensitivity;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly FileShareName?: string;
  readonly CacheAttributes?: CacheAttributes;
  readonly NotificationPolicy?: string;
  readonly VPCEndpointDNSName?: string;
  readonly BucketRegion?: string;
  readonly OplocksEnabled?: boolean;
};

export const CreateSMBFileShareInput = Schema.Struct({
  ClientToken: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  EncryptionType: Schema.optionalKey(EncryptionType),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  Role: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
      }),
    ),
  LocationARN: Schema.String.check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1400).annotate({
      expected: "a string with at most 1400 code points",
    }),
  ),
  DefaultStorageClass: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  ObjectACL: Schema.optionalKey(ObjectACL),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
  RequesterPays: Schema.optionalKey(Schema.Boolean),
  SMBACLEnabled: Schema.optionalKey(Schema.Boolean),
  AccessBasedEnumeration: Schema.optionalKey(Schema.Boolean),
  AdminUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  ValidUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  InvalidUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Authentication: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(15).annotate({
        expected: "a string with at most 15 code points",
      }),
    ),
  ),
  CaseSensitivity: Schema.optionalKey(CaseSensitivity),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  FileShareName: Schema.optionalKey(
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
  CacheAttributes: Schema.optionalKey(CacheAttributes),
  NotificationPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp('^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$', "u"),
        ).annotate({
          expected:
            'a string matching the RegExp ^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$',
        }),
      ),
  ),
  VPCEndpointDNSName: Schema.optionalKey(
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
            "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
        }),
      ),
  ),
  BucketRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  OplocksEnabled: Schema.optionalKey(Schema.Boolean),
});

export type CreateSMBFileShareOutput = { readonly FileShareARN?: string };

export const CreateSMBFileShareOutput = Schema.Struct({
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type CreateSnapshotInput = {
  readonly VolumeARN: string;
  readonly SnapshotDescription: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateSnapshotInput = Schema.Struct({
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
  SnapshotDescription: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateSnapshotOutput = {
  readonly VolumeARN?: string;
  readonly SnapshotId?: string;
};

export const CreateSnapshotOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  SnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$",
      }),
    ),
  ),
});

export type ServiceUnavailableError = {
  readonly message?: string;
  readonly error?: StorageGatewayError;
};

export const ServiceUnavailableError = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(StorageGatewayError),
});

export type CreateSnapshotFromVolumeRecoveryPointInput = {
  readonly VolumeARN: string;
  readonly SnapshotDescription: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateSnapshotFromVolumeRecoveryPointInput = Schema.Struct({
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
  SnapshotDescription: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateSnapshotFromVolumeRecoveryPointOutput = {
  readonly SnapshotId?: string;
  readonly VolumeARN?: string;
  readonly VolumeRecoveryPointTime?: string;
};

export const CreateSnapshotFromVolumeRecoveryPointOutput = Schema.Struct({
  SnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$",
      }),
    ),
  ),
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  VolumeRecoveryPointTime: Schema.optionalKey(Schema.String),
});

export type CreateStorediSCSIVolumeInput = {
  readonly GatewayARN: string;
  readonly DiskId: string;
  readonly SnapshotId?: string;
  readonly PreserveExistingData: boolean;
  readonly TargetName: string;
  readonly NetworkInterfaceId: string;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateStorediSCSIVolumeInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  DiskId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(300).annotate({
      expected: "a string with at most 300 code points",
    }),
  ),
  SnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$",
      }),
    ),
  ),
  PreserveExistingData: Schema.Boolean.annotate({ default: false }),
  TargetName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[-\\.;a-z0-9]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[-\\.;a-z0-9]+$" },
      ),
    ),
  NetworkInterfaceId: Schema.String,
  KMSEncrypted: Schema.optionalKey(Schema.Boolean),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateStorediSCSIVolumeOutput = {
  readonly VolumeARN?: string;
  readonly VolumeSizeInBytes?: number;
  readonly TargetARN?: string;
};

export const CreateStorediSCSIVolumeOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  VolumeSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(800).annotate({
        expected: "a string with at most 800 code points",
      }),
    ),
  ),
});

export type CreateTapePoolInput = {
  readonly PoolName: string;
  readonly StorageClass: TapeStorageClass;
  readonly RetentionLockType?: RetentionLockType;
  readonly RetentionLockTimeInDays?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateTapePoolInput = Schema.Struct({
  PoolName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
      }),
    ),
  StorageClass: TapeStorageClass,
  RetentionLockType: Schema.optionalKey(RetentionLockType),
  RetentionLockTimeInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateTapePoolOutput = { readonly PoolARN?: string };

export const CreateTapePoolOutput = Schema.Struct({
  PoolARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type CreateTapeWithBarcodeInput = {
  readonly GatewayARN: string;
  readonly TapeSizeInBytes: number;
  readonly TapeBarcode: string;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly PoolId?: string;
  readonly Worm?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateTapeWithBarcodeInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  TapeSizeInBytes: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  TapeBarcode: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Z0-9]*$",
      }),
    ),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  PoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateTapeWithBarcodeOutput = { readonly TapeARN?: string };

export const CreateTapeWithBarcodeOutput = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
});

export type CreateTapesInput = {
  readonly GatewayARN: string;
  readonly TapeSizeInBytes: number;
  readonly ClientToken: string;
  readonly NumTapesToCreate: number;
  readonly TapeBarcodePrefix: string;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly PoolId?: string;
  readonly Worm?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateTapesInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  TapeSizeInBytes: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  ClientToken: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  NumTapesToCreate: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  TapeBarcodePrefix: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(4).annotate({
        expected: "a string with at most 4 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Z]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Z]*$",
      }),
    ),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  PoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateTapesOutput = {
  readonly TapeARNs?: globalThis.ReadonlyArray<string>;
};

export const CreateTapesOutput = Schema.Struct({
  TapeARNs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(50).annotate({
          expected: "a string with at least 50 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          }),
        ),
    ),
  ),
});

export type DeleteAutomaticTapeCreationPolicyInput = {
  readonly GatewayARN: string;
};

export const DeleteAutomaticTapeCreationPolicyInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DeleteAutomaticTapeCreationPolicyOutput = {
  readonly GatewayARN?: string;
};

export const DeleteAutomaticTapeCreationPolicyOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type DeleteBandwidthRateLimitInput = {
  readonly GatewayARN: string;
  readonly BandwidthType: string;
};

export const DeleteBandwidthRateLimitInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  BandwidthType: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(25).annotate({
      expected: "a string with at most 25 code points",
    }),
  ),
});

export type DeleteBandwidthRateLimitOutput = { readonly GatewayARN?: string };

export const DeleteBandwidthRateLimitOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type DeleteCacheReportInput = { readonly CacheReportARN: string };

export const DeleteCacheReportInput = Schema.Struct({
  CacheReportARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DeleteCacheReportOutput = { readonly CacheReportARN?: string };

export const DeleteCacheReportOutput = Schema.Struct({
  CacheReportARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type DeleteChapCredentialsInput = {
  readonly TargetARN: string;
  readonly InitiatorName: string;
};

export const DeleteChapCredentialsInput = Schema.Struct({
  TargetARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(800).annotate({
      expected: "a string with at most 800 code points",
    }),
  ),
  InitiatorName: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z:.-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z:.-]+$",
      }),
    ),
});

export type DeleteChapCredentialsOutput = {
  readonly TargetARN?: string;
  readonly InitiatorName?: string;
};

export const DeleteChapCredentialsOutput = Schema.Struct({
  TargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(800).annotate({
        expected: "a string with at most 800 code points",
      }),
    ),
  ),
  InitiatorName: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z:.-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[0-9a-z:.-]+$" },
        ),
      ),
  ),
});

export type DeleteFileShareInput = {
  readonly FileShareARN: string;
  readonly ForceDelete?: boolean;
};

export const DeleteFileShareInput = Schema.Struct({
  FileShareARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  ForceDelete: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type DeleteFileShareOutput = { readonly FileShareARN?: string };

export const DeleteFileShareOutput = Schema.Struct({
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type DeleteGatewayInput = { readonly GatewayARN: string };

export const DeleteGatewayInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DeleteGatewayOutput = { readonly GatewayARN?: string };

export const DeleteGatewayOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type DeleteSnapshotScheduleInput = { readonly VolumeARN: string };

export const DeleteSnapshotScheduleInput = Schema.Struct({
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
});

export type DeleteSnapshotScheduleOutput = { readonly VolumeARN?: string };

export const DeleteSnapshotScheduleOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
});

export type DeleteTapeInput = {
  readonly GatewayARN: string;
  readonly TapeARN: string;
  readonly BypassGovernanceRetention?: boolean;
};

export const DeleteTapeInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  TapeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      }),
    ),
  BypassGovernanceRetention: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type DeleteTapeOutput = { readonly TapeARN?: string };

export const DeleteTapeOutput = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
});

export type DeleteTapeArchiveInput = {
  readonly TapeARN: string;
  readonly BypassGovernanceRetention?: boolean;
};

export const DeleteTapeArchiveInput = Schema.Struct({
  TapeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      }),
    ),
  BypassGovernanceRetention: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type DeleteTapeArchiveOutput = { readonly TapeARN?: string };

export const DeleteTapeArchiveOutput = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
});

export type DeleteTapePoolInput = { readonly PoolARN: string };

export const DeleteTapePoolInput = Schema.Struct({
  PoolARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DeleteTapePoolOutput = { readonly PoolARN?: string };

export const DeleteTapePoolOutput = Schema.Struct({
  PoolARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type DeleteVolumeInput = { readonly VolumeARN: string };

export const DeleteVolumeInput = Schema.Struct({
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
});

export type DeleteVolumeOutput = { readonly VolumeARN?: string };

export const DeleteVolumeOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
});

export type DescribeAvailabilityMonitorTestInput = {
  readonly GatewayARN: string;
};

export const DescribeAvailabilityMonitorTestInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeAvailabilityMonitorTestOutput = {
  readonly GatewayARN?: string;
  readonly Status?: AvailabilityMonitorTestStatus;
  readonly StartTime?: number;
};

export const DescribeAvailabilityMonitorTestOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(AvailabilityMonitorTestStatus),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeBandwidthRateLimitInput = { readonly GatewayARN: string };

export const DescribeBandwidthRateLimitInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeBandwidthRateLimitOutput = {
  readonly GatewayARN?: string;
  readonly AverageUploadRateLimitInBitsPerSec?: number;
  readonly AverageDownloadRateLimitInBitsPerSec?: number;
};

export const DescribeBandwidthRateLimitOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  AverageUploadRateLimitInBitsPerSec: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(51200).annotate({
          expected: "a value greater than or equal to 51200",
        }),
      ),
  ),
  AverageDownloadRateLimitInBitsPerSec: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(102400).annotate({
          expected: "a value greater than or equal to 102400",
        }),
      ),
  ),
});

export type DescribeBandwidthRateLimitScheduleInput = {
  readonly GatewayARN: string;
};

export const DescribeBandwidthRateLimitScheduleInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeBandwidthRateLimitScheduleOutput = {
  readonly GatewayARN?: string;
  readonly BandwidthRateLimitIntervals?: globalThis.ReadonlyArray<BandwidthRateLimitInterval>;
};

export const DescribeBandwidthRateLimitScheduleOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  BandwidthRateLimitIntervals: Schema.optionalKey(
    Schema.Array(BandwidthRateLimitInterval)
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
});

export type DescribeCacheInput = { readonly GatewayARN: string };

export const DescribeCacheInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeCacheOutput = {
  readonly GatewayARN?: string;
  readonly DiskIds?: globalThis.ReadonlyArray<string>;
  readonly CacheAllocatedInBytes?: number;
  readonly CacheUsedPercentage?: number;
  readonly CacheDirtyPercentage?: number;
  readonly CacheHitPercentage?: number;
  readonly CacheMissPercentage?: number;
};

export const DescribeCacheOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  DiskIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(300).annotate({
          expected: "a string with at most 300 code points",
        }),
      ),
    ),
  ),
  CacheAllocatedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CacheUsedPercentage: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CacheDirtyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CacheHitPercentage: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CacheMissPercentage: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeCacheReportInput = { readonly CacheReportARN: string };

export const DescribeCacheReportInput = Schema.Struct({
  CacheReportARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeCacheReportOutput = {
  readonly CacheReportInfo?: CacheReportInfo;
};

export const DescribeCacheReportOutput = Schema.Struct({
  CacheReportInfo: Schema.optionalKey(CacheReportInfo),
});

export type DescribeCachediSCSIVolumesInput = {
  readonly VolumeARNs: globalThis.ReadonlyArray<string>;
};

export const DescribeCachediSCSIVolumesInput = Schema.Struct({
  VolumeARNs: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
});

export type DescribeCachediSCSIVolumesOutput = {
  readonly CachediSCSIVolumes?: globalThis.ReadonlyArray<CachediSCSIVolume>;
};

export const DescribeCachediSCSIVolumesOutput = Schema.Struct({
  CachediSCSIVolumes: Schema.optionalKey(Schema.Array(CachediSCSIVolume)),
});

export type DescribeChapCredentialsInput = { readonly TargetARN: string };

export const DescribeChapCredentialsInput = Schema.Struct({
  TargetARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(800).annotate({
      expected: "a string with at most 800 code points",
    }),
  ),
});

export type DescribeChapCredentialsOutput = {
  readonly ChapCredentials?: globalThis.ReadonlyArray<ChapInfo>;
};

export const DescribeChapCredentialsOutput = Schema.Struct({
  ChapCredentials: Schema.optionalKey(Schema.Array(ChapInfo)),
});

export type DescribeFileSystemAssociationsInput = {
  readonly FileSystemAssociationARNList: globalThis.ReadonlyArray<string>;
};

export const DescribeFileSystemAssociationsInput = Schema.Struct({
  FileSystemAssociationARNList: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
});

export type DescribeFileSystemAssociationsOutput = {
  readonly FileSystemAssociationInfoList?: globalThis.ReadonlyArray<FileSystemAssociationInfo>;
};

export const DescribeFileSystemAssociationsOutput = Schema.Struct({
  FileSystemAssociationInfoList: Schema.optionalKey(
    Schema.Array(FileSystemAssociationInfo),
  ),
});

export type DescribeGatewayInformationInput = { readonly GatewayARN: string };

export const DescribeGatewayInformationInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeGatewayInformationOutput = {
  readonly GatewayARN?: string;
  readonly GatewayId?: string;
  readonly GatewayName?: string;
  readonly GatewayTimezone?: string;
  readonly GatewayState?: string;
  readonly GatewayNetworkInterfaces?: globalThis.ReadonlyArray<NetworkInterface>;
  readonly GatewayType?: string;
  readonly NextUpdateAvailabilityDate?: string;
  readonly LastSoftwareUpdate?: string;
  readonly Ec2InstanceId?: string;
  readonly Ec2InstanceRegion?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly VPCEndpoint?: string;
  readonly CloudWatchLogGroupARN?: string;
  readonly HostEnvironment?: HostEnvironment;
  readonly EndpointType?: string;
  readonly SoftwareUpdatesEndDate?: string;
  readonly DeprecationDate?: string;
  readonly GatewayCapacity?: GatewayCapacity;
  readonly SupportedGatewayCapacities?: globalThis.ReadonlyArray<GatewayCapacity>;
  readonly HostEnvironmentId?: string;
  readonly SoftwareVersion?: string;
};

export const DescribeGatewayInformationOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  GatewayId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  GatewayName: Schema.optionalKey(Schema.String),
  GatewayTimezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10).annotate({
        expected: "a string with at most 10 code points",
      }),
    ),
  ),
  GatewayState: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  GatewayNetworkInterfaces: Schema.optionalKey(Schema.Array(NetworkInterface)),
  GatewayType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  NextUpdateAvailabilityDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  LastSoftwareUpdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  Ec2InstanceId: Schema.optionalKey(Schema.String),
  Ec2InstanceRegion: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  VPCEndpoint: Schema.optionalKey(Schema.String),
  CloudWatchLogGroupARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(562).annotate({
        expected: "a string with at most 562 code points",
      }),
    ),
  ),
  HostEnvironment: Schema.optionalKey(HostEnvironment),
  EndpointType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8).annotate({
        expected: "a string with at most 8 code points",
      }),
    ),
  ),
  SoftwareUpdatesEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  DeprecationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    ),
  ),
  GatewayCapacity: Schema.optionalKey(GatewayCapacity),
  SupportedGatewayCapacities: Schema.optionalKey(Schema.Array(GatewayCapacity)),
  HostEnvironmentId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  SoftwareVersion: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceStartTimeInput = { readonly GatewayARN: string };

export const DescribeMaintenanceStartTimeInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeMaintenanceStartTimeOutput = {
  readonly GatewayARN?: string;
  readonly HourOfDay?: number;
  readonly MinuteOfHour?: number;
  readonly DayOfWeek?: number;
  readonly DayOfMonth?: number;
  readonly Timezone?: string;
  readonly SoftwareUpdatePreferences?: SoftwareUpdatePreferences;
};

export const DescribeMaintenanceStartTimeOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  HourOfDay: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
  ),
  MinuteOfHour: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(59).annotate({
          expected: "a value less than or equal to 59",
        }),
      ),
  ),
  DayOfWeek: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  DayOfMonth: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(28).annotate({
          expected: "a value less than or equal to 28",
        }),
      ),
  ),
  Timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10).annotate({
        expected: "a string with at most 10 code points",
      }),
    ),
  ),
  SoftwareUpdatePreferences: Schema.optionalKey(SoftwareUpdatePreferences),
});

export type DescribeNFSFileSharesInput = {
  readonly FileShareARNList: globalThis.ReadonlyArray<string>;
};

export const DescribeNFSFileSharesInput = Schema.Struct({
  FileShareARNList: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
});

export type DescribeNFSFileSharesOutput = {
  readonly NFSFileShareInfoList?: globalThis.ReadonlyArray<NFSFileShareInfo>;
};

export const DescribeNFSFileSharesOutput = Schema.Struct({
  NFSFileShareInfoList: Schema.optionalKey(Schema.Array(NFSFileShareInfo)),
});

export type DescribeSMBFileSharesInput = {
  readonly FileShareARNList: globalThis.ReadonlyArray<string>;
};

export const DescribeSMBFileSharesInput = Schema.Struct({
  FileShareARNList: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
});

export type DescribeSMBFileSharesOutput = {
  readonly SMBFileShareInfoList?: globalThis.ReadonlyArray<SMBFileShareInfo>;
};

export const DescribeSMBFileSharesOutput = Schema.Struct({
  SMBFileShareInfoList: Schema.optionalKey(Schema.Array(SMBFileShareInfo)),
});

export type DescribeSMBSettingsInput = { readonly GatewayARN: string };

export const DescribeSMBSettingsInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeSMBSettingsOutput = {
  readonly GatewayARN?: string;
  readonly DomainName?: string;
  readonly ActiveDirectoryStatus?: ActiveDirectoryStatus;
  readonly SMBGuestPasswordSet?: boolean;
  readonly SMBSecurityStrategy?: SMBSecurityStrategy;
  readonly FileSharesVisible?: boolean;
  readonly SMBLocalGroups?: SMBLocalGroups;
};

export const DescribeSMBSettingsOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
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
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$",
        }),
      ),
  ),
  ActiveDirectoryStatus: Schema.optionalKey(ActiveDirectoryStatus),
  SMBGuestPasswordSet: Schema.optionalKey(Schema.Boolean),
  SMBSecurityStrategy: Schema.optionalKey(SMBSecurityStrategy),
  FileSharesVisible: Schema.optionalKey(Schema.Boolean),
  SMBLocalGroups: Schema.optionalKey(SMBLocalGroups),
});

export type DescribeSnapshotScheduleInput = { readonly VolumeARN: string };

export const DescribeSnapshotScheduleInput = Schema.Struct({
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
});

export type DescribeSnapshotScheduleOutput = {
  readonly VolumeARN?: string;
  readonly StartAt?: number;
  readonly RecurrenceInHours?: number;
  readonly Description?: string;
  readonly Timezone?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const DescribeSnapshotScheduleOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
  StartAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
  ),
  RecurrenceInHours: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  Description: Schema.optionalKey(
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
  Timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10).annotate({
        expected: "a string with at most 10 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type DescribeStorediSCSIVolumesInput = {
  readonly VolumeARNs: globalThis.ReadonlyArray<string>;
};

export const DescribeStorediSCSIVolumesInput = Schema.Struct({
  VolumeARNs: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
});

export type DescribeStorediSCSIVolumesOutput = {
  readonly StorediSCSIVolumes?: globalThis.ReadonlyArray<StorediSCSIVolume>;
};

export const DescribeStorediSCSIVolumesOutput = Schema.Struct({
  StorediSCSIVolumes: Schema.optionalKey(Schema.Array(StorediSCSIVolume)),
});

export type DescribeTapeArchivesInput = {
  readonly TapeARNs?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly Limit?: number;
};

export const DescribeTapeArchivesInput = Schema.Struct({
  TapeARNs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(50).annotate({
          expected: "a string with at least 50 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          }),
        ),
    ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type DescribeTapeArchivesOutput = {
  readonly TapeArchives?: globalThis.ReadonlyArray<TapeArchive>;
  readonly Marker?: string;
};

export const DescribeTapeArchivesOutput = Schema.Struct({
  TapeArchives: Schema.optionalKey(Schema.Array(TapeArchive)),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type DescribeTapeRecoveryPointsInput = {
  readonly GatewayARN: string;
  readonly Marker?: string;
  readonly Limit?: number;
};

export const DescribeTapeRecoveryPointsInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type DescribeTapeRecoveryPointsOutput = {
  readonly GatewayARN?: string;
  readonly TapeRecoveryPointInfos?: globalThis.ReadonlyArray<TapeRecoveryPointInfo>;
  readonly Marker?: string;
};

export const DescribeTapeRecoveryPointsOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  TapeRecoveryPointInfos: Schema.optionalKey(
    Schema.Array(TapeRecoveryPointInfo),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type DescribeTapesInput = {
  readonly GatewayARN: string;
  readonly TapeARNs?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly Limit?: number;
};

export const DescribeTapesInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  TapeARNs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(50).annotate({
          expected: "a string with at least 50 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          }),
        ),
    ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type DescribeTapesOutput = {
  readonly Tapes?: globalThis.ReadonlyArray<Tape>;
  readonly Marker?: string;
};

export const DescribeTapesOutput = Schema.Struct({
  Tapes: Schema.optionalKey(Schema.Array(Tape)),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type DescribeUploadBufferInput = { readonly GatewayARN: string };

export const DescribeUploadBufferInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeUploadBufferOutput = {
  readonly GatewayARN?: string;
  readonly DiskIds?: globalThis.ReadonlyArray<string>;
  readonly UploadBufferUsedInBytes?: number;
  readonly UploadBufferAllocatedInBytes?: number;
};

export const DescribeUploadBufferOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  DiskIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(300).annotate({
          expected: "a string with at most 300 code points",
        }),
      ),
    ),
  ),
  UploadBufferUsedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  UploadBufferAllocatedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type DescribeVTLDevicesInput = {
  readonly GatewayARN: string;
  readonly VTLDeviceARNs?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly Limit?: number;
};

export const DescribeVTLDevicesInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  VTLDeviceARNs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(50).annotate({
          expected: "a string with at least 50 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
    ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type DescribeVTLDevicesOutput = {
  readonly GatewayARN?: string;
  readonly VTLDevices?: globalThis.ReadonlyArray<VTLDevice>;
  readonly Marker?: string;
};

export const DescribeVTLDevicesOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  VTLDevices: Schema.optionalKey(Schema.Array(VTLDevice)),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type DescribeWorkingStorageInput = { readonly GatewayARN: string };

export const DescribeWorkingStorageInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DescribeWorkingStorageOutput = {
  readonly GatewayARN?: string;
  readonly DiskIds?: globalThis.ReadonlyArray<string>;
  readonly WorkingStorageUsedInBytes?: number;
  readonly WorkingStorageAllocatedInBytes?: number;
};

export const DescribeWorkingStorageOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  DiskIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(300).annotate({
          expected: "a string with at most 300 code points",
        }),
      ),
    ),
  ),
  WorkingStorageUsedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  WorkingStorageAllocatedInBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type DetachVolumeInput = {
  readonly VolumeARN: string;
  readonly ForceDetach?: boolean;
};

export const DetachVolumeInput = Schema.Struct({
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
  ForceDetach: Schema.optionalKey(Schema.Boolean),
});

export type DetachVolumeOutput = { readonly VolumeARN?: string };

export const DetachVolumeOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
});

export type DisableGatewayInput = { readonly GatewayARN: string };

export const DisableGatewayInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type DisableGatewayOutput = { readonly GatewayARN?: string };

export const DisableGatewayOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type DisassociateFileSystemInput = {
  readonly FileSystemAssociationARN: string;
  readonly ForceDelete?: boolean;
};

export const DisassociateFileSystemInput = Schema.Struct({
  FileSystemAssociationARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  ForceDelete: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type DisassociateFileSystemOutput = {
  readonly FileSystemAssociationARN?: string;
};

export const DisassociateFileSystemOutput = Schema.Struct({
  FileSystemAssociationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type EvictFilesFailingUploadInput = {
  readonly FileShareARN: string;
  readonly ForceRemove?: boolean;
};

export const EvictFilesFailingUploadInput = Schema.Struct({
  FileShareARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  ForceRemove: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type EvictFilesFailingUploadOutput = {
  readonly NotificationId?: string;
};

export const EvictFilesFailingUploadOutput = Schema.Struct({
  NotificationId: Schema.optionalKey(Schema.String),
});

export type JoinDomainInput = {
  readonly GatewayARN: string;
  readonly DomainName: string;
  readonly OrganizationalUnit?: string;
  readonly DomainControllers?: globalThis.ReadonlyArray<string>;
  readonly TimeoutInSeconds?: number;
  readonly UserName: string;
  readonly Password: string;
};

export const JoinDomainInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$",
      }),
    ),
  OrganizationalUnit: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  DomainControllers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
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
              "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(:(\\d+))?$|^(?:\\[(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})\\]:\\d+$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})$)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(:(\\d+))?$|^(?:\\[(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})\\]:\\d+$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})$)$",
          }),
        ),
    ),
  ),
  TimeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
  ),
  UserName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^\\w[\\w\\.\\- ]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^\\w[\\w\\.\\- ]*$",
      }),
    ),
  Password: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
});

export type JoinDomainOutput = {
  readonly GatewayARN?: string;
  readonly ActiveDirectoryStatus?: ActiveDirectoryStatus;
};

export const JoinDomainOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  ActiveDirectoryStatus: Schema.optionalKey(ActiveDirectoryStatus),
});

export type ListAutomaticTapeCreationPoliciesInput = {
  readonly GatewayARN?: string;
};

export const ListAutomaticTapeCreationPoliciesInput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type ListAutomaticTapeCreationPoliciesOutput = {
  readonly AutomaticTapeCreationPolicyInfos?: globalThis.ReadonlyArray<AutomaticTapeCreationPolicyInfo>;
};

export const ListAutomaticTapeCreationPoliciesOutput = Schema.Struct({
  AutomaticTapeCreationPolicyInfos: Schema.optionalKey(
    Schema.Array(AutomaticTapeCreationPolicyInfo),
  ),
});

export type ListCacheReportsInput = { readonly Marker?: string };

export const ListCacheReportsInput = Schema.Struct({
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type ListCacheReportsOutput = {
  readonly CacheReportList?: globalThis.ReadonlyArray<CacheReportInfo>;
  readonly Marker?: string;
};

export const ListCacheReportsOutput = Schema.Struct({
  CacheReportList: Schema.optionalKey(Schema.Array(CacheReportInfo)),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type ListFileSharesInput = {
  readonly GatewayARN?: string;
  readonly Limit?: number;
  readonly Marker?: string;
};

export const ListFileSharesInput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type ListFileSharesOutput = {
  readonly Marker?: string;
  readonly NextMarker?: string;
  readonly FileShareInfoList?: globalThis.ReadonlyArray<FileShareInfo>;
};

export const ListFileSharesOutput = Schema.Struct({
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  FileShareInfoList: Schema.optionalKey(Schema.Array(FileShareInfo)),
});

export type ListFileSystemAssociationsInput = {
  readonly GatewayARN?: string;
  readonly Limit?: number;
  readonly Marker?: string;
};

export const ListFileSystemAssociationsInput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type ListFileSystemAssociationsOutput = {
  readonly Marker?: string;
  readonly NextMarker?: string;
  readonly FileSystemAssociationSummaryList?: globalThis.ReadonlyArray<FileSystemAssociationSummary>;
};

export const ListFileSystemAssociationsOutput = Schema.Struct({
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  FileSystemAssociationSummaryList: Schema.optionalKey(
    Schema.Array(FileSystemAssociationSummary),
  ),
});

export type ListGatewaysInput = {
  readonly Marker?: string;
  readonly Limit?: number;
};

export const ListGatewaysInput = Schema.Struct({
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type ListGatewaysOutput = {
  readonly Gateways?: globalThis.ReadonlyArray<GatewayInfo>;
  readonly Marker?: string;
};

export const ListGatewaysOutput = Schema.Struct({
  Gateways: Schema.optionalKey(Schema.Array(GatewayInfo)),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type ListLocalDisksInput = { readonly GatewayARN: string };

export const ListLocalDisksInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type ListLocalDisksOutput = {
  readonly GatewayARN?: string;
  readonly Disks?: globalThis.ReadonlyArray<Disk>;
};

export const ListLocalDisksOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Disks: Schema.optionalKey(Schema.Array(Disk)),
});

export type ListTagsForResourceInput = {
  readonly ResourceARN: string;
  readonly Marker?: string;
  readonly Limit?: number;
};

export const ListTagsForResourceInput = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type ListTagsForResourceOutput = {
  readonly ResourceARN?: string;
  readonly Marker?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceOutput = Schema.Struct({
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type ListTapePoolsInput = {
  readonly PoolARNs?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly Limit?: number;
};

export const ListTapePoolsInput = Schema.Struct({
  PoolARNs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(50).annotate({
          expected: "a string with at least 50 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
    ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type ListTapePoolsOutput = {
  readonly PoolInfos?: globalThis.ReadonlyArray<PoolInfo>;
  readonly Marker?: string;
};

export const ListTapePoolsOutput = Schema.Struct({
  PoolInfos: Schema.optionalKey(Schema.Array(PoolInfo)),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type ListTapesInput = {
  readonly TapeARNs?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly Limit?: number;
};

export const ListTapesInput = Schema.Struct({
  TapeARNs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(50).annotate({
          expected: "a string with at least 50 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          }),
        ),
    ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type ListTapesOutput = {
  readonly TapeInfos?: globalThis.ReadonlyArray<TapeInfo>;
  readonly Marker?: string;
};

export const ListTapesOutput = Schema.Struct({
  TapeInfos: Schema.optionalKey(Schema.Array(TapeInfo)),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
});

export type ListVolumeInitiatorsInput = { readonly VolumeARN: string };

export const ListVolumeInitiatorsInput = Schema.Struct({
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
});

export type ListVolumeInitiatorsOutput = {
  readonly Initiators?: globalThis.ReadonlyArray<string>;
};

export const ListVolumeInitiatorsOutput = Schema.Struct({
  Initiators: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
  ),
});

export type ListVolumeRecoveryPointsInput = { readonly GatewayARN: string };

export const ListVolumeRecoveryPointsInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type ListVolumeRecoveryPointsOutput = {
  readonly GatewayARN?: string;
  readonly VolumeRecoveryPointInfos?: globalThis.ReadonlyArray<VolumeRecoveryPointInfo>;
};

export const ListVolumeRecoveryPointsOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  VolumeRecoveryPointInfos: Schema.optionalKey(
    Schema.Array(VolumeRecoveryPointInfo),
  ),
});

export type ListVolumesInput = {
  readonly GatewayARN?: string;
  readonly Marker?: string;
  readonly Limit?: number;
};

export const ListVolumesInput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type ListVolumesOutput = {
  readonly GatewayARN?: string;
  readonly Marker?: string;
  readonly VolumeInfos?: globalThis.ReadonlyArray<VolumeInfo>;
};

export const ListVolumesOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  VolumeInfos: Schema.optionalKey(Schema.Array(VolumeInfo)),
});

export type NotifyWhenUploadedInput = { readonly FileShareARN: string };

export const NotifyWhenUploadedInput = Schema.Struct({
  FileShareARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type NotifyWhenUploadedOutput = {
  readonly FileShareARN?: string;
  readonly NotificationId?: string;
};

export const NotifyWhenUploadedOutput = Schema.Struct({
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  NotificationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type RefreshCacheInput = {
  readonly FileShareARN: string;
  readonly FolderList?: globalThis.ReadonlyArray<string>;
  readonly Recursive?: boolean;
};

export const RefreshCacheInput = Schema.Struct({
  FileShareARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  FolderList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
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
  ),
  Recursive: Schema.optionalKey(Schema.Boolean),
});

export type RefreshCacheOutput = {
  readonly FileShareARN?: string;
  readonly NotificationId?: string;
};

export const RefreshCacheOutput = Schema.Struct({
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  NotificationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type RemoveTagsFromResourceInput = {
  readonly ResourceARN: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const RemoveTagsFromResourceInput = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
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
  ),
});

export type RemoveTagsFromResourceOutput = { readonly ResourceARN?: string };

export const RemoveTagsFromResourceOutput = Schema.Struct({
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type ResetCacheInput = { readonly GatewayARN: string };

export const ResetCacheInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type ResetCacheOutput = { readonly GatewayARN?: string };

export const ResetCacheOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type RetrieveTapeArchiveInput = {
  readonly TapeARN: string;
  readonly GatewayARN: string;
};

export const RetrieveTapeArchiveInput = Schema.Struct({
  TapeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      }),
    ),
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type RetrieveTapeArchiveOutput = { readonly TapeARN?: string };

export const RetrieveTapeArchiveOutput = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
});

export type RetrieveTapeRecoveryPointInput = {
  readonly TapeARN: string;
  readonly GatewayARN: string;
};

export const RetrieveTapeRecoveryPointInput = Schema.Struct({
  TapeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      }),
    ),
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type RetrieveTapeRecoveryPointOutput = { readonly TapeARN?: string };

export const RetrieveTapeRecoveryPointOutput = Schema.Struct({
  TapeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
        }),
      ),
  ),
});

export type SetLocalConsolePasswordInput = {
  readonly GatewayARN: string;
  readonly LocalConsolePassword: string;
};

export const SetLocalConsolePasswordInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  LocalConsolePassword: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
});

export type SetLocalConsolePasswordOutput = { readonly GatewayARN?: string };

export const SetLocalConsolePasswordOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type SetSMBGuestPasswordInput = {
  readonly GatewayARN: string;
  readonly Password: string;
};

export const SetSMBGuestPasswordInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  Password: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
});

export type SetSMBGuestPasswordOutput = { readonly GatewayARN?: string };

export const SetSMBGuestPasswordOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type ShutdownGatewayInput = { readonly GatewayARN: string };

export const ShutdownGatewayInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type ShutdownGatewayOutput = { readonly GatewayARN?: string };

export const ShutdownGatewayOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type StartAvailabilityMonitorTestInput = { readonly GatewayARN: string };

export const StartAvailabilityMonitorTestInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type StartAvailabilityMonitorTestOutput = {
  readonly GatewayARN?: string;
};

export const StartAvailabilityMonitorTestOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type StartCacheReportInput = {
  readonly FileShareARN: string;
  readonly Role: string;
  readonly LocationARN: string;
  readonly BucketRegion: string;
  readonly VPCEndpointDNSName?: string;
  readonly InclusionFilters?: globalThis.ReadonlyArray<CacheReportFilter>;
  readonly ExclusionFilters?: globalThis.ReadonlyArray<CacheReportFilter>;
  readonly ClientToken: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const StartCacheReportInput = Schema.Struct({
  FileShareARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  Role: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
      }),
    ),
  LocationARN: Schema.String.check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1400).annotate({
      expected: "a string with at most 1400 code points",
    }),
  ),
  BucketRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(25).annotate({
      expected: "a string with at most 25 code points",
    }),
  ),
  VPCEndpointDNSName: Schema.optionalKey(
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
            "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
        }),
      ),
  ),
  InclusionFilters: Schema.optionalKey(Schema.Array(CacheReportFilter)),
  ExclusionFilters: Schema.optionalKey(Schema.Array(CacheReportFilter)),
  ClientToken: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type StartCacheReportOutput = { readonly CacheReportARN?: string };

export const StartCacheReportOutput = Schema.Struct({
  CacheReportARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type StartGatewayInput = { readonly GatewayARN: string };

export const StartGatewayInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type StartGatewayOutput = { readonly GatewayARN?: string };

export const StartGatewayOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateAutomaticTapeCreationPolicyInput = {
  readonly AutomaticTapeCreationRules: globalThis.ReadonlyArray<AutomaticTapeCreationRule>;
  readonly GatewayARN: string;
};

export const UpdateAutomaticTapeCreationPolicyInput = Schema.Struct({
  AutomaticTapeCreationRules: Schema.Array(AutomaticTapeCreationRule)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type UpdateAutomaticTapeCreationPolicyOutput = {
  readonly GatewayARN?: string;
};

export const UpdateAutomaticTapeCreationPolicyOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateBandwidthRateLimitInput = {
  readonly GatewayARN: string;
  readonly AverageUploadRateLimitInBitsPerSec?: number;
  readonly AverageDownloadRateLimitInBitsPerSec?: number;
};

export const UpdateBandwidthRateLimitInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  AverageUploadRateLimitInBitsPerSec: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(51200).annotate({
          expected: "a value greater than or equal to 51200",
        }),
      ),
  ),
  AverageDownloadRateLimitInBitsPerSec: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(102400).annotate({
          expected: "a value greater than or equal to 102400",
        }),
      ),
  ),
});

export type UpdateBandwidthRateLimitOutput = { readonly GatewayARN?: string };

export const UpdateBandwidthRateLimitOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateBandwidthRateLimitScheduleInput = {
  readonly GatewayARN: string;
  readonly BandwidthRateLimitIntervals: globalThis.ReadonlyArray<BandwidthRateLimitInterval>;
};

export const UpdateBandwidthRateLimitScheduleInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  BandwidthRateLimitIntervals: Schema.Array(BandwidthRateLimitInterval)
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
});

export type UpdateBandwidthRateLimitScheduleOutput = {
  readonly GatewayARN?: string;
};

export const UpdateBandwidthRateLimitScheduleOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateChapCredentialsInput = {
  readonly TargetARN: string;
  readonly SecretToAuthenticateInitiator: string;
  readonly InitiatorName: string;
  readonly SecretToAuthenticateTarget?: string;
};

export const UpdateChapCredentialsInput = Schema.Struct({
  TargetARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(800).annotate({
      expected: "a string with at most 800 code points",
    }),
  ),
  SecretToAuthenticateInitiator: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  InitiatorName: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z:.-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z:.-]+$",
      }),
    ),
  SecretToAuthenticateTarget: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
  ),
});

export type UpdateChapCredentialsOutput = {
  readonly TargetARN?: string;
  readonly InitiatorName?: string;
};

export const UpdateChapCredentialsOutput = Schema.Struct({
  TargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(800).annotate({
        expected: "a string with at most 800 code points",
      }),
    ),
  ),
  InitiatorName: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z:.-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[0-9a-z:.-]+$" },
        ),
      ),
  ),
});

export type UpdateFileSystemAssociationInput = {
  readonly FileSystemAssociationARN: string;
  readonly UserName?: string;
  readonly Password?: string;
  readonly AuditDestinationARN?: string;
  readonly CacheAttributes?: CacheAttributes;
};

export const UpdateFileSystemAssociationInput = Schema.Struct({
  FileSystemAssociationARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  UserName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^\\w[\\w\\.\\- ]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\w[\\w\\.\\- ]*$",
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
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[ -~]+$",
        }),
      ),
  ),
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CacheAttributes: Schema.optionalKey(CacheAttributes),
});

export type UpdateFileSystemAssociationOutput = {
  readonly FileSystemAssociationARN?: string;
};

export const UpdateFileSystemAssociationOutput = Schema.Struct({
  FileSystemAssociationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateGatewayInformationInput = {
  readonly GatewayARN: string;
  readonly GatewayName?: string;
  readonly GatewayTimezone?: string;
  readonly CloudWatchLogGroupARN?: string;
  readonly GatewayCapacity?: GatewayCapacity;
};

export const UpdateGatewayInformationInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  GatewayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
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
            "^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
        }),
      ),
  ),
  GatewayTimezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10).annotate({
        expected: "a string with at most 10 code points",
      }),
    ),
  ),
  CloudWatchLogGroupARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(562).annotate({
        expected: "a string with at most 562 code points",
      }),
    ),
  ),
  GatewayCapacity: Schema.optionalKey(GatewayCapacity),
});

export type UpdateGatewayInformationOutput = {
  readonly GatewayARN?: string;
  readonly GatewayName?: string;
};

export const UpdateGatewayInformationOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  GatewayName: Schema.optionalKey(Schema.String),
});

export type UpdateGatewaySoftwareNowInput = { readonly GatewayARN: string };

export const UpdateGatewaySoftwareNowInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
});

export type UpdateGatewaySoftwareNowOutput = { readonly GatewayARN?: string };

export const UpdateGatewaySoftwareNowOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateMaintenanceStartTimeInput = {
  readonly GatewayARN: string;
  readonly HourOfDay?: number;
  readonly MinuteOfHour?: number;
  readonly DayOfWeek?: number;
  readonly DayOfMonth?: number;
  readonly SoftwareUpdatePreferences?: SoftwareUpdatePreferences;
};

export const UpdateMaintenanceStartTimeInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  HourOfDay: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
  ),
  MinuteOfHour: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(59).annotate({
          expected: "a value less than or equal to 59",
        }),
      ),
  ),
  DayOfWeek: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  DayOfMonth: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(28).annotate({
          expected: "a value less than or equal to 28",
        }),
      ),
  ),
  SoftwareUpdatePreferences: Schema.optionalKey(SoftwareUpdatePreferences),
});

export type UpdateMaintenanceStartTimeOutput = { readonly GatewayARN?: string };

export const UpdateMaintenanceStartTimeOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateNFSFileShareInput = {
  readonly FileShareARN: string;
  readonly EncryptionType?: EncryptionType;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly NFSFileShareDefaults?: NFSFileShareDefaults;
  readonly DefaultStorageClass?: string;
  readonly ObjectACL?: ObjectACL;
  readonly ClientList?: globalThis.ReadonlyArray<string>;
  readonly Squash?: string;
  readonly ReadOnly?: boolean;
  readonly GuessMIMETypeEnabled?: boolean;
  readonly RequesterPays?: boolean;
  readonly FileShareName?: string;
  readonly CacheAttributes?: CacheAttributes;
  readonly NotificationPolicy?: string;
  readonly AuditDestinationARN?: string;
};

export const UpdateNFSFileShareInput = Schema.Struct({
  FileShareARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  EncryptionType: Schema.optionalKey(EncryptionType),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  NFSFileShareDefaults: Schema.optionalKey(NFSFileShareDefaults),
  DefaultStorageClass: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  ObjectACL: Schema.optionalKey(ObjectACL),
  ClientList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(?:(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(?:\\/(?:[0-9]|[1-2][0-9]|3[0-2]))?$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})(?:\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9]))?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?:(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(?:\\/(?:[0-9]|[1-2][0-9]|3[0-2]))?$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})(?:\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9]))?$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  Squash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(15).annotate({
        expected: "a string with at most 15 code points",
      }),
    ),
  ),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
  RequesterPays: Schema.optionalKey(Schema.Boolean),
  FileShareName: Schema.optionalKey(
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
  CacheAttributes: Schema.optionalKey(CacheAttributes),
  NotificationPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp('^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$', "u"),
        ).annotate({
          expected:
            'a string matching the RegExp ^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$',
        }),
      ),
  ),
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type UpdateNFSFileShareOutput = { readonly FileShareARN?: string };

export const UpdateNFSFileShareOutput = Schema.Struct({
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateSMBFileShareInput = {
  readonly FileShareARN: string;
  readonly EncryptionType?: EncryptionType;
  readonly KMSEncrypted?: boolean;
  readonly KMSKey?: string;
  readonly DefaultStorageClass?: string;
  readonly ObjectACL?: ObjectACL;
  readonly ReadOnly?: boolean;
  readonly GuessMIMETypeEnabled?: boolean;
  readonly RequesterPays?: boolean;
  readonly SMBACLEnabled?: boolean;
  readonly AccessBasedEnumeration?: boolean;
  readonly AdminUserList?: globalThis.ReadonlyArray<string>;
  readonly ValidUserList?: globalThis.ReadonlyArray<string>;
  readonly InvalidUserList?: globalThis.ReadonlyArray<string>;
  readonly AuditDestinationARN?: string;
  readonly CaseSensitivity?: CaseSensitivity;
  readonly FileShareName?: string;
  readonly CacheAttributes?: CacheAttributes;
  readonly NotificationPolicy?: string;
  readonly OplocksEnabled?: boolean;
};

export const UpdateSMBFileShareInput = Schema.Struct({
  FileShareARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  EncryptionType: Schema.optionalKey(EncryptionType),
  KMSEncrypted: Schema.optionalKey(Schema.Boolean),
  KMSKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
        }),
      ),
  ),
  DefaultStorageClass: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  ObjectACL: Schema.optionalKey(ObjectACL),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
  RequesterPays: Schema.optionalKey(Schema.Boolean),
  SMBACLEnabled: Schema.optionalKey(Schema.Boolean),
  AccessBasedEnumeration: Schema.optionalKey(Schema.Boolean),
  AdminUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  ValidUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  InvalidUserList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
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
  AuditDestinationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CaseSensitivity: Schema.optionalKey(CaseSensitivity),
  FileShareName: Schema.optionalKey(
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
  CacheAttributes: Schema.optionalKey(CacheAttributes),
  NotificationPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp('^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$', "u"),
        ).annotate({
          expected:
            'a string matching the RegExp ^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$',
        }),
      ),
  ),
  OplocksEnabled: Schema.optionalKey(Schema.Boolean),
});

export type UpdateSMBFileShareOutput = { readonly FileShareARN?: string };

export const UpdateSMBFileShareOutput = Schema.Struct({
  FileShareARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateSMBFileShareVisibilityInput = {
  readonly GatewayARN: string;
  readonly FileSharesVisible: boolean;
};

export const UpdateSMBFileShareVisibilityInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  FileSharesVisible: Schema.Boolean,
});

export type UpdateSMBFileShareVisibilityOutput = {
  readonly GatewayARN?: string;
};

export const UpdateSMBFileShareVisibilityOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateSMBLocalGroupsInput = {
  readonly GatewayARN: string;
  readonly SMBLocalGroups: SMBLocalGroups;
};

export const UpdateSMBLocalGroupsInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  SMBLocalGroups: SMBLocalGroups,
});

export type UpdateSMBLocalGroupsOutput = { readonly GatewayARN?: string };

export const UpdateSMBLocalGroupsOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateSMBSecurityStrategyInput = {
  readonly GatewayARN: string;
  readonly SMBSecurityStrategy: SMBSecurityStrategy;
};

export const UpdateSMBSecurityStrategyInput = Schema.Struct({
  GatewayARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  SMBSecurityStrategy: SMBSecurityStrategy,
});

export type UpdateSMBSecurityStrategyOutput = { readonly GatewayARN?: string };

export const UpdateSMBSecurityStrategyOutput = Schema.Struct({
  GatewayARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});

export type UpdateSnapshotScheduleInput = {
  readonly VolumeARN: string;
  readonly StartAt: number;
  readonly RecurrenceInHours: number;
  readonly Description?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const UpdateSnapshotScheduleInput = Schema.Struct({
  VolumeARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      }),
    ),
  StartAt: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
  RecurrenceInHours: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(24).annotate({
        expected: "a value less than or equal to 24",
      }),
    ),
  Description: Schema.optionalKey(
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
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type UpdateSnapshotScheduleOutput = { readonly VolumeARN?: string };

export const UpdateSnapshotScheduleOutput = Schema.Struct({
  VolumeARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
        }),
      ),
  ),
});

export type UpdateVTLDeviceTypeInput = {
  readonly VTLDeviceARN: string;
  readonly DeviceType: string;
};

export const UpdateVTLDeviceTypeInput = Schema.Struct({
  VTLDeviceARN: Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  ),
  DeviceType: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
});

export type UpdateVTLDeviceTypeOutput = { readonly VTLDeviceARN?: string };

export const UpdateVTLDeviceTypeOutput = Schema.Struct({
  VTLDeviceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
});
