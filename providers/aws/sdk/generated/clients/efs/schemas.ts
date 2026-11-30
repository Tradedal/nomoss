// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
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
        new globalThis.RegExp(
          "^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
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

export type PosixUser = {
  readonly Uid: number;
  readonly Gid: number;
  readonly SecondaryGids?: globalThis.ReadonlyArray<number>;
};

export const PosixUser = Schema.Struct({
  Uid: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(4294967295).annotate({
      expected: "a value less than or equal to 4294967295",
    }),
  ),
  Gid: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(4294967295).annotate({
      expected: "a value less than or equal to 4294967295",
    }),
  ),
  SecondaryGids: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.Finite.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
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
          Schema.isMaxLength(16).annotate({
            expected: "a value with a length of at most 16",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "PosixUser" });

export type CreationInfo = {
  readonly OwnerUid: number;
  readonly OwnerGid: number;
  readonly Permissions: string;
};

export const CreationInfo = Schema.Struct({
  OwnerUid: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(4294967295).annotate({
      expected: "a value less than or equal to 4294967295",
    }),
  ),
  OwnerGid: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(4294967295).annotate({
      expected: "a value less than or equal to 4294967295",
    }),
  ),
  Permissions: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(4).annotate({
        expected: "a string with at most 4 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-7]{3,4}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-7]{3,4}$",
      }),
    ),
}).annotate({ identifier: "CreationInfo" });

export type RootDirectory = {
  readonly Path?: string;
  readonly CreationInfo?: CreationInfo;
};

export const RootDirectory = Schema.Struct({
  Path: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^(\\/|(\\/(?!\\.)[^$#<>;`|&?{}^*/\\n]+){1,4})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\/|(\\/(?!\\.)[^$#<>;`|&?{}^*/\\n]+){1,4})$",
          }),
        ),
    ),
  ),
  CreationInfo: Schema.optionalKey(optionalRestJsonMember(CreationInfo)),
}).annotate({ identifier: "RootDirectory" });

export type LifeCycleState =
  | "creating"
  | "available"
  | "updating"
  | "deleting"
  | "deleted"
  | "error"
  | string;

export const LifeCycleState = Schema.Union([
  Schema.Literal("creating"),
  Schema.Literal("available"),
  Schema.Literal("updating"),
  Schema.Literal("deleting"),
  Schema.Literal("deleted"),
  Schema.Literal("error"),
  Schema.String,
]).annotate({ identifier: "LifeCycleState" });

export type PerformanceMode = "generalPurpose" | "maxIO" | string;

export const PerformanceMode = Schema.Union([
  Schema.Literal("generalPurpose"),
  Schema.Literal("maxIO"),
  Schema.String,
]).annotate({ identifier: "PerformanceMode" });

export type ThroughputMode = "bursting" | "provisioned" | "elastic" | string;

export const ThroughputMode = Schema.Union([
  Schema.Literal("bursting"),
  Schema.Literal("provisioned"),
  Schema.Literal("elastic"),
  Schema.String,
]).annotate({ identifier: "ThroughputMode" });

export type FileSystemSize = {
  readonly Value: number;
  readonly Timestamp?: number;
  readonly ValueInIA?: number;
  readonly ValueInStandard?: number;
  readonly ValueInArchive?: number;
};

export const FileSystemSize = Schema.Struct({
  Value: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  Timestamp: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  ValueInIA: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  ),
  ValueInStandard: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  ),
  ValueInArchive: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "FileSystemSize" });

export type ReplicationOverwriteProtection =
  | "ENABLED"
  | "DISABLED"
  | "REPLICATING"
  | string;

export const ReplicationOverwriteProtection = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("DISABLED"),
  Schema.Literal("REPLICATING"),
  Schema.String,
]).annotate({ identifier: "ReplicationOverwriteProtection" });

export type FileSystemProtectionDescription = {
  readonly ReplicationOverwriteProtection?: ReplicationOverwriteProtection;
};

export const FileSystemProtectionDescription = Schema.Struct({
  ReplicationOverwriteProtection: Schema.optionalKey(
    optionalRestJsonMember(ReplicationOverwriteProtection),
  ),
}).annotate({ identifier: "FileSystemProtectionDescription" });

export type IpAddressType = "IPV4_ONLY" | "IPV6_ONLY" | "DUAL_STACK" | string;

export const IpAddressType = Schema.Union([
  Schema.Literal("IPV4_ONLY"),
  Schema.Literal("IPV6_ONLY"),
  Schema.Literal("DUAL_STACK"),
  Schema.String,
]).annotate({ identifier: "IpAddressType" });

export type DestinationToCreate = {
  readonly Region?: string;
  readonly AvailabilityZoneName?: string;
  readonly KmsKeyId?: string;
  readonly FileSystemId?: string;
  readonly RoleArn?: string;
};

