// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type TagListEntry = { readonly Key: string; readonly Value?: string };

export const TagListEntry = Schema.Struct({
  Key: Schema.String.check(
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
        new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:/-]+$",
      }),
    ),
  Value: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "TagListEntry" });

export type AzureBlobAuthenticationType = "SAS" | "NONE";

export const AzureBlobAuthenticationType = Schema.Literals([
  "SAS",
  "NONE",
]).annotate({ identifier: "AzureBlobAuthenticationType" });

export type AzureBlobSasConfiguration = { readonly Token: string };

export const AzureBlobSasConfiguration = Schema.Struct({
  Token: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
}).annotate({ identifier: "AzureBlobSasConfiguration" });

export type AzureBlobType = "BLOCK";

export const AzureBlobType = Schema.Literal("BLOCK").annotate({
  identifier: "AzureBlobType",
});

export type AzureAccessTier = "HOT" | "COOL" | "ARCHIVE";

export const AzureAccessTier = Schema.Literals([
  "HOT",
  "COOL",
  "ARCHIVE",
]).annotate({ identifier: "AzureAccessTier" });

export type CmkSecretConfig = {
  readonly SecretArn?: string;
  readonly KmsKeyArn?: string;
};

export const CmkSecretConfig = Schema.Struct({
  SecretArn: Schema.optionalKey(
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
            "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z\\-0-9]+:[0-9]{12}:secret:.*|)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z\\-0-9]+:[0-9]{12}:secret:.*|)$",
        }),
      ),
  ),
  KmsKeyArn: Schema.optionalKey(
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
            "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z\\-0-9]+:[0-9]{12}:key\\/.*|)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z\\-0-9]+:[0-9]{12}:key\\/.*|)$",
        }),
      ),
  ),
}).annotate({ identifier: "CmkSecretConfig" });

export type CustomSecretConfig = {
  readonly SecretArn?: string;
  readonly SecretAccessRoleArn?: string;
};

export const CustomSecretConfig = Schema.Struct({
  SecretArn: Schema.optionalKey(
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
            "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z\\-0-9]+:[0-9]{12}:secret:.*|)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z\\-0-9]+:[0-9]{12}:secret:.*|)$",
        }),
      ),
  ),
  SecretAccessRoleArn: Schema.optionalKey(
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
            "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@_/-]+|)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@_/-]+|)$",
        }),
      ),
  ),
}).annotate({ identifier: "CustomSecretConfig" });

export type Ec2Config = {
  readonly SubnetArn: string;
  readonly SecurityGroupArns: globalThis.ReadonlyArray<string>;
};

export const Ec2Config = Schema.Struct({
  SubnetArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/subnet-[a-f0-9]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/subnet-[a-f0-9]+$",
      }),
    ),
  SecurityGroupArns: Schema.Array(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
}).annotate({ identifier: "Ec2Config" });

export type EfsInTransitEncryption = "NONE" | "TLS1_2";

export const EfsInTransitEncryption = Schema.Literals([
  "NONE",
  "TLS1_2",
]).annotate({ identifier: "EfsInTransitEncryption" });

export type NfsVersion = "AUTOMATIC" | "NFS3" | "NFS4_0" | "NFS4_1" | "NFS4_2";

export const NfsVersion = Schema.Literals([
  "AUTOMATIC",
  "NFS3",
  "NFS4_0",
  "NFS4_1",
  "NFS4_2",
]).annotate({ identifier: "NfsVersion" });

export type NfsMountOptions = { readonly Version?: NfsVersion };

export const NfsMountOptions = Schema.Struct({
  Version: Schema.optionalKey(NfsVersion),
}).annotate({ identifier: "NfsMountOptions" });

export type FsxProtocolNfs = { readonly MountOptions?: NfsMountOptions };

export const FsxProtocolNfs = Schema.Struct({
  MountOptions: Schema.optionalKey(NfsMountOptions),
}).annotate({ identifier: "FsxProtocolNfs" });

export type SmbVersion = "AUTOMATIC" | "SMB2" | "SMB3" | "SMB1" | "SMB2_0";

export const SmbVersion = Schema.Literals([
  "AUTOMATIC",
  "SMB2",
  "SMB3",
  "SMB1",
  "SMB2_0",
]).annotate({ identifier: "SmbVersion" });

export type SmbMountOptions = { readonly Version?: SmbVersion };

export const SmbMountOptions = Schema.Struct({
  Version: Schema.optionalKey(SmbVersion),
}).annotate({ identifier: "SmbMountOptions" });

export type ManagedSecretConfig = { readonly SecretArn?: string };

export const ManagedSecretConfig = Schema.Struct({
  SecretArn: Schema.optionalKey(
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
            "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z\\-0-9]+:[0-9]{12}:secret:.*|)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z\\-0-9]+:[0-9]{12}:secret:.*|)$",
        }),
      ),
  ),
}).annotate({ identifier: "ManagedSecretConfig" });

export type FsxProtocolSmb = {
  readonly Domain?: string;
  readonly MountOptions?: SmbMountOptions;
  readonly Password?: string;
  readonly User: string;
  readonly ManagedSecretConfig?: ManagedSecretConfig;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const FsxProtocolSmb = Schema.Struct({
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
        }),
      ),
  ),
  MountOptions: Schema.optionalKey(SmbMountOptions),
  Password: Schema.optionalKey(
    Schema.String.annotate({ default: "", format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{0,104}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{0,104}$",
        }),
      ),
  ),
  User: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(104).annotate({
        expected: "a string with at most 104 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
      }),
    ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
}).annotate({ identifier: "FsxProtocolSmb" });

export type FsxProtocol = {
  readonly NFS?: FsxProtocolNfs;
  readonly SMB?: FsxProtocolSmb;
};

export const FsxProtocol = Schema.Struct({
  NFS: Schema.optionalKey(FsxProtocolNfs),
  SMB: Schema.optionalKey(FsxProtocolSmb),
}).annotate({ identifier: "FsxProtocol" });

export type HdfsNameNode = { readonly Hostname: string; readonly Port: number };

export const HdfsNameNode = Schema.Struct({
  Hostname: Schema.String.check(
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
  Port: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(65536).annotate({
        expected: "a value less than or equal to 65536",
      }),
    ),
}).annotate({ identifier: "HdfsNameNode" });

export type HdfsRpcProtection =
  | "DISABLED"
  | "AUTHENTICATION"
  | "INTEGRITY"
  | "PRIVACY";

export const HdfsRpcProtection = Schema.Literals([
  "DISABLED",
  "AUTHENTICATION",
  "INTEGRITY",
  "PRIVACY",
]).annotate({ identifier: "HdfsRpcProtection" });

export type HdfsDataTransferProtection =
  | "DISABLED"
  | "AUTHENTICATION"
  | "INTEGRITY"
  | "PRIVACY";

export const HdfsDataTransferProtection = Schema.Literals([
  "DISABLED",
  "AUTHENTICATION",
  "INTEGRITY",
  "PRIVACY",
]).annotate({ identifier: "HdfsDataTransferProtection" });

export type QopConfiguration = {
  readonly RpcProtection?: HdfsRpcProtection;
  readonly DataTransferProtection?: HdfsDataTransferProtection;
};

export const QopConfiguration = Schema.Struct({
  RpcProtection: Schema.optionalKey(HdfsRpcProtection),
  DataTransferProtection: Schema.optionalKey(HdfsDataTransferProtection),
}).annotate({ identifier: "QopConfiguration" });

export type HdfsAuthenticationType = "SIMPLE" | "KERBEROS";

export const HdfsAuthenticationType = Schema.Literals([
  "SIMPLE",
  "KERBEROS",
]).annotate({ identifier: "HdfsAuthenticationType" });

export type OnPremConfig = {
  readonly AgentArns: globalThis.ReadonlyArray<string>;
};

export const OnPremConfig = Schema.Struct({
  AgentArns: Schema.Array(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(8).annotate({
        expected: "a value with a length of at most 8",
      }),
    ),
}).annotate({ identifier: "OnPremConfig" });

export type ObjectStorageServerProtocol = "HTTPS" | "HTTP";

export const ObjectStorageServerProtocol = Schema.Literals([
  "HTTPS",
  "HTTP",
]).annotate({ identifier: "ObjectStorageServerProtocol" });

export type S3StorageClass =
  | "STANDARD"
  | "STANDARD_IA"
  | "ONEZONE_IA"
  | "INTELLIGENT_TIERING"
  | "GLACIER"
  | "DEEP_ARCHIVE"
  | "OUTPOSTS"
  | "GLACIER_INSTANT_RETRIEVAL";

export const S3StorageClass = Schema.Literals([
  "STANDARD",
  "STANDARD_IA",
  "ONEZONE_IA",
  "INTELLIGENT_TIERING",
  "GLACIER",
  "DEEP_ARCHIVE",
  "OUTPOSTS",
  "GLACIER_INSTANT_RETRIEVAL",
]).annotate({ identifier: "S3StorageClass" });

export type S3Config = { readonly BucketAccessRoleArn: string };

export const S3Config = Schema.Struct({
  BucketAccessRoleArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
      }),
    ),
}).annotate({ identifier: "S3Config" });

export type SmbAuthenticationType = "NTLM" | "KERBEROS";

export const SmbAuthenticationType = Schema.Literals([
  "NTLM",
  "KERBEROS",
]).annotate({ identifier: "SmbAuthenticationType" });

