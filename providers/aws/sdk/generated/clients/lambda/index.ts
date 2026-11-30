// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

export type FunctionUrlAuthType = "NONE" | "AWS_IAM" | string;

export const FunctionUrlAuthType = Schema.Union([
  Schema.Literal("NONE"),
  Schema.Literal("AWS_IAM"),
  Schema.String,
]).annotate({ identifier: "FunctionUrlAuthType" });

export type ThrottleReason =
  | "ConcurrentInvocationLimitExceeded"
  | "FunctionInvocationRateLimitExceeded"
  | "ReservedFunctionConcurrentInvocationLimitExceeded"
  | "ReservedFunctionInvocationRateLimitExceeded"
  | "CallerRateLimitExceeded"
  | "ConcurrentSnapshotCreateLimitExceeded"
  | string;

export const ThrottleReason = Schema.Union([
  Schema.Literal("ConcurrentInvocationLimitExceeded"),
  Schema.Literal("FunctionInvocationRateLimitExceeded"),
  Schema.Literal("ReservedFunctionConcurrentInvocationLimitExceeded"),
  Schema.Literal("ReservedFunctionInvocationRateLimitExceeded"),
  Schema.Literal("CallerRateLimitExceeded"),
  Schema.Literal("ConcurrentSnapshotCreateLimitExceeded"),
  Schema.String,
]).annotate({ identifier: "ThrottleReason" });

export type Runtime =
  | "nodejs"
  | "nodejs4.3"
  | "nodejs6.10"
  | "nodejs8.10"
  | "nodejs10.x"
  | "nodejs12.x"
  | "nodejs14.x"
  | "nodejs16.x"
  | "nodejs18.x"
  | "nodejs20.x"
  | "nodejs22.x"
  | "nodejs24.x"
  | "java8"
  | "java8.al2"
  | "java11"
  | "java17"
  | "java21"
  | "java25"
  | "python2.7"
  | "python3.6"
  | "python3.7"
  | "python3.8"
  | "python3.9"
  | "python3.10"
  | "python3.11"
  | "python3.12"
  | "python3.13"
  | "python3.14"
  | "dotnetcore1.0"
  | "dotnetcore2.0"
  | "dotnetcore2.1"
  | "dotnetcore3.1"
  | "dotnet6"
  | "dotnet8"
  | "dotnet10"
  | "nodejs4.3-edge"
  | "go1.x"
  | "ruby2.5"
  | "ruby2.7"
  | "ruby3.2"
  | "ruby3.3"
  | "ruby3.4"
  | "ruby4.0"
  | "provided"
  | "provided.al2"
  | "provided.al2023"
  | "nodejs26.x"
  | "python3.15"
  | "java8.al2023"
  | "java11.al2023"
  | "java17.al2023"
  | string;

export const Runtime = Schema.Union([
  Schema.Literal("nodejs"),
  Schema.Literal("nodejs4.3"),
  Schema.Literal("nodejs6.10"),
  Schema.Literal("nodejs8.10"),
  Schema.Literal("nodejs10.x"),
  Schema.Literal("nodejs12.x"),
  Schema.Literal("nodejs14.x"),
  Schema.Literal("nodejs16.x"),
  Schema.Literal("nodejs18.x"),
  Schema.Literal("nodejs20.x"),
  Schema.Literal("nodejs22.x"),
  Schema.Literal("nodejs24.x"),
  Schema.Literal("java8"),
  Schema.Literal("java8.al2"),
  Schema.Literal("java11"),
  Schema.Literal("java17"),
  Schema.Literal("java21"),
  Schema.Literal("java25"),
  Schema.Literal("python2.7"),
  Schema.Literal("python3.6"),
  Schema.Literal("python3.7"),
  Schema.Literal("python3.8"),
  Schema.Literal("python3.9"),
  Schema.Literal("python3.10"),
  Schema.Literal("python3.11"),
  Schema.Literal("python3.12"),
  Schema.Literal("python3.13"),
  Schema.Literal("python3.14"),
  Schema.Literal("dotnetcore1.0"),
  Schema.Literal("dotnetcore2.0"),
  Schema.Literal("dotnetcore2.1"),
  Schema.Literal("dotnetcore3.1"),
  Schema.Literal("dotnet6"),
  Schema.Literal("dotnet8"),
  Schema.Literal("dotnet10"),
  Schema.Literal("nodejs4.3-edge"),
  Schema.Literal("go1.x"),
  Schema.Literal("ruby2.5"),
  Schema.Literal("ruby2.7"),
  Schema.Literal("ruby3.2"),
  Schema.Literal("ruby3.3"),
  Schema.Literal("ruby3.4"),
  Schema.Literal("ruby4.0"),
  Schema.Literal("provided"),
  Schema.Literal("provided.al2"),
  Schema.Literal("provided.al2023"),
  Schema.Literal("nodejs26.x"),
  Schema.Literal("python3.15"),
  Schema.Literal("java8.al2023"),
  Schema.Literal("java11.al2023"),
  Schema.Literal("java17.al2023"),
  Schema.String,
]).annotate({ identifier: "Runtime" });