export const DestinationToCreate = Schema.Struct({
  Region: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
          }),
        ),
    ),
  ),
  AvailabilityZoneName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  KmsKeyId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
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
              "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
          }),
        ),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  RoleArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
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
              "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "DestinationToCreate" });

export type ReplicationStatus =
  | "ENABLED"
  | "ENABLING"
  | "DELETING"
  | "ERROR"
  | "PAUSED"
  | "PAUSING"
  | string;

export const ReplicationStatus = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("ENABLING"),
  Schema.Literal("DELETING"),
  Schema.Literal("ERROR"),
  Schema.Literal("PAUSED"),
  Schema.Literal("PAUSING"),
  Schema.String,
]).annotate({ identifier: "ReplicationStatus" });

export type Destination = {
  readonly Status: ReplicationStatus;
  readonly FileSystemId: string;
  readonly Region: string;
  readonly LastReplicatedTimestamp?: number;
  readonly OwnerId?: string;
  readonly StatusMessage?: string;
  readonly RoleArn?: string;
};

export const Destination = Schema.Struct({
  Status: ReplicationStatus,
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  Region: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
      }),
    ),
  LastReplicatedTimestamp: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  OwnerId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
          }),
        ),
    ),
  ),
  StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RoleArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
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
              "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "Destination" });

export type DeletionMode =
  | "ALL_CONFIGURATIONS"
  | "LOCAL_CONFIGURATION_ONLY"
  | string;

export const DeletionMode = Schema.Union([
  Schema.Literal("ALL_CONFIGURATIONS"),
  Schema.Literal("LOCAL_CONFIGURATION_ONLY"),
  Schema.String,
]).annotate({ identifier: "DeletionMode" });

export type AccessPointDescription = {
  readonly ClientToken?: string;
  readonly Name?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AccessPointId?: string;
  readonly AccessPointArn?: string;
  readonly FileSystemId?: string;
  readonly PosixUser?: PosixUser;
  readonly RootDirectory?: RootDirectory;
  readonly OwnerId?: string;
  readonly LifeCycleState?: LifeCycleState;
};

export const AccessPointDescription = Schema.Struct({
  ClientToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
  AccessPointId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  AccessPointArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
          }),
        ),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  PosixUser: Schema.optionalKey(optionalRestJsonMember(PosixUser)),
  RootDirectory: Schema.optionalKey(optionalRestJsonMember(RootDirectory)),
  OwnerId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
          }),
        ),
    ),
  ),
  LifeCycleState: Schema.optionalKey(optionalRestJsonMember(LifeCycleState)),
}).annotate({ identifier: "AccessPointDescription" });

export type ResourceIdType = "LONG_ID" | "SHORT_ID" | string;

export const ResourceIdType = Schema.Union([
  Schema.Literal("LONG_ID"),
  Schema.Literal("SHORT_ID"),
  Schema.String,
]).annotate({ identifier: "ResourceIdType" });

export type Resource = "FILE_SYSTEM" | "MOUNT_TARGET" | string;

export const Resource = Schema.Union([
  Schema.Literal("FILE_SYSTEM"),
  Schema.Literal("MOUNT_TARGET"),
  Schema.String,
]).annotate({ identifier: "Resource" });

export type ResourceIdPreference = {
  readonly ResourceIdType?: ResourceIdType;
  readonly Resources?: globalThis.ReadonlyArray<Resource>;
};

export const ResourceIdPreference = Schema.Struct({
  ResourceIdType: Schema.optionalKey(optionalRestJsonMember(ResourceIdType)),
  Resources: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Resource))),
}).annotate({ identifier: "ResourceIdPreference" });

export type Status = "ENABLED" | "ENABLING" | "DISABLED" | "DISABLING" | string;

export const Status = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("ENABLING"),
  Schema.Literal("DISABLED"),
  Schema.Literal("DISABLING"),
  Schema.String,
]).annotate({ identifier: "Status" });

export type BackupPolicy = { readonly Status: Status };

export const BackupPolicy = Schema.Struct({ Status: Status }).annotate({
  identifier: "BackupPolicy",
});

export type FileSystemDescription = {
  readonly OwnerId: string;
  readonly CreationToken: string;
  readonly FileSystemId: string;
  readonly FileSystemArn?: string;
  readonly CreationTime: number;
  readonly LifeCycleState: LifeCycleState;
  readonly Name?: string;
  readonly NumberOfMountTargets: number;
  readonly SizeInBytes: FileSystemSize;
  readonly PerformanceMode: PerformanceMode;
  readonly Encrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly ThroughputMode?: ThroughputMode;
  readonly ProvisionedThroughputInMibps?: number;
  readonly AvailabilityZoneName?: string;
  readonly AvailabilityZoneId?: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly FileSystemProtection?: FileSystemProtectionDescription;
};