export type VerifyMode =
  | "POINT_IN_TIME_CONSISTENT"
  | "ONLY_FILES_TRANSFERRED"
  | "NONE";

export const VerifyMode = Schema.Literals([
  "POINT_IN_TIME_CONSISTENT",
  "ONLY_FILES_TRANSFERRED",
  "NONE",
]).annotate({ identifier: "VerifyMode" });

export type OverwriteMode = "ALWAYS" | "NEVER";

export const OverwriteMode = Schema.Literals(["ALWAYS", "NEVER"]).annotate({
  identifier: "OverwriteMode",
});

export type Atime = "NONE" | "BEST_EFFORT";

export const Atime = Schema.Literals(["NONE", "BEST_EFFORT"]).annotate({
  identifier: "Atime",
});

export type Mtime = "NONE" | "PRESERVE";

export const Mtime = Schema.Literals(["NONE", "PRESERVE"]).annotate({
  identifier: "Mtime",
});

export type Uid = "NONE" | "INT_VALUE" | "NAME" | "BOTH";

export const Uid = Schema.Literals([
  "NONE",
  "INT_VALUE",
  "NAME",
  "BOTH",
]).annotate({ identifier: "Uid" });

export type Gid = "NONE" | "INT_VALUE" | "NAME" | "BOTH";

export const Gid = Schema.Literals([
  "NONE",
  "INT_VALUE",
  "NAME",
  "BOTH",
]).annotate({ identifier: "Gid" });

export type PreserveDeletedFiles = "PRESERVE" | "REMOVE";

export const PreserveDeletedFiles = Schema.Literals([
  "PRESERVE",
  "REMOVE",
]).annotate({ identifier: "PreserveDeletedFiles" });

export type PreserveDevices = "NONE" | "PRESERVE";

export const PreserveDevices = Schema.Literals(["NONE", "PRESERVE"]).annotate({
  identifier: "PreserveDevices",
});

export type PosixPermissions = "NONE" | "PRESERVE";

export const PosixPermissions = Schema.Literals(["NONE", "PRESERVE"]).annotate({
  identifier: "PosixPermissions",
});

export type TaskQueueing = "ENABLED" | "DISABLED";

export const TaskQueueing = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "TaskQueueing",
});

export type LogLevel = "OFF" | "BASIC" | "TRANSFER";

export const LogLevel = Schema.Literals(["OFF", "BASIC", "TRANSFER"]).annotate({
  identifier: "LogLevel",
});

export type TransferMode = "CHANGED" | "ALL";

export const TransferMode = Schema.Literals(["CHANGED", "ALL"]).annotate({
  identifier: "TransferMode",
});

export type SmbSecurityDescriptorCopyFlags =
  | "NONE"
  | "OWNER_DACL"
  | "OWNER_DACL_SACL";

export const SmbSecurityDescriptorCopyFlags = Schema.Literals([
  "NONE",
  "OWNER_DACL",
  "OWNER_DACL_SACL",
]).annotate({ identifier: "SmbSecurityDescriptorCopyFlags" });

export type ObjectTags = "PRESERVE" | "NONE";

export const ObjectTags = Schema.Literals(["PRESERVE", "NONE"]).annotate({
  identifier: "ObjectTags",
});

export type ObjectMetadata = "PRESERVE" | "NONE";

export const ObjectMetadata = Schema.Literals(["PRESERVE", "NONE"]).annotate({
  identifier: "ObjectMetadata",
});

export type Options = {
  readonly VerifyMode?: VerifyMode;
  readonly OverwriteMode?: OverwriteMode;
  readonly Atime?: Atime;
  readonly Mtime?: Mtime;
  readonly Uid?: Uid;
  readonly Gid?: Gid;
  readonly PreserveDeletedFiles?: PreserveDeletedFiles;
  readonly PreserveDevices?: PreserveDevices;
  readonly PosixPermissions?: PosixPermissions;
  readonly BytesPerSecond?: number;
  readonly TaskQueueing?: TaskQueueing;
  readonly LogLevel?: LogLevel;
  readonly TransferMode?: TransferMode;
  readonly SecurityDescriptorCopyFlags?: SmbSecurityDescriptorCopyFlags;
  readonly ObjectTags?: ObjectTags;
  readonly ObjectMetadata?: ObjectMetadata;
};

export const Options = Schema.Struct({
  VerifyMode: Schema.optionalKey(VerifyMode),
  OverwriteMode: Schema.optionalKey(OverwriteMode),
  Atime: Schema.optionalKey(Atime),
  Mtime: Schema.optionalKey(Mtime),
  Uid: Schema.optionalKey(Uid),
  Gid: Schema.optionalKey(Gid),
  PreserveDeletedFiles: Schema.optionalKey(PreserveDeletedFiles),
  PreserveDevices: Schema.optionalKey(PreserveDevices),
  PosixPermissions: Schema.optionalKey(PosixPermissions),
  BytesPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ),
  ),
  TaskQueueing: Schema.optionalKey(TaskQueueing),
  LogLevel: Schema.optionalKey(LogLevel),
  TransferMode: Schema.optionalKey(TransferMode),
  SecurityDescriptorCopyFlags: Schema.optionalKey(
    SmbSecurityDescriptorCopyFlags,
  ),
  ObjectTags: Schema.optionalKey(ObjectTags),
  ObjectMetadata: Schema.optionalKey(ObjectMetadata),
}).annotate({ identifier: "Options" });

export type FilterType = "SIMPLE_PATTERN";

export const FilterType = Schema.Literal("SIMPLE_PATTERN").annotate({
  identifier: "FilterType",
});

export type FilterRule = {
  readonly FilterType?: FilterType;
  readonly Value?: string;
};

export const FilterRule = Schema.Struct({
  FilterType: Schema.optionalKey(FilterType),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(102400).annotate({
          expected: "a string with at most 102400 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[^\\x00]+$",
        }),
      ),
  ),
}).annotate({ identifier: "FilterRule" });

export type ScheduleStatus = "ENABLED" | "DISABLED";

export const ScheduleStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate(
  { identifier: "ScheduleStatus" },
);

export type TaskSchedule = {
  readonly ScheduleExpression: string;
  readonly Status?: ScheduleStatus;
};

export const TaskSchedule = Schema.Struct({
  ScheduleExpression: Schema.String.check(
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
        new globalThis.RegExp(
          "^[a-zA-Z0-9 _\\*\\?,\\|\\^\\-\\/#\\s\\(\\)\\+]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9 _\\*\\?,\\|\\^\\-\\/#\\s\\(\\)\\+]*$",
      }),
    ),
  Status: Schema.optionalKey(ScheduleStatus),
}).annotate({ identifier: "TaskSchedule" });

export type ManifestAction = "TRANSFER";

export const ManifestAction = Schema.Literal("TRANSFER").annotate({
  identifier: "ManifestAction",
});

export type ManifestFormat = "CSV";

export const ManifestFormat = Schema.Literal("CSV").annotate({
  identifier: "ManifestFormat",
});

export type S3ManifestConfig = {
  readonly ManifestObjectPath: string;
  readonly BucketAccessRoleArn: string;
  readonly S3BucketArn: string;
  readonly ManifestObjectVersionId?: string;
};

export const S3ManifestConfig = Schema.Struct({
  ManifestObjectPath: Schema.String.check(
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
        new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$",
      }),
    ),
  BucketAccessRoleArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
      }),
    ),
  S3BucketArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(268).annotate({
        expected: "a string with at most 268 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]{12}:accesspoint[/:][a-zA-Z0-9\\-.]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]+:[0-9]{12}:outpost[/:][a-zA-Z0-9\\-]{1,63}[/:]accesspoint[/:][a-zA-Z0-9\\-]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:::[a-zA-Z0-9.\\-_]{1,255}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]{12}:accesspoint[/:][a-zA-Z0-9\\-.]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]+:[0-9]{12}:outpost[/:][a-zA-Z0-9\\-]{1,63}[/:]accesspoint[/:][a-zA-Z0-9\\-]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:::[a-zA-Z0-9.\\-_]{1,255}$",
      }),
    ),
  ManifestObjectVersionId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
}).annotate({ identifier: "S3ManifestConfig" });

export type SourceManifestConfig = { readonly S3: S3ManifestConfig };

export const SourceManifestConfig = Schema.Struct({
  S3: S3ManifestConfig,
}).annotate({ identifier: "SourceManifestConfig" });

export type ManifestConfig = {
  readonly Action?: ManifestAction;
  readonly Format?: ManifestFormat;
  readonly Source?: SourceManifestConfig;
};

export const ManifestConfig = Schema.Struct({
  Action: Schema.optionalKey(ManifestAction),
  Format: Schema.optionalKey(ManifestFormat),
  Source: Schema.optionalKey(SourceManifestConfig),
}).annotate({ identifier: "ManifestConfig" });

export type ReportDestinationS3 = {
  readonly Subdirectory?: string;
  readonly S3BucketArn: string;
  readonly BucketAccessRoleArn: string;
};

export const ReportDestinationS3 = Schema.Struct({
  Subdirectory: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$",
        }),
      ),
  ),
  S3BucketArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(268).annotate({
        expected: "a string with at most 268 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]{12}:accesspoint[/:][a-zA-Z0-9\\-.]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]+:[0-9]{12}:outpost[/:][a-zA-Z0-9\\-]{1,63}[/:]accesspoint[/:][a-zA-Z0-9\\-]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:::[a-zA-Z0-9.\\-_]{1,255}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]{12}:accesspoint[/:][a-zA-Z0-9\\-.]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]+:[0-9]{12}:outpost[/:][a-zA-Z0-9\\-]{1,63}[/:]accesspoint[/:][a-zA-Z0-9\\-]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:::[a-zA-Z0-9.\\-_]{1,255}$",
      }),
    ),
  BucketAccessRoleArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
      }),
    ),
}).annotate({ identifier: "ReportDestinationS3" });

