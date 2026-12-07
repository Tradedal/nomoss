// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

export type FunctionUrlAuthType = string;

export const FunctionUrlAuthType = Schema.String.annotate({
  identifier: "FunctionUrlAuthType",
});

export type ThrottleReason = string;

export const ThrottleReason = Schema.String.annotate({
  identifier: "ThrottleReason",
});

export type Runtime = string;

export const Runtime = Schema.String.annotate({ identifier: "Runtime" });

export type S3ObjectStorageMode = string;

export const S3ObjectStorageMode = Schema.String.annotate({
  identifier: "S3ObjectStorageMode",
});

export type FunctionCode = {
  readonly ZipFile?: string;
  readonly S3Bucket?: string;
  readonly S3Key?: string;
  readonly S3ObjectVersion?: string;
  readonly S3ObjectStorageMode?: S3ObjectStorageMode;
  readonly ImageUri?: string;
  readonly SourceKMSKeyArn?: string;
};

export const FunctionCode = Schema.Struct({
  ZipFile: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ contentEncoding: "byte" })),
  ),
  S3Bucket: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
            new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*(?<!\\.)$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9A-Za-z\\.\\-_]*(?<!\\.)$",
          }),
        ),
    ),
  ),
  S3Key: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  S3ObjectVersion: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  S3ObjectStorageMode: Schema.optionalKey(
    optionalRestJsonMember(S3ObjectStorageMode),
  ),
  ImageUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceKMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "FunctionCode" });

export type FunctionVersionLatestPublished = string;

export const FunctionVersionLatestPublished = Schema.String.annotate({
  identifier: "FunctionVersionLatestPublished",
});

export type VpcConfig = {
  readonly SubnetIds?: globalThis.ReadonlyArray<string>;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Ipv6AllowedForDualStack?: boolean;
};

export const VpcConfig = Schema.Struct({
  SubnetIds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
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
              new globalThis.RegExp("^subnet-[0-9a-z]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^subnet-[0-9a-z]*$",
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
  SecurityGroupIds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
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
              new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^sg-[0-9a-zA-Z]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
    ),
  ),
  Ipv6AllowedForDualStack: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
}).annotate({ identifier: "VpcConfig" });

export type PackageType = string;

export const PackageType = Schema.String.annotate({
  identifier: "PackageType",
});

export type DeadLetterConfig = { readonly TargetArn?: string };

export const DeadLetterConfig = Schema.Struct({
  TargetArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "DeadLetterConfig" });

export type EnvironmentVariables = { readonly [x: string]: string };

export const EnvironmentVariables = Schema.Record(
  Schema.String,
  Schema.String.annotate({ format: "password" }),
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z]([a-zA-Z0-9_])+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z]([a-zA-Z0-9_])+$",
          format: "password",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "EnvironmentVariables",
    }),
  );

export type Environment = { readonly Variables?: EnvironmentVariables };

export const Environment = Schema.Struct({
  Variables: Schema.optionalKey(optionalRestJsonMember(EnvironmentVariables)),
}).annotate({ identifier: "Environment" });

export type TracingMode = string;

export const TracingMode = Schema.String.annotate({
  identifier: "TracingMode",
});

export type TracingConfig = { readonly Mode?: TracingMode };

export const TracingConfig = Schema.Struct({
  Mode: Schema.optionalKey(optionalRestJsonMember(TracingMode)),
}).annotate({ identifier: "TracingConfig" });

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(
  Schema.String,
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
).check(
  Schema.isPropertyNames(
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
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

export type DirectS3Read = string;

export const DirectS3Read = Schema.String.annotate({
  identifier: "DirectS3Read",
});

export type S3FilesConfig = { readonly DirectS3Read?: DirectS3Read };

export const S3FilesConfig = Schema.Struct({
  DirectS3Read: Schema.optionalKey(optionalRestJsonMember(DirectS3Read)),
}).annotate({ identifier: "S3FilesConfig" });

export type FileSystemConfig = {
  readonly Arn: string;
  readonly LocalMountPath: string;
  readonly S3FilesConfig?: S3FilesConfig;
};

export const FileSystemConfig = Schema.Struct({
  Arn: Schema.String.check(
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
          "^arn:aws[a-zA-Z-]*:elasticfilesystem:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:access-point\\/fsap-[a-f0-9]{17}$|^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-zA-Z-]*:elasticfilesystem:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:access-point\\/fsap-[a-f0-9]{17}$|^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      }),
    ),
  LocalMountPath: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(160).annotate({
        expected: "a string with at most 160 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9-_.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^\\/mnt\\/[a-zA-Z0-9-_.]+$",
      }),
    ),
  S3FilesConfig: Schema.optionalKey(optionalRestJsonMember(S3FilesConfig)),
}).annotate({ identifier: "FileSystemConfig" });

export type ImageConfig = {
  readonly EntryPoint?: globalThis.ReadonlyArray<string>;
  readonly Command?: globalThis.ReadonlyArray<string>;
  readonly WorkingDirectory?: string;
};

export const ImageConfig = Schema.Struct({
  EntryPoint: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Schema.String)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1500).annotate({
            expected: "a value with a length of at most 1500",
          }),
        ),
    ),
  ),
  Command: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Schema.String)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1500).annotate({
            expected: "a value with a length of at most 1500",
          }),
        ),
    ),
  ),
  WorkingDirectory: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "ImageConfig" });

export type Architecture = string;

export const Architecture = Schema.String.annotate({
  identifier: "Architecture",
});

export type EphemeralStorage = { readonly Size: number };

export const EphemeralStorage = Schema.Struct({
  Size: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(512).annotate({
      expected: "a value greater than or equal to 512",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(32768).annotate({
      expected: "a value less than or equal to 32768",
    }),
  ),
}).annotate({ identifier: "EphemeralStorage" });

export type SnapStartApplyOn = string;

export const SnapStartApplyOn = Schema.String.annotate({
  identifier: "SnapStartApplyOn",
});

export type SnapStart = { readonly ApplyOn?: SnapStartApplyOn };

export const SnapStart = Schema.Struct({
  ApplyOn: Schema.optionalKey(optionalRestJsonMember(SnapStartApplyOn)),
}).annotate({ identifier: "SnapStart" });

export type LogFormat = string;

export const LogFormat = Schema.String.annotate({ identifier: "LogFormat" });

export type ApplicationLogLevel = string;

export const ApplicationLogLevel = Schema.String.annotate({
  identifier: "ApplicationLogLevel",
});

export type SystemLogLevel = string;

export const SystemLogLevel = Schema.String.annotate({
  identifier: "SystemLogLevel",
});

export type LoggingConfig = {
  readonly LogFormat?: LogFormat;
  readonly ApplicationLogLevel?: ApplicationLogLevel;
  readonly SystemLogLevel?: SystemLogLevel;
  readonly LogGroup?: string;
};

export const LoggingConfig = Schema.Struct({
  LogFormat: Schema.optionalKey(optionalRestJsonMember(LogFormat)),
  ApplicationLogLevel: Schema.optionalKey(
    optionalRestJsonMember(ApplicationLogLevel),
  ),
  SystemLogLevel: Schema.optionalKey(optionalRestJsonMember(SystemLogLevel)),
  LogGroup: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "LoggingConfig" });

export type TenantIsolationMode = string;

export const TenantIsolationMode = Schema.String.annotate({
  identifier: "TenantIsolationMode",
});

export type TenancyConfig = {
  readonly TenantIsolationMode: TenantIsolationMode;
};

export const TenancyConfig = Schema.Struct({
  TenantIsolationMode: TenantIsolationMode,
}).annotate({ identifier: "TenancyConfig" });

export type LambdaManagedInstancesCapacityProviderConfig = {
  readonly CapacityProviderArn: string;
  readonly PerExecutionEnvironmentMaxConcurrency?: number;
  readonly ExecutionEnvironmentMemoryGiBPerVCpu?: number;
};

export const LambdaManagedInstancesCapacityProviderConfig = Schema.Struct({
  CapacityProviderArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+$",
      }),
    ),
  PerExecutionEnvironmentMaxConcurrency: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1600).annotate({
          expected: "a value less than or equal to 1600",
        }),
      ),
    ),
  ),
  ExecutionEnvironmentMemoryGiBPerVCpu: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(8).annotate({
            expected: "a value less than or equal to 8",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "LambdaManagedInstancesCapacityProviderConfig" });