export const FileSystemDescription = Schema.Struct({
  OwnerId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(14).annotate({
        expected: "a string with at most 14 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
      }),
    ),
  CreationToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  FileSystemArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  LifeCycleState: LifeCycleState,
  Name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
    ),
  ),
  NumberOfMountTargets: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  SizeInBytes: FileSystemSize,
  PerformanceMode: PerformanceMode,
  Encrypted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  KmsKeyId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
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
              "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
          }),
        ),
    ),
  ),
  ThroughputMode: Schema.optionalKey(optionalRestJsonMember(ThroughputMode)),
  ProvisionedThroughputInMibps: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
  ),
  AvailabilityZoneName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  AvailabilityZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Tags: Schema.Array(Tag),
  FileSystemProtection: Schema.optionalKey(
    optionalRestJsonMember(FileSystemProtectionDescription),
  ),
}).annotate({ identifier: "FileSystemDescription" });

export type TransitionToIARules =
  | "AFTER_7_DAYS"
  | "AFTER_14_DAYS"
  | "AFTER_30_DAYS"
  | "AFTER_60_DAYS"
  | "AFTER_90_DAYS"
  | "AFTER_1_DAY"
  | "AFTER_180_DAYS"
  | "AFTER_270_DAYS"
  | "AFTER_365_DAYS"
  | string;

export const TransitionToIARules = Schema.Union([
  Schema.Literal("AFTER_7_DAYS"),
  Schema.Literal("AFTER_14_DAYS"),
  Schema.Literal("AFTER_30_DAYS"),
  Schema.Literal("AFTER_60_DAYS"),
  Schema.Literal("AFTER_90_DAYS"),
  Schema.Literal("AFTER_1_DAY"),
  Schema.Literal("AFTER_180_DAYS"),
  Schema.Literal("AFTER_270_DAYS"),
  Schema.Literal("AFTER_365_DAYS"),
  Schema.String,
]).annotate({ identifier: "TransitionToIARules" });

export type TransitionToPrimaryStorageClassRules = "AFTER_1_ACCESS";

export const TransitionToPrimaryStorageClassRules = Schema.Literal(
  "AFTER_1_ACCESS",
).annotate({ identifier: "TransitionToPrimaryStorageClassRules" });

export type TransitionToArchiveRules =
  | "AFTER_1_DAY"
  | "AFTER_7_DAYS"
  | "AFTER_14_DAYS"
  | "AFTER_30_DAYS"
  | "AFTER_60_DAYS"
  | "AFTER_90_DAYS"
  | "AFTER_180_DAYS"
  | "AFTER_270_DAYS"
  | "AFTER_365_DAYS"
  | string;

export const TransitionToArchiveRules = Schema.Union([
  Schema.Literal("AFTER_1_DAY"),
  Schema.Literal("AFTER_7_DAYS"),
  Schema.Literal("AFTER_14_DAYS"),
  Schema.Literal("AFTER_30_DAYS"),
  Schema.Literal("AFTER_60_DAYS"),
  Schema.Literal("AFTER_90_DAYS"),
  Schema.Literal("AFTER_180_DAYS"),
  Schema.Literal("AFTER_270_DAYS"),
  Schema.Literal("AFTER_365_DAYS"),
  Schema.String,
]).annotate({ identifier: "TransitionToArchiveRules" });

export type LifecyclePolicy = {
  readonly TransitionToIA?: TransitionToIARules;
  readonly TransitionToPrimaryStorageClass?: TransitionToPrimaryStorageClassRules;
  readonly TransitionToArchive?: TransitionToArchiveRules;
};

export const LifecyclePolicy = Schema.Struct({
  TransitionToIA: Schema.optionalKey(
    optionalRestJsonMember(TransitionToIARules),
  ),
  TransitionToPrimaryStorageClass: Schema.optionalKey(
    optionalRestJsonMember(TransitionToPrimaryStorageClassRules),
  ),
  TransitionToArchive: Schema.optionalKey(
    optionalRestJsonMember(TransitionToArchiveRules),
  ),
}).annotate({ identifier: "LifecyclePolicy" });

export type MountTargetDescription = {
  readonly OwnerId?: string;
  readonly MountTargetId: string;
  readonly FileSystemId: string;
  readonly SubnetId: string;
  readonly LifeCycleState: LifeCycleState;
  readonly IpAddress?: string;
  readonly Ipv6Address?: string;
  readonly NetworkInterfaceId?: string;
  readonly AvailabilityZoneId?: string;
  readonly AvailabilityZoneName?: string;
  readonly VpcId?: string;
};

export const MountTargetDescription = Schema.Struct({
  OwnerId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
          }),
        ),
    ),
  ),
  MountTargetId: Schema.String.check(
    Schema.isMinCodePoints(13).annotate({
      expected: "a string with at least 13 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^fsmt-[0-9a-f]{8,40}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^fsmt-[0-9a-f]{8,40}$",
      }),
    ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  SubnetId: Schema.String.check(
    Schema.isMinCodePoints(15).annotate({
      expected: "a string with at least 15 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^subnet-[0-9a-f]{8,40}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^subnet-[0-9a-f]{8,40}$",
      }),
    ),
  LifeCycleState: LifeCycleState,
  IpAddress: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
          }),
        ),
    ),
  ),
  Ipv6Address: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(39).annotate({
          expected: "a string with at most 39 code points",
        }),
      ),
    ),
  ),
  NetworkInterfaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AvailabilityZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AvailabilityZoneName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  VpcId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "MountTargetDescription" });