export type ReportDestination = { readonly S3?: ReportDestinationS3 };

export const ReportDestination = Schema.Struct({
  S3: Schema.optionalKey(ReportDestinationS3),
}).annotate({ identifier: "ReportDestination" });

export type ReportOutputType = "SUMMARY_ONLY" | "STANDARD";

export const ReportOutputType = Schema.Literals([
  "SUMMARY_ONLY",
  "STANDARD",
]).annotate({ identifier: "ReportOutputType" });

export type ReportLevel = "ERRORS_ONLY" | "SUCCESSES_AND_ERRORS";

export const ReportLevel = Schema.Literals([
  "ERRORS_ONLY",
  "SUCCESSES_AND_ERRORS",
]).annotate({ identifier: "ReportLevel" });

export type ObjectVersionIds = "INCLUDE" | "NONE";

export const ObjectVersionIds = Schema.Literals(["INCLUDE", "NONE"]).annotate({
  identifier: "ObjectVersionIds",
});

export type ReportOverride = { readonly ReportLevel?: ReportLevel };

export const ReportOverride = Schema.Struct({
  ReportLevel: Schema.optionalKey(ReportLevel),
}).annotate({ identifier: "ReportOverride" });

export type ReportOverrides = {
  readonly Transferred?: ReportOverride;
  readonly Verified?: ReportOverride;
  readonly Deleted?: ReportOverride;
  readonly Skipped?: ReportOverride;
};

export const ReportOverrides = Schema.Struct({
  Transferred: Schema.optionalKey(ReportOverride),
  Verified: Schema.optionalKey(ReportOverride),
  Deleted: Schema.optionalKey(ReportOverride),
  Skipped: Schema.optionalKey(ReportOverride),
}).annotate({ identifier: "ReportOverrides" });

export type TaskReportConfig = {
  readonly Destination?: ReportDestination;
  readonly OutputType?: ReportOutputType;
  readonly ReportLevel?: ReportLevel;
  readonly ObjectVersionIds?: ObjectVersionIds;
  readonly Overrides?: ReportOverrides;
};

export const TaskReportConfig = Schema.Struct({
  Destination: Schema.optionalKey(ReportDestination),
  OutputType: Schema.optionalKey(ReportOutputType),
  ReportLevel: Schema.optionalKey(ReportLevel),
  ObjectVersionIds: Schema.optionalKey(ObjectVersionIds),
  Overrides: Schema.optionalKey(ReportOverrides),
}).annotate({ identifier: "TaskReportConfig" });

export type TaskMode = "BASIC" | "ENHANCED";

export const TaskMode = Schema.Literals(["BASIC", "ENHANCED"]).annotate({
  identifier: "TaskMode",
});

export type AgentStatus = "ONLINE" | "OFFLINE";

export const AgentStatus = Schema.Literals(["ONLINE", "OFFLINE"]).annotate({
  identifier: "AgentStatus",
});

export type EndpointType =
  | "PUBLIC"
  | "PRIVATE_LINK"
  | "FIPS"
  | "FIPS_PRIVATE_LINK";

export const EndpointType = Schema.Literals([
  "PUBLIC",
  "PRIVATE_LINK",
  "FIPS",
  "FIPS_PRIVATE_LINK",
]).annotate({ identifier: "EndpointType" });

export type PrivateLinkConfig = {
  readonly VpcEndpointId?: string;
  readonly PrivateLinkEndpoint?: string;
  readonly SubnetArns?: globalThis.ReadonlyArray<string>;
  readonly SecurityGroupArns?: globalThis.ReadonlyArray<string>;
};

export const PrivateLinkConfig = Schema.Struct({
  VpcEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^vpce-[0-9a-f]{17}$",
      }),
    ),
  ),
  PrivateLinkEndpoint: Schema.optionalKey(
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
            "^(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}$",
        }),
      ),
  ),
  SubnetArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/subnet-[a-f0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/subnet-[a-f0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  SecurityGroupArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "PrivateLinkConfig" });

export type Platform = { readonly Version?: string };

export const Platform = Schema.Struct({
  Version: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "Platform" });

export type TaskStatus =
  | "AVAILABLE"
  | "CREATING"
  | "QUEUED"
  | "RUNNING"
  | "UNAVAILABLE";

export const TaskStatus = Schema.Literals([
  "AVAILABLE",
  "CREATING",
  "QUEUED",
  "RUNNING",
  "UNAVAILABLE",
]).annotate({ identifier: "TaskStatus" });

export type ScheduleDisabledBy = "USER" | "SERVICE";

export const ScheduleDisabledBy = Schema.Literals(["USER", "SERVICE"]).annotate(
  { identifier: "ScheduleDisabledBy" },
);

export type TaskScheduleDetails = {
  readonly StatusUpdateTime?: number;
  readonly DisabledReason?: string;
  readonly DisabledBy?: ScheduleDisabledBy;
};

export const TaskScheduleDetails = Schema.Struct({
  StatusUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DisabledReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\s.,'?!:;\\/=|<>()-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\s.,'?!:;\\/=|<>()-]*$",
        }),
      ),
  ),
  DisabledBy: Schema.optionalKey(ScheduleDisabledBy),
}).annotate({ identifier: "TaskScheduleDetails" });

export type TaskExecutionStatus =
  | "QUEUED"
  | "CANCELLING"
  | "LAUNCHING"
  | "PREPARING"
  | "TRANSFERRING"
  | "VERIFYING"
  | "SUCCESS"
  | "ERROR";

export const TaskExecutionStatus = Schema.Literals([
  "QUEUED",
  "CANCELLING",
  "LAUNCHING",
  "PREPARING",
  "TRANSFERRING",
  "VERIFYING",
  "SUCCESS",
  "ERROR",
]).annotate({ identifier: "TaskExecutionStatus" });

export type PhaseStatus = "PENDING" | "SUCCESS" | "ERROR";

export const PhaseStatus = Schema.Literals([
  "PENDING",
  "SUCCESS",
  "ERROR",
]).annotate({ identifier: "PhaseStatus" });

export type TaskExecutionResultDetail = {
  readonly PrepareDuration?: number;
  readonly PrepareStatus?: PhaseStatus;
  readonly TotalDuration?: number;
  readonly TransferDuration?: number;
  readonly TransferStatus?: PhaseStatus;
  readonly VerifyDuration?: number;
  readonly VerifyStatus?: PhaseStatus;
  readonly ErrorCode?: string;
  readonly ErrorDetail?: string;
};

export const TaskExecutionResultDetail = Schema.Struct({
  PrepareDuration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  PrepareStatus: Schema.optionalKey(PhaseStatus),
  TotalDuration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  TransferDuration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  TransferStatus: Schema.optionalKey(PhaseStatus),
  VerifyDuration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  VerifyStatus: Schema.optionalKey(PhaseStatus),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorDetail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TaskExecutionResultDetail" });

export type ReportResult = {
  readonly Status?: PhaseStatus;
  readonly ErrorCode?: string;
  readonly ErrorDetail?: string;
};

export const ReportResult = Schema.Struct({
  Status: Schema.optionalKey(PhaseStatus),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorDetail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ReportResult" });

export type TaskExecutionFilesListedDetail = {
  readonly AtSource?: number;
  readonly AtDestinationForDelete?: number;
};

export const TaskExecutionFilesListedDetail = Schema.Struct({
  AtSource: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  AtDestinationForDelete: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "TaskExecutionFilesListedDetail" });

export type TaskExecutionFilesFailedDetail = {
  readonly Prepare?: number;
  readonly Transfer?: number;
  readonly Verify?: number;
  readonly Delete?: number;
};

export const TaskExecutionFilesFailedDetail = Schema.Struct({
  Prepare: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Transfer: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Verify: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Delete: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "TaskExecutionFilesFailedDetail" });

export type TaskExecutionFoldersListedDetail = {
  readonly AtSource?: number;
  readonly AtDestinationForDelete?: number;
};

export const TaskExecutionFoldersListedDetail = Schema.Struct({
  AtSource: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  AtDestinationForDelete: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "TaskExecutionFoldersListedDetail" });

export type TaskExecutionFoldersFailedDetail = {
  readonly List?: number;
  readonly Prepare?: number;
  readonly Transfer?: number;
  readonly Verify?: number;
  readonly Delete?: number;
};

export const TaskExecutionFoldersFailedDetail = Schema.Struct({
  List: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Prepare: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Transfer: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Verify: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Delete: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "TaskExecutionFoldersFailedDetail" });

export type AgentListEntry = {
  readonly AgentArn?: string;
  readonly Name?: string;
  readonly Status?: AgentStatus;
  readonly Platform?: Platform;
};

export const AgentListEntry = Schema.Struct({
  AgentArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
  Status: Schema.optionalKey(AgentStatus),
  Platform: Schema.optionalKey(Platform),
}).annotate({ identifier: "AgentListEntry" });

export type LocationFilterName =
  | "LocationUri"
  | "LocationType"
  | "CreationTime";

export const LocationFilterName = Schema.Literals([
  "LocationUri",
  "LocationType",
  "CreationTime",
]).annotate({ identifier: "LocationFilterName" });

export type Operator =
  | "Equals"
  | "NotEquals"
  | "In"
  | "LessThanOrEqual"
  | "LessThan"
  | "GreaterThanOrEqual"
  | "GreaterThan"
  | "Contains"
  | "NotContains"
  | "BeginsWith";

export const Operator = Schema.Literals([
  "Equals",
  "NotEquals",
  "In",
  "LessThanOrEqual",
  "LessThan",
  "GreaterThanOrEqual",
  "GreaterThan",
  "Contains",
  "NotContains",
  "BeginsWith",
]).annotate({ identifier: "Operator" });

export type LocationFilter = {
  readonly Name: LocationFilterName;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Operator: Operator;
};

export const LocationFilter = Schema.Struct({
  Name: LocationFilterName,
  Values: Schema.Array(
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
          new globalThis.RegExp("^[0-9a-zA-Z_ \\-:\\*\\.\\\\/\\?-]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-zA-Z_ \\-:\\*\\.\\\\/\\?-]*$",
        }),
      ),
  ),
  Operator: Operator,
}).annotate({ identifier: "LocationFilter" });

export type LocationListEntry = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
};

export const LocationListEntry = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "LocationListEntry" });