export type CapacityProviderConfig = {
  readonly LambdaManagedInstancesCapacityProviderConfig: LambdaManagedInstancesCapacityProviderConfig;
};

export const CapacityProviderConfig = Schema.Struct({
  LambdaManagedInstancesCapacityProviderConfig:
    LambdaManagedInstancesCapacityProviderConfig,
}).annotate({ identifier: "CapacityProviderConfig" });

export type DurableConfig = {
  readonly KMSKeyArn?: string;
  readonly RetentionPeriodInDays?: number;
  readonly ExecutionTimeout?: number;
};

export const DurableConfig = Schema.Struct({
  KMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
  RetentionPeriodInDays: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
    ),
  ),
  ExecutionTimeout: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(31622400).annotate({
          expected: "a value less than or equal to 31622400",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "DurableConfig" });

export type VpcConfigResponse = {
  readonly SubnetIds?: globalThis.ReadonlyArray<string>;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly VpcId?: string;
  readonly Ipv6AllowedForDualStack?: boolean;
};

export const VpcConfigResponse = Schema.Struct({
  SubnetIds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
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
              new globalThis.RegExp("^subnet-[0-9a-z]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^subnet-[0-9a-z]*$",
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
  SecurityGroupIds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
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
              new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^sg-[0-9a-zA-Z]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
    ),
  ),
  VpcId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Ipv6AllowedForDualStack: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
}).annotate({ identifier: "VpcConfigResponse" });

export type EnvironmentError = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const EnvironmentError = Schema.Struct({
  ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
}).annotate({ identifier: "EnvironmentError" });

export type EnvironmentResponse = {
  readonly Variables?: EnvironmentVariables;
  readonly Error?: EnvironmentError;
};

export const EnvironmentResponse = Schema.Struct({
  Variables: Schema.optionalKey(optionalRestJsonMember(EnvironmentVariables)),
  Error: Schema.optionalKey(optionalRestJsonMember(EnvironmentError)),
}).annotate({ identifier: "EnvironmentResponse" });

export type TracingConfigResponse = { readonly Mode?: TracingMode };

export const TracingConfigResponse = Schema.Struct({
  Mode: Schema.optionalKey(optionalRestJsonMember(TracingMode)),
}).annotate({ identifier: "TracingConfigResponse" });

export type Layer = {
  readonly Arn?: string;
  readonly CodeSize?: number;
  readonly SigningProfileVersionArn?: string;
  readonly SigningJobArn?: string;
};

export const Layer = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp(
              "^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
          }),
        ),
    ),
  ),
  CodeSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  SigningProfileVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  SigningJobArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "Layer" });

export type State = string;

export const State = Schema.String.annotate({ identifier: "State" });

export type StateReasonCode = string;

export const StateReasonCode = Schema.String.annotate({
  identifier: "StateReasonCode",
});

export type LastUpdateStatus = string;

export const LastUpdateStatus = Schema.String.annotate({
  identifier: "LastUpdateStatus",
});

export type LastUpdateStatusReasonCode = string;

export const LastUpdateStatusReasonCode = Schema.String.annotate({
  identifier: "LastUpdateStatusReasonCode",
});

export type ImageConfigError = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const ImageConfigError = Schema.Struct({
  ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
}).annotate({ identifier: "ImageConfigError" });

export type ImageConfigResponse = {
  readonly ImageConfig?: ImageConfig;
  readonly Error?: ImageConfigError;
};

export const ImageConfigResponse = Schema.Struct({
  ImageConfig: Schema.optionalKey(optionalRestJsonMember(ImageConfig)),
  Error: Schema.optionalKey(optionalRestJsonMember(ImageConfigError)),
}).annotate({ identifier: "ImageConfigResponse" });

export type SnapStartOptimizationStatus = string;

export const SnapStartOptimizationStatus = Schema.String.annotate({
  identifier: "SnapStartOptimizationStatus",
});

export type SnapStartResponse = {
  readonly ApplyOn?: SnapStartApplyOn;
  readonly OptimizationStatus?: SnapStartOptimizationStatus;
};

export const SnapStartResponse = Schema.Struct({
  ApplyOn: Schema.optionalKey(optionalRestJsonMember(SnapStartApplyOn)),
  OptimizationStatus: Schema.optionalKey(
    optionalRestJsonMember(SnapStartOptimizationStatus),
  ),
}).annotate({ identifier: "SnapStartResponse" });

export type RuntimeVersionError = {
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const RuntimeVersionError = Schema.Struct({
  ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
}).annotate({ identifier: "RuntimeVersionError" });

export type RuntimeVersionConfig = {
  readonly RuntimeVersionArn?: string;
  readonly Error?: RuntimeVersionError;
};

export const RuntimeVersionConfig = Schema.Struct({
  RuntimeVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(26).annotate({
          expected: "a string with at least 26 code points",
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
              "^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
          }),
        ),
    ),
  ),
  Error: Schema.optionalKey(optionalRestJsonMember(RuntimeVersionError)),
}).annotate({ identifier: "RuntimeVersionConfig" });

export type OnSuccess = { readonly Destination?: string };

export const OnSuccess = Schema.Struct({
  Destination: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(350).annotate({
            expected: "a string with at most 350 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "OnSuccess" });

export type OnFailure = { readonly Destination?: string };

export const OnFailure = Schema.Struct({
  Destination: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(350).annotate({
            expected: "a string with at most 350 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "OnFailure" });

export type DestinationConfig = {
  readonly OnSuccess?: OnSuccess;
  readonly OnFailure?: OnFailure;
};

export const DestinationConfig = Schema.Struct({
  OnSuccess: Schema.optionalKey(optionalRestJsonMember(OnSuccess)),
  OnFailure: Schema.optionalKey(optionalRestJsonMember(OnFailure)),
}).annotate({ identifier: "DestinationConfig" });

export type RecursiveLoop = string;

export const RecursiveLoop = Schema.String.annotate({
  identifier: "RecursiveLoop",
});

export type FunctionScalingConfig = {
  readonly MinExecutionEnvironments?: number;
  readonly MaxExecutionEnvironments?: number;
};

export const FunctionScalingConfig = Schema.Struct({
  MinExecutionEnvironments: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(15000).annotate({
          expected: "a value less than or equal to 15000",
        }),
      ),
    ),
  ),
  MaxExecutionEnvironments: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(15000).annotate({
          expected: "a value less than or equal to 15000",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "FunctionScalingConfig" });

export type UpdateRuntimeOn = string;

export const UpdateRuntimeOn = Schema.String.annotate({
  identifier: "UpdateRuntimeOn",
});

export type InvocationType = string;

export const InvocationType = Schema.String.annotate({
  identifier: "InvocationType",
});

export type LogType = string;

export const LogType = Schema.String.annotate({ identifier: "LogType" });

export type AddPermissionRequest = {
  readonly FunctionName: string;
  readonly StatementId: string;
  readonly Action: string;
  readonly Principal: string;
  readonly SourceArn?: string;
  readonly FunctionUrlAuthType?: FunctionUrlAuthType;
  readonly InvokedViaFunctionUrl?: boolean;
  readonly SourceAccount?: string;
  readonly EventSourceToken?: string;
  readonly Qualifier?: string;
  readonly RevisionId?: string;
  readonly PrincipalOrgID?: string;
};

export const AddPermissionRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  StatementId: Schema.String.check(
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
        new globalThis.RegExp("^([a-zA-Z0-9-_]+)$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([a-zA-Z0-9-_]+)$",
      }),
    ),
  Action: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(lambda:[*]|lambda:[a-zA-Z]+|[*])$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(lambda:[*]|lambda:[a-zA-Z]+|[*])$",
      }),
    ),
  Principal: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[^\\s]+$",
      }),
    ),
  SourceArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  FunctionUrlAuthType: Schema.optionalKey(
    optionalRestJsonMember(FunctionUrlAuthType),
  ),
  InvokedViaFunctionUrl: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  SourceAccount: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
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
  ),
  EventSourceToken: Schema.optionalKey(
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
            new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
          }),
        ),
    ),
  ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  PrincipalOrgID: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(34).annotate({
            expected: "a string with at most 34 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
          }),
        ),
    ),
  ),
});