export type ReplicationConfigurationDescription = {
  readonly SourceFileSystemId: string;
  readonly SourceFileSystemRegion: string;
  readonly SourceFileSystemArn: string;
  readonly OriginalSourceFileSystemArn: string;
  readonly CreationTime: number;
  readonly Destinations: globalThis.ReadonlyArray<Destination>;
  readonly SourceFileSystemOwnerId?: string;
};

export const ReplicationConfigurationDescription = Schema.Struct({
  SourceFileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  SourceFileSystemRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
      }),
    ),
  SourceFileSystemArn: Schema.String,
  OriginalSourceFileSystemArn: Schema.String,
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Destinations: Schema.Array(Destination),
  SourceFileSystemOwnerId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "ReplicationConfigurationDescription" });

export type CreateAccessPointRequest = {
  readonly ClientToken: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly FileSystemId: string;
  readonly PosixUser?: PosixUser;
  readonly RootDirectory?: RootDirectory;
};

export const CreateAccessPointRequest = Schema.Struct({
  ClientToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
  Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  PosixUser: Schema.optionalKey(optionalRestJsonMember(PosixUser)),
  RootDirectory: Schema.optionalKey(optionalRestJsonMember(RootDirectory)),
});

export type CreateAccessPointResponseContent = {
  readonly ClientToken?: string;
  readonly Name?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AccessPointId?: string;
  readonly AccessPointArn?: string;
  readonly FileSystemId?: string;
  readonly PosixUser?: PosixUser;
  readonly RootDirectory?: RootDirectory;
  readonly OwnerId?: string;
  readonly LifeCycleState?: LifeCycleState;
};

export const CreateAccessPointResponseContent = Schema.Struct({
  ClientToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
  AccessPointId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  AccessPointArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
          }),
        ),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  PosixUser: Schema.optionalKey(optionalRestJsonMember(PosixUser)),
  RootDirectory: Schema.optionalKey(optionalRestJsonMember(RootDirectory)),
  OwnerId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
          }),
        ),
    ),
  ),
  LifeCycleState: Schema.optionalKey(optionalRestJsonMember(LifeCycleState)),
});

export type AccessPointAlreadyExists = {
  readonly ErrorCode: string;
  readonly Message?: string;
  readonly AccessPointId: string;
};

export const AccessPointAlreadyExists = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AccessPointId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
      }),
    ),
});

export type AccessPointLimitExceeded = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const AccessPointLimitExceeded = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type BadRequest = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const BadRequest = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type FileSystemNotFound = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const FileSystemNotFound = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type IncorrectFileSystemLifeCycleState = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const IncorrectFileSystemLifeCycleState = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InternalServerError = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const InternalServerError = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ThrottlingException = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const ThrottlingException = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateFileSystemRequest = {
  readonly CreationToken: string;
  readonly PerformanceMode?: PerformanceMode;
  readonly Encrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly ThroughputMode?: ThroughputMode;
  readonly ProvisionedThroughputInMibps?: number;
  readonly AvailabilityZoneName?: string;
  readonly Backup?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateFileSystemRequest = Schema.Struct({
  CreationToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
  PerformanceMode: Schema.optionalKey(optionalRestJsonMember(PerformanceMode)),
  Encrypted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  KmsKeyId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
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
              "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
          }),
        ),
    ),
  ),
  ThroughputMode: Schema.optionalKey(optionalRestJsonMember(ThroughputMode)),
  ProvisionedThroughputInMibps: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
  ),
  AvailabilityZoneName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  Backup: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
});

export type CreateFileSystemResponseContent = {
  readonly OwnerId: string;
  readonly CreationToken: string;
  readonly FileSystemId: string;
  readonly FileSystemArn?: string;
  readonly CreationTime: number;
  readonly LifeCycleState: LifeCycleState;
  readonly Name?: string;
  readonly NumberOfMountTargets: number;
  readonly SizeInBytes: FileSystemSize;
  readonly PerformanceMode: PerformanceMode;
  readonly Encrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly ThroughputMode?: ThroughputMode;
  readonly ProvisionedThroughputInMibps?: number;
  readonly AvailabilityZoneName?: string;
  readonly AvailabilityZoneId?: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly FileSystemProtection?: FileSystemProtectionDescription;
};