export type S3ObjectStorageMode = "COPY" | "REFERENCE" | string;

export const S3ObjectStorageMode = Schema.Union([
  Schema.Literal("COPY"),
  Schema.Literal("REFERENCE"),
  Schema.String,
]).annotate({ identifier: "S3ObjectStorageMode" });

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

export type FunctionVersionLatestPublished = "LATEST_PUBLISHED";

export const FunctionVersionLatestPublished = Schema.Literal(
  "LATEST_PUBLISHED",
).annotate({ identifier: "FunctionVersionLatestPublished" });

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

export type PackageType = "Zip" | "Image" | string;

export const PackageType = Schema.Union([
  Schema.Literal("Zip"),
  Schema.Literal("Image"),
  Schema.String,
]).annotate({ identifier: "PackageType" });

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

export type TracingMode = "Active" | "PassThrough" | string;

export const TracingMode = Schema.Union([
  Schema.Literal("Active"),
  Schema.Literal("PassThrough"),
  Schema.String,
]).annotate({ identifier: "TracingMode" });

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

export type DirectS3Read = "ENABLED" | "DISABLED" | "AUTO" | string;

export const DirectS3Read = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("DISABLED"),
  Schema.Literal("AUTO"),
  Schema.String,
]).annotate({ identifier: "DirectS3Read" });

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

export type Architecture = "x86_64" | "arm64" | string;

export const Architecture = Schema.Union([
  Schema.Literal("x86_64"),
  Schema.Literal("arm64"),
  Schema.String,
]).annotate({ identifier: "Architecture" });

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

export type SnapStartApplyOn = "PublishedVersions" | "None" | string;

export const SnapStartApplyOn = Schema.Union([
  Schema.Literal("PublishedVersions"),
  Schema.Literal("None"),
  Schema.String,
]).annotate({ identifier: "SnapStartApplyOn" });

export type SnapStart = { readonly ApplyOn?: SnapStartApplyOn };

export const SnapStart = Schema.Struct({
  ApplyOn: Schema.optionalKey(optionalRestJsonMember(SnapStartApplyOn)),
}).annotate({ identifier: "SnapStart" });

export type LogFormat = "JSON" | "Text" | string;

export const LogFormat = Schema.Union([
  Schema.Literal("JSON"),
  Schema.Literal("Text"),
  Schema.String,
]).annotate({ identifier: "LogFormat" });

export type ApplicationLogLevel =
  | "TRACE"
  | "DEBUG"
  | "INFO"
  | "WARN"
  | "ERROR"
  | "FATAL"
  | string;

export const ApplicationLogLevel = Schema.Union([
  Schema.Literal("TRACE"),
  Schema.Literal("DEBUG"),
  Schema.Literal("INFO"),
  Schema.Literal("WARN"),
  Schema.Literal("ERROR"),
  Schema.Literal("FATAL"),
  Schema.String,
]).annotate({ identifier: "ApplicationLogLevel" });

export type SystemLogLevel = "DEBUG" | "INFO" | "WARN" | string;

export const SystemLogLevel = Schema.Union([
  Schema.Literal("DEBUG"),
  Schema.Literal("INFO"),
  Schema.Literal("WARN"),
  Schema.String,
]).annotate({ identifier: "SystemLogLevel" });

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

export type TenantIsolationMode = "PER_TENANT";