export type AddPermissionResponseContent = { readonly Statement?: string };

export const AddPermissionResponseContent = Schema.Struct({
  Statement: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidParameterValueException = {
  readonly Type?: string;
  readonly message?: string;
};

export const InvalidParameterValueException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PolicyLengthExceededException = {
  readonly Type?: string;
  readonly message?: string;
};

export const PolicyLengthExceededException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PreconditionFailedException = {
  readonly Type?: string;
  readonly message?: string;
};

export const PreconditionFailedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PublicPolicyException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const PublicPolicyException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceConflictException = {
  readonly Type?: string;
  readonly message?: string;
};

export const ResourceConflictException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceNotFoundException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ServiceException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const ServiceException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TooManyRequestsException = {
  readonly retryAfterSeconds?: string;
  readonly Type?: string;
  readonly message?: string;
  readonly Reason?: ThrottleReason;
};

export const TooManyRequestsException = Schema.Struct({
  retryAfterSeconds: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Reason: Schema.optionalKey(optionalRestJsonMember(ThrottleReason)),
});

export type CreateFunctionRequest = {
  readonly FunctionName: string;
  readonly Runtime?: Runtime;
  readonly Role: string;
  readonly Handler?: string;
  readonly Code: FunctionCode;
  readonly Description?: string;
  readonly Timeout?: number;
  readonly MemorySize?: number;
  readonly Publish?: boolean;
  readonly PublishTo?: FunctionVersionLatestPublished;
  readonly VpcConfig?: VpcConfig;
  readonly PackageType?: PackageType;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly Environment?: Environment;
  readonly KMSKeyArn?: string;
  readonly TracingConfig?: TracingConfig;
  readonly Tags?: Tags;
  readonly Layers?: globalThis.ReadonlyArray<string>;
  readonly FileSystemConfigs?: globalThis.ReadonlyArray<FileSystemConfig>;
  readonly CodeSigningConfigArn?: string;
  readonly ImageConfig?: ImageConfig;
  readonly Architectures?: globalThis.ReadonlyArray<Architecture>;
  readonly EphemeralStorage?: EphemeralStorage;
  readonly SnapStart?: SnapStart;
  readonly LoggingConfig?: LoggingConfig;
  readonly TenancyConfig?: TenancyConfig;
  readonly CapacityProviderConfig?: CapacityProviderConfig;
  readonly DurableConfig?: DurableConfig;
};

export const CreateFunctionRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
  Role: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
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
  Handler: Schema.optionalKey(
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
          Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[^\\s]+$",
          }),
        ),
    ),
  ),
  Code: FunctionCode,
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  Timeout: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(5400).annotate({
          expected: "a value less than or equal to 5400",
        }),
      ),
    ),
  ),
  MemorySize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(32768).annotate({
          expected: "a value less than or equal to 32768",
        }),
      ),
    ),
  ),
  Publish: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  PublishTo: Schema.optionalKey(
    optionalRestJsonMember(FunctionVersionLatestPublished),
  ),
  VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfig)),
  PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
  DeadLetterConfig: Schema.optionalKey(
    optionalRestJsonMember(DeadLetterConfig),
  ),
  Environment: Schema.optionalKey(optionalRestJsonMember(Environment)),
  KMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
  TracingConfig: Schema.optionalKey(optionalRestJsonMember(TracingConfig)),
  Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  Layers: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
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
              new globalThis.RegExp(
                "^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
            }),
          ),
      ),
    ),
  ),
  FileSystemConfigs: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(FileSystemConfig)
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
  ),
  CodeSigningConfigArn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
          }),
        ),
    ),
  ),
  ImageConfig: Schema.optionalKey(optionalRestJsonMember(ImageConfig)),
  Architectures: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Architecture)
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
  ),
  EphemeralStorage: Schema.optionalKey(
    optionalRestJsonMember(EphemeralStorage),
  ),
  SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStart)),
  LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
  TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
  CapacityProviderConfig: Schema.optionalKey(
    optionalRestJsonMember(CapacityProviderConfig),
  ),
  DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
});

export type CreateFunctionResponseContent = {
  readonly FunctionName?: string;
  readonly FunctionArn?: string;
  readonly Runtime?: Runtime;
  readonly Role?: string;
  readonly Handler?: string;
  readonly CodeSize?: number;
  readonly Description?: string;
  readonly Timeout?: number;
  readonly MemorySize?: number;
  readonly LastModified?: string;
  readonly CodeSha256?: string;
  readonly Version?: string;
  readonly VpcConfig?: VpcConfigResponse;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly Environment?: EnvironmentResponse;
  readonly KMSKeyArn?: string;
  readonly TracingConfig?: TracingConfigResponse;
  readonly MasterArn?: string;
  readonly RevisionId?: string;
  readonly Layers?: globalThis.ReadonlyArray<Layer>;
  readonly State?: State;
  readonly StateReason?: string;
  readonly StateReasonCode?: StateReasonCode;
  readonly LastUpdateStatus?: LastUpdateStatus;
  readonly LastUpdateStatusReason?: string;
  readonly LastUpdateStatusReasonCode?: LastUpdateStatusReasonCode;
  readonly FileSystemConfigs?: globalThis.ReadonlyArray<FileSystemConfig>;
  readonly SigningProfileVersionArn?: string;
  readonly SigningJobArn?: string;
  readonly PackageType?: PackageType;
  readonly ImageConfigResponse?: ImageConfigResponse;
  readonly Architectures?: globalThis.ReadonlyArray<Architecture>;
  readonly EphemeralStorage?: EphemeralStorage;
  readonly SnapStart?: SnapStartResponse;
  readonly RuntimeVersionConfig?: RuntimeVersionConfig;
  readonly LoggingConfig?: LoggingConfig;
  readonly TenancyConfig?: TenancyConfig;
  readonly CapacityProviderConfig?: CapacityProviderConfig;
  readonly ConfigSha256?: string;
  readonly DurableConfig?: DurableConfig;
};