export const CreateFileSystemResponseContent = Schema.Struct({
  OwnerId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(14).annotate({
        expected: "a string with at most 14 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
      }),
    ),
  CreationToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  FileSystemArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  LifeCycleState: LifeCycleState,
  Name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
    ),
  ),
  NumberOfMountTargets: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  SizeInBytes: FileSystemSize,
  PerformanceMode: PerformanceMode,
  Encrypted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  KmsKeyId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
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
              "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
          }),
        ),
    ),
  ),
  ThroughputMode: Schema.optionalKey(optionalRestJsonMember(ThroughputMode)),
  ProvisionedThroughputInMibps: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
  ),
  AvailabilityZoneName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  AvailabilityZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Tags: Schema.Array(Tag),
  FileSystemProtection: Schema.optionalKey(
    optionalRestJsonMember(FileSystemProtectionDescription),
  ),
});

export type FileSystemAlreadyExists = {
  readonly ErrorCode: string;
  readonly Message?: string;
  readonly FileSystemId: string;
};

export const FileSystemAlreadyExists = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
});

export type FileSystemLimitExceeded = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const FileSystemLimitExceeded = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InsufficientThroughputCapacity = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const InsufficientThroughputCapacity = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ThroughputLimitExceeded = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const ThroughputLimitExceeded = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UnsupportedAvailabilityZone = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const UnsupportedAvailabilityZone = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateMountTargetRequest = {
  readonly FileSystemId: string;
  readonly SubnetId: string;
  readonly IpAddress?: string;
  readonly Ipv6Address?: string;
  readonly IpAddressType?: IpAddressType;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
};

export const CreateMountTargetRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  SubnetId: Schema.String.check(
    Schema.isMinCodePoints(15).annotate({
      expected: "a string with at least 15 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^subnet-[0-9a-f]{8,40}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^subnet-[0-9a-f]{8,40}$",
      }),
    ),
  IpAddress: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
          }),
        ),
    ),
  ),
  Ipv6Address: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(39).annotate({
          expected: "a string with at most 39 code points",
        }),
      ),
    ),
  ),
  IpAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
  SecurityGroups: Schema.optionalKey(
    optionalRestJsonMember(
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
              new globalThis.RegExp("^sg-[0-9a-f]{8,40}$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^sg-[0-9a-f]{8,40}$",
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
  ),
});

export type CreateMountTargetResponseContent = {
  readonly OwnerId?: string;
  readonly MountTargetId: string;
  readonly FileSystemId: string;
  readonly SubnetId: string;
  readonly LifeCycleState: LifeCycleState;
  readonly IpAddress?: string;
  readonly Ipv6Address?: string;
  readonly NetworkInterfaceId?: string;
  readonly AvailabilityZoneId?: string;
  readonly AvailabilityZoneName?: string;
  readonly VpcId?: string;
};

export const CreateMountTargetResponseContent = Schema.Struct({
  OwnerId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
          }),
        ),
    ),
  ),
  MountTargetId: Schema.String.check(
    Schema.isMinCodePoints(13).annotate({
      expected: "a string with at least 13 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^fsmt-[0-9a-f]{8,40}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^fsmt-[0-9a-f]{8,40}$",
      }),
    ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  SubnetId: Schema.String.check(
    Schema.isMinCodePoints(15).annotate({
      expected: "a string with at least 15 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^subnet-[0-9a-f]{8,40}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^subnet-[0-9a-f]{8,40}$",
      }),
    ),
  LifeCycleState: LifeCycleState,
  IpAddress: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
          }),
        ),
    ),
  ),
  Ipv6Address: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(39).annotate({
          expected: "a string with at most 39 code points",
        }),
      ),
    ),
  ),
  NetworkInterfaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AvailabilityZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AvailabilityZoneName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  VpcId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AvailabilityZonesMismatch = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const AvailabilityZonesMismatch = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type IpAddressInUse = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const IpAddressInUse = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type MountTargetConflict = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const MountTargetConflict = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type NetworkInterfaceLimitExceeded = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const NetworkInterfaceLimitExceeded = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type NoFreeAddressesInSubnet = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const NoFreeAddressesInSubnet = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SecurityGroupLimitExceeded = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const SecurityGroupLimitExceeded = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SecurityGroupNotFound = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const SecurityGroupNotFound = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SubnetNotFound = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const SubnetNotFound = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateReplicationConfigurationRequest = {
  readonly SourceFileSystemId: string;
  readonly Destinations: globalThis.ReadonlyArray<DestinationToCreate>;
};

export const CreateReplicationConfigurationRequest = Schema.Struct({
  SourceFileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  Destinations: Schema.Array(DestinationToCreate),
});

export type CreateReplicationConfigurationResponseContent = {
  readonly SourceFileSystemId: string;
  readonly SourceFileSystemRegion: string;
  readonly SourceFileSystemArn: string;
  readonly OriginalSourceFileSystemArn: string;
  readonly CreationTime: number;
  readonly Destinations: globalThis.ReadonlyArray<Destination>;
  readonly SourceFileSystemOwnerId?: string;
};