export type TaskExecutionListEntry = {
  readonly TaskExecutionArn?: string;
  readonly Status?: TaskExecutionStatus;
  readonly TaskMode?: TaskMode;
};

export const TaskExecutionListEntry = Schema.Struct({
  TaskExecutionArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
        }),
      ),
  ),
  Status: Schema.optionalKey(TaskExecutionStatus),
  TaskMode: Schema.optionalKey(TaskMode),
}).annotate({ identifier: "TaskExecutionListEntry" });

export type TaskFilterName = "LocationId" | "CreationTime";

export const TaskFilterName = Schema.Literals([
  "LocationId",
  "CreationTime",
]).annotate({ identifier: "TaskFilterName" });

export type TaskFilter = {
  readonly Name: TaskFilterName;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Operator: Operator;
};

export const TaskFilter = Schema.Struct({
  Name: TaskFilterName,
  Values: Schema.Array(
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
          new globalThis.RegExp("^[0-9a-zA-Z_ \\-:\\*\\.\\\\/\\?-]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-zA-Z_ \\-:\\*\\.\\\\/\\?-]*$",
        }),
      ),
  ),
  Operator: Operator,
}).annotate({ identifier: "TaskFilter" });

export type TaskListEntry = {
  readonly TaskArn?: string;
  readonly Status?: TaskStatus;
  readonly Name?: string;
  readonly TaskMode?: TaskMode;
};

export const TaskListEntry = Schema.Struct({
  TaskArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
        }),
      ),
  ),
  Status: Schema.optionalKey(TaskStatus),
  Name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
  TaskMode: Schema.optionalKey(TaskMode),
}).annotate({ identifier: "TaskListEntry" });

export type FsxUpdateProtocolSmb = {
  readonly Domain?: string;
  readonly MountOptions?: SmbMountOptions;
  readonly Password?: string;
  readonly User?: string;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const FsxUpdateProtocolSmb = Schema.Struct({
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^([A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252})?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252})?$",
        }),
      ),
  ),
  MountOptions: Schema.optionalKey(SmbMountOptions),
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{0,104}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{0,104}$",
        }),
      ),
  ),
  User: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
}).annotate({ identifier: "FsxUpdateProtocolSmb" });

export type FsxUpdateProtocol = {
  readonly NFS?: FsxProtocolNfs;
  readonly SMB?: FsxUpdateProtocolSmb;
};

export const FsxUpdateProtocol = Schema.Struct({
  NFS: Schema.optionalKey(FsxProtocolNfs),
  SMB: Schema.optionalKey(FsxUpdateProtocolSmb),
}).annotate({ identifier: "FsxUpdateProtocol" });

export type CancelTaskExecutionRequest = { readonly TaskExecutionArn: string };

export const CancelTaskExecutionRequest = Schema.Struct({
  TaskExecutionArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
      }),
    ),
});

export type InvalidRequestException = {
  readonly message?: string;
  readonly errorCode?: string;
  readonly datasyncErrorCode?: string;
};

export const InvalidRequestException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  errorCode: Schema.optionalKey(Schema.String),
  datasyncErrorCode: Schema.optionalKey(Schema.String),
});

export type InternalException = {
  readonly message?: string;
  readonly errorCode?: string;
};

export const InternalException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  errorCode: Schema.optionalKey(Schema.String),
});

export type CreateAgentRequest = {
  readonly ActivationKey: string;
  readonly AgentName?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly VpcEndpointId?: string;
  readonly SubnetArns?: globalThis.ReadonlyArray<string>;
  readonly SecurityGroupArns?: globalThis.ReadonlyArray<string>;
};

export const CreateAgentRequest = Schema.Struct({
  ActivationKey: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(29).annotate({
        expected: "a string with at most 29 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Z0-9]{5}(-[A-Z0-9]{5}){4}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Z0-9]{5}(-[A-Z0-9]{5}){4}$",
      }),
    ),
  AgentName: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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
  VpcEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^vpce-[0-9a-f]{17}$",
      }),
    ),
  ),
  SubnetArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/subnet-[a-f0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/subnet-[a-f0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  SecurityGroupArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
});

export type CreateAgentResponse = { readonly AgentArn?: string };

export const CreateAgentResponse = Schema.Struct({
  AgentArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationAzureBlobRequest = {
  readonly ContainerUrl: string;
  readonly AuthenticationType: AzureBlobAuthenticationType;
  readonly SasConfiguration?: AzureBlobSasConfiguration;
  readonly BlobType?: AzureBlobType;
  readonly AccessTier?: AzureAccessTier;
  readonly Subdirectory?: string;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const CreateLocationAzureBlobRequest = Schema.Struct({
  ContainerUrl: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(325).annotate({
        expected: "a string with at most 325 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^https:\\/\\/[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}\\/[a-z0-9](-?[a-z0-9]){2,62}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^https:\\/\\/[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}\\/[a-z0-9](-?[a-z0-9]){2,62}$",
      }),
    ),
  AuthenticationType: AzureBlobAuthenticationType,
  SasConfiguration: Schema.optionalKey(AzureBlobSasConfiguration),
  BlobType: Schema.optionalKey(AzureBlobType),
  AccessTier: Schema.optionalKey(AzureAccessTier),
  Subdirectory: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$",
        }),
      ),
  ),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type CreateLocationAzureBlobResponse = { readonly LocationArn?: string };

export const CreateLocationAzureBlobResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationEfsRequest = {
  readonly Subdirectory?: string;
  readonly EfsFilesystemArn: string;
  readonly Ec2Config: Ec2Config;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly AccessPointArn?: string;
  readonly FileSystemAccessRoleArn?: string;
  readonly InTransitEncryption?: EfsInTransitEncryption;
};

export const CreateLocationEfsRequest = Schema.Struct({
  Subdirectory: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$",
        }),
      ),
  ),
  EfsFilesystemArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{8,40}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{8,40}$",
      }),
    ),
  Ec2Config: Ec2Config,
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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
  AccessPointArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$",
        }),
      ),
  ),
  FileSystemAccessRoleArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
        }),
      ),
  ),
  InTransitEncryption: Schema.optionalKey(EfsInTransitEncryption),
});

export type CreateLocationEfsResponse = { readonly LocationArn?: string };

export const CreateLocationEfsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationFsxLustreRequest = {
  readonly FsxFilesystemArn: string;
  readonly SecurityGroupArns: globalThis.ReadonlyArray<string>;
  readonly Subdirectory?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
};

export const CreateLocationFsxLustreRequest = Schema.Struct({
  FsxFilesystemArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
      }),
    ),
  SecurityGroupArns: Schema.Array(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
            "^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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

export type CreateLocationFsxLustreResponse = { readonly LocationArn?: string };

export const CreateLocationFsxLustreResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationFsxOntapRequest = {
  readonly Protocol: FsxProtocol;
  readonly SecurityGroupArns: globalThis.ReadonlyArray<string>;
  readonly StorageVirtualMachineArn: string;
  readonly Subdirectory?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
};

export const CreateLocationFsxOntapRequest = Schema.Struct({
  Protocol: FsxProtocol,
  SecurityGroupArns: Schema.Array(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  StorageVirtualMachineArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(162).annotate({
        expected: "a string with at most 162 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine\\/fs-[0-9a-f]+\\/svm-[0-9a-f]{17,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine\\/fs-[0-9a-f]+\\/svm-[0-9a-f]{17,}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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

export type CreateLocationFsxOntapResponse = { readonly LocationArn?: string };

export const CreateLocationFsxOntapResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationFsxOpenZfsRequest = {
  readonly FsxFilesystemArn: string;
  readonly Protocol: FsxProtocol;
  readonly SecurityGroupArns: globalThis.ReadonlyArray<string>;
  readonly Subdirectory?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
};

export const CreateLocationFsxOpenZfsRequest = Schema.Struct({
  FsxFilesystemArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
      }),
    ),
  Protocol: FsxProtocol,
  SecurityGroupArns: Schema.Array(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
            "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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

export type CreateLocationFsxOpenZfsResponse = {
  readonly LocationArn?: string;
};

export const CreateLocationFsxOpenZfsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationFsxWindowsRequest = {
  readonly Subdirectory?: string;
  readonly FsxFilesystemArn: string;
  readonly SecurityGroupArns: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly User: string;
  readonly Domain?: string;
  readonly Password?: string;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const CreateLocationFsxWindowsRequest = Schema.Struct({
  Subdirectory: Schema.optionalKey(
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
            "^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
        }),
      ),
  ),
  FsxFilesystemArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
      }),
    ),
  SecurityGroupArns: Schema.Array(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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
  User: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(104).annotate({
        expected: "a string with at most 104 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
      }),
    ),
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
        }),
      ),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{0,104}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{0,104}$",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type CreateLocationFsxWindowsResponse = {
  readonly LocationArn?: string;
};

export const CreateLocationFsxWindowsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationHdfsRequest = {
  readonly Subdirectory?: string;
  readonly NameNodes: globalThis.ReadonlyArray<HdfsNameNode>;
  readonly BlockSize?: number;
  readonly ReplicationFactor?: number;
  readonly KmsKeyProviderUri?: string;
  readonly QopConfiguration?: QopConfiguration;
  readonly AuthenticationType: HdfsAuthenticationType;
  readonly SimpleUser?: string;
  readonly KerberosPrincipal?: string;
  readonly KerberosKeytab?: string;
  readonly KerberosKrb5Conf?: string;
  readonly AgentArns: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const CreateLocationHdfsRequest = Schema.Struct({
  Subdirectory: Schema.optionalKey(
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
            "^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
        }),
      ),
  ),
  NameNodes: Schema.Array(HdfsNameNode).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  BlockSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1048576).annotate({
          expected: "a value greater than or equal to 1048576",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1073741824).annotate({
          expected: "a value less than or equal to 1073741824",
        }),
      ),
  ),
  ReplicationFactor: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(512).annotate({
          expected: "a value less than or equal to 512",
        }),
      ),
  ),
  KmsKeyProviderUri: Schema.optionalKey(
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
            "^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
        }),
      ),
  ),
  QopConfiguration: Schema.optionalKey(QopConfiguration),
  AuthenticationType: HdfsAuthenticationType,
  SimpleUser: Schema.optionalKey(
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
          new globalThis.RegExp("^[_.A-Za-z0-9][-_.A-Za-z0-9]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[_.A-Za-z0-9][-_.A-Za-z0-9]*$",
        }),
      ),
  ),
  KerberosPrincipal: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  KerberosKeytab: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  KerberosKrb5Conf: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
  ),
  AgentArns: Schema.Array(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(8).annotate({
        expected: "a value with a length of at most 8",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type CreateLocationHdfsResponse = { readonly LocationArn?: string };

export const CreateLocationHdfsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationNfsRequest = {
  readonly Subdirectory: string;
  readonly ServerHostname: string;
  readonly OnPremConfig: OnPremConfig;
  readonly MountOptions?: NfsMountOptions;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
};

export const CreateLocationNfsRequest = Schema.Struct({
  Subdirectory: Schema.String.check(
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
        new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]+$",
      }),
    ),
  ServerHostname: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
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
          "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
      }),
    ),
  OnPremConfig: OnPremConfig,
  MountOptions: Schema.optionalKey(NfsMountOptions),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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

export type CreateLocationNfsResponse = { readonly LocationArn?: string };

export const CreateLocationNfsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationObjectStorageRequest = {
  readonly ServerHostname: string;
  readonly ServerPort?: number;
  readonly ServerProtocol?: ObjectStorageServerProtocol;
  readonly Subdirectory?: string;
  readonly BucketName: string;
  readonly AccessKey?: string;
  readonly SecretKey?: string;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly ServerCertificate?: string;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const CreateLocationObjectStorageRequest = Schema.Struct({
  ServerHostname: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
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
          "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
      }),
    ),
  ServerPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(65536).annotate({
          expected: "a value less than or equal to 65536",
        }),
      ),
  ),
  ServerProtocol: Schema.optionalKey(ObjectStorageServerProtocol),
  Subdirectory: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$",
        }),
      ),
  ),
  BucketName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\.\\(\\)\\$\\p{Zs}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\.\\(\\)\\$\\p{Zs}]+$",
      }),
    ),
  AccessKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  SecretKey: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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
  ServerCertificate: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type CreateLocationObjectStorageResponse = {
  readonly LocationArn?: string;
};

export const CreateLocationObjectStorageResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationS3Request = {
  readonly Subdirectory?: string;
  readonly S3BucketArn: string;
  readonly S3StorageClass?: S3StorageClass;
  readonly S3Config: S3Config;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
};

export const CreateLocationS3Request = Schema.Struct({
  Subdirectory: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$",
        }),
      ),
  ),
  S3BucketArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(268).annotate({
        expected: "a string with at most 268 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]{12}:accesspoint[/:][a-zA-Z0-9\\-.]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]+:[0-9]{12}:outpost[/:][a-zA-Z0-9\\-]{1,63}[/:]accesspoint[/:][a-zA-Z0-9\\-]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:::[a-zA-Z0-9.\\-_]{1,255}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]{12}:accesspoint[/:][a-zA-Z0-9\\-.]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]+:[0-9]{12}:outpost[/:][a-zA-Z0-9\\-]{1,63}[/:]accesspoint[/:][a-zA-Z0-9\\-]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:::[a-zA-Z0-9.\\-_]{1,255}$",
      }),
    ),
  S3StorageClass: Schema.optionalKey(S3StorageClass),
  S3Config: S3Config,
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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

export type CreateLocationS3Response = { readonly LocationArn?: string };

export const CreateLocationS3Response = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateLocationSmbRequest = {
  readonly Subdirectory: string;
  readonly ServerHostname: string;
  readonly User?: string;
  readonly Domain?: string;
  readonly Password?: string;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
  readonly AgentArns: globalThis.ReadonlyArray<string>;
  readonly MountOptions?: SmbMountOptions;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly AuthenticationType?: SmbAuthenticationType;
  readonly DnsIpAddresses?: globalThis.ReadonlyArray<string>;
  readonly KerberosPrincipal?: string;
  readonly KerberosKeytab?: string;
  readonly KerberosKrb5Conf?: string;
};

export const CreateLocationSmbRequest = Schema.Struct({
  Subdirectory: Schema.String.check(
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
        new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
      }),
    ),
  ServerHostname: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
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
          "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
      }),
    ),
  User: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
        }),
      ),
  ),
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
        }),
      ),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{0,104}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{0,104}$",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
  AgentArns: Schema.Array(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(8).annotate({
        expected: "a value with a length of at most 8",
      }),
    ),
  MountOptions: Schema.optionalKey(SmbMountOptions),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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
  AuthenticationType: Schema.optionalKey(SmbAuthenticationType),
  DnsIpAddresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(7).annotate({
          expected: "a string with at least 7 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(39).annotate({
            expected: "a string with at most 39 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}|([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}|([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))$",
          }),
        ),
    )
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
  KerberosPrincipal: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  KerberosKeytab: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  KerberosKrb5Conf: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
  ),
});

export type CreateLocationSmbResponse = { readonly LocationArn?: string };

export const CreateLocationSmbResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
});

export type CreateTaskRequest = {
  readonly SourceLocationArn: string;
  readonly DestinationLocationArn: string;
  readonly CloudWatchLogGroupArn?: string;
  readonly Name?: string;
  readonly Options?: Options;
  readonly Excludes?: globalThis.ReadonlyArray<FilterRule>;
  readonly Schedule?: TaskSchedule;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly Includes?: globalThis.ReadonlyArray<FilterRule>;
  readonly ManifestConfig?: ManifestConfig;
  readonly TaskReportConfig?: TaskReportConfig;
  readonly TaskMode?: TaskMode;
};

export const CreateTaskRequest = Schema.Struct({
  SourceLocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  DestinationLocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  CloudWatchLogGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(562).annotate({
          expected: "a string with at most 562 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]+:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]+:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
  Options: Schema.optionalKey(Options),
  Excludes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  Schedule: Schema.optionalKey(TaskSchedule),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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
  Includes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  ManifestConfig: Schema.optionalKey(ManifestConfig),
  TaskReportConfig: Schema.optionalKey(TaskReportConfig),
  TaskMode: Schema.optionalKey(TaskMode),
});

export type CreateTaskResponse = { readonly TaskArn?: string };

export const CreateTaskResponse = Schema.Struct({
  TaskArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
        }),
      ),
  ),
});

export type DeleteAgentRequest = { readonly AgentArn: string };

export const DeleteAgentRequest = Schema.Struct({
  AgentArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
      }),
    ),
});

export type DeleteLocationRequest = { readonly LocationArn: string };

export const DeleteLocationRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DeleteTaskRequest = { readonly TaskArn: string };

export const DeleteTaskRequest = Schema.Struct({
  TaskArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
      }),
    ),
});

export type DescribeAgentRequest = { readonly AgentArn: string };