export const CreateFunctionResponseContent = Schema.Struct({
  FunctionName: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
  Role: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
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
  Handler: Schema.optionalKey(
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
          Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[^\\s]+$",
          }),
        ),
    ),
  ),
  CodeSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  Timeout: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(5400).annotate({
          expected: "a value less than or equal to 5400",
        }),
      ),
    ),
  ),
  MemorySize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(32768).annotate({
          expected: "a value less than or equal to 32768",
        }),
      ),
    ),
  ),
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Version: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(\\$LATEST|[0-9]+)$",
          }),
        ),
    ),
  ),
  VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfigResponse)),
  DeadLetterConfig: Schema.optionalKey(
    optionalRestJsonMember(DeadLetterConfig),
  ),
  Environment: Schema.optionalKey(optionalRestJsonMember(EnvironmentResponse)),
  KMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
  TracingConfig: Schema.optionalKey(
    optionalRestJsonMember(TracingConfigResponse),
  ),
  MasterArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Layers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Layer))),
  State: Schema.optionalKey(optionalRestJsonMember(State)),
  StateReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  StateReasonCode: Schema.optionalKey(optionalRestJsonMember(StateReasonCode)),
  LastUpdateStatus: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatus),
  ),
  LastUpdateStatusReason: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  LastUpdateStatusReasonCode: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatusReasonCode),
  ),
  FileSystemConfigs: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(FileSystemConfig)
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
  ),
  SigningProfileVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  SigningJobArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
  ImageConfigResponse: Schema.optionalKey(
    optionalRestJsonMember(ImageConfigResponse),
  ),
  Architectures: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Architecture)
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
  ),
  EphemeralStorage: Schema.optionalKey(
    optionalRestJsonMember(EphemeralStorage),
  ),
  SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStartResponse)),
  RuntimeVersionConfig: Schema.optionalKey(
    optionalRestJsonMember(RuntimeVersionConfig),
  ),
  LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
  TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
  CapacityProviderConfig: Schema.optionalKey(
    optionalRestJsonMember(CapacityProviderConfig),
  ),
  ConfigSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
});

export type CodeSigningConfigNotFoundException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const CodeSigningConfigNotFoundException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CodeStorageExceededException = {
  readonly Type?: string;
  readonly message?: string;
};

export const CodeStorageExceededException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CodeVerificationFailedException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const CodeVerificationFailedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type FunctionVersionsPerCapacityProviderLimitExceededException = {
  readonly Type?: string;
  readonly message?: string;
};

export const FunctionVersionsPerCapacityProviderLimitExceededException =
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  });

export type InvalidCodeSignatureException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const InvalidCodeSignatureException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteFunctionRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
};

export const DeleteFunctionRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
});

export type DeleteFunctionCodeSigningConfigRequest = {
  readonly FunctionName: string;
};

export const DeleteFunctionCodeSigningConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
});

export type DeleteFunctionConcurrencyRequest = {
  readonly FunctionName: string;
};

export const DeleteFunctionConcurrencyRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
});

export type DeleteFunctionEventInvokeConfigRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
};

export const DeleteFunctionEventInvokeConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
});

export type GetFunctionCodeSigningConfigRequest = {
  readonly FunctionName: string;
};

export const GetFunctionCodeSigningConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
});

export type GetFunctionCodeSigningConfigResponseContent = {
  readonly CodeSigningConfigArn: string;
  readonly FunctionName: string;
};

export const GetFunctionCodeSigningConfigResponseContent = Schema.Struct({
  CodeSigningConfigArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
      }),
    ),
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
});

export type GetFunctionConcurrencyRequest = { readonly FunctionName: string };

export const GetFunctionConcurrencyRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
});

export type GetFunctionConcurrencyResponseContent = {
  readonly ReservedConcurrentExecutions?: number;
};

export const GetFunctionConcurrencyResponseContent = Schema.Struct({
  ReservedConcurrentExecutions: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  ),
});

export type GetFunctionConfigurationRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
};

export const GetFunctionConfigurationRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
});

export type GetFunctionConfigurationResponseContent = {
  readonly FunctionName?: string;
  readonly FunctionArn?: string;
  readonly Runtime?: Runtime;
  readonly Role?: string;
  readonly Handler?: string;
  readonly CodeSize?: number;
  readonly Description?: string;
  readonly Timeout?: number;
  readonly MemorySize?: number;
  readonly LastModified?: string;
  readonly CodeSha256?: string;
  readonly Version?: string;
  readonly VpcConfig?: VpcConfigResponse;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly Environment?: EnvironmentResponse;
  readonly KMSKeyArn?: string;
  readonly TracingConfig?: TracingConfigResponse;
  readonly MasterArn?: string;
  readonly RevisionId?: string;
  readonly Layers?: globalThis.ReadonlyArray<Layer>;
  readonly State?: State;
  readonly StateReason?: string;
  readonly StateReasonCode?: StateReasonCode;
  readonly LastUpdateStatus?: LastUpdateStatus;
  readonly LastUpdateStatusReason?: string;
  readonly LastUpdateStatusReasonCode?: LastUpdateStatusReasonCode;
  readonly FileSystemConfigs?: globalThis.ReadonlyArray<FileSystemConfig>;
  readonly SigningProfileVersionArn?: string;
  readonly SigningJobArn?: string;
  readonly PackageType?: PackageType;
  readonly ImageConfigResponse?: ImageConfigResponse;
  readonly Architectures?: globalThis.ReadonlyArray<Architecture>;
  readonly EphemeralStorage?: EphemeralStorage;
  readonly SnapStart?: SnapStartResponse;
  readonly RuntimeVersionConfig?: RuntimeVersionConfig;
  readonly LoggingConfig?: LoggingConfig;
  readonly TenancyConfig?: TenancyConfig;
  readonly CapacityProviderConfig?: CapacityProviderConfig;
  readonly ConfigSha256?: string;
  readonly DurableConfig?: DurableConfig;
};

export const GetFunctionConfigurationResponseContent = Schema.Struct({
  FunctionName: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
  Role: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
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
  Handler: Schema.optionalKey(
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
          Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[^\\s]+$",
          }),
        ),
    ),
  ),
  CodeSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  Timeout: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(5400).annotate({
          expected: "a value less than or equal to 5400",
        }),
      ),
    ),
  ),
  MemorySize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(32768).annotate({
          expected: "a value less than or equal to 32768",
        }),
      ),
    ),
  ),
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Version: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(\\$LATEST|[0-9]+)$",
          }),
        ),
    ),
  ),
  VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfigResponse)),
  DeadLetterConfig: Schema.optionalKey(
    optionalRestJsonMember(DeadLetterConfig),
  ),
  Environment: Schema.optionalKey(optionalRestJsonMember(EnvironmentResponse)),
  KMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
  TracingConfig: Schema.optionalKey(
    optionalRestJsonMember(TracingConfigResponse),
  ),
  MasterArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Layers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Layer))),
  State: Schema.optionalKey(optionalRestJsonMember(State)),
  StateReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  StateReasonCode: Schema.optionalKey(optionalRestJsonMember(StateReasonCode)),
  LastUpdateStatus: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatus),
  ),
  LastUpdateStatusReason: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  LastUpdateStatusReasonCode: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatusReasonCode),
  ),
  FileSystemConfigs: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(FileSystemConfig)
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
  ),
  SigningProfileVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  SigningJobArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
  ImageConfigResponse: Schema.optionalKey(
    optionalRestJsonMember(ImageConfigResponse),
  ),
  Architectures: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Architecture)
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
  ),
  EphemeralStorage: Schema.optionalKey(
    optionalRestJsonMember(EphemeralStorage),
  ),
  SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStartResponse)),
  RuntimeVersionConfig: Schema.optionalKey(
    optionalRestJsonMember(RuntimeVersionConfig),
  ),
  LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
  TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
  CapacityProviderConfig: Schema.optionalKey(
    optionalRestJsonMember(CapacityProviderConfig),
  ),
  ConfigSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
});

export type GetFunctionEventInvokeConfigRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
};

export const GetFunctionEventInvokeConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
});