export const CreateReplicationConfigurationResponseContent = Schema.Struct({
  SourceFileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  SourceFileSystemRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
      }),
    ),
  SourceFileSystemArn: Schema.String,
  OriginalSourceFileSystemArn: Schema.String,
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Destinations: Schema.Array(Destination),
  SourceFileSystemOwnerId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
          }),
        ),
    ),
  ),
});

export type ConflictException = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const ConflictException = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ReplicationNotFound = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const ReplicationNotFound = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ValidationException = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const ValidationException = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateTagsRequest = {
  readonly FileSystemId: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const CreateTagsRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  Tags: Schema.Array(Tag),
});

export type DeleteAccessPointRequest = { readonly AccessPointId: string };

export const DeleteAccessPointRequest = Schema.Struct({
  AccessPointId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
      }),
    ),
});

export type AccessPointNotFound = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const AccessPointNotFound = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteFileSystemRequest = { readonly FileSystemId: string };

export const DeleteFileSystemRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
});

export type FileSystemInUse = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const FileSystemInUse = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteFileSystemPolicyRequest = { readonly FileSystemId: string };

export const DeleteFileSystemPolicyRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
});

export type DeleteMountTargetRequest = { readonly MountTargetId: string };

export const DeleteMountTargetRequest = Schema.Struct({
  MountTargetId: Schema.String.check(
    Schema.isMinCodePoints(13).annotate({
      expected: "a string with at least 13 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^fsmt-[0-9a-f]{8,40}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^fsmt-[0-9a-f]{8,40}$",
      }),
    ),
});

export type DependencyTimeout = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const DependencyTimeout = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type MountTargetNotFound = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const MountTargetNotFound = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteReplicationConfigurationRequest = {
  readonly SourceFileSystemId: string;
  readonly DeletionMode?: DeletionMode;
};

export const DeleteReplicationConfigurationRequest = Schema.Struct({
  SourceFileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  DeletionMode: Schema.optionalKey(optionalRestJsonMember(DeletionMode)),
});

export type DeleteTagsRequest = {
  readonly FileSystemId: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const DeleteTagsRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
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
          new globalThis.RegExp(
            "^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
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

export type DescribeAccessPointsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly AccessPointId?: string;
  readonly FileSystemId?: string;
};

export const DescribeAccessPointsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  AccessPointId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
});

export type DescribeAccessPointsResponseContent = {
  readonly AccessPoints?: globalThis.ReadonlyArray<AccessPointDescription>;
  readonly NextToken?: string;
};

export const DescribeAccessPointsResponseContent = Schema.Struct({
  AccessPoints: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AccessPointDescription)),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
});

export type DescribeAccountPreferencesRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeAccountPreferencesRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
});

export type DescribeAccountPreferencesResponseContent = {
  readonly ResourceIdPreference?: ResourceIdPreference;
  readonly NextToken?: string;
};

export const DescribeAccountPreferencesResponseContent = Schema.Struct({
  ResourceIdPreference: Schema.optionalKey(
    optionalRestJsonMember(ResourceIdPreference),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
});

export type DescribeBackupPolicyRequest = { readonly FileSystemId: string };

export const DescribeBackupPolicyRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
});

export type DescribeBackupPolicyResponseContent = {
  readonly BackupPolicy?: BackupPolicy;
};

export const DescribeBackupPolicyResponseContent = Schema.Struct({
  BackupPolicy: Schema.optionalKey(optionalRestJsonMember(BackupPolicy)),
});

export type PolicyNotFound = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const PolicyNotFound = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeFileSystemPolicyRequest = { readonly FileSystemId: string };

export const DescribeFileSystemPolicyRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
});

export type DescribeFileSystemPolicyResponseContent = {
  readonly FileSystemId?: string;
  readonly Policy?: string;
};

export const DescribeFileSystemPolicyResponseContent = Schema.Struct({
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  Policy: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(20000).annotate({
            expected: "a string with at most 20000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]+$",
          }),
        ),
    ),
  ),
});

export type DescribeFileSystemsRequest = {
  readonly MaxItems?: number;
  readonly Marker?: string;
  readonly CreationToken?: string;
  readonly FileSystemId?: string;
};

export const DescribeFileSystemsRequest = Schema.Struct({
  MaxItems: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  Marker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  CreationToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
});

export type DescribeFileSystemsResponseContent = {
  readonly Marker?: string;
  readonly FileSystems?: globalThis.ReadonlyArray<FileSystemDescription>;
  readonly NextMarker?: string;
};

export const DescribeFileSystemsResponseContent = Schema.Struct({
  Marker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  FileSystems: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(FileSystemDescription)),
  ),
  NextMarker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
});

export type DescribeLifecycleConfigurationRequest = {
  readonly FileSystemId: string;
};

export const DescribeLifecycleConfigurationRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
});