export const DescribeAgentRequest = Schema.Struct({
  AgentArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeAgentResponse = {
  readonly AgentArn?: string;
  readonly Name?: string;
  readonly Status?: AgentStatus;
  readonly LastConnectionTime?: number;
  readonly CreationTime?: number;
  readonly EndpointType?: EndpointType;
  readonly PrivateLinkConfig?: PrivateLinkConfig;
  readonly Platform?: Platform;
};

export const DescribeAgentResponse = Schema.Struct({
  AgentArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
  Status: Schema.optionalKey(AgentStatus),
  LastConnectionTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndpointType: Schema.optionalKey(EndpointType),
  PrivateLinkConfig: Schema.optionalKey(PrivateLinkConfig),
  Platform: Schema.optionalKey(Platform),
});

export type DescribeLocationAzureBlobRequest = { readonly LocationArn: string };

export const DescribeLocationAzureBlobRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationAzureBlobResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly AuthenticationType?: AzureBlobAuthenticationType;
  readonly BlobType?: AzureBlobType;
  readonly AccessTier?: AzureAccessTier;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly CreationTime?: number;
  readonly ManagedSecretConfig?: ManagedSecretConfig;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const DescribeLocationAzureBlobResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  AuthenticationType: Schema.optionalKey(AzureBlobAuthenticationType),
  BlobType: Schema.optionalKey(AzureBlobType),
  AccessTier: Schema.optionalKey(AzureAccessTier),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type DescribeLocationEfsRequest = { readonly LocationArn: string };

export const DescribeLocationEfsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationEfsResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly Ec2Config?: Ec2Config;
  readonly CreationTime?: number;
  readonly AccessPointArn?: string;
  readonly FileSystemAccessRoleArn?: string;
  readonly InTransitEncryption?: EfsInTransitEncryption;
};

export const DescribeLocationEfsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  Ec2Config: Schema.optionalKey(Ec2Config),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AccessPointArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$",
        }),
      ),
  ),
  FileSystemAccessRoleArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
        }),
      ),
  ),
  InTransitEncryption: Schema.optionalKey(EfsInTransitEncryption),
});

export type DescribeLocationFsxLustreRequest = { readonly LocationArn: string };

export const DescribeLocationFsxLustreRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationFsxLustreResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly SecurityGroupArns?: globalThis.ReadonlyArray<string>;
  readonly CreationTime?: number;
};

export const DescribeLocationFsxLustreResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  SecurityGroupArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeLocationFsxOntapRequest = { readonly LocationArn: string };

export const DescribeLocationFsxOntapRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationFsxOntapResponse = {
  readonly CreationTime?: number;
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly Protocol?: FsxProtocol;
  readonly SecurityGroupArns?: globalThis.ReadonlyArray<string>;
  readonly StorageVirtualMachineArn?: string;
  readonly FsxFilesystemArn?: string;
};

export const DescribeLocationFsxOntapResponse = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  Protocol: Schema.optionalKey(FsxProtocol),
  SecurityGroupArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  StorageVirtualMachineArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(162).annotate({
          expected: "a string with at most 162 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine\\/fs-[0-9a-f]+\\/svm-[0-9a-f]{17,}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine\\/fs-[0-9a-f]+\\/svm-[0-9a-f]{17,}$",
        }),
      ),
  ),
  FsxFilesystemArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
        }),
      ),
  ),
});

export type DescribeLocationFsxOpenZfsRequest = {
  readonly LocationArn: string;
};

export const DescribeLocationFsxOpenZfsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationFsxOpenZfsResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly SecurityGroupArns?: globalThis.ReadonlyArray<string>;
  readonly Protocol?: FsxProtocol;
  readonly CreationTime?: number;
};

export const DescribeLocationFsxOpenZfsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  SecurityGroupArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  Protocol: Schema.optionalKey(FsxProtocol),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeLocationFsxWindowsRequest = {
  readonly LocationArn: string;
};

export const DescribeLocationFsxWindowsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationFsxWindowsResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly SecurityGroupArns?: globalThis.ReadonlyArray<string>;
  readonly CreationTime?: number;
  readonly User?: string;
  readonly Domain?: string;
  readonly ManagedSecretConfig?: ManagedSecretConfig;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const DescribeLocationFsxWindowsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  SecurityGroupArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  User: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
        }),
      ),
  ),
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
        }),
      ),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type DescribeLocationHdfsRequest = { readonly LocationArn: string };

export const DescribeLocationHdfsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationHdfsResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly NameNodes?: globalThis.ReadonlyArray<HdfsNameNode>;
  readonly BlockSize?: number;
  readonly ReplicationFactor?: number;
  readonly KmsKeyProviderUri?: string;
  readonly QopConfiguration?: QopConfiguration;
  readonly AuthenticationType?: HdfsAuthenticationType;
  readonly SimpleUser?: string;
  readonly KerberosPrincipal?: string;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly CreationTime?: number;
  readonly ManagedSecretConfig?: ManagedSecretConfig;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const DescribeLocationHdfsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  NameNodes: Schema.optionalKey(
    Schema.Array(HdfsNameNode).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  BlockSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1048576).annotate({
          expected: "a value greater than or equal to 1048576",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1073741824).annotate({
          expected: "a value less than or equal to 1073741824",
        }),
      ),
  ),
  ReplicationFactor: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(512).annotate({
          expected: "a value less than or equal to 512",
        }),
      ),
  ),
  KmsKeyProviderUri: Schema.optionalKey(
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
            "^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
        }),
      ),
  ),
  QopConfiguration: Schema.optionalKey(QopConfiguration),
  AuthenticationType: Schema.optionalKey(HdfsAuthenticationType),
  SimpleUser: Schema.optionalKey(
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
          new globalThis.RegExp("^[_.A-Za-z0-9][-_.A-Za-z0-9]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[_.A-Za-z0-9][-_.A-Za-z0-9]*$",
        }),
      ),
  ),
  KerberosPrincipal: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type DescribeLocationNfsRequest = { readonly LocationArn: string };

export const DescribeLocationNfsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationNfsResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly OnPremConfig?: OnPremConfig;
  readonly MountOptions?: NfsMountOptions;
  readonly CreationTime?: number;
};

export const DescribeLocationNfsResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  OnPremConfig: Schema.optionalKey(OnPremConfig),
  MountOptions: Schema.optionalKey(NfsMountOptions),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeLocationObjectStorageRequest = {
  readonly LocationArn: string;
};

export const DescribeLocationObjectStorageRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationObjectStorageResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly AccessKey?: string;
  readonly ServerPort?: number;
  readonly ServerProtocol?: ObjectStorageServerProtocol;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly CreationTime?: number;
  readonly ServerCertificate?: string;
  readonly ManagedSecretConfig?: ManagedSecretConfig;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const DescribeLocationObjectStorageResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  AccessKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  ServerPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(65536).annotate({
          expected: "a value less than or equal to 65536",
        }),
      ),
  ),
  ServerProtocol: Schema.optionalKey(ObjectStorageServerProtocol),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ServerCertificate: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type DescribeLocationS3Request = { readonly LocationArn: string };

export const DescribeLocationS3Request = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationS3Response = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly S3StorageClass?: S3StorageClass;
  readonly S3Config?: S3Config;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly CreationTime?: number;
};

export const DescribeLocationS3Response = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  S3StorageClass: Schema.optionalKey(S3StorageClass),
  S3Config: Schema.optionalKey(S3Config),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeLocationSmbRequest = { readonly LocationArn: string };

export const DescribeLocationSmbRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
});

export type DescribeLocationSmbResponse = {
  readonly LocationArn?: string;
  readonly LocationUri?: string;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly User?: string;
  readonly Domain?: string;
  readonly MountOptions?: SmbMountOptions;
  readonly CreationTime?: number;
  readonly DnsIpAddresses?: globalThis.ReadonlyArray<string>;
  readonly KerberosPrincipal?: string;
  readonly AuthenticationType?: SmbAuthenticationType;
  readonly ManagedSecretConfig?: ManagedSecretConfig;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const DescribeLocationSmbResponse = Schema.Struct({
  LocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4360).annotate({
          expected: "a string with at most 4360 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
        }),
      ),
  ),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  User: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
        }),
      ),
  ),
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
        }),
      ),
  ),
  MountOptions: Schema.optionalKey(SmbMountOptions),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DnsIpAddresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(7).annotate({
          expected: "a string with at least 7 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(39).annotate({
            expected: "a string with at most 39 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}|([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}|([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))$",
          }),
        ),
    )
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
  KerberosPrincipal: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  AuthenticationType: Schema.optionalKey(SmbAuthenticationType),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type DescribeTaskRequest = { readonly TaskArn: string };

export const DescribeTaskRequest = Schema.Struct({
  TaskArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
      }),
    ),
});

export type DescribeTaskResponse = {
  readonly TaskArn?: string;
  readonly Status?: TaskStatus;
  readonly Name?: string;
  readonly CurrentTaskExecutionArn?: string;
  readonly SourceLocationArn?: string;
  readonly DestinationLocationArn?: string;
  readonly CloudWatchLogGroupArn?: string;
  readonly SourceNetworkInterfaceArns?: globalThis.ReadonlyArray<string>;
  readonly DestinationNetworkInterfaceArns?: globalThis.ReadonlyArray<string>;
  readonly Options?: Options;
  readonly Excludes?: globalThis.ReadonlyArray<FilterRule>;
  readonly Schedule?: TaskSchedule;
  readonly ErrorCode?: string;
  readonly ErrorDetail?: string;
  readonly CreationTime?: number;
  readonly Includes?: globalThis.ReadonlyArray<FilterRule>;
  readonly ManifestConfig?: ManifestConfig;
  readonly TaskReportConfig?: TaskReportConfig;
  readonly ScheduleDetails?: TaskScheduleDetails;
  readonly TaskMode?: TaskMode;
};