export type GetFunctionEventInvokeConfigResponseContent = {
  readonly LastModified?: number;
  readonly FunctionArn?: string;
  readonly MaximumRetryAttempts?: number;
  readonly MaximumEventAgeInSeconds?: number;
  readonly DestinationConfig?: DestinationConfig;
};

export const GetFunctionEventInvokeConfigResponseContent = Schema.Struct({
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2).annotate({
          expected: "a value less than or equal to 2",
        }),
      ),
    ),
  ),
  MaximumEventAgeInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(21600).annotate({
          expected: "a value less than or equal to 21600",
        }),
      ),
    ),
  ),
  DestinationConfig: Schema.optionalKey(
    optionalRestJsonMember(DestinationConfig),
  ),
});

export type GetFunctionRecursionConfigRequest = {
  readonly FunctionName: string;
};

export const GetFunctionRecursionConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
      }),
    ),
});

export type GetFunctionRecursionConfigResponseContent = {
  readonly RecursiveLoop?: RecursiveLoop;
};

export const GetFunctionRecursionConfigResponseContent = Schema.Struct({
  RecursiveLoop: Schema.optionalKey(optionalRestJsonMember(RecursiveLoop)),
});

export type GetFunctionScalingConfigRequest = {
  readonly FunctionName: string;
  readonly Qualifier: string;
};

export const GetFunctionScalingConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
      }),
    ),
  Qualifier: Schema.String.check(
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
        new globalThis.RegExp("^(\\$LATEST\\.PUBLISHED|[0-9]+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\$LATEST\\.PUBLISHED|[0-9]+)$",
      }),
    ),
});

export type GetFunctionScalingConfigResponseContent = {
  readonly FunctionArn?: string;
  readonly AppliedFunctionScalingConfig?: FunctionScalingConfig;
  readonly RequestedFunctionScalingConfig?: FunctionScalingConfig;
};

export const GetFunctionScalingConfigResponseContent = Schema.Struct({
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  AppliedFunctionScalingConfig: Schema.optionalKey(
    optionalRestJsonMember(FunctionScalingConfig),
  ),
  RequestedFunctionScalingConfig: Schema.optionalKey(
    optionalRestJsonMember(FunctionScalingConfig),
  ),
});

export type GetPolicyRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
};

export const GetPolicyRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
});

export type GetPolicyResponseContent = {
  readonly Policy?: string;
  readonly RevisionId?: string;
};

export const GetPolicyResponseContent = Schema.Struct({
  Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRuntimeManagementConfigRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
};

export const GetRuntimeManagementConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
});

export type GetRuntimeManagementConfigResponseContent = {
  readonly UpdateRuntimeOn?: UpdateRuntimeOn;
  readonly FunctionArn?: string;
  readonly RuntimeVersionArn?: string;
};

export const GetRuntimeManagementConfigResponseContent = Schema.Struct({
  UpdateRuntimeOn: Schema.optionalKey(optionalRestJsonMember(UpdateRuntimeOn)),
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  RuntimeVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(26).annotate({
          expected: "a string with at least 26 code points",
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
              "^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
          }),
        ),
    ),
  ),
});

export type InvocationRequest = {
  readonly FunctionName: string;
  readonly InvocationType?: InvocationType;
  readonly LogType?: LogType;
  readonly ClientContext?: string;
  readonly DurableExecutionName?: string;
  readonly Payload?: globalThis.Uint8Array;
  readonly Qualifier?: string;
  readonly TenantId?: string;
};

export const InvocationRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  InvocationType: Schema.optionalKey(optionalRestJsonMember(InvocationType)),
  LogType: Schema.optionalKey(optionalRestJsonMember(LogType)),
  ClientContext: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DurableExecutionName: Schema.optionalKey(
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
            new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
          }),
        ),
    ),
  ),
  Payload: Schema.optionalKey(
    Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
  TenantId: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp("^[a-zA-Z0-9\\._:\\/=+\\-@ ]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z0-9\\._:\\/=+\\-@ ]+$",
          }),
        ),
    ),
  ),
});

export type InvocationResponse = {
  readonly StatusCode?: number;
  readonly FunctionError?: string;
  readonly LogResult?: string;
  readonly Payload?: globalThis.Uint8Array;
  readonly ExecutedVersion?: string;
  readonly DurableExecutionArn?: string;
};

export const InvocationResponse = Schema.Struct({
  StatusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  FunctionError: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  LogResult: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Payload: Schema.optionalKey(
    Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  ),
  ExecutedVersion: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(\\$LATEST|[0-9]+)$",
          }),
        ),
    ),
  ),
  DurableExecutionArn: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp(
              "^arn:([a-zA-Z0-9-]+):lambda:([a-zA-Z0-9-]+):(\\d{12}):function:([a-zA-Z0-9_-]+):(\\$LATEST(?:\\.PUBLISHED)?|[0-9]+)\\/durable-execution\\/([a-zA-Z0-9_-]+)\\/([a-zA-Z0-9_-]+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:([a-zA-Z0-9-]+):lambda:([a-zA-Z0-9-]+):(\\d{12}):function:([a-zA-Z0-9_-]+):(\\$LATEST(?:\\.PUBLISHED)?|[0-9]+)\\/durable-execution\\/([a-zA-Z0-9_-]+)\\/([a-zA-Z0-9_-]+)$",
          }),
        ),
    ),
  ),
});

export type CodeArtifactUserDeletedException = {
  readonly Type?: string;
  readonly message?: string;
};

export const CodeArtifactUserDeletedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CodeArtifactUserFailedException = {
  readonly Type?: string;
  readonly message?: string;
};

export const CodeArtifactUserFailedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CodeArtifactUserPendingException = {
  readonly Type?: string;
  readonly message?: string;
};

export const CodeArtifactUserPendingException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DurableExecutionAlreadyStartedException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const DurableExecutionAlreadyStartedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type EC2AccessDeniedException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const EC2AccessDeniedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type EC2ThrottledException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const EC2ThrottledException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type EC2UnexpectedException = {
  readonly Type?: string;
  readonly Message?: string;
  readonly EC2ErrorCode?: string;
};

export const EC2UnexpectedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  EC2ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type EFSIOException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const EFSIOException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type EFSMountConnectivityException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const EFSMountConnectivityException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type EFSMountFailureException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const EFSMountFailureException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type EFSMountTimeoutException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const EFSMountTimeoutException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ENILimitReachedException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const ENILimitReachedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ENINotReadyException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const ENINotReadyException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidRequestContentException = {
  readonly Type?: string;
  readonly message?: string;
};

export const InvalidRequestContentException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidRuntimeException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const InvalidRuntimeException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidSecurityGroupIDException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const InvalidSecurityGroupIDException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidSubnetIDException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const InvalidSubnetIDException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidZipFileException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const InvalidZipFileException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type KMSAccessDeniedException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const KMSAccessDeniedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type KMSDisabledException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const KMSDisabledException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type KMSInvalidStateException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const KMSInvalidStateException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type KMSNotFoundException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const KMSNotFoundException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ModeNotSupportedException = {
  readonly Type?: string;
  readonly message?: string;
};

export const ModeNotSupportedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type NoPublishedVersionException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const NoPublishedVersionException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type RecursiveInvocationException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const RecursiveInvocationException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type RequestTooLargeException = {
  readonly Type?: string;
  readonly message?: string;
};

export const RequestTooLargeException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceNotReadyException = {
  readonly Type?: string;
  readonly message?: string;
};

export const ResourceNotReadyException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type S3FilesMountConnectivityException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const S3FilesMountConnectivityException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type S3FilesMountFailureException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const S3FilesMountFailureException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type S3FilesMountTimeoutException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const S3FilesMountTimeoutException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SerializedRequestEntityTooLargeException = {
  readonly Type?: string;
  readonly message?: string;
};