export type DescribeLifecycleConfigurationResponseContent = {
  readonly LifecyclePolicies?: globalThis.ReadonlyArray<LifecyclePolicy>;
};

export const DescribeLifecycleConfigurationResponseContent = Schema.Struct({
  LifecyclePolicies: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(LifecyclePolicy)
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
  ),
});

export type DescribeMountTargetSecurityGroupsRequest = {
  readonly MountTargetId: string;
};

export const DescribeMountTargetSecurityGroupsRequest = Schema.Struct({
  MountTargetId: Schema.String.check(
    Schema.isMinCodePoints(13).annotate({
      expected: "a string with at least 13 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^fsmt-[0-9a-f]{8,40}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^fsmt-[0-9a-f]{8,40}$",
      }),
    ),
});

export type DescribeMountTargetSecurityGroupsResponseContent = {
  readonly SecurityGroups: globalThis.ReadonlyArray<string>;
};

export const DescribeMountTargetSecurityGroupsResponseContent = Schema.Struct({
  SecurityGroups: Schema.Array(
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
          new globalThis.RegExp("^sg-[0-9a-f]{8,40}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^sg-[0-9a-f]{8,40}$",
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
});

export type IncorrectMountTargetState = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const IncorrectMountTargetState = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeMountTargetsRequest = {
  readonly MaxItems?: number;
  readonly Marker?: string;
  readonly FileSystemId?: string;
  readonly MountTargetId?: string;
  readonly AccessPointId?: string;
};

export const DescribeMountTargetsRequest = Schema.Struct({
  MaxItems: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  Marker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  MountTargetId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(13).annotate({
          expected: "a string with at least 13 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^fsmt-[0-9a-f]{8,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^fsmt-[0-9a-f]{8,40}$",
          }),
        ),
    ),
  ),
  AccessPointId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
});

export type DescribeMountTargetsResponseContent = {
  readonly Marker?: string;
  readonly MountTargets?: globalThis.ReadonlyArray<MountTargetDescription>;
  readonly NextMarker?: string;
};

export const DescribeMountTargetsResponseContent = Schema.Struct({
  Marker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  MountTargets: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(MountTargetDescription)),
  ),
  NextMarker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
});

export type DescribeReplicationConfigurationsRequest = {
  readonly FileSystemId?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeReplicationConfigurationsRequest = Schema.Struct({
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
});

export type DescribeReplicationConfigurationsResponseContent = {
  readonly Replications?: globalThis.ReadonlyArray<ReplicationConfigurationDescription>;
  readonly NextToken?: string;
};

export const DescribeReplicationConfigurationsResponseContent = Schema.Struct({
  Replications: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ReplicationConfigurationDescription)),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
});

export type DescribeTagsRequest = {
  readonly MaxItems?: number;
  readonly Marker?: string;
  readonly FileSystemId: string;
};

export const DescribeTagsRequest = Schema.Struct({
  MaxItems: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  Marker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
});

export type DescribeTagsResponseContent = {
  readonly Marker?: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly NextMarker?: string;
};

export const DescribeTagsResponseContent = Schema.Struct({
  Marker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  Tags: Schema.Array(Tag),
  NextMarker: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
});

export type ListTagsForResourceRequest = {
  readonly ResourceId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
});

export type ListTagsForResourceResponseContent = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextToken?: string;
};

export const ListTagsForResourceResponseContent = Schema.Struct({
  Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
});

export type ModifyMountTargetSecurityGroupsRequest = {
  readonly MountTargetId: string;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
};

export const ModifyMountTargetSecurityGroupsRequest = Schema.Struct({
  MountTargetId: Schema.String.check(
    Schema.isMinCodePoints(13).annotate({
      expected: "a string with at least 13 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^fsmt-[0-9a-f]{8,40}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^fsmt-[0-9a-f]{8,40}$",
      }),
    ),
  SecurityGroups: Schema.optionalKey(
    optionalRestJsonMember(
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
              new globalThis.RegExp("^sg-[0-9a-f]{8,40}$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^sg-[0-9a-f]{8,40}$",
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
  ),
});

export type PutAccountPreferencesRequest = {
  readonly ResourceIdType: ResourceIdType;
};

export const PutAccountPreferencesRequest = Schema.Struct({
  ResourceIdType: ResourceIdType,
});

export type PutAccountPreferencesResponseContent = {
  readonly ResourceIdPreference?: ResourceIdPreference;
};

export const PutAccountPreferencesResponseContent = Schema.Struct({
  ResourceIdPreference: Schema.optionalKey(
    optionalRestJsonMember(ResourceIdPreference),
  ),
});

export type PutBackupPolicyRequest = {
  readonly FileSystemId: string;
  readonly BackupPolicy: BackupPolicy;
};

export const PutBackupPolicyRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  BackupPolicy: BackupPolicy,
});

export type PutBackupPolicyResponseContent = {
  readonly BackupPolicy?: BackupPolicy;
};