export const DescribeTaskResponse = Schema.Struct({
  TaskArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
        }),
      ),
  ),
  Status: Schema.optionalKey(TaskStatus),
  Name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
  CurrentTaskExecutionArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
        }),
      ),
  ),
  SourceLocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  DestinationLocationArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
        }),
      ),
  ),
  CloudWatchLogGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(562).annotate({
          expected: "a string with at most 562 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]+:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]+:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
        }),
      ),
  ),
  SourceNetworkInterfaceArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface\\/eni-[0-9a-f]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface\\/eni-[0-9a-f]+$",
          }),
        ),
    ),
  ),
  DestinationNetworkInterfaceArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface\\/eni-[0-9a-f]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface\\/eni-[0-9a-f]+$",
          }),
        ),
    ),
  ),
  Options: Schema.optionalKey(Options),
  Excludes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  Schedule: Schema.optionalKey(TaskSchedule),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorDetail: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Includes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  ManifestConfig: Schema.optionalKey(ManifestConfig),
  TaskReportConfig: Schema.optionalKey(TaskReportConfig),
  ScheduleDetails: Schema.optionalKey(TaskScheduleDetails),
  TaskMode: Schema.optionalKey(TaskMode),
});

export type DescribeTaskExecutionRequest = {
  readonly TaskExecutionArn: string;
};

export const DescribeTaskExecutionRequest = Schema.Struct({
  TaskExecutionArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
      }),
    ),
});

export type DescribeTaskExecutionResponse = {
  readonly TaskExecutionArn?: string;
  readonly Status?: TaskExecutionStatus;
  readonly Options?: Options;
  readonly Excludes?: globalThis.ReadonlyArray<FilterRule>;
  readonly Includes?: globalThis.ReadonlyArray<FilterRule>;
  readonly ManifestConfig?: ManifestConfig;
  readonly StartTime?: number;
  readonly EstimatedFilesToTransfer?: number;
  readonly EstimatedBytesToTransfer?: number;
  readonly FilesTransferred?: number;
  readonly BytesWritten?: number;
  readonly BytesTransferred?: number;
  readonly BytesCompressed?: number;
  readonly Result?: TaskExecutionResultDetail;
  readonly TaskReportConfig?: TaskReportConfig;
  readonly FilesDeleted?: number;
  readonly FilesSkipped?: number;
  readonly FilesVerified?: number;
  readonly ReportResult?: ReportResult;
  readonly EstimatedFilesToDelete?: number;
  readonly TaskMode?: TaskMode;
  readonly FilesPrepared?: number;
  readonly FilesListed?: TaskExecutionFilesListedDetail;
  readonly FilesFailed?: TaskExecutionFilesFailedDetail;
  readonly EstimatedFoldersToDelete?: number;
  readonly EstimatedFoldersToTransfer?: number;
  readonly FoldersSkipped?: number;
  readonly FoldersPrepared?: number;
  readonly FoldersTransferred?: number;
  readonly FoldersVerified?: number;
  readonly FoldersDeleted?: number;
  readonly FoldersListed?: TaskExecutionFoldersListedDetail;
  readonly FoldersFailed?: TaskExecutionFoldersFailedDetail;
  readonly LaunchTime?: number;
  readonly EndTime?: number;
};

export const DescribeTaskExecutionResponse = Schema.Struct({
  TaskExecutionArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
        }),
      ),
  ),
  Status: Schema.optionalKey(TaskExecutionStatus),
  Options: Schema.optionalKey(Options),
  Excludes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  Includes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  ManifestConfig: Schema.optionalKey(ManifestConfig),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EstimatedFilesToTransfer: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  EstimatedBytesToTransfer: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FilesTransferred: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  BytesWritten: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  BytesTransferred: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  BytesCompressed: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Result: Schema.optionalKey(TaskExecutionResultDetail),
  TaskReportConfig: Schema.optionalKey(TaskReportConfig),
  FilesDeleted: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FilesSkipped: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FilesVerified: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ReportResult: Schema.optionalKey(ReportResult),
  EstimatedFilesToDelete: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TaskMode: Schema.optionalKey(TaskMode),
  FilesPrepared: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FilesListed: Schema.optionalKey(TaskExecutionFilesListedDetail),
  FilesFailed: Schema.optionalKey(TaskExecutionFilesFailedDetail),
  EstimatedFoldersToDelete: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  EstimatedFoldersToTransfer: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FoldersSkipped: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FoldersPrepared: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FoldersTransferred: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FoldersVerified: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FoldersDeleted: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FoldersListed: Schema.optionalKey(TaskExecutionFoldersListedDetail),
  FoldersFailed: Schema.optionalKey(TaskExecutionFoldersFailedDetail),
  LaunchTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ListAgentsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListAgentsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
});

export type ListAgentsResponse = {
  readonly Agents?: globalThis.ReadonlyArray<AgentListEntry>;
  readonly NextToken?: string;
};

export const ListAgentsResponse = Schema.Struct({
  Agents: Schema.optionalKey(Schema.Array(AgentListEntry)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
});

export type ListLocationsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<LocationFilter>;
};

export const ListLocationsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
  Filters: Schema.optionalKey(Schema.Array(LocationFilter)),
});

export type ListLocationsResponse = {
  readonly Locations?: globalThis.ReadonlyArray<LocationListEntry>;
  readonly NextToken?: string;
};

export const ListLocationsResponse = Schema.Struct({
  Locations: Schema.optionalKey(Schema.Array(LocationListEntry)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
});

export type ListTagsForResourceRequest = {
  readonly ResourceArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(((agent|task|location)\\/(agent|task|loc)-[a-z0-9]{17}(\\/execution\\/exec-[a-f0-9]{17})?)|(system\\/storage-system-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/job\\/discovery-job-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?))$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(((agent|task|location)\\/(agent|task|loc)-[a-z0-9]{17}(\\/execution\\/exec-[a-f0-9]{17})?)|(system\\/storage-system-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/job\\/discovery-job-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?))$",
      }),
    ),
  MaxResults: Schema.optionalKey(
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
  readonly NextToken?: string;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(55).annotate({
          expected: "a value with a length of at most 55",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
});

export type ListTaskExecutionsRequest = {
  readonly TaskArn?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTaskExecutionsRequest = Schema.Struct({
  TaskArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
});

export type ListTaskExecutionsResponse = {
  readonly TaskExecutions?: globalThis.ReadonlyArray<TaskExecutionListEntry>;
  readonly NextToken?: string;
};

export const ListTaskExecutionsResponse = Schema.Struct({
  TaskExecutions: Schema.optionalKey(Schema.Array(TaskExecutionListEntry)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
});

export type ListTasksRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<TaskFilter>;
};

export const ListTasksRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
  Filters: Schema.optionalKey(Schema.Array(TaskFilter)),
});

export type ListTasksResponse = {
  readonly Tasks?: globalThis.ReadonlyArray<TaskListEntry>;
  readonly NextToken?: string;
};

export const ListTasksResponse = Schema.Struct({
  Tasks: Schema.optionalKey(Schema.Array(TaskListEntry)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9=_-]+$",
        }),
      ),
  ),
});

export type StartTaskExecutionRequest = {
  readonly TaskArn: string;
  readonly OverrideOptions?: Options;
  readonly Includes?: globalThis.ReadonlyArray<FilterRule>;
  readonly Excludes?: globalThis.ReadonlyArray<FilterRule>;
  readonly ManifestConfig?: ManifestConfig;
  readonly TaskReportConfig?: TaskReportConfig;
  readonly Tags?: globalThis.ReadonlyArray<TagListEntry>;
};

export const StartTaskExecutionRequest = Schema.Struct({
  TaskArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
      }),
    ),
  OverrideOptions: Schema.optionalKey(Options),
  Includes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  Excludes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  ManifestConfig: Schema.optionalKey(ManifestConfig),
  TaskReportConfig: Schema.optionalKey(TaskReportConfig),
  Tags: Schema.optionalKey(
    Schema.Array(TagListEntry)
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

export type StartTaskExecutionResponse = { readonly TaskExecutionArn?: string };

export const StartTaskExecutionResponse = Schema.Struct({
  TaskExecutionArn: Schema.optionalKey(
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
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
        }),
      ),
  ),
});

export type TagResourceRequest = {
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<TagListEntry>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(((agent|task|location)\\/(agent|task|loc)-[a-z0-9]{17}(\\/execution\\/exec-[a-f0-9]{17})?)|(system\\/storage-system-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/job\\/discovery-job-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?))$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(((agent|task|location)\\/(agent|task|loc)-[a-z0-9]{17}(\\/execution\\/exec-[a-f0-9]{17})?)|(system\\/storage-system-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/job\\/discovery-job-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?))$",
      }),
    ),
  Tags: Schema.Array(TagListEntry)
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

export type UntagResourceRequest = {
  readonly ResourceArn: string;
  readonly Keys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(((agent|task|location)\\/(agent|task|loc)-[a-z0-9]{17}(\\/execution\\/exec-[a-f0-9]{17})?)|(system\\/storage-system-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/job\\/discovery-job-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?))$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(((agent|task|location)\\/(agent|task|loc)-[a-z0-9]{17}(\\/execution\\/exec-[a-f0-9]{17})?)|(system\\/storage-system-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/job\\/discovery-job-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?))$",
      }),
    ),
  Keys: Schema.Array(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:/-]+$",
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

export type UpdateAgentRequest = {
  readonly AgentArn: string;
  readonly Name?: string;
};

export const UpdateAgentRequest = Schema.Struct({
  AgentArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
      }),
    ),
  Name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
});