export const SerializedRequestEntityTooLargeException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ServiceQuotaExceededException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const ServiceQuotaExceededException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SnapStartException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const SnapStartException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SnapStartNotReadyException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const SnapStartNotReadyException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SnapStartRegenerationFailureException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const SnapStartRegenerationFailureException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SnapStartTimeoutException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const SnapStartTimeoutException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type SubnetIPAddressLimitReachedException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const SubnetIPAddressLimitReachedException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UnsupportedMediaTypeException = {
  readonly Type?: string;
  readonly message?: string;
};

export const UnsupportedMediaTypeException = Schema.Struct({
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListTagsRequest = { readonly Resource: string };

export const ListTagsRequest = Schema.Struct({
  Resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
      }),
    ),
});

export type ListTagsResponseContent = { readonly Tags?: Tags };

export const ListTagsResponseContent = Schema.Struct({
  Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type PublishVersionRequest = {
  readonly FunctionName: string;
  readonly CodeSha256?: string;
  readonly Description?: string;
  readonly RevisionId?: string;
  readonly PublishTo?: FunctionVersionLatestPublished;
};

export const PublishVersionRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  PublishTo: Schema.optionalKey(
    optionalRestJsonMember(FunctionVersionLatestPublished),
  ),
});

export type PublishVersionResponseContent = {
  readonly FunctionName?: string;
  readonly FunctionArn?: string;
  readonly Runtime?: Runtime;
  readonly Role?: string;
  readonly Handler?: string;
  readonly CodeSize?: number;
  readonly Description?: string;
  readonly Timeout?: number;
  readonly MemorySize?: number;
  readonly LastModified?: string;
  readonly CodeSha256?: string;
  readonly Version?: string;
  readonly VpcConfig?: VpcConfigResponse;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly Environment?: EnvironmentResponse;
  readonly KMSKeyArn?: string;
  readonly TracingConfig?: TracingConfigResponse;
  readonly MasterArn?: string;
  readonly RevisionId?: string;
  readonly Layers?: globalThis.ReadonlyArray<Layer>;
  readonly State?: State;
  readonly StateReason?: string;
  readonly StateReasonCode?: StateReasonCode;
  readonly LastUpdateStatus?: LastUpdateStatus;
  readonly LastUpdateStatusReason?: string;
  readonly LastUpdateStatusReasonCode?: LastUpdateStatusReasonCode;
  readonly FileSystemConfigs?: globalThis.ReadonlyArray<FileSystemConfig>;
  readonly SigningProfileVersionArn?: string;
  readonly SigningJobArn?: string;
  readonly PackageType?: PackageType;
  readonly ImageConfigResponse?: ImageConfigResponse;
  readonly Architectures?: globalThis.ReadonlyArray<Architecture>;
  readonly EphemeralStorage?: EphemeralStorage;
  readonly SnapStart?: SnapStartResponse;
  readonly RuntimeVersionConfig?: RuntimeVersionConfig;
  readonly LoggingConfig?: LoggingConfig;
  readonly TenancyConfig?: TenancyConfig;
  readonly CapacityProviderConfig?: CapacityProviderConfig;
  readonly ConfigSha256?: string;
  readonly DurableConfig?: DurableConfig;
};

export const PublishVersionResponseContent = Schema.Struct({
  FunctionName: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
  Role: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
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
  Handler: Schema.optionalKey(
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
          Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[^\\s]+$",
          }),
        ),
    ),
  ),
  CodeSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  Timeout: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(5400).annotate({
          expected: "a value less than or equal to 5400",
        }),
      ),
    ),
  ),
  MemorySize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(32768).annotate({
          expected: "a value less than or equal to 32768",
        }),
      ),
    ),
  ),
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Version: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(\\$LATEST|[0-9]+)$",
          }),
        ),
    ),
  ),
  VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfigResponse)),
  DeadLetterConfig: Schema.optionalKey(
    optionalRestJsonMember(DeadLetterConfig),
  ),
  Environment: Schema.optionalKey(optionalRestJsonMember(EnvironmentResponse)),
  KMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
  TracingConfig: Schema.optionalKey(
    optionalRestJsonMember(TracingConfigResponse),
  ),
  MasterArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Layers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Layer))),
  State: Schema.optionalKey(optionalRestJsonMember(State)),
  StateReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  StateReasonCode: Schema.optionalKey(optionalRestJsonMember(StateReasonCode)),
  LastUpdateStatus: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatus),
  ),
  LastUpdateStatusReason: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  LastUpdateStatusReasonCode: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatusReasonCode),
  ),
  FileSystemConfigs: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(FileSystemConfig)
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
  ),
  SigningProfileVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  SigningJobArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
  ImageConfigResponse: Schema.optionalKey(
    optionalRestJsonMember(ImageConfigResponse),
  ),
  Architectures: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Architecture)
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
  ),
  EphemeralStorage: Schema.optionalKey(
    optionalRestJsonMember(EphemeralStorage),
  ),
  SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStartResponse)),
  RuntimeVersionConfig: Schema.optionalKey(
    optionalRestJsonMember(RuntimeVersionConfig),
  ),
  LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
  TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
  CapacityProviderConfig: Schema.optionalKey(
    optionalRestJsonMember(CapacityProviderConfig),
  ),
  ConfigSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
});

export type PutFunctionCodeSigningConfigRequest = {
  readonly CodeSigningConfigArn: string;
  readonly FunctionName: string;
};

export const PutFunctionCodeSigningConfigRequest = Schema.Struct({
  CodeSigningConfigArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
      }),
    ),
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
});

export type PutFunctionCodeSigningConfigResponseContent = {
  readonly CodeSigningConfigArn: string;
  readonly FunctionName: string;
};

export const PutFunctionCodeSigningConfigResponseContent = Schema.Struct({
  CodeSigningConfigArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
      }),
    ),
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
});

export type PutFunctionConcurrencyRequest = {
  readonly FunctionName: string;
  readonly ReservedConcurrentExecutions: number;
};

export const PutFunctionConcurrencyRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  ReservedConcurrentExecutions: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ),
});

export type PutFunctionConcurrencyResponseContent = {
  readonly ReservedConcurrentExecutions?: number;
};

export const PutFunctionConcurrencyResponseContent = Schema.Struct({
  ReservedConcurrentExecutions: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  ),
});

export type PutFunctionEventInvokeConfigRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
  readonly MaximumRetryAttempts?: number;
  readonly MaximumEventAgeInSeconds?: number;
  readonly DestinationConfig?: DestinationConfig;
};

export const PutFunctionEventInvokeConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2).annotate({
          expected: "a value less than or equal to 2",
        }),
      ),
    ),
  ),
  MaximumEventAgeInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(21600).annotate({
          expected: "a value less than or equal to 21600",
        }),
      ),
    ),
  ),
  DestinationConfig: Schema.optionalKey(
    optionalRestJsonMember(DestinationConfig),
  ),
});

export type PutFunctionEventInvokeConfigResponseContent = {
  readonly LastModified?: number;
  readonly FunctionArn?: string;
  readonly MaximumRetryAttempts?: number;
  readonly MaximumEventAgeInSeconds?: number;
  readonly DestinationConfig?: DestinationConfig;
};

export const PutFunctionEventInvokeConfigResponseContent = Schema.Struct({
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2).annotate({
          expected: "a value less than or equal to 2",
        }),
      ),
    ),
  ),
  MaximumEventAgeInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(21600).annotate({
          expected: "a value less than or equal to 21600",
        }),
      ),
    ),
  ),
  DestinationConfig: Schema.optionalKey(
    optionalRestJsonMember(DestinationConfig),
  ),
});