export const TenantIsolationMode = Schema.Literal("PER_TENANT").annotate({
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

export type State =
  | "Pending"
  | "Active"
  | "Inactive"
  | "Failed"
  | "Deactivating"
  | "Deactivated"
  | "ActiveNonInvocable"
  | "Deleting"
  | string;

export const State = Schema.Union([
  Schema.Literal("Pending"),
  Schema.Literal("Active"),
  Schema.Literal("Inactive"),
  Schema.Literal("Failed"),
  Schema.Literal("Deactivating"),
  Schema.Literal("Deactivated"),
  Schema.Literal("ActiveNonInvocable"),
  Schema.Literal("Deleting"),
  Schema.String,
]).annotate({ identifier: "State" });

export type StateReasonCode =
  | "Idle"
  | "Creating"
  | "Restoring"
  | "EniLimitExceeded"
  | "InsufficientRolePermissions"
  | "InvalidConfiguration"
  | "InternalError"
  | "SubnetOutOfIPAddresses"
  | "InvalidSubnet"
  | "InvalidSecurityGroup"
  | "ImageDeleted"
  | "ImageAccessDenied"
  | "InvalidImage"
  | "KMSKeyAccessDenied"
  | "KMSKeyNotFound"
  | "InvalidStateKMSKey"
  | "DisabledKMSKey"
  | "EFSIOError"
  | "EFSMountConnectivityError"
  | "EFSMountFailure"
  | "EFSMountTimeout"
  | "InvalidRuntime"
  | "InvalidZipFileException"
  | "FunctionError"
  | "ServiceQuotaExceededException"
  | "VcpuLimitExceeded"
  | "CapacityProviderScalingLimitExceeded"
  | "InsufficientCapacity"
  | "EC2RequestLimitExceeded"
  | "FunctionError.InitTimeout"
  | "FunctionError.RuntimeInitError"
  | "FunctionError.ExtensionInitError"
  | "FunctionError.InvalidEntryPoint"
  | "FunctionError.InvalidWorkingDirectory"
  | "FunctionError.PermissionDenied"
  | "FunctionError.TooManyExtensions"
  | "FunctionError.InitResourceExhausted"
  | "DisallowedByVpcEncryptionControl"
  | "DrainingDurableExecutions"
  | "DependencyError"
  | string;

export const StateReasonCode = Schema.Union([
  Schema.Literal("Idle"),
  Schema.Literal("Creating"),
  Schema.Literal("Restoring"),
  Schema.Literal("EniLimitExceeded"),
  Schema.Literal("InsufficientRolePermissions"),
  Schema.Literal("InvalidConfiguration"),
  Schema.Literal("InternalError"),
  Schema.Literal("SubnetOutOfIPAddresses"),
  Schema.Literal("InvalidSubnet"),
  Schema.Literal("InvalidSecurityGroup"),
  Schema.Literal("ImageDeleted"),
  Schema.Literal("ImageAccessDenied"),
  Schema.Literal("InvalidImage"),
  Schema.Literal("KMSKeyAccessDenied"),
  Schema.Literal("KMSKeyNotFound"),
  Schema.Literal("InvalidStateKMSKey"),
  Schema.Literal("DisabledKMSKey"),
  Schema.Literal("EFSIOError"),
  Schema.Literal("EFSMountConnectivityError"),
  Schema.Literal("EFSMountFailure"),
  Schema.Literal("EFSMountTimeout"),
  Schema.Literal("InvalidRuntime"),
  Schema.Literal("InvalidZipFileException"),
  Schema.Literal("FunctionError"),
  Schema.Literal("ServiceQuotaExceededException"),
  Schema.Literal("VcpuLimitExceeded"),
  Schema.Literal("CapacityProviderScalingLimitExceeded"),
  Schema.Literal("InsufficientCapacity"),
  Schema.Literal("EC2RequestLimitExceeded"),
  Schema.Literal("FunctionError.InitTimeout"),
  Schema.Literal("FunctionError.RuntimeInitError"),
  Schema.Literal("FunctionError.ExtensionInitError"),
  Schema.Literal("FunctionError.InvalidEntryPoint"),
  Schema.Literal("FunctionError.InvalidWorkingDirectory"),
  Schema.Literal("FunctionError.PermissionDenied"),
  Schema.Literal("FunctionError.TooManyExtensions"),
  Schema.Literal("FunctionError.InitResourceExhausted"),
  Schema.Literal("DisallowedByVpcEncryptionControl"),
  Schema.Literal("DrainingDurableExecutions"),
  Schema.Literal("DependencyError"),
  Schema.String,
]).annotate({ identifier: "StateReasonCode" });

export type LastUpdateStatus = "Successful" | "Failed" | "InProgress" | string;

export const LastUpdateStatus = Schema.Union([
  Schema.Literal("Successful"),
  Schema.Literal("Failed"),
  Schema.Literal("InProgress"),
  Schema.String,
]).annotate({ identifier: "LastUpdateStatus" });

export type LastUpdateStatusReasonCode =
  | "EniLimitExceeded"
  | "InsufficientRolePermissions"
  | "InvalidConfiguration"
  | "InternalError"
  | "SubnetOutOfIPAddresses"
  | "InvalidSubnet"
  | "InvalidSecurityGroup"
  | "ImageDeleted"
  | "ImageAccessDenied"
  | "InvalidImage"
  | "KMSKeyAccessDenied"
  | "KMSKeyNotFound"
  | "InvalidStateKMSKey"
  | "DisabledKMSKey"
  | "EFSIOError"
  | "EFSMountConnectivityError"
  | "EFSMountFailure"
  | "EFSMountTimeout"
  | "InvalidRuntime"
  | "InvalidZipFileException"
  | "FunctionError"
  | "ServiceQuotaExceededException"
  | "VcpuLimitExceeded"
  | "CapacityProviderScalingLimitExceeded"
  | "InsufficientCapacity"
  | "EC2RequestLimitExceeded"
  | "FunctionError.InitTimeout"
  | "FunctionError.RuntimeInitError"
  | "FunctionError.ExtensionInitError"
  | "FunctionError.InvalidEntryPoint"
  | "FunctionError.InvalidWorkingDirectory"
  | "FunctionError.PermissionDenied"
  | "FunctionError.TooManyExtensions"
  | "FunctionError.InitResourceExhausted"
  | "DisallowedByVpcEncryptionControl"
  | "DependencyError"
  | string;

export const LastUpdateStatusReasonCode = Schema.Union([
  Schema.Literal("EniLimitExceeded"),
  Schema.Literal("InsufficientRolePermissions"),
  Schema.Literal("InvalidConfiguration"),
  Schema.Literal("InternalError"),
  Schema.Literal("SubnetOutOfIPAddresses"),
  Schema.Literal("InvalidSubnet"),
  Schema.Literal("InvalidSecurityGroup"),
  Schema.Literal("ImageDeleted"),
  Schema.Literal("ImageAccessDenied"),
  Schema.Literal("InvalidImage"),
  Schema.Literal("KMSKeyAccessDenied"),
  Schema.Literal("KMSKeyNotFound"),
  Schema.Literal("InvalidStateKMSKey"),
  Schema.Literal("DisabledKMSKey"),
  Schema.Literal("EFSIOError"),
  Schema.Literal("EFSMountConnectivityError"),
  Schema.Literal("EFSMountFailure"),
  Schema.Literal("EFSMountTimeout"),
  Schema.Literal("InvalidRuntime"),
  Schema.Literal("InvalidZipFileException"),
  Schema.Literal("FunctionError"),
  Schema.Literal("ServiceQuotaExceededException"),
  Schema.Literal("VcpuLimitExceeded"),
  Schema.Literal("CapacityProviderScalingLimitExceeded"),
  Schema.Literal("InsufficientCapacity"),
  Schema.Literal("EC2RequestLimitExceeded"),
  Schema.Literal("FunctionError.InitTimeout"),
  Schema.Literal("FunctionError.RuntimeInitError"),
  Schema.Literal("FunctionError.ExtensionInitError"),
  Schema.Literal("FunctionError.InvalidEntryPoint"),
  Schema.Literal("FunctionError.InvalidWorkingDirectory"),
  Schema.Literal("FunctionError.PermissionDenied"),
  Schema.Literal("FunctionError.TooManyExtensions"),
  Schema.Literal("FunctionError.InitResourceExhausted"),
  Schema.Literal("DisallowedByVpcEncryptionControl"),
  Schema.Literal("DependencyError"),
  Schema.String,
]).annotate({ identifier: "LastUpdateStatusReasonCode" });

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

export type SnapStartOptimizationStatus = "On" | "Off" | string;

export const SnapStartOptimizationStatus = Schema.Union([
  Schema.Literal("On"),
  Schema.Literal("Off"),
  Schema.String,
]).annotate({ identifier: "SnapStartOptimizationStatus" });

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

export const lambdaService: AwsServiceDefinition = {
  service: "com.amazonaws.lambda#AWSGirApiService",
  version: "2015-03-31",
  protocol: "restJson1",
  signingName: "lambda",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const lambdaErrors = {
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterValueException,
  },
  PolicyLengthExceededException: {
    name: "PolicyLengthExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PolicyLengthExceededException,
  },
  PreconditionFailedException: {
    name: "PreconditionFailedException",
    fault: "client",
    httpStatus: 412,
    retryable: null,
    schema: PreconditionFailedException,
  },
  PublicPolicyException: {
    name: "PublicPolicyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PublicPolicyException,
  },
  ResourceConflictException: {
    name: "ResourceConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResourceConflictException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ServiceException: {
    name: "ServiceException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServiceException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
  CodeSigningConfigNotFoundException: {
    name: "CodeSigningConfigNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: CodeSigningConfigNotFoundException,
  },
  CodeStorageExceededException: {
    name: "CodeStorageExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CodeStorageExceededException,
  },
  CodeVerificationFailedException: {
    name: "CodeVerificationFailedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CodeVerificationFailedException,
  },
  FunctionVersionsPerCapacityProviderLimitExceededException: {
    name: "FunctionVersionsPerCapacityProviderLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: FunctionVersionsPerCapacityProviderLimitExceededException,
  },
  InvalidCodeSignatureException: {
    name: "InvalidCodeSignatureException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidCodeSignatureException,
  },
};

const addPermissionOperation = {
  name: "AddPermission",
  method: "POST",
  path: "/2015-03-31/functions/:FunctionName/policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: AddPermissionRequest.mapFields(Fx.Struct.pick(["FunctionName"])),
    query: AddPermissionRequest.mapFields(Fx.Struct.pick(["Qualifier"])),
    payload: AddPermissionRequest.mapFields(
      Fx.Struct.pick([
        "Action",
        "InvokedViaFunctionUrl",
        "SourceArn",
        "FunctionUrlAuthType",
        "EventSourceToken",
        "StatementId",
        "SourceAccount",
        "PrincipalOrgID",
        "Principal",
        "RevisionId",
      ]),
    ),
  },
  input: AddPermissionRequest,
  output: AddPermissionResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PolicyLengthExceededException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.PublicPolicyException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const createFunctionOperation = {
  name: "CreateFunction",
  method: "POST",
  path: "/2015-03-31/functions",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    payload: CreateFunctionRequest.mapFields(
      Fx.Struct.pick([
        "Description",
        "VpcConfig",
        "TracingConfig",
        "DurableConfig",
        "SnapStart",
        "FunctionName",
        "FileSystemConfigs",
        "Runtime",
        "PackageType",
        "CodeSigningConfigArn",
        "Layers",
        "TenancyConfig",
        "Publish",
        "Tags",
        "ImageConfig",
        "MemorySize",
        "KMSKeyArn",
        "Timeout",
        "DeadLetterConfig",
        "CapacityProviderConfig",
        "Handler",
        "Code",
        "Role",
        "LoggingConfig",
        "Environment",
        "EphemeralStorage",
        "PublishTo",
        "Architectures",
      ]),
    ),
  },
  input: CreateFunctionRequest,
  output: CreateFunctionResponseContent,
  errors: [
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.CodeStorageExceededException,
    lambdaErrors.CodeVerificationFailedException,
    lambdaErrors.FunctionVersionsPerCapacityProviderLimitExceededException,
    lambdaErrors.InvalidCodeSignatureException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const deleteFunctionOperation = {
  name: "DeleteFunction",
  method: "DELETE",
  path: "/2015-03-31/functions/:FunctionName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteFunctionRequest.mapFields(Fx.Struct.pick(["FunctionName"])),
    query: DeleteFunctionRequest.mapFields(Fx.Struct.pick(["Qualifier"])),
  },
  input: DeleteFunctionRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getFunctionConfigurationOperation = {
  name: "GetFunctionConfiguration",
  method: "GET",
  path: "/2015-03-31/functions/:FunctionName/configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: GetFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
  },
  input: GetFunctionConfigurationRequest,
  output: GetFunctionConfigurationResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getPolicyOperation = {
  name: "GetPolicy",
  method: "GET",
  path: "/2015-03-31/functions/:FunctionName/policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetPolicyRequest.mapFields(Fx.Struct.pick(["FunctionName"])),
    query: GetPolicyRequest.mapFields(Fx.Struct.pick(["Qualifier"])),
  },
  input: GetPolicyRequest,
  output: GetPolicyResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const removePermissionOperation = {
  name: "RemovePermission",
  method: "DELETE",
  path: "/2015-03-31/functions/:FunctionName/policy/:StatementId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: RemovePermissionRequest.mapFields(
      Fx.Struct.pick(["FunctionName", "StatementId"]),
    ),
    query: RemovePermissionRequest.mapFields(
      Fx.Struct.pick(["Qualifier", "RevisionId"]),
    ),
  },
  input: RemovePermissionRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.PublicPolicyException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const updateFunctionCodeOperation = {
  name: "UpdateFunctionCode",
  method: "PUT",
  path: "/2015-03-31/functions/:FunctionName/code",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateFunctionCodeRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: UpdateFunctionCodeRequest.mapFields(
      Fx.Struct.pick([
        "S3ObjectVersion",
        "DryRun",
        "ImageUri",
        "RevisionId",
        "SourceKMSKeyArn",
        "ZipFile",
        "S3Bucket",
        "S3Key",
        "S3ObjectStorageMode",
        "PublishTo",
        "Publish",
        "Architectures",
      ]),
    ),
  },
  input: UpdateFunctionCodeRequest,
  output: UpdateFunctionCodeResponseContent,
  errors: [
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.CodeStorageExceededException,
    lambdaErrors.CodeVerificationFailedException,
    lambdaErrors.InvalidCodeSignatureException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const updateFunctionConfigurationOperation = {
  name: "UpdateFunctionConfiguration",
  method: "PUT",
  path: "/2015-03-31/functions/:FunctionName/configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: UpdateFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick([
        "ImageConfig",
        "MemorySize",
        "KMSKeyArn",
        "Description",
        "VpcConfig",
        "TracingConfig",
        "Timeout",
        "DeadLetterConfig",
        "CapacityProviderConfig",
        "DurableConfig",
        "Handler",
        "SnapStart",
        "RevisionId",
        "Role",
        "FileSystemConfigs",
        "Runtime",
        "LoggingConfig",
        "Environment",
        "EphemeralStorage",
        "Layers",
      ]),
    ),
  },
  input: UpdateFunctionConfigurationRequest,
  output: UpdateFunctionConfigurationResponseContent,
  errors: [
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.CodeVerificationFailedException,
    lambdaErrors.InvalidCodeSignatureException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

/** The makeLambdaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(lambdaService);
  return {
    /** Grants a principal permission to use a function. You can apply the policy at the function level, or specify a qualifier to restrict access to a single version or alias. If you use a qualifier, the invoker must use the full Amazon Resource Name (ARN) of that version or alias to invoke the function. Note: Lambda does not support adding policies to version $LATEST. */
    addPermission: bindOperation(addPermissionOperation),
    /** Creates a Lambda Event Function. To create a function, you need a deployment package and an execution role. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing. */
    createFunction: bindOperation(createFunctionOperation),
    /** Deletes a Lambda Event Function. To delete a specific function version, use the Qualifier parameter. Otherwise, all versions and aliases are deleted. This doesn't require the user to have explicit permissions for DeleteAlias. Success means AWS accepted the request. */
    deleteFunction: bindOperation(deleteFunctionOperation),
    /** Returns the version-specific settings of a Lambda Event Function or version. The output includes only options that can vary between versions of a function. To modify these settings, use UpdateFunctionConfiguration. */
    getFunctionConfiguration: bindOperation(getFunctionConfigurationOperation),
    /** Returns the resource-based IAM policy for a function, version, or alias. */
    getPolicy: bindOperation(getPolicyOperation),
    /** Revokes function-use permission from an Amazon Web Services service or another Amazon Web Services account. You can get the ID of the statement from the output of GetPolicy. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation),
    /** Updates a Lambda Event Function's code. If code signing is enabled for the function, the code package must be signed by a trusted publisher. For more information, see Configuring code signing for Lambda. */
    updateFunctionCode: bindOperation(updateFunctionCodeOperation),
    /** Modifies the version-specific settings of a Lambda Event Function. */
    updateFunctionConfiguration: bindOperation(
      updateFunctionConfigurationOperation,
    ),
  };
});