export const PutBackupPolicyResponseContent = Schema.Struct({
  BackupPolicy: Schema.optionalKey(optionalRestJsonMember(BackupPolicy)),
});

export type PutFileSystemPolicyRequest = {
  readonly FileSystemId: string;
  readonly Policy: string;
  readonly BypassPolicyLockoutSafetyCheck?: boolean;
};

export const PutFileSystemPolicyRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  Policy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20000).annotate({
        expected: "a string with at most 20000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]+$",
      }),
    ),
  BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type PutFileSystemPolicyResponseContent = {
  readonly FileSystemId?: string;
  readonly Policy?: string;
};

export const PutFileSystemPolicyResponseContent = Schema.Struct({
  FileSystemId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          }),
        ),
    ),
  ),
  Policy: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(20000).annotate({
            expected: "a string with at most 20000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]+$",
          }),
        ),
    ),
  ),
});

export type InvalidPolicyException = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const InvalidPolicyException = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PutLifecycleConfigurationRequest = {
  readonly FileSystemId: string;
  readonly LifecyclePolicies: globalThis.ReadonlyArray<LifecyclePolicy>;
};

export const PutLifecycleConfigurationRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  LifecyclePolicies: Schema.Array(LifecyclePolicy)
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
});

export type PutLifecycleConfigurationResponseContent = {
  readonly LifecyclePolicies?: globalThis.ReadonlyArray<LifecyclePolicy>;
};

export const PutLifecycleConfigurationResponseContent = Schema.Struct({
  LifecyclePolicies: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(LifecyclePolicy)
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
  ),
});

export type TagResourceRequest = {
  readonly ResourceId: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
      }),
    ),
  Tags: Schema.Array(Tag),
});

export type UntagResourceRequest = {
  readonly ResourceId: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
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
          new globalThis.RegExp(
            "^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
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

export type UpdateFileSystemRequest = {
  readonly FileSystemId: string;
  readonly ThroughputMode?: ThroughputMode;
  readonly ProvisionedThroughputInMibps?: number;
};

export const UpdateFileSystemRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  ThroughputMode: Schema.optionalKey(optionalRestJsonMember(ThroughputMode)),
  ProvisionedThroughputInMibps: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
  ),
});

export type UpdateFileSystemResponseContent = {
  readonly OwnerId: string;
  readonly CreationToken: string;
  readonly FileSystemId: string;
  readonly FileSystemArn?: string;
  readonly CreationTime: number;
  readonly LifeCycleState: LifeCycleState;
  readonly Name?: string;
  readonly NumberOfMountTargets: number;
  readonly SizeInBytes: FileSystemSize;
  readonly PerformanceMode: PerformanceMode;
  readonly Encrypted?: boolean;
  readonly KmsKeyId?: string;
  readonly ThroughputMode?: ThroughputMode;
  readonly ProvisionedThroughputInMibps?: number;
  readonly AvailabilityZoneName?: string;
  readonly AvailabilityZoneId?: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly FileSystemProtection?: FileSystemProtectionDescription;
};

export const UpdateFileSystemResponseContent = Schema.Struct({
  OwnerId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(14).annotate({
        expected: "a string with at most 14 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$",
      }),
    ),
  CreationToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  FileSystemArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  LifeCycleState: LifeCycleState,
  Name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
    ),
  ),
  NumberOfMountTargets: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  SizeInBytes: FileSystemSize,
  PerformanceMode: PerformanceMode,
  Encrypted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  KmsKeyId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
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
              "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
          }),
        ),
    ),
  ),
  ThroughputMode: Schema.optionalKey(optionalRestJsonMember(ThroughputMode)),
  ProvisionedThroughputInMibps: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
  ),
  AvailabilityZoneName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  ),
  AvailabilityZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Tags: Schema.Array(Tag),
  FileSystemProtection: Schema.optionalKey(
    optionalRestJsonMember(FileSystemProtectionDescription),
  ),
});

export type TooManyRequests = {
  readonly ErrorCode: string;
  readonly Message?: string;
};

export const TooManyRequests = Schema.Struct({
  ErrorCode: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateFileSystemProtectionRequest = {
  readonly FileSystemId: string;
  readonly ReplicationOverwriteProtection?: ReplicationOverwriteProtection;
};

export const UpdateFileSystemProtectionRequest = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      }),
    ),
  ReplicationOverwriteProtection: Schema.optionalKey(
    optionalRestJsonMember(ReplicationOverwriteProtection),
  ),
});

export type UpdateFileSystemProtectionResponseContent = {
  readonly ReplicationOverwriteProtection?: ReplicationOverwriteProtection;
};

export const UpdateFileSystemProtectionResponseContent = Schema.Struct({
  ReplicationOverwriteProtection: Schema.optionalKey(
    optionalRestJsonMember(ReplicationOverwriteProtection),
  ),
});

export type ReplicationAlreadyExists = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const ReplicationAlreadyExists = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});