export type PutFunctionRecursionConfigRequest = {
  readonly FunctionName: string;
  readonly RecursiveLoop: RecursiveLoop;
};

export const PutFunctionRecursionConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
      }),
    ),
  RecursiveLoop: RecursiveLoop,
});

export type PutFunctionRecursionConfigResponseContent = {
  readonly RecursiveLoop?: RecursiveLoop;
};

export const PutFunctionRecursionConfigResponseContent = Schema.Struct({
  RecursiveLoop: Schema.optionalKey(optionalRestJsonMember(RecursiveLoop)),
});

export type PutFunctionScalingConfigRequest = {
  readonly FunctionName: string;
  readonly Qualifier: string;
  readonly FunctionScalingConfig?: FunctionScalingConfig;
};

export const PutFunctionScalingConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
      }),
    ),
  Qualifier: Schema.String.check(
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
        new globalThis.RegExp("^(\\$LATEST\\.PUBLISHED|[0-9]+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\$LATEST\\.PUBLISHED|[0-9]+)$",
      }),
    ),
  FunctionScalingConfig: Schema.optionalKey(
    optionalRestJsonMember(FunctionScalingConfig),
  ),
});

export type PutFunctionScalingConfigResponseContent = {
  readonly FunctionState?: State;
};

export const PutFunctionScalingConfigResponseContent = Schema.Struct({
  FunctionState: Schema.optionalKey(optionalRestJsonMember(State)),
});

export type PutRuntimeManagementConfigRequest = {
  readonly FunctionName: string;
  readonly Qualifier?: string;
  readonly UpdateRuntimeOn: UpdateRuntimeOn;
  readonly RuntimeVersionArn?: string;
};

export const PutRuntimeManagementConfigRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
  UpdateRuntimeOn: UpdateRuntimeOn,
  RuntimeVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(26).annotate({
          expected: "a string with at least 26 code points",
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
              "^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
          }),
        ),
    ),
  ),
});

export type PutRuntimeManagementConfigResponseContent = {
  readonly UpdateRuntimeOn: UpdateRuntimeOn;
  readonly FunctionArn: string;
  readonly RuntimeVersionArn?: string;
};

export const PutRuntimeManagementConfigResponseContent = Schema.Struct({
  UpdateRuntimeOn: UpdateRuntimeOn,
  FunctionArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  RuntimeVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(26).annotate({
          expected: "a string with at least 26 code points",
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
              "^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
          }),
        ),
    ),
  ),
});

export type RemovePermissionRequest = {
  readonly FunctionName: string;
  readonly StatementId: string;
  readonly Qualifier?: string;
  readonly RevisionId?: string;
};

export const RemovePermissionRequest = Schema.Struct({
  FunctionName: Schema.String.check(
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
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  StatementId: Schema.String.check(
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
        new globalThis.RegExp("^([a-zA-Z0-9-_.]+)$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([a-zA-Z0-9-_.]+)$",
      }),
    ),
  Qualifier: Schema.optionalKey(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$",
          }),
        ),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TagResourceRequest = {
  readonly Resource: string;
  readonly Tags: Tags;
};

export const TagResourceRequest = Schema.Struct({
  Resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
      }),
    ),
  Tags: Tags,
});

export type UntagResourceRequest = {
  readonly Resource: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  Resource: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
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

export type UpdateFunctionCodeRequest = {
  readonly FunctionName: string;
  readonly ZipFile?: string;
  readonly S3Bucket?: string;
  readonly S3Key?: string;
  readonly S3ObjectVersion?: string;
  readonly S3ObjectStorageMode?: S3ObjectStorageMode;
  readonly ImageUri?: string;
  readonly Architectures?: globalThis.ReadonlyArray<Architecture>;
  readonly Publish?: boolean;
  readonly PublishTo?: FunctionVersionLatestPublished;
  readonly DryRun?: boolean;
  readonly RevisionId?: string;
  readonly SourceKMSKeyArn?: string;
};

export const UpdateFunctionCodeRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  ZipFile: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ contentEncoding: "byte" })),
  ),
  S3Bucket: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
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
            new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*(?<!\\.)$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9A-Za-z\\.\\-_]*(?<!\\.)$",
          }),
        ),
    ),
  ),
  S3Key: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  S3ObjectVersion: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  S3ObjectStorageMode: Schema.optionalKey(
    optionalRestJsonMember(S3ObjectStorageMode),
  ),
  ImageUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Architectures: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Architecture)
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
  ),
  Publish: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  PublishTo: Schema.optionalKey(
    optionalRestJsonMember(FunctionVersionLatestPublished),
  ),
  DryRun: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceKMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
});

export type UpdateFunctionCodeResponseContent = {
  readonly FunctionName?: string;
  readonly FunctionArn?: string;
  readonly Runtime?: Runtime;
  readonly Role?: string;
  readonly Handler?: string;
  readonly CodeSize?: number;
  readonly Description?: string;
  readonly Timeout?: number;
  readonly MemorySize?: number;
  readonly LastModified?: string;
  readonly CodeSha256?: string;
  readonly Version?: string;
  readonly VpcConfig?: VpcConfigResponse;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly Environment?: EnvironmentResponse;
  readonly KMSKeyArn?: string;
  readonly TracingConfig?: TracingConfigResponse;
  readonly MasterArn?: string;
  readonly RevisionId?: string;
  readonly Layers?: globalThis.ReadonlyArray<Layer>;
  readonly State?: State;
  readonly StateReason?: string;
  readonly StateReasonCode?: StateReasonCode;
  readonly LastUpdateStatus?: LastUpdateStatus;
  readonly LastUpdateStatusReason?: string;
  readonly LastUpdateStatusReasonCode?: LastUpdateStatusReasonCode;
  readonly FileSystemConfigs?: globalThis.ReadonlyArray<FileSystemConfig>;
  readonly SigningProfileVersionArn?: string;
  readonly SigningJobArn?: string;
  readonly PackageType?: PackageType;
  readonly ImageConfigResponse?: ImageConfigResponse;
  readonly Architectures?: globalThis.ReadonlyArray<Architecture>;
  readonly EphemeralStorage?: EphemeralStorage;
  readonly SnapStart?: SnapStartResponse;
  readonly RuntimeVersionConfig?: RuntimeVersionConfig;
  readonly LoggingConfig?: LoggingConfig;
  readonly TenancyConfig?: TenancyConfig;
  readonly CapacityProviderConfig?: CapacityProviderConfig;
  readonly ConfigSha256?: string;
  readonly DurableConfig?: DurableConfig;
};

export const UpdateFunctionCodeResponseContent = Schema.Struct({
  FunctionName: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
  Role: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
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
  Handler: Schema.optionalKey(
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
          Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[^\\s]+$",
          }),
        ),
    ),
  ),
  CodeSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  Timeout: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(5400).annotate({
          expected: "a value less than or equal to 5400",
        }),
      ),
    ),
  ),
  MemorySize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(32768).annotate({
          expected: "a value less than or equal to 32768",
        }),
      ),
    ),
  ),
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Version: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(\\$LATEST|[0-9]+)$",
          }),
        ),
    ),
  ),
  VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfigResponse)),
  DeadLetterConfig: Schema.optionalKey(
    optionalRestJsonMember(DeadLetterConfig),
  ),
  Environment: Schema.optionalKey(optionalRestJsonMember(EnvironmentResponse)),
  KMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
  TracingConfig: Schema.optionalKey(
    optionalRestJsonMember(TracingConfigResponse),
  ),
  MasterArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Layers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Layer))),
  State: Schema.optionalKey(optionalRestJsonMember(State)),
  StateReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  StateReasonCode: Schema.optionalKey(optionalRestJsonMember(StateReasonCode)),
  LastUpdateStatus: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatus),
  ),
  LastUpdateStatusReason: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  LastUpdateStatusReasonCode: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatusReasonCode),
  ),
  FileSystemConfigs: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(FileSystemConfig)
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
  ),
  SigningProfileVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  SigningJobArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
  ImageConfigResponse: Schema.optionalKey(
    optionalRestJsonMember(ImageConfigResponse),
  ),
  Architectures: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Architecture)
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
  ),
  EphemeralStorage: Schema.optionalKey(
    optionalRestJsonMember(EphemeralStorage),
  ),
  SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStartResponse)),
  RuntimeVersionConfig: Schema.optionalKey(
    optionalRestJsonMember(RuntimeVersionConfig),
  ),
  LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
  TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
  CapacityProviderConfig: Schema.optionalKey(
    optionalRestJsonMember(CapacityProviderConfig),
  ),
  ConfigSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
});