export type UpdateLocationAzureBlobRequest = {
  readonly LocationArn: string;
  readonly Subdirectory?: string;
  readonly AuthenticationType?: AzureBlobAuthenticationType;
  readonly SasConfiguration?: AzureBlobSasConfiguration;
  readonly BlobType?: AzureBlobType;
  readonly AccessTier?: AzureAccessTier;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const UpdateLocationAzureBlobRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$",
        }),
      ),
  ),
  AuthenticationType: Schema.optionalKey(AzureBlobAuthenticationType),
  SasConfiguration: Schema.optionalKey(AzureBlobSasConfiguration),
  BlobType: Schema.optionalKey(AzureBlobType),
  AccessTier: Schema.optionalKey(AzureAccessTier),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type UpdateLocationEfsRequest = {
  readonly LocationArn: string;
  readonly Subdirectory?: string;
  readonly AccessPointArn?: string;
  readonly FileSystemAccessRoleArn?: string;
  readonly InTransitEncryption?: EfsInTransitEncryption;
};

export const UpdateLocationEfsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$",
        }),
      ),
  ),
  AccessPointArn: Schema.optionalKey(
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
            "^(^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$)|(^$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$)|(^$)$",
        }),
      ),
  ),
  FileSystemAccessRoleArn: Schema.optionalKey(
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
            "^(^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$)|(^$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$)|(^$)$",
        }),
      ),
  ),
  InTransitEncryption: Schema.optionalKey(EfsInTransitEncryption),
});

export type UpdateLocationFsxLustreRequest = {
  readonly LocationArn: string;
  readonly Subdirectory?: string;
};

export const UpdateLocationFsxLustreRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
            "^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
        }),
      ),
  ),
});

export type UpdateLocationFsxOntapRequest = {
  readonly LocationArn: string;
  readonly Protocol?: FsxUpdateProtocol;
  readonly Subdirectory?: string;
};

export const UpdateLocationFsxOntapRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Protocol: Schema.optionalKey(FsxUpdateProtocol),
  Subdirectory: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
});

export type UpdateLocationFsxOpenZfsRequest = {
  readonly LocationArn: string;
  readonly Protocol?: FsxProtocol;
  readonly Subdirectory?: string;
};

export const UpdateLocationFsxOpenZfsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Protocol: Schema.optionalKey(FsxProtocol),
  Subdirectory: Schema.optionalKey(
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
            "^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
        }),
      ),
  ),
});

export type UpdateLocationFsxWindowsRequest = {
  readonly LocationArn: string;
  readonly Subdirectory?: string;
  readonly Domain?: string;
  readonly User?: string;
  readonly Password?: string;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const UpdateLocationFsxWindowsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
            "^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
        }),
      ),
  ),
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^([A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252})?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252})?$",
        }),
      ),
  ),
  User: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
        }),
      ),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{0,104}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{0,104}$",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type UpdateLocationHdfsRequest = {
  readonly LocationArn: string;
  readonly Subdirectory?: string;
  readonly NameNodes?: globalThis.ReadonlyArray<HdfsNameNode>;
  readonly BlockSize?: number;
  readonly ReplicationFactor?: number;
  readonly KmsKeyProviderUri?: string;
  readonly QopConfiguration?: QopConfiguration;
  readonly AuthenticationType?: HdfsAuthenticationType;
  readonly SimpleUser?: string;
  readonly KerberosPrincipal?: string;
  readonly KerberosKeytab?: string;
  readonly KerberosKrb5Conf?: string;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const UpdateLocationHdfsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
            "^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
        }),
      ),
  ),
  NameNodes: Schema.optionalKey(
    Schema.Array(HdfsNameNode).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  BlockSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1048576).annotate({
          expected: "a value greater than or equal to 1048576",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1073741824).annotate({
          expected: "a value less than or equal to 1073741824",
        }),
      ),
  ),
  ReplicationFactor: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(512).annotate({
          expected: "a value less than or equal to 512",
        }),
      ),
  ),
  KmsKeyProviderUri: Schema.optionalKey(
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
            "^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
        }),
      ),
  ),
  QopConfiguration: Schema.optionalKey(QopConfiguration),
  AuthenticationType: Schema.optionalKey(HdfsAuthenticationType),
  SimpleUser: Schema.optionalKey(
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
          new globalThis.RegExp("^[_.A-Za-z0-9][-_.A-Za-z0-9]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[_.A-Za-z0-9][-_.A-Za-z0-9]*$",
        }),
      ),
  ),
  KerberosPrincipal: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  KerberosKeytab: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  KerberosKrb5Conf: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
  ),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type UpdateLocationNfsRequest = {
  readonly LocationArn: string;
  readonly Subdirectory?: string;
  readonly ServerHostname?: string;
  readonly OnPremConfig?: OnPremConfig;
  readonly MountOptions?: NfsMountOptions;
};

export const UpdateLocationNfsRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]+$",
        }),
      ),
  ),
  ServerHostname: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
        }),
      ),
  ),
  OnPremConfig: Schema.optionalKey(OnPremConfig),
  MountOptions: Schema.optionalKey(NfsMountOptions),
});

export type UpdateLocationObjectStorageRequest = {
  readonly LocationArn: string;
  readonly ServerPort?: number;
  readonly ServerProtocol?: ObjectStorageServerProtocol;
  readonly Subdirectory?: string;
  readonly ServerHostname?: string;
  readonly AccessKey?: string;
  readonly SecretKey?: string;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly ServerCertificate?: string;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
};

export const UpdateLocationObjectStorageRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  ServerPort: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(65536).annotate({
          expected: "a value less than or equal to 65536",
        }),
      ),
  ),
  ServerProtocol: Schema.optionalKey(ObjectStorageServerProtocol),
  Subdirectory: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$",
        }),
      ),
  ),
  ServerHostname: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
        }),
      ),
  ),
  AccessKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  SecretKey: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  ServerCertificate: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

export type UpdateLocationS3Request = {
  readonly LocationArn: string;
  readonly Subdirectory?: string;
  readonly S3StorageClass?: S3StorageClass;
  readonly S3Config?: S3Config;
};

export const UpdateLocationS3Request = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$",
        }),
      ),
  ),
  S3StorageClass: Schema.optionalKey(S3StorageClass),
  S3Config: Schema.optionalKey(S3Config),
});

export type UpdateLocationSmbRequest = {
  readonly LocationArn: string;
  readonly Subdirectory?: string;
  readonly ServerHostname?: string;
  readonly User?: string;
  readonly Domain?: string;
  readonly Password?: string;
  readonly CmkSecretConfig?: CmkSecretConfig;
  readonly CustomSecretConfig?: CustomSecretConfig;
  readonly AgentArns?: globalThis.ReadonlyArray<string>;
  readonly MountOptions?: SmbMountOptions;
  readonly AuthenticationType?: SmbAuthenticationType;
  readonly DnsIpAddresses?: globalThis.ReadonlyArray<string>;
  readonly KerberosPrincipal?: string;
  readonly KerberosKeytab?: string;
  readonly KerberosKrb5Conf?: string;
};

export const UpdateLocationSmbRequest = Schema.Struct({
  LocationArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      }),
    ),
  Subdirectory: Schema.optionalKey(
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
            "^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$",
        }),
      ),
  ),
  ServerHostname: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
        }),
      ),
  ),
  User: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
        }),
      ),
  ),
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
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
            "^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$",
        }),
      ),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{0,104}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{0,104}$",
        }),
      ),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
  AgentArns: Schema.optionalKey(
    Schema.Array(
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
              "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  MountOptions: Schema.optionalKey(SmbMountOptions),
  AuthenticationType: Schema.optionalKey(SmbAuthenticationType),
  DnsIpAddresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(7).annotate({
          expected: "a string with at least 7 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(39).annotate({
            expected: "a string with at most 39 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}|([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}|([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))$",
          }),
        ),
    )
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
  KerberosPrincipal: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  KerberosKeytab: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  KerberosKrb5Conf: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
  ),
});

export type UpdateTaskRequest = {
  readonly TaskArn: string;
  readonly Options?: Options;
  readonly Excludes?: globalThis.ReadonlyArray<FilterRule>;
  readonly Schedule?: TaskSchedule;
  readonly Name?: string;
  readonly CloudWatchLogGroupArn?: string;
  readonly Includes?: globalThis.ReadonlyArray<FilterRule>;
  readonly ManifestConfig?: ManifestConfig;
  readonly TaskReportConfig?: TaskReportConfig;
};

export const UpdateTaskRequest = Schema.Struct({
  TaskArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
      }),
    ),
  Options: Schema.optionalKey(Options),
  Excludes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  Schedule: Schema.optionalKey(TaskSchedule),
  Name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\s+=._:@/-]+$",
        }),
      ),
  ),
  CloudWatchLogGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(562).annotate({
          expected: "a string with at most 562 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]+:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]+:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
        }),
      ),
  ),
  Includes: Schema.optionalKey(
    Schema.Array(FilterRule)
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
  ManifestConfig: Schema.optionalKey(ManifestConfig),
  TaskReportConfig: Schema.optionalKey(TaskReportConfig),
});

export type UpdateTaskExecutionRequest = {
  readonly TaskExecutionArn: string;
  readonly Options: Options;
};

export const UpdateTaskExecutionRequest = Schema.Struct({
  TaskExecutionArn: Schema.String.check(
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
          "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
      }),
    ),
  Options: Options,
});