export type UpdateFunctionConfigurationRequest = {
  readonly FunctionName: string;
  readonly Role?: string;
  readonly Handler?: string;
  readonly Description?: string;
  readonly Timeout?: number;
  readonly MemorySize?: number;
  readonly VpcConfig?: VpcConfig;
  readonly Environment?: Environment;
  readonly Runtime?: Runtime;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly KMSKeyArn?: string;
  readonly TracingConfig?: TracingConfig;
  readonly RevisionId?: string;
  readonly Layers?: globalThis.ReadonlyArray<string>;
  readonly FileSystemConfigs?: globalThis.ReadonlyArray<FileSystemConfig>;
  readonly ImageConfig?: ImageConfig;
  readonly EphemeralStorage?: EphemeralStorage;
  readonly SnapStart?: SnapStart;
  readonly LoggingConfig?: LoggingConfig;
  readonly CapacityProviderConfig?: CapacityProviderConfig;
  readonly DurableConfig?: DurableConfig;
};

export const UpdateFunctionConfigurationRequest = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  Role: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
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
  Handler: Schema.optionalKey(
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
          Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[^\\s]+$",
          }),
        ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  Timeout: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(5400).annotate({
          expected: "a value less than or equal to 5400",
        }),
      ),
    ),
  ),
  MemorySize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(32768).annotate({
          expected: "a value less than or equal to 32768",
        }),
      ),
    ),
  ),
  VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfig)),
  Environment: Schema.optionalKey(optionalRestJsonMember(Environment)),
  Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
  DeadLetterConfig: Schema.optionalKey(
    optionalRestJsonMember(DeadLetterConfig),
  ),
  KMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
  TracingConfig: Schema.optionalKey(optionalRestJsonMember(TracingConfig)),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Layers: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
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
              new globalThis.RegExp(
                "^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
            }),
          ),
      ),
    ),
  ),
  FileSystemConfigs: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(FileSystemConfig)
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
  ),
  ImageConfig: Schema.optionalKey(optionalRestJsonMember(ImageConfig)),
  EphemeralStorage: Schema.optionalKey(
    optionalRestJsonMember(EphemeralStorage),
  ),
  SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStart)),
  LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
  CapacityProviderConfig: Schema.optionalKey(
    optionalRestJsonMember(CapacityProviderConfig),
  ),
  DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
});

export type UpdateFunctionConfigurationResponseContent = {
  readonly FunctionName?: string;
  readonly FunctionArn?: string;
  readonly Runtime?: Runtime;
  readonly Role?: string;
  readonly Handler?: string;
  readonly CodeSize?: number;
  readonly Description?: string;
  readonly Timeout?: number;
  readonly MemorySize?: number;
  readonly LastModified?: string;
  readonly CodeSha256?: string;
  readonly Version?: string;
  readonly VpcConfig?: VpcConfigResponse;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly Environment?: EnvironmentResponse;
  readonly KMSKeyArn?: string;
  readonly TracingConfig?: TracingConfigResponse;
  readonly MasterArn?: string;
  readonly RevisionId?: string;
  readonly Layers?: globalThis.ReadonlyArray<Layer>;
  readonly State?: State;
  readonly StateReason?: string;
  readonly StateReasonCode?: StateReasonCode;
  readonly LastUpdateStatus?: LastUpdateStatus;
  readonly LastUpdateStatusReason?: string;
  readonly LastUpdateStatusReasonCode?: LastUpdateStatusReasonCode;
  readonly FileSystemConfigs?: globalThis.ReadonlyArray<FileSystemConfig>;
  readonly SigningProfileVersionArn?: string;
  readonly SigningJobArn?: string;
  readonly PackageType?: PackageType;
  readonly ImageConfigResponse?: ImageConfigResponse;
  readonly Architectures?: globalThis.ReadonlyArray<Architecture>;
  readonly EphemeralStorage?: EphemeralStorage;
  readonly SnapStart?: SnapStartResponse;
  readonly RuntimeVersionConfig?: RuntimeVersionConfig;
  readonly LoggingConfig?: LoggingConfig;
  readonly TenancyConfig?: TenancyConfig;
  readonly CapacityProviderConfig?: CapacityProviderConfig;
  readonly ConfigSha256?: string;
  readonly DurableConfig?: DurableConfig;
};

export const UpdateFunctionConfigurationResponseContent = Schema.Struct({
  FunctionName: Schema.optionalKey(
    optionalRestJsonMember(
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
              "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  FunctionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
  Role: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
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
  Handler: Schema.optionalKey(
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
          Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[^\\s]+$",
          }),
        ),
    ),
  ),
  CodeSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  Timeout: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(5400).annotate({
          expected: "a value less than or equal to 5400",
        }),
      ),
    ),
  ),
  MemorySize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(128).annotate({
          expected: "a value greater than or equal to 128",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(32768).annotate({
          expected: "a value less than or equal to 32768",
        }),
      ),
    ),
  ),
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Version: Schema.optionalKey(
    optionalRestJsonMember(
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
            new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(\\$LATEST|[0-9]+)$",
          }),
        ),
    ),
  ),
  VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfigResponse)),
  DeadLetterConfig: Schema.optionalKey(
    optionalRestJsonMember(DeadLetterConfig),
  ),
  Environment: Schema.optionalKey(optionalRestJsonMember(EnvironmentResponse)),
  KMSKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$",
          }),
        ),
    ),
  ),
  TracingConfig: Schema.optionalKey(
    optionalRestJsonMember(TracingConfigResponse),
  ),
  MasterArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Layers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Layer))),
  State: Schema.optionalKey(optionalRestJsonMember(State)),
  StateReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  StateReasonCode: Schema.optionalKey(optionalRestJsonMember(StateReasonCode)),
  LastUpdateStatus: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatus),
  ),
  LastUpdateStatusReason: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  LastUpdateStatusReasonCode: Schema.optionalKey(
    optionalRestJsonMember(LastUpdateStatusReasonCode),
  ),
  FileSystemConfigs: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(FileSystemConfig)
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
  ),
  SigningProfileVersionArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  SigningJobArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(10000).annotate({
            expected: "a string with at most 10000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
          }),
        ),
    ),
  ),
  PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
  ImageConfigResponse: Schema.optionalKey(
    optionalRestJsonMember(ImageConfigResponse),
  ),
  Architectures: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Architecture)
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
  ),
  EphemeralStorage: Schema.optionalKey(
    optionalRestJsonMember(EphemeralStorage),
  ),
  SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStartResponse)),
  RuntimeVersionConfig: Schema.optionalKey(
    optionalRestJsonMember(RuntimeVersionConfig),
  ),
  LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
  TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
  CapacityProviderConfig: Schema.optionalKey(
    optionalRestJsonMember(CapacityProviderConfig),
  ),
  ConfigSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
});
