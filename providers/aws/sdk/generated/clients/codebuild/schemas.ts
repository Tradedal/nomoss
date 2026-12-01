// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type BuildNotDeleted = {
  readonly id?: string;
  readonly statusCode?: string;
};

export const BuildNotDeleted = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  statusCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BuildNotDeleted" });

export type StatusType =
  | "SUCCEEDED"
  | "FAILED"
  | "FAULT"
  | "TIMED_OUT"
  | "IN_PROGRESS"
  | "STOPPED";

export const StatusType = Schema.Literals([
  "SUCCEEDED",
  "FAILED",
  "FAULT",
  "TIMED_OUT",
  "IN_PROGRESS",
  "STOPPED",
]).annotate({ identifier: "StatusType" });

export type BuildBatchPhaseType =
  | "SUBMITTED"
  | "DOWNLOAD_BATCHSPEC"
  | "IN_PROGRESS"
  | "COMBINE_ARTIFACTS"
  | "SUCCEEDED"
  | "FAILED"
  | "STOPPED";

export const BuildBatchPhaseType = Schema.Literals([
  "SUBMITTED",
  "DOWNLOAD_BATCHSPEC",
  "IN_PROGRESS",
  "COMBINE_ARTIFACTS",
  "SUCCEEDED",
  "FAILED",
  "STOPPED",
]).annotate({ identifier: "BuildBatchPhaseType" });

export type PhaseContext = {
  readonly statusCode?: string;
  readonly message?: string;
};

export const PhaseContext = Schema.Struct({
  statusCode: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PhaseContext" });

export type BuildBatchPhase = {
  readonly phaseType?: BuildBatchPhaseType;
  readonly phaseStatus?: StatusType;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly durationInSeconds?: number;
  readonly contexts?: globalThis.ReadonlyArray<PhaseContext>;
};

export const BuildBatchPhase = Schema.Struct({
  phaseType: Schema.optionalKey(BuildBatchPhaseType),
  phaseStatus: Schema.optionalKey(StatusType),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  durationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  contexts: Schema.optionalKey(Schema.Array(PhaseContext)),
}).annotate({ identifier: "BuildBatchPhase" });

export type SourceType =
  | "CODECOMMIT"
  | "CODEPIPELINE"
  | "GITHUB"
  | "GITLAB"
  | "GITLAB_SELF_MANAGED"
  | "S3"
  | "BITBUCKET"
  | "GITHUB_ENTERPRISE"
  | "NO_SOURCE";

export const SourceType = Schema.Literals([
  "CODECOMMIT",
  "CODEPIPELINE",
  "GITHUB",
  "GITLAB",
  "GITLAB_SELF_MANAGED",
  "S3",
  "BITBUCKET",
  "GITHUB_ENTERPRISE",
  "NO_SOURCE",
]).annotate({ identifier: "SourceType" });

export type GitSubmodulesConfig = { readonly fetchSubmodules: boolean };

export const GitSubmodulesConfig = Schema.Struct({
  fetchSubmodules: Schema.Boolean,
}).annotate({ identifier: "GitSubmodulesConfig" });

export type SourceAuthType = "OAUTH" | "CODECONNECTIONS" | "SECRETS_MANAGER";

export const SourceAuthType = Schema.Literals([
  "OAUTH",
  "CODECONNECTIONS",
  "SECRETS_MANAGER",
]).annotate({ identifier: "SourceAuthType" });

export type SourceAuth = {
  readonly type: SourceAuthType;
  readonly resource?: string;
};

export const SourceAuth = Schema.Struct({
  type: SourceAuthType,
  resource: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SourceAuth" });

export type BuildStatusConfig = {
  readonly context?: string;
  readonly targetUrl?: string;
};

export const BuildStatusConfig = Schema.Struct({
  context: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BuildStatusConfig" });

export type ProjectSource = {
  readonly type: SourceType;
  readonly location?: string;
  readonly gitCloneDepth?: number;
  readonly gitSubmodulesConfig?: GitSubmodulesConfig;
  readonly buildspec?: string;
  readonly auth?: SourceAuth;
  readonly reportBuildStatus?: boolean;
  readonly buildStatusConfig?: BuildStatusConfig;
  readonly insecureSsl?: boolean;
  readonly sourceIdentifier?: string;
};

export const ProjectSource = Schema.Struct({
  type: SourceType,
  location: Schema.optionalKey(Schema.String),
  gitCloneDepth: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  gitSubmodulesConfig: Schema.optionalKey(GitSubmodulesConfig),
  buildspec: Schema.optionalKey(Schema.String),
  auth: Schema.optionalKey(SourceAuth),
  reportBuildStatus: Schema.optionalKey(Schema.Boolean),
  buildStatusConfig: Schema.optionalKey(BuildStatusConfig),
  insecureSsl: Schema.optionalKey(Schema.Boolean),
  sourceIdentifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProjectSource" });

export type ProjectSourceVersion = {
  readonly sourceIdentifier: string;
  readonly sourceVersion: string;
};

export const ProjectSourceVersion = Schema.Struct({
  sourceIdentifier: Schema.String,
  sourceVersion: Schema.String,
}).annotate({ identifier: "ProjectSourceVersion" });

export type BucketOwnerAccess = "NONE" | "READ_ONLY" | "FULL";

export const BucketOwnerAccess = Schema.Literals([
  "NONE",
  "READ_ONLY",
  "FULL",
]).annotate({ identifier: "BucketOwnerAccess" });

export type BuildArtifacts = {
  readonly location?: string;
  readonly sha256sum?: string;
  readonly md5sum?: string;
  readonly overrideArtifactName?: boolean;
  readonly encryptionDisabled?: boolean;
  readonly artifactIdentifier?: string;
  readonly bucketOwnerAccess?: BucketOwnerAccess;
};

export const BuildArtifacts = Schema.Struct({
  location: Schema.optionalKey(Schema.String),
  sha256sum: Schema.optionalKey(Schema.String),
  md5sum: Schema.optionalKey(Schema.String),
  overrideArtifactName: Schema.optionalKey(Schema.Boolean),
  encryptionDisabled: Schema.optionalKey(Schema.Boolean),
  artifactIdentifier: Schema.optionalKey(Schema.String),
  bucketOwnerAccess: Schema.optionalKey(BucketOwnerAccess),
}).annotate({ identifier: "BuildArtifacts" });

export type CacheType = "NO_CACHE" | "S3" | "LOCAL";

export const CacheType = Schema.Literals(["NO_CACHE", "S3", "LOCAL"]).annotate({
  identifier: "CacheType",
});

export type CacheMode =
  | "LOCAL_DOCKER_LAYER_CACHE"
  | "LOCAL_SOURCE_CACHE"
  | "LOCAL_CUSTOM_CACHE";

export const CacheMode = Schema.Literals([
  "LOCAL_DOCKER_LAYER_CACHE",
  "LOCAL_SOURCE_CACHE",
  "LOCAL_CUSTOM_CACHE",
]).annotate({ identifier: "CacheMode" });

export type ProjectCache = {
  readonly type: CacheType;
  readonly location?: string;
  readonly modes?: globalThis.ReadonlyArray<CacheMode>;
  readonly cacheNamespace?: string;
};

export const ProjectCache = Schema.Struct({
  type: CacheType,
  location: Schema.optionalKey(Schema.String),
  modes: Schema.optionalKey(Schema.Array(CacheMode)),
  cacheNamespace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProjectCache" });

export type EnvironmentType =
  | "WINDOWS_CONTAINER"
  | "LINUX_CONTAINER"
  | "LINUX_GPU_CONTAINER"
  | "ARM_CONTAINER"
  | "WINDOWS_SERVER_2019_CONTAINER"
  | "WINDOWS_SERVER_2022_CONTAINER"
  | "LINUX_LAMBDA_CONTAINER"
  | "ARM_LAMBDA_CONTAINER"
  | "LINUX_EC2"
  | "ARM_EC2"
  | "WINDOWS_EC2"
  | "MAC_ARM";

export const EnvironmentType = Schema.Literals([
  "WINDOWS_CONTAINER",
  "LINUX_CONTAINER",
  "LINUX_GPU_CONTAINER",
  "ARM_CONTAINER",
  "WINDOWS_SERVER_2019_CONTAINER",
  "WINDOWS_SERVER_2022_CONTAINER",
  "LINUX_LAMBDA_CONTAINER",
  "ARM_LAMBDA_CONTAINER",
  "LINUX_EC2",
  "ARM_EC2",
  "WINDOWS_EC2",
  "MAC_ARM",
]).annotate({ identifier: "EnvironmentType" });

export type ComputeType =
  | "BUILD_GENERAL1_SMALL"
  | "BUILD_GENERAL1_MEDIUM"
  | "BUILD_GENERAL1_LARGE"
  | "BUILD_GENERAL1_XLARGE"
  | "BUILD_GENERAL1_2XLARGE"
  | "BUILD_LAMBDA_1GB"
  | "BUILD_LAMBDA_2GB"
  | "BUILD_LAMBDA_4GB"
  | "BUILD_LAMBDA_8GB"
  | "BUILD_LAMBDA_10GB"
  | "ATTRIBUTE_BASED_COMPUTE"
  | "CUSTOM_INSTANCE_TYPE";

export const ComputeType = Schema.Literals([
  "BUILD_GENERAL1_SMALL",
  "BUILD_GENERAL1_MEDIUM",
  "BUILD_GENERAL1_LARGE",
  "BUILD_GENERAL1_XLARGE",
  "BUILD_GENERAL1_2XLARGE",
  "BUILD_LAMBDA_1GB",
  "BUILD_LAMBDA_2GB",
  "BUILD_LAMBDA_4GB",
  "BUILD_LAMBDA_8GB",
  "BUILD_LAMBDA_10GB",
  "ATTRIBUTE_BASED_COMPUTE",
  "CUSTOM_INSTANCE_TYPE",
]).annotate({ identifier: "ComputeType" });

export type MachineType = "GENERAL" | "NVME";

export const MachineType = Schema.Literals(["GENERAL", "NVME"]).annotate({
  identifier: "MachineType",
});

export type ComputeConfiguration = {
  readonly vCpu?: number;
  readonly memory?: number;
  readonly disk?: number;
  readonly machineType?: MachineType;
  readonly instanceType?: string;
};

export const ComputeConfiguration = Schema.Struct({
  vCpu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  memory: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  disk: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  machineType: Schema.optionalKey(MachineType),
  instanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "ComputeConfiguration" });

export type ProjectFleet = { readonly fleetArn?: string };

export const ProjectFleet = Schema.Struct({
  fleetArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProjectFleet" });

export type EnvironmentVariableType =
  | "PLAINTEXT"
  | "PARAMETER_STORE"
  | "SECRETS_MANAGER";

export const EnvironmentVariableType = Schema.Literals([
  "PLAINTEXT",
  "PARAMETER_STORE",
  "SECRETS_MANAGER",
]).annotate({ identifier: "EnvironmentVariableType" });

export type EnvironmentVariable = {
  readonly name: string;
  readonly value: string;
  readonly type?: EnvironmentVariableType;
};

export const EnvironmentVariable = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  value: Schema.String,
  type: Schema.optionalKey(EnvironmentVariableType),
}).annotate({ identifier: "EnvironmentVariable" });

export type CredentialProviderType = "SECRETS_MANAGER";

export const CredentialProviderType = Schema.Literal(
  "SECRETS_MANAGER",
).annotate({ identifier: "CredentialProviderType" });

export type RegistryCredential = {
  readonly credential: string;
  readonly credentialProvider: CredentialProviderType;
};

export const RegistryCredential = Schema.Struct({
  credential: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  credentialProvider: CredentialProviderType,
}).annotate({ identifier: "RegistryCredential" });

export type ImagePullCredentialsType = "CODEBUILD" | "SERVICE_ROLE";

export const ImagePullCredentialsType = Schema.Literals([
  "CODEBUILD",
  "SERVICE_ROLE",
]).annotate({ identifier: "ImagePullCredentialsType" });

export type DockerServerStatus = {
  readonly status?: string;
  readonly message?: string;
};

export const DockerServerStatus = Schema.Struct({
  status: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DockerServerStatus" });

export type DockerServer = {
  readonly computeType: ComputeType;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly status?: DockerServerStatus;
};

export const DockerServer = Schema.Struct({
  computeType: ComputeType,
  securityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
  status: Schema.optionalKey(DockerServerStatus),
}).annotate({ identifier: "DockerServer" });

export type HostKernel =
  | "LINUX_KERNEL_4"
  | "LINUX_KERNEL_6"
  | "LINUX_KERNEL_LATEST";

export const HostKernel = Schema.Literals([
  "LINUX_KERNEL_4",
  "LINUX_KERNEL_6",
  "LINUX_KERNEL_LATEST",
]).annotate({ identifier: "HostKernel" });

export type ProjectEnvironment = {
  readonly type: EnvironmentType;
  readonly image: string;
  readonly computeType: ComputeType;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly fleet?: ProjectFleet;
  readonly environmentVariables?: globalThis.ReadonlyArray<EnvironmentVariable>;
  readonly privilegedMode?: boolean;
  readonly certificate?: string;
  readonly registryCredential?: RegistryCredential;
  readonly imagePullCredentialsType?: ImagePullCredentialsType;
  readonly dockerServer?: DockerServer;
  readonly hostKernel?: HostKernel;
};

export const ProjectEnvironment = Schema.Struct({
  type: EnvironmentType,
  image: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  computeType: ComputeType,
  computeConfiguration: Schema.optionalKey(ComputeConfiguration),
  fleet: Schema.optionalKey(ProjectFleet),
  environmentVariables: Schema.optionalKey(Schema.Array(EnvironmentVariable)),
  privilegedMode: Schema.optionalKey(Schema.Boolean),
  certificate: Schema.optionalKey(Schema.String),
  registryCredential: Schema.optionalKey(RegistryCredential),
  imagePullCredentialsType: Schema.optionalKey(ImagePullCredentialsType),
  dockerServer: Schema.optionalKey(DockerServer),
  hostKernel: Schema.optionalKey(HostKernel),
}).annotate({ identifier: "ProjectEnvironment" });

export type LogsConfigStatusType = "ENABLED" | "DISABLED";

export const LogsConfigStatusType = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "LogsConfigStatusType" });

export type CloudWatchLogsConfig = {
  readonly status: LogsConfigStatusType;
  readonly groupName?: string;
  readonly streamName?: string;
};

export const CloudWatchLogsConfig = Schema.Struct({
  status: LogsConfigStatusType,
  groupName: Schema.optionalKey(Schema.String),
  streamName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CloudWatchLogsConfig" });

export type S3LogsConfig = {
  readonly status: LogsConfigStatusType;
  readonly location?: string;
  readonly encryptionDisabled?: boolean;
  readonly bucketOwnerAccess?: BucketOwnerAccess;
};

export const S3LogsConfig = Schema.Struct({
  status: LogsConfigStatusType,
  location: Schema.optionalKey(Schema.String),
  encryptionDisabled: Schema.optionalKey(Schema.Boolean),
  bucketOwnerAccess: Schema.optionalKey(BucketOwnerAccess),
}).annotate({ identifier: "S3LogsConfig" });

export type LogsConfig = {
  readonly cloudWatchLogs?: CloudWatchLogsConfig;
  readonly s3Logs?: S3LogsConfig;
};

export const LogsConfig = Schema.Struct({
  cloudWatchLogs: Schema.optionalKey(CloudWatchLogsConfig),
  s3Logs: Schema.optionalKey(S3LogsConfig),
}).annotate({ identifier: "LogsConfig" });

export type VpcConfig = {
  readonly vpcId?: string;
  readonly subnets?: globalThis.ReadonlyArray<string>;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
};

export const VpcConfig = Schema.Struct({
  vpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  subnets: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
  securityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
}).annotate({ identifier: "VpcConfig" });

export type FileSystemType = "EFS";

export const FileSystemType = Schema.Literal("EFS").annotate({
  identifier: "FileSystemType",
});

export type ProjectFileSystemLocation = {
  readonly type?: FileSystemType;
  readonly location?: string;
  readonly mountPoint?: string;
  readonly identifier?: string;
  readonly mountOptions?: string;
};

export const ProjectFileSystemLocation = Schema.Struct({
  type: Schema.optionalKey(FileSystemType),
  location: Schema.optionalKey(Schema.String),
  mountPoint: Schema.optionalKey(Schema.String),
  identifier: Schema.optionalKey(Schema.String),
  mountOptions: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProjectFileSystemLocation" });

export type BatchRestrictions = {
  readonly maximumBuildsAllowed?: number;
  readonly computeTypesAllowed?: globalThis.ReadonlyArray<string>;
  readonly fleetsAllowed?: globalThis.ReadonlyArray<string>;
};

export const BatchRestrictions = Schema.Struct({
  maximumBuildsAllowed: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  computeTypesAllowed: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  fleetsAllowed: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "BatchRestrictions" });

export type BatchReportModeType =
  | "REPORT_INDIVIDUAL_BUILDS"
  | "REPORT_AGGREGATED_BATCH";

export const BatchReportModeType = Schema.Literals([
  "REPORT_INDIVIDUAL_BUILDS",
  "REPORT_AGGREGATED_BATCH",
]).annotate({ identifier: "BatchReportModeType" });

export type ProjectBuildBatchConfig = {
  readonly serviceRole?: string;
  readonly combineArtifacts?: boolean;
  readonly restrictions?: BatchRestrictions;
  readonly timeoutInMins?: number;
  readonly batchReportMode?: BatchReportModeType;
};

export const ProjectBuildBatchConfig = Schema.Struct({
  serviceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  combineArtifacts: Schema.optionalKey(Schema.Boolean),
  restrictions: Schema.optionalKey(BatchRestrictions),
  timeoutInMins: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  batchReportMode: Schema.optionalKey(BatchReportModeType),
}).annotate({ identifier: "ProjectBuildBatchConfig" });

export type ArtifactsType = "CODEPIPELINE" | "S3" | "NO_ARTIFACTS";

export const ArtifactsType = Schema.Literals([
  "CODEPIPELINE",
  "S3",
  "NO_ARTIFACTS",
]).annotate({ identifier: "ArtifactsType" });

export type ResolvedArtifact = {
  readonly type?: ArtifactsType;
  readonly location?: string;
  readonly identifier?: string;
};

export const ResolvedArtifact = Schema.Struct({
  type: Schema.optionalKey(ArtifactsType),
  location: Schema.optionalKey(Schema.String),
  identifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResolvedArtifact" });

export type BuildSummary = {
  readonly arn?: string;
  readonly requestedOn?: number;
  readonly buildStatus?: StatusType;
  readonly primaryArtifact?: ResolvedArtifact;
  readonly secondaryArtifacts?: globalThis.ReadonlyArray<ResolvedArtifact>;
};

export const BuildSummary = Schema.Struct({
  arn: Schema.optionalKey(Schema.String),
  requestedOn: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  buildStatus: Schema.optionalKey(StatusType),
  primaryArtifact: Schema.optionalKey(ResolvedArtifact),
  secondaryArtifacts: Schema.optionalKey(Schema.Array(ResolvedArtifact)),
}).annotate({ identifier: "BuildSummary" });

export type BuildGroup = {
  readonly identifier?: string;
  readonly dependsOn?: globalThis.ReadonlyArray<string>;
  readonly ignoreFailure?: boolean;
  readonly currentBuildSummary?: BuildSummary;
  readonly priorBuildSummaryList?: globalThis.ReadonlyArray<BuildSummary>;
};

export const BuildGroup = Schema.Struct({
  identifier: Schema.optionalKey(Schema.String),
  dependsOn: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  ignoreFailure: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  currentBuildSummary: Schema.optionalKey(BuildSummary),
  priorBuildSummaryList: Schema.optionalKey(Schema.Array(BuildSummary)),
}).annotate({ identifier: "BuildGroup" });

export type BuildBatch = {
  readonly id?: string;
  readonly arn?: string;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly currentPhase?: string;
  readonly buildBatchStatus?: StatusType;
  readonly sourceVersion?: string;
  readonly resolvedSourceVersion?: string;
  readonly projectName?: string;
  readonly phases?: globalThis.ReadonlyArray<BuildBatchPhase>;
  readonly source?: ProjectSource;
  readonly secondarySources?: globalThis.ReadonlyArray<ProjectSource>;
  readonly secondarySourceVersions?: globalThis.ReadonlyArray<ProjectSourceVersion>;
  readonly artifacts?: BuildArtifacts;
  readonly secondaryArtifacts?: globalThis.ReadonlyArray<BuildArtifacts>;
  readonly cache?: ProjectCache;
  readonly environment?: ProjectEnvironment;
  readonly serviceRole?: string;
  readonly logConfig?: LogsConfig;
  readonly buildTimeoutInMinutes?: number;
  readonly queuedTimeoutInMinutes?: number;
  readonly complete?: boolean;
  readonly initiator?: string;
  readonly vpcConfig?: VpcConfig;
  readonly encryptionKey?: string;
  readonly buildBatchNumber?: number;
  readonly fileSystemLocations?: globalThis.ReadonlyArray<ProjectFileSystemLocation>;
  readonly buildBatchConfig?: ProjectBuildBatchConfig;
  readonly buildGroups?: globalThis.ReadonlyArray<BuildGroup>;
  readonly debugSessionEnabled?: boolean;
  readonly reportArns?: globalThis.ReadonlyArray<string>;
};

export const BuildBatch = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  currentPhase: Schema.optionalKey(Schema.String),
  buildBatchStatus: Schema.optionalKey(StatusType),
  sourceVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  resolvedSourceVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  projectName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  phases: Schema.optionalKey(Schema.Array(BuildBatchPhase)),
  source: Schema.optionalKey(ProjectSource),
  secondarySources: Schema.optionalKey(
    Schema.Array(ProjectSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  secondarySourceVersions: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  artifacts: Schema.optionalKey(BuildArtifacts),
  secondaryArtifacts: Schema.optionalKey(
    Schema.Array(BuildArtifacts)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  cache: Schema.optionalKey(ProjectCache),
  environment: Schema.optionalKey(ProjectEnvironment),
  serviceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  logConfig: Schema.optionalKey(LogsConfig),
  buildTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  queuedTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  complete: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  initiator: Schema.optionalKey(Schema.String),
  vpcConfig: Schema.optionalKey(VpcConfig),
  encryptionKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  buildBatchNumber: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  fileSystemLocations: Schema.optionalKey(
    Schema.Array(ProjectFileSystemLocation),
  ),
  buildBatchConfig: Schema.optionalKey(ProjectBuildBatchConfig),
  buildGroups: Schema.optionalKey(Schema.Array(BuildGroup)),
  debugSessionEnabled: Schema.optionalKey(Schema.Boolean),
  reportArns: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "BuildBatch" });

export type BuildPhaseType =
  | "SUBMITTED"
  | "QUEUED"
  | "PROVISIONING"
  | "DOWNLOAD_SOURCE"
  | "INSTALL"
  | "PRE_BUILD"
  | "BUILD"
  | "POST_BUILD"
  | "UPLOAD_ARTIFACTS"
  | "FINALIZING"
  | "COMPLETED";

export const BuildPhaseType = Schema.Literals([
  "SUBMITTED",
  "QUEUED",
  "PROVISIONING",
  "DOWNLOAD_SOURCE",
  "INSTALL",
  "PRE_BUILD",
  "BUILD",
  "POST_BUILD",
  "UPLOAD_ARTIFACTS",
  "FINALIZING",
  "COMPLETED",
]).annotate({ identifier: "BuildPhaseType" });

export type BuildPhase = {
  readonly phaseType?: BuildPhaseType;
  readonly phaseStatus?: StatusType;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly durationInSeconds?: number;
  readonly contexts?: globalThis.ReadonlyArray<PhaseContext>;
};

export const BuildPhase = Schema.Struct({
  phaseType: Schema.optionalKey(BuildPhaseType),
  phaseStatus: Schema.optionalKey(StatusType),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  durationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  contexts: Schema.optionalKey(Schema.Array(PhaseContext)),
}).annotate({ identifier: "BuildPhase" });

export type LogsLocation = {
  readonly groupName?: string;
  readonly streamName?: string;
  readonly deepLink?: string;
  readonly s3DeepLink?: string;
  readonly cloudWatchLogsArn?: string;
  readonly s3LogsArn?: string;
  readonly cloudWatchLogs?: CloudWatchLogsConfig;
  readonly s3Logs?: S3LogsConfig;
};

export const LogsLocation = Schema.Struct({
  groupName: Schema.optionalKey(Schema.String),
  streamName: Schema.optionalKey(Schema.String),
  deepLink: Schema.optionalKey(Schema.String),
  s3DeepLink: Schema.optionalKey(Schema.String),
  cloudWatchLogsArn: Schema.optionalKey(Schema.String),
  s3LogsArn: Schema.optionalKey(Schema.String),
  cloudWatchLogs: Schema.optionalKey(CloudWatchLogsConfig),
  s3Logs: Schema.optionalKey(S3LogsConfig),
}).annotate({ identifier: "LogsLocation" });

export type NetworkInterface = {
  readonly subnetId?: string;
  readonly networkInterfaceId?: string;
};

export const NetworkInterface = Schema.Struct({
  subnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  networkInterfaceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "NetworkInterface" });

export type ExportedEnvironmentVariable = {
  readonly name?: string;
  readonly value?: string;
};

export const ExportedEnvironmentVariable = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ExportedEnvironmentVariable" });

export type DebugSession = {
  readonly sessionEnabled?: boolean;
  readonly sessionTarget?: string;
};

export const DebugSession = Schema.Struct({
  sessionEnabled: Schema.optionalKey(Schema.Boolean),
  sessionTarget: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "DebugSession" });

export type AutoRetryConfig = {
  readonly autoRetryLimit?: number;
  readonly autoRetryNumber?: number;
  readonly nextAutoRetry?: string;
  readonly previousAutoRetry?: string;
};

export const AutoRetryConfig = Schema.Struct({
  autoRetryLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  autoRetryNumber: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextAutoRetry: Schema.optionalKey(Schema.String),
  previousAutoRetry: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AutoRetryConfig" });

export type Build = {
  readonly id?: string;
  readonly arn?: string;
  readonly buildNumber?: number;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly currentPhase?: string;
  readonly buildStatus?: StatusType;
  readonly sourceVersion?: string;
  readonly resolvedSourceVersion?: string;
  readonly projectName?: string;
  readonly phases?: globalThis.ReadonlyArray<BuildPhase>;
  readonly source?: ProjectSource;
  readonly secondarySources?: globalThis.ReadonlyArray<ProjectSource>;
  readonly secondarySourceVersions?: globalThis.ReadonlyArray<ProjectSourceVersion>;
  readonly artifacts?: BuildArtifacts;
  readonly secondaryArtifacts?: globalThis.ReadonlyArray<BuildArtifacts>;
  readonly cache?: ProjectCache;
  readonly environment?: ProjectEnvironment;
  readonly serviceRole?: string;
  readonly logs?: LogsLocation;
  readonly timeoutInMinutes?: number;
  readonly queuedTimeoutInMinutes?: number;
  readonly buildComplete?: boolean;
  readonly initiator?: string;
  readonly vpcConfig?: VpcConfig;
  readonly networkInterface?: NetworkInterface;
  readonly encryptionKey?: string;
  readonly exportedEnvironmentVariables?: globalThis.ReadonlyArray<ExportedEnvironmentVariable>;
  readonly reportArns?: globalThis.ReadonlyArray<string>;
  readonly fileSystemLocations?: globalThis.ReadonlyArray<ProjectFileSystemLocation>;
  readonly debugSession?: DebugSession;
  readonly buildBatchArn?: string;
  readonly autoRetryConfig?: AutoRetryConfig;
};

export const Build = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  buildNumber: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  currentPhase: Schema.optionalKey(Schema.String),
  buildStatus: Schema.optionalKey(StatusType),
  sourceVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  resolvedSourceVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  projectName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  phases: Schema.optionalKey(Schema.Array(BuildPhase)),
  source: Schema.optionalKey(ProjectSource),
  secondarySources: Schema.optionalKey(
    Schema.Array(ProjectSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  secondarySourceVersions: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  artifacts: Schema.optionalKey(BuildArtifacts),
  secondaryArtifacts: Schema.optionalKey(
    Schema.Array(BuildArtifacts)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  cache: Schema.optionalKey(ProjectCache),
  environment: Schema.optionalKey(ProjectEnvironment),
  serviceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  logs: Schema.optionalKey(LogsLocation),
  timeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  queuedTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  buildComplete: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  initiator: Schema.optionalKey(Schema.String),
  vpcConfig: Schema.optionalKey(VpcConfig),
  networkInterface: Schema.optionalKey(NetworkInterface),
  encryptionKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  exportedEnvironmentVariables: Schema.optionalKey(
    Schema.Array(ExportedEnvironmentVariable),
  ),
  reportArns: Schema.optionalKey(Schema.Array(Schema.String)),
  fileSystemLocations: Schema.optionalKey(
    Schema.Array(ProjectFileSystemLocation),
  ),
  debugSession: Schema.optionalKey(DebugSession),
  buildBatchArn: Schema.optionalKey(Schema.String),
  autoRetryConfig: Schema.optionalKey(AutoRetryConfig),
}).annotate({ identifier: "Build" });

export type CommandType = "SHELL";

export const CommandType = Schema.Literal("SHELL").annotate({
  identifier: "CommandType",
});

export type CommandExecution = {
  readonly id?: string;
  readonly sandboxId?: string;
  readonly submitTime?: number;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly status?: string;
  readonly command?: string;
  readonly type?: CommandType;
  readonly exitCode?: string;
  readonly standardOutputContent?: string;
  readonly standardErrContent?: string;
  readonly logs?: LogsLocation;
  readonly sandboxArn?: string;
};

export const CommandExecution = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  sandboxId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  submitTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  status: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  command: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  type: Schema.optionalKey(CommandType),
  exitCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  standardOutputContent: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  standardErrContent: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  logs: Schema.optionalKey(LogsLocation),
  sandboxArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "CommandExecution" });

export type FleetStatusCode =
  | "CREATING"
  | "UPDATING"
  | "ROTATING"
  | "PENDING_DELETION"
  | "DELETING"
  | "CREATE_FAILED"
  | "UPDATE_ROLLBACK_FAILED"
  | "ACTIVE";

export const FleetStatusCode = Schema.Literals([
  "CREATING",
  "UPDATING",
  "ROTATING",
  "PENDING_DELETION",
  "DELETING",
  "CREATE_FAILED",
  "UPDATE_ROLLBACK_FAILED",
  "ACTIVE",
]).annotate({ identifier: "FleetStatusCode" });

export type FleetContextCode =
  | "CREATE_FAILED"
  | "UPDATE_FAILED"
  | "ACTION_REQUIRED"
  | "PENDING_DELETION"
  | "INSUFFICIENT_CAPACITY";

export const FleetContextCode = Schema.Literals([
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "ACTION_REQUIRED",
  "PENDING_DELETION",
  "INSUFFICIENT_CAPACITY",
]).annotate({ identifier: "FleetContextCode" });

export type FleetStatus = {
  readonly statusCode?: FleetStatusCode;
  readonly context?: FleetContextCode;
  readonly message?: string;
};

export const FleetStatus = Schema.Struct({
  statusCode: Schema.optionalKey(FleetStatusCode),
  context: Schema.optionalKey(FleetContextCode),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FleetStatus" });

export type FleetScalingType = "TARGET_TRACKING_SCALING";

export const FleetScalingType = Schema.Literal(
  "TARGET_TRACKING_SCALING",
).annotate({ identifier: "FleetScalingType" });

export type FleetScalingMetricType = "FLEET_UTILIZATION_RATE";

export const FleetScalingMetricType = Schema.Literal(
  "FLEET_UTILIZATION_RATE",
).annotate({ identifier: "FleetScalingMetricType" });

export type TargetTrackingScalingConfiguration = {
  readonly metricType?: FleetScalingMetricType;
  readonly targetValue?: number;
};

export const TargetTrackingScalingConfiguration = Schema.Struct({
  metricType: Schema.optionalKey(FleetScalingMetricType),
  targetValue: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "TargetTrackingScalingConfiguration" });

export type ScalingConfigurationOutput = {
  readonly scalingType?: FleetScalingType;
  readonly targetTrackingScalingConfigs?: globalThis.ReadonlyArray<TargetTrackingScalingConfiguration>;
  readonly maxCapacity?: number;
  readonly desiredCapacity?: number;
};

export const ScalingConfigurationOutput = Schema.Struct({
  scalingType: Schema.optionalKey(FleetScalingType),
  targetTrackingScalingConfigs: Schema.optionalKey(
    Schema.Array(TargetTrackingScalingConfiguration),
  ),
  maxCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  desiredCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ScalingConfigurationOutput" });

export type FleetOverflowBehavior = "QUEUE" | "ON_DEMAND";

export const FleetOverflowBehavior = Schema.Literals([
  "QUEUE",
  "ON_DEMAND",
]).annotate({ identifier: "FleetOverflowBehavior" });

export type FleetProxyRuleBehavior = "ALLOW_ALL" | "DENY_ALL";

export const FleetProxyRuleBehavior = Schema.Literals([
  "ALLOW_ALL",
  "DENY_ALL",
]).annotate({ identifier: "FleetProxyRuleBehavior" });

export type FleetProxyRuleType = "DOMAIN" | "IP";

export const FleetProxyRuleType = Schema.Literals(["DOMAIN", "IP"]).annotate({
  identifier: "FleetProxyRuleType",
});

export type FleetProxyRuleEffectType = "ALLOW" | "DENY";

export const FleetProxyRuleEffectType = Schema.Literals([
  "ALLOW",
  "DENY",
]).annotate({ identifier: "FleetProxyRuleEffectType" });

export type FleetProxyRule = {
  readonly type: FleetProxyRuleType;
  readonly effect: FleetProxyRuleEffectType;
  readonly entities: globalThis.ReadonlyArray<string>;
};

export const FleetProxyRule = Schema.Struct({
  type: FleetProxyRuleType,
  effect: FleetProxyRuleEffectType,
  entities: Schema.Array(Schema.String)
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
}).annotate({ identifier: "FleetProxyRule" });

export type ProxyConfiguration = {
  readonly defaultBehavior?: FleetProxyRuleBehavior;
  readonly orderedProxyRules?: globalThis.ReadonlyArray<FleetProxyRule>;
};

export const ProxyConfiguration = Schema.Struct({
  defaultBehavior: Schema.optionalKey(FleetProxyRuleBehavior),
  orderedProxyRules: Schema.optionalKey(
    Schema.Array(FleetProxyRule)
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
}).annotate({ identifier: "ProxyConfiguration" });

export type Tag = { readonly key?: string; readonly value?: string };

export const Tag = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(127).annotate({
          expected: "a string with at most 127 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$",
        }),
      ),
  ),
  value: Schema.optionalKey(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$",
        }),
      ),
  ),
}).annotate({ identifier: "Tag" });

export type Fleet = {
  readonly arn?: string;
  readonly name?: string;
  readonly id?: string;
  readonly created?: number;
  readonly lastModified?: number;
  readonly status?: FleetStatus;
  readonly baseCapacity?: number;
  readonly environmentType?: EnvironmentType;
  readonly computeType?: ComputeType;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly scalingConfiguration?: ScalingConfigurationOutput;
  readonly overflowBehavior?: FleetOverflowBehavior;
  readonly vpcConfig?: VpcConfig;
  readonly proxyConfiguration?: ProxyConfiguration;
  readonly imageId?: string;
  readonly fleetServiceRole?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const Fleet = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,127}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9\\-_]{1,127}$",
        }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lastModified: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  status: Schema.optionalKey(FleetStatus),
  baseCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  environmentType: Schema.optionalKey(EnvironmentType),
  computeType: Schema.optionalKey(ComputeType),
  computeConfiguration: Schema.optionalKey(ComputeConfiguration),
  scalingConfiguration: Schema.optionalKey(ScalingConfigurationOutput),
  overflowBehavior: Schema.optionalKey(FleetOverflowBehavior),
  vpcConfig: Schema.optionalKey(VpcConfig),
  proxyConfiguration: Schema.optionalKey(ProxyConfiguration),
  imageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  fleetServiceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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
}).annotate({ identifier: "Fleet" });

export type ArtifactNamespace = "NONE" | "BUILD_ID";

export const ArtifactNamespace = Schema.Literals(["NONE", "BUILD_ID"]).annotate(
  { identifier: "ArtifactNamespace" },
);

export type ArtifactPackaging = "NONE" | "ZIP";

export const ArtifactPackaging = Schema.Literals(["NONE", "ZIP"]).annotate({
  identifier: "ArtifactPackaging",
});

export type ProjectArtifacts = {
  readonly type: ArtifactsType;
  readonly location?: string;
  readonly path?: string;
  readonly namespaceType?: ArtifactNamespace;
  readonly name?: string;
  readonly packaging?: ArtifactPackaging;
  readonly overrideArtifactName?: boolean;
  readonly encryptionDisabled?: boolean;
  readonly artifactIdentifier?: string;
  readonly bucketOwnerAccess?: BucketOwnerAccess;
};

export const ProjectArtifacts = Schema.Struct({
  type: ArtifactsType,
  location: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  namespaceType: Schema.optionalKey(ArtifactNamespace),
  name: Schema.optionalKey(Schema.String),
  packaging: Schema.optionalKey(ArtifactPackaging),
  overrideArtifactName: Schema.optionalKey(Schema.Boolean),
  encryptionDisabled: Schema.optionalKey(Schema.Boolean),
  artifactIdentifier: Schema.optionalKey(Schema.String),
  bucketOwnerAccess: Schema.optionalKey(BucketOwnerAccess),
}).annotate({ identifier: "ProjectArtifacts" });

export type WebhookFilterType =
  | "EVENT"
  | "BASE_REF"
  | "HEAD_REF"
  | "ACTOR_ACCOUNT_ID"
  | "FILE_PATH"
  | "COMMIT_MESSAGE"
  | "WORKFLOW_NAME"
  | "TAG_NAME"
  | "RELEASE_NAME"
  | "REPOSITORY_NAME"
  | "ORGANIZATION_NAME";

export const WebhookFilterType = Schema.Literals([
  "EVENT",
  "BASE_REF",
  "HEAD_REF",
  "ACTOR_ACCOUNT_ID",
  "FILE_PATH",
  "COMMIT_MESSAGE",
  "WORKFLOW_NAME",
  "TAG_NAME",
  "RELEASE_NAME",
  "REPOSITORY_NAME",
  "ORGANIZATION_NAME",
]).annotate({ identifier: "WebhookFilterType" });

export type WebhookFilter = {
  readonly type: WebhookFilterType;
  readonly pattern: string;
  readonly excludeMatchedPattern?: boolean;
};

export const WebhookFilter = Schema.Struct({
  type: WebhookFilterType,
  pattern: Schema.String,
  excludeMatchedPattern: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "WebhookFilter" });

export type WebhookBuildType =
  | "BUILD"
  | "BUILD_BATCH"
  | "RUNNER_BUILDKITE_BUILD";

export const WebhookBuildType = Schema.Literals([
  "BUILD",
  "BUILD_BATCH",
  "RUNNER_BUILDKITE_BUILD",
]).annotate({ identifier: "WebhookBuildType" });

export type WebhookScopeType =
  | "GITHUB_ORGANIZATION"
  | "GITHUB_GLOBAL"
  | "GITLAB_GROUP";

export const WebhookScopeType = Schema.Literals([
  "GITHUB_ORGANIZATION",
  "GITHUB_GLOBAL",
  "GITLAB_GROUP",
]).annotate({ identifier: "WebhookScopeType" });

export type ScopeConfiguration = {
  readonly name: string;
  readonly domain?: string;
  readonly scope: WebhookScopeType;
};

export const ScopeConfiguration = Schema.Struct({
  name: Schema.String,
  domain: Schema.optionalKey(Schema.String),
  scope: WebhookScopeType,
}).annotate({ identifier: "ScopeConfiguration" });

export type WebhookStatus =
  | "CREATING"
  | "CREATE_FAILED"
  | "ACTIVE"
  | "DELETING";

export const WebhookStatus = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "ACTIVE",
  "DELETING",
]).annotate({ identifier: "WebhookStatus" });

export type PullRequestBuildCommentApproval =
  | "DISABLED"
  | "ALL_PULL_REQUESTS"
  | "FORK_PULL_REQUESTS";

export const PullRequestBuildCommentApproval = Schema.Literals([
  "DISABLED",
  "ALL_PULL_REQUESTS",
  "FORK_PULL_REQUESTS",
]).annotate({ identifier: "PullRequestBuildCommentApproval" });

export type PullRequestBuildApproverRole =
  | "GITHUB_READ"
  | "GITHUB_TRIAGE"
  | "GITHUB_WRITE"
  | "GITHUB_MAINTAIN"
  | "GITHUB_ADMIN"
  | "GITLAB_GUEST"
  | "GITLAB_PLANNER"
  | "GITLAB_REPORTER"
  | "GITLAB_DEVELOPER"
  | "GITLAB_MAINTAINER"
  | "GITLAB_OWNER"
  | "BITBUCKET_READ"
  | "BITBUCKET_WRITE"
  | "BITBUCKET_ADMIN";

export const PullRequestBuildApproverRole = Schema.Literals([
  "GITHUB_READ",
  "GITHUB_TRIAGE",
  "GITHUB_WRITE",
  "GITHUB_MAINTAIN",
  "GITHUB_ADMIN",
  "GITLAB_GUEST",
  "GITLAB_PLANNER",
  "GITLAB_REPORTER",
  "GITLAB_DEVELOPER",
  "GITLAB_MAINTAINER",
  "GITLAB_OWNER",
  "BITBUCKET_READ",
  "BITBUCKET_WRITE",
  "BITBUCKET_ADMIN",
]).annotate({ identifier: "PullRequestBuildApproverRole" });

export type PullRequestBuildPolicy = {
  readonly requiresCommentApproval: PullRequestBuildCommentApproval;
  readonly approverRoles?: globalThis.ReadonlyArray<PullRequestBuildApproverRole>;
};

export const PullRequestBuildPolicy = Schema.Struct({
  requiresCommentApproval: PullRequestBuildCommentApproval,
  approverRoles: Schema.optionalKey(Schema.Array(PullRequestBuildApproverRole)),
}).annotate({ identifier: "PullRequestBuildPolicy" });

export type Webhook = {
  readonly url?: string;
  readonly payloadUrl?: string;
  readonly secret?: string;
  readonly branchFilter?: string;
  readonly filterGroups?: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<WebhookFilter>
  >;
  readonly buildType?: WebhookBuildType;
  readonly manualCreation?: boolean;
  readonly lastModifiedSecret?: number;
  readonly scopeConfiguration?: ScopeConfiguration;
  readonly status?: WebhookStatus;
  readonly statusMessage?: string;
  readonly pullRequestBuildPolicy?: PullRequestBuildPolicy;
};

export const Webhook = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  payloadUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  secret: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  branchFilter: Schema.optionalKey(Schema.String),
  filterGroups: Schema.optionalKey(Schema.Array(Schema.Array(WebhookFilter))),
  buildType: Schema.optionalKey(WebhookBuildType),
  manualCreation: Schema.optionalKey(Schema.Boolean),
  lastModifiedSecret: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  scopeConfiguration: Schema.optionalKey(ScopeConfiguration),
  status: Schema.optionalKey(WebhookStatus),
  statusMessage: Schema.optionalKey(Schema.String),
  pullRequestBuildPolicy: Schema.optionalKey(PullRequestBuildPolicy),
}).annotate({ identifier: "Webhook" });

export type ProjectBadge = {
  readonly badgeEnabled?: boolean;
  readonly badgeRequestUrl?: string;
};

export const ProjectBadge = Schema.Struct({
  badgeEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  badgeRequestUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProjectBadge" });

export type ProjectVisibilityType = "PUBLIC_READ" | "PRIVATE";

export const ProjectVisibilityType = Schema.Literals([
  "PUBLIC_READ",
  "PRIVATE",
]).annotate({ identifier: "ProjectVisibilityType" });

export type Project = {
  readonly name?: string;
  readonly arn?: string;
  readonly description?: string;
  readonly source?: ProjectSource;
  readonly secondarySources?: globalThis.ReadonlyArray<ProjectSource>;
  readonly sourceVersion?: string;
  readonly secondarySourceVersions?: globalThis.ReadonlyArray<ProjectSourceVersion>;
  readonly artifacts?: ProjectArtifacts;
  readonly secondaryArtifacts?: globalThis.ReadonlyArray<ProjectArtifacts>;
  readonly cache?: ProjectCache;
  readonly environment?: ProjectEnvironment;
  readonly serviceRole?: string;
  readonly timeoutInMinutes?: number;
  readonly queuedTimeoutInMinutes?: number;
  readonly encryptionKey?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly created?: number;
  readonly lastModified?: number;
  readonly webhook?: Webhook;
  readonly vpcConfig?: VpcConfig;
  readonly badge?: ProjectBadge;
  readonly logsConfig?: LogsConfig;
  readonly fileSystemLocations?: globalThis.ReadonlyArray<ProjectFileSystemLocation>;
  readonly buildBatchConfig?: ProjectBuildBatchConfig;
  readonly concurrentBuildLimit?: number;
  readonly projectVisibility?: ProjectVisibilityType;
  readonly publicProjectAlias?: string;
  readonly resourceAccessRole?: string;
  readonly autoRetryLimit?: number;
};

export const Project = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(150).annotate({
          expected: "a string with at most 150 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$",
        }),
      ),
  ),
  arn: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  source: Schema.optionalKey(ProjectSource),
  secondarySources: Schema.optionalKey(
    Schema.Array(ProjectSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  sourceVersion: Schema.optionalKey(Schema.String),
  secondarySourceVersions: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  artifacts: Schema.optionalKey(ProjectArtifacts),
  secondaryArtifacts: Schema.optionalKey(
    Schema.Array(ProjectArtifacts)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  cache: Schema.optionalKey(ProjectCache),
  environment: Schema.optionalKey(ProjectEnvironment),
  serviceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  timeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
  ),
  queuedTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lastModified: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  webhook: Schema.optionalKey(Webhook),
  vpcConfig: Schema.optionalKey(VpcConfig),
  badge: Schema.optionalKey(ProjectBadge),
  logsConfig: Schema.optionalKey(LogsConfig),
  fileSystemLocations: Schema.optionalKey(
    Schema.Array(ProjectFileSystemLocation),
  ),
  buildBatchConfig: Schema.optionalKey(ProjectBuildBatchConfig),
  concurrentBuildLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  projectVisibility: Schema.optionalKey(ProjectVisibilityType),
  publicProjectAlias: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  resourceAccessRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  autoRetryLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "Project" });

export type ReportType = "TEST" | "CODE_COVERAGE";

export const ReportType = Schema.Literals(["TEST", "CODE_COVERAGE"]).annotate({
  identifier: "ReportType",
});

export type ReportExportConfigType = "S3" | "NO_EXPORT";

export const ReportExportConfigType = Schema.Literals([
  "S3",
  "NO_EXPORT",
]).annotate({ identifier: "ReportExportConfigType" });

export type ReportPackagingType = "ZIP" | "NONE";

export const ReportPackagingType = Schema.Literals(["ZIP", "NONE"]).annotate({
  identifier: "ReportPackagingType",
});

export type S3ReportExportConfig = {
  readonly bucket?: string;
  readonly bucketOwner?: string;
  readonly path?: string;
  readonly packaging?: ReportPackagingType;
  readonly encryptionKey?: string;
  readonly encryptionDisabled?: boolean;
};

export const S3ReportExportConfig = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  bucketOwner: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  packaging: Schema.optionalKey(ReportPackagingType),
  encryptionKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  encryptionDisabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "S3ReportExportConfig" });

export type ReportExportConfig = {
  readonly exportConfigType?: ReportExportConfigType;
  readonly s3Destination?: S3ReportExportConfig;
};

export const ReportExportConfig = Schema.Struct({
  exportConfigType: Schema.optionalKey(ReportExportConfigType),
  s3Destination: Schema.optionalKey(S3ReportExportConfig),
}).annotate({ identifier: "ReportExportConfig" });

export type ReportGroupStatusType = "ACTIVE" | "DELETING";

export const ReportGroupStatusType = Schema.Literals([
  "ACTIVE",
  "DELETING",
]).annotate({ identifier: "ReportGroupStatusType" });

export type ReportGroup = {
  readonly arn?: string;
  readonly name?: string;
  readonly type?: ReportType;
  readonly exportConfig?: ReportExportConfig;
  readonly created?: number;
  readonly lastModified?: number;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly status?: ReportGroupStatusType;
};

export const ReportGroup = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  type: Schema.optionalKey(ReportType),
  exportConfig: Schema.optionalKey(ReportExportConfig),
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lastModified: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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
  status: Schema.optionalKey(ReportGroupStatusType),
}).annotate({ identifier: "ReportGroup" });

export type ReportStatusType =
  | "GENERATING"
  | "SUCCEEDED"
  | "FAILED"
  | "INCOMPLETE"
  | "DELETING";

export const ReportStatusType = Schema.Literals([
  "GENERATING",
  "SUCCEEDED",
  "FAILED",
  "INCOMPLETE",
  "DELETING",
]).annotate({ identifier: "ReportStatusType" });

export type ReportStatusCounts = { readonly [x: string]: number };

export const ReportStatusCounts = Schema.Record(
  Schema.String,
  Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ReportStatusCounts",
  }),
);

export type TestReportSummary = {
  readonly total: number;
  readonly statusCounts: ReportStatusCounts;
  readonly durationInNanoSeconds: number;
};

export const TestReportSummary = Schema.Struct({
  total: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  statusCounts: ReportStatusCounts,
  durationInNanoSeconds: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "TestReportSummary" });

export type CodeCoverageReportSummary = {
  readonly lineCoveragePercentage?: number;
  readonly linesCovered?: number;
  readonly linesMissed?: number;
  readonly branchCoveragePercentage?: number;
  readonly branchesCovered?: number;
  readonly branchesMissed?: number;
};

export const CodeCoverageReportSummary = Schema.Struct({
  lineCoveragePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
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
  linesCovered: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  linesMissed: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  branchCoveragePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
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
  branchesCovered: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  branchesMissed: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "CodeCoverageReportSummary" });

export type Report = {
  readonly arn?: string;
  readonly type?: ReportType;
  readonly name?: string;
  readonly reportGroupArn?: string;
  readonly executionId?: string;
  readonly status?: ReportStatusType;
  readonly created?: number;
  readonly expired?: number;
  readonly exportConfig?: ReportExportConfig;
  readonly truncated?: boolean;
  readonly testSummary?: TestReportSummary;
  readonly codeCoverageSummary?: CodeCoverageReportSummary;
};

export const Report = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  type: Schema.optionalKey(ReportType),
  name: Schema.optionalKey(Schema.String),
  reportGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  executionId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ReportStatusType),
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  expired: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  exportConfig: Schema.optionalKey(ReportExportConfig),
  truncated: Schema.optionalKey(Schema.Boolean),
  testSummary: Schema.optionalKey(TestReportSummary),
  codeCoverageSummary: Schema.optionalKey(CodeCoverageReportSummary),
}).annotate({ identifier: "Report" });

export type SandboxSessionPhase = {
  readonly phaseType?: string;
  readonly phaseStatus?: StatusType;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly durationInSeconds?: number;
  readonly contexts?: globalThis.ReadonlyArray<PhaseContext>;
};

export const SandboxSessionPhase = Schema.Struct({
  phaseType: Schema.optionalKey(Schema.String),
  phaseStatus: Schema.optionalKey(StatusType),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  durationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  contexts: Schema.optionalKey(Schema.Array(PhaseContext)),
}).annotate({ identifier: "SandboxSessionPhase" });

export type SandboxSession = {
  readonly id?: string;
  readonly status?: string;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly currentPhase?: string;
  readonly phases?: globalThis.ReadonlyArray<SandboxSessionPhase>;
  readonly resolvedSourceVersion?: string;
  readonly logs?: LogsLocation;
  readonly networkInterface?: NetworkInterface;
};

export const SandboxSession = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  currentPhase: Schema.optionalKey(Schema.String),
  phases: Schema.optionalKey(Schema.Array(SandboxSessionPhase)),
  resolvedSourceVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  logs: Schema.optionalKey(LogsLocation),
  networkInterface: Schema.optionalKey(NetworkInterface),
}).annotate({ identifier: "SandboxSession" });

export type Sandbox = {
  readonly id?: string;
  readonly arn?: string;
  readonly projectName?: string;
  readonly requestTime?: number;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly status?: string;
  readonly source?: ProjectSource;
  readonly sourceVersion?: string;
  readonly secondarySources?: globalThis.ReadonlyArray<ProjectSource>;
  readonly secondarySourceVersions?: globalThis.ReadonlyArray<ProjectSourceVersion>;
  readonly environment?: ProjectEnvironment;
  readonly fileSystemLocations?: globalThis.ReadonlyArray<ProjectFileSystemLocation>;
  readonly timeoutInMinutes?: number;
  readonly queuedTimeoutInMinutes?: number;
  readonly vpcConfig?: VpcConfig;
  readonly logConfig?: LogsConfig;
  readonly encryptionKey?: string;
  readonly serviceRole?: string;
  readonly currentSession?: SandboxSession;
};

export const Sandbox = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  projectName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  requestTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(ProjectSource),
  sourceVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  secondarySources: Schema.optionalKey(
    Schema.Array(ProjectSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  secondarySourceVersions: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  environment: Schema.optionalKey(ProjectEnvironment),
  fileSystemLocations: Schema.optionalKey(
    Schema.Array(ProjectFileSystemLocation),
  ),
  timeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  queuedTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  vpcConfig: Schema.optionalKey(VpcConfig),
  logConfig: Schema.optionalKey(LogsConfig),
  encryptionKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  serviceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  currentSession: Schema.optionalKey(SandboxSession),
}).annotate({ identifier: "Sandbox" });

export type ScalingConfigurationInput = {
  readonly scalingType?: FleetScalingType;
  readonly targetTrackingScalingConfigs?: globalThis.ReadonlyArray<TargetTrackingScalingConfiguration>;
  readonly maxCapacity?: number;
};

export const ScalingConfigurationInput = Schema.Struct({
  scalingType: Schema.optionalKey(FleetScalingType),
  targetTrackingScalingConfigs: Schema.optionalKey(
    Schema.Array(TargetTrackingScalingConfiguration),
  ),
  maxCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ScalingConfigurationInput" });

export type SortOrderType = "ASCENDING" | "DESCENDING";

export const SortOrderType = Schema.Literals([
  "ASCENDING",
  "DESCENDING",
]).annotate({ identifier: "SortOrderType" });

export type ReportCodeCoverageSortByType =
  | "LINE_COVERAGE_PERCENTAGE"
  | "FILE_PATH";

export const ReportCodeCoverageSortByType = Schema.Literals([
  "LINE_COVERAGE_PERCENTAGE",
  "FILE_PATH",
]).annotate({ identifier: "ReportCodeCoverageSortByType" });

export type CodeCoverage = {
  readonly id?: string;
  readonly reportARN?: string;
  readonly filePath?: string;
  readonly lineCoveragePercentage?: number;
  readonly linesCovered?: number;
  readonly linesMissed?: number;
  readonly branchCoveragePercentage?: number;
  readonly branchesCovered?: number;
  readonly branchesMissed?: number;
  readonly expired?: number;
};

export const CodeCoverage = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  reportARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  filePath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  lineCoveragePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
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
  linesCovered: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  linesMissed: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  branchCoveragePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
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
  branchesCovered: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  branchesMissed: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  expired: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "CodeCoverage" });

export type TestCaseFilter = {
  readonly status?: string;
  readonly keyword?: string;
};

export const TestCaseFilter = Schema.Struct({
  status: Schema.optionalKey(Schema.String),
  keyword: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TestCaseFilter" });

export type TestCase = {
  readonly reportArn?: string;
  readonly testRawDataPath?: string;
  readonly prefix?: string;
  readonly name?: string;
  readonly status?: string;
  readonly durationInNanoSeconds?: number;
  readonly message?: string;
  readonly expired?: number;
  readonly testSuiteName?: string;
};

export const TestCase = Schema.Struct({
  reportArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  testRawDataPath: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  durationInNanoSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  message: Schema.optionalKey(Schema.String),
  expired: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  testSuiteName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TestCase" });

export type ReportGroupTrendFieldType =
  | "PASS_RATE"
  | "DURATION"
  | "TOTAL"
  | "LINE_COVERAGE"
  | "LINES_COVERED"
  | "LINES_MISSED"
  | "BRANCH_COVERAGE"
  | "BRANCHES_COVERED"
  | "BRANCHES_MISSED";

export const ReportGroupTrendFieldType = Schema.Literals([
  "PASS_RATE",
  "DURATION",
  "TOTAL",
  "LINE_COVERAGE",
  "LINES_COVERED",
  "LINES_MISSED",
  "BRANCH_COVERAGE",
  "BRANCHES_COVERED",
  "BRANCHES_MISSED",
]).annotate({ identifier: "ReportGroupTrendFieldType" });

export type ReportGroupTrendStats = {
  readonly average?: string;
  readonly max?: string;
  readonly min?: string;
};

export const ReportGroupTrendStats = Schema.Struct({
  average: Schema.optionalKey(Schema.String),
  max: Schema.optionalKey(Schema.String),
  min: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ReportGroupTrendStats" });

export type ReportWithRawData = {
  readonly reportArn?: string;
  readonly data?: string;
};

export const ReportWithRawData = Schema.Struct({
  reportArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  data: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ReportWithRawData" });

export type ServerType =
  | "GITHUB"
  | "BITBUCKET"
  | "GITHUB_ENTERPRISE"
  | "GITLAB"
  | "GITLAB_SELF_MANAGED";

export const ServerType = Schema.Literals([
  "GITHUB",
  "BITBUCKET",
  "GITHUB_ENTERPRISE",
  "GITLAB",
  "GITLAB_SELF_MANAGED",
]).annotate({ identifier: "ServerType" });

export type AuthType =
  | "OAUTH"
  | "BASIC_AUTH"
  | "PERSONAL_ACCESS_TOKEN"
  | "CODECONNECTIONS"
  | "SECRETS_MANAGER";

export const AuthType = Schema.Literals([
  "OAUTH",
  "BASIC_AUTH",
  "PERSONAL_ACCESS_TOKEN",
  "CODECONNECTIONS",
  "SECRETS_MANAGER",
]).annotate({ identifier: "AuthType" });

export type BuildBatchFilter = { readonly status?: StatusType };

export const BuildBatchFilter = Schema.Struct({
  status: Schema.optionalKey(StatusType),
}).annotate({ identifier: "BuildBatchFilter" });

export type PlatformType =
  | "DEBIAN"
  | "AMAZON_LINUX"
  | "UBUNTU"
  | "WINDOWS_SERVER";

export const PlatformType = Schema.Literals([
  "DEBIAN",
  "AMAZON_LINUX",
  "UBUNTU",
  "WINDOWS_SERVER",
]).annotate({ identifier: "PlatformType" });

export type LanguageType =
  | "JAVA"
  | "PYTHON"
  | "NODE_JS"
  | "RUBY"
  | "GOLANG"
  | "DOCKER"
  | "ANDROID"
  | "DOTNET"
  | "BASE"
  | "PHP";

export const LanguageType = Schema.Literals([
  "JAVA",
  "PYTHON",
  "NODE_JS",
  "RUBY",
  "GOLANG",
  "DOCKER",
  "ANDROID",
  "DOTNET",
  "BASE",
  "PHP",
]).annotate({ identifier: "LanguageType" });

export type EnvironmentImage = {
  readonly name?: string;
  readonly description?: string;
  readonly versions?: globalThis.ReadonlyArray<string>;
};

export const EnvironmentImage = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  versions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "EnvironmentImage" });

export type EnvironmentLanguage = {
  readonly language?: LanguageType;
  readonly images?: globalThis.ReadonlyArray<EnvironmentImage>;
};

export const EnvironmentLanguage = Schema.Struct({
  language: Schema.optionalKey(LanguageType),
  images: Schema.optionalKey(Schema.Array(EnvironmentImage)),
}).annotate({ identifier: "EnvironmentLanguage" });

export type EnvironmentPlatform = {
  readonly platform?: PlatformType;
  readonly languages?: globalThis.ReadonlyArray<EnvironmentLanguage>;
};

export const EnvironmentPlatform = Schema.Struct({
  platform: Schema.optionalKey(PlatformType),
  languages: Schema.optionalKey(Schema.Array(EnvironmentLanguage)),
}).annotate({ identifier: "EnvironmentPlatform" });

export type FleetSortByType = "NAME" | "CREATED_TIME" | "LAST_MODIFIED_TIME";

export const FleetSortByType = Schema.Literals([
  "NAME",
  "CREATED_TIME",
  "LAST_MODIFIED_TIME",
]).annotate({ identifier: "FleetSortByType" });

export type ProjectSortByType = "NAME" | "CREATED_TIME" | "LAST_MODIFIED_TIME";

export const ProjectSortByType = Schema.Literals([
  "NAME",
  "CREATED_TIME",
  "LAST_MODIFIED_TIME",
]).annotate({ identifier: "ProjectSortByType" });

export type ReportGroupSortByType =
  | "NAME"
  | "CREATED_TIME"
  | "LAST_MODIFIED_TIME";

export const ReportGroupSortByType = Schema.Literals([
  "NAME",
  "CREATED_TIME",
  "LAST_MODIFIED_TIME",
]).annotate({ identifier: "ReportGroupSortByType" });

export type ReportFilter = { readonly status?: ReportStatusType };

export const ReportFilter = Schema.Struct({
  status: Schema.optionalKey(ReportStatusType),
}).annotate({ identifier: "ReportFilter" });

export type SharedResourceSortByType = "ARN" | "MODIFIED_TIME";

export const SharedResourceSortByType = Schema.Literals([
  "ARN",
  "MODIFIED_TIME",
]).annotate({ identifier: "SharedResourceSortByType" });

export type SourceCredentialsInfo = {
  readonly arn?: string;
  readonly serverType?: ServerType;
  readonly authType?: AuthType;
  readonly resource?: string;
};

export const SourceCredentialsInfo = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  serverType: Schema.optionalKey(ServerType),
  authType: Schema.optionalKey(AuthType),
  resource: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SourceCredentialsInfo" });

export type RetryBuildBatchType = "RETRY_ALL_BUILDS" | "RETRY_FAILED_BUILDS";

export const RetryBuildBatchType = Schema.Literals([
  "RETRY_ALL_BUILDS",
  "RETRY_FAILED_BUILDS",
]).annotate({ identifier: "RetryBuildBatchType" });

export type SSMSession = {
  readonly sessionId?: string;
  readonly tokenValue?: string;
  readonly streamUrl?: string;
};

export const SSMSession = Schema.Struct({
  sessionId: Schema.optionalKey(Schema.String),
  tokenValue: Schema.optionalKey(Schema.String),
  streamUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SSMSession" });

export type BatchDeleteBuildsInput = {
  readonly ids: globalThis.ReadonlyArray<string>;
};

export const BatchDeleteBuildsInput = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
});

export type BatchDeleteBuildsOutput = {
  readonly buildsDeleted?: globalThis.ReadonlyArray<string>;
  readonly buildsNotDeleted?: globalThis.ReadonlyArray<BuildNotDeleted>;
};

export const BatchDeleteBuildsOutput = Schema.Struct({
  buildsDeleted: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
  buildsNotDeleted: Schema.optionalKey(Schema.Array(BuildNotDeleted)),
});

export type InvalidInputException = { readonly message?: string };

export const InvalidInputException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetBuildBatchesInput = {
  readonly ids: globalThis.ReadonlyArray<string>;
};

export const BatchGetBuildBatchesInput = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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

export type BatchGetBuildBatchesOutput = {
  readonly buildBatches?: globalThis.ReadonlyArray<BuildBatch>;
  readonly buildBatchesNotFound?: globalThis.ReadonlyArray<string>;
};

export const BatchGetBuildBatchesOutput = Schema.Struct({
  buildBatches: Schema.optionalKey(
    Schema.Array(BuildBatch)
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
  buildBatchesNotFound: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type BatchGetBuildsInput = {
  readonly ids: globalThis.ReadonlyArray<string>;
};

export const BatchGetBuildsInput = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
});

export type BatchGetBuildsOutput = {
  readonly builds?: globalThis.ReadonlyArray<Build>;
  readonly buildsNotFound?: globalThis.ReadonlyArray<string>;
};

export const BatchGetBuildsOutput = Schema.Struct({
  builds: Schema.optionalKey(Schema.Array(Build)),
  buildsNotFound: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type BatchGetCommandExecutionsInput = {
  readonly sandboxId: string;
  readonly commandExecutionIds: globalThis.ReadonlyArray<string>;
};

export const BatchGetCommandExecutionsInput = Schema.Struct({
  sandboxId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  commandExecutionIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
});

export type BatchGetCommandExecutionsOutput = {
  readonly commandExecutions?: globalThis.ReadonlyArray<CommandExecution>;
  readonly commandExecutionsNotFound?: globalThis.ReadonlyArray<string>;
};

export const BatchGetCommandExecutionsOutput = Schema.Struct({
  commandExecutions: Schema.optionalKey(Schema.Array(CommandExecution)),
  commandExecutionsNotFound: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type BatchGetFleetsInput = {
  readonly names: globalThis.ReadonlyArray<string>;
};

export const BatchGetFleetsInput = Schema.Struct({
  names: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
});

export type BatchGetFleetsOutput = {
  readonly fleets?: globalThis.ReadonlyArray<Fleet>;
  readonly fleetsNotFound?: globalThis.ReadonlyArray<string>;
};

export const BatchGetFleetsOutput = Schema.Struct({
  fleets: Schema.optionalKey(
    Schema.Array(Fleet)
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
  fleetsNotFound: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type BatchGetProjectsInput = {
  readonly names: globalThis.ReadonlyArray<string>;
};

export const BatchGetProjectsInput = Schema.Struct({
  names: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
});

export type BatchGetProjectsOutput = {
  readonly projects?: globalThis.ReadonlyArray<Project>;
  readonly projectsNotFound?: globalThis.ReadonlyArray<string>;
};

export const BatchGetProjectsOutput = Schema.Struct({
  projects: Schema.optionalKey(Schema.Array(Project)),
  projectsNotFound: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type BatchGetReportGroupsInput = {
  readonly reportGroupArns: globalThis.ReadonlyArray<string>;
};

export const BatchGetReportGroupsInput = Schema.Struct({
  reportGroupArns: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
});

export type BatchGetReportGroupsOutput = {
  readonly reportGroups?: globalThis.ReadonlyArray<ReportGroup>;
  readonly reportGroupsNotFound?: globalThis.ReadonlyArray<string>;
};

export const BatchGetReportGroupsOutput = Schema.Struct({
  reportGroups: Schema.optionalKey(
    Schema.Array(ReportGroup)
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
  reportGroupsNotFound: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type BatchGetReportsInput = {
  readonly reportArns: globalThis.ReadonlyArray<string>;
};

export const BatchGetReportsInput = Schema.Struct({
  reportArns: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
});

export type BatchGetReportsOutput = {
  readonly reports?: globalThis.ReadonlyArray<Report>;
  readonly reportsNotFound?: globalThis.ReadonlyArray<string>;
};

export const BatchGetReportsOutput = Schema.Struct({
  reports: Schema.optionalKey(
    Schema.Array(Report)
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
  reportsNotFound: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type BatchGetSandboxesInput = {
  readonly ids: globalThis.ReadonlyArray<string>;
};

export const BatchGetSandboxesInput = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type BatchGetSandboxesOutput = {
  readonly sandboxes?: globalThis.ReadonlyArray<Sandbox>;
  readonly sandboxesNotFound?: globalThis.ReadonlyArray<string>;
};

export const BatchGetSandboxesOutput = Schema.Struct({
  sandboxes: Schema.optionalKey(Schema.Array(Sandbox)),
  sandboxesNotFound: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
});

export type CreateFleetInput = {
  readonly name: string;
  readonly baseCapacity: number;
  readonly environmentType: EnvironmentType;
  readonly computeType: ComputeType;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly scalingConfiguration?: ScalingConfigurationInput;
  readonly overflowBehavior?: FleetOverflowBehavior;
  readonly vpcConfig?: VpcConfig;
  readonly proxyConfiguration?: ProxyConfiguration;
  readonly imageId?: string;
  readonly fleetServiceRole?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateFleetInput = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,127}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9\\-_]{1,127}$",
      }),
    ),
  baseCapacity: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  environmentType: EnvironmentType,
  computeType: ComputeType,
  computeConfiguration: Schema.optionalKey(ComputeConfiguration),
  scalingConfiguration: Schema.optionalKey(ScalingConfigurationInput),
  overflowBehavior: Schema.optionalKey(FleetOverflowBehavior),
  vpcConfig: Schema.optionalKey(VpcConfig),
  proxyConfiguration: Schema.optionalKey(ProxyConfiguration),
  imageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  fleetServiceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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

export type CreateFleetOutput = { readonly fleet?: Fleet };

export const CreateFleetOutput = Schema.Struct({
  fleet: Schema.optionalKey(Fleet),
});

export type AccountLimitExceededException = { readonly message?: string };

export const AccountLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceAlreadyExistsException = { readonly message?: string };

export const ResourceAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateProjectInput = {
  readonly name: string;
  readonly description?: string;
  readonly source: ProjectSource;
  readonly secondarySources?: globalThis.ReadonlyArray<ProjectSource>;
  readonly sourceVersion?: string;
  readonly secondarySourceVersions?: globalThis.ReadonlyArray<ProjectSourceVersion>;
  readonly artifacts: ProjectArtifacts;
  readonly secondaryArtifacts?: globalThis.ReadonlyArray<ProjectArtifacts>;
  readonly cache?: ProjectCache;
  readonly environment: ProjectEnvironment;
  readonly serviceRole: string;
  readonly timeoutInMinutes?: number;
  readonly queuedTimeoutInMinutes?: number;
  readonly encryptionKey?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly vpcConfig?: VpcConfig;
  readonly badgeEnabled?: boolean;
  readonly logsConfig?: LogsConfig;
  readonly fileSystemLocations?: globalThis.ReadonlyArray<ProjectFileSystemLocation>;
  readonly buildBatchConfig?: ProjectBuildBatchConfig;
  readonly concurrentBuildLimit?: number;
  readonly autoRetryLimit?: number;
};

export const CreateProjectInput = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$",
      }),
    ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  source: ProjectSource,
  secondarySources: Schema.optionalKey(
    Schema.Array(ProjectSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  sourceVersion: Schema.optionalKey(Schema.String),
  secondarySourceVersions: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  artifacts: ProjectArtifacts,
  secondaryArtifacts: Schema.optionalKey(
    Schema.Array(ProjectArtifacts)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  cache: Schema.optionalKey(ProjectCache),
  environment: ProjectEnvironment,
  serviceRole: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  timeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
  ),
  queuedTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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
  vpcConfig: Schema.optionalKey(VpcConfig),
  badgeEnabled: Schema.optionalKey(Schema.Boolean),
  logsConfig: Schema.optionalKey(LogsConfig),
  fileSystemLocations: Schema.optionalKey(
    Schema.Array(ProjectFileSystemLocation),
  ),
  buildBatchConfig: Schema.optionalKey(ProjectBuildBatchConfig),
  concurrentBuildLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  autoRetryLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type CreateProjectOutput = { readonly project?: Project };

export const CreateProjectOutput = Schema.Struct({
  project: Schema.optionalKey(Project),
});

export type CreateReportGroupInput = {
  readonly name: string;
  readonly type: ReportType;
  readonly exportConfig: ReportExportConfig;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateReportGroupInput = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  type: ReportType,
  exportConfig: ReportExportConfig,
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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

export type CreateReportGroupOutput = { readonly reportGroup?: ReportGroup };

export const CreateReportGroupOutput = Schema.Struct({
  reportGroup: Schema.optionalKey(ReportGroup),
});

export type CreateWebhookInput = {
  readonly projectName: string;
  readonly branchFilter?: string;
  readonly filterGroups?: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<WebhookFilter>
  >;
  readonly buildType?: WebhookBuildType;
  readonly manualCreation?: boolean;
  readonly scopeConfiguration?: ScopeConfiguration;
  readonly pullRequestBuildPolicy?: PullRequestBuildPolicy;
};

export const CreateWebhookInput = Schema.Struct({
  projectName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$",
      }),
    ),
  branchFilter: Schema.optionalKey(Schema.String),
  filterGroups: Schema.optionalKey(Schema.Array(Schema.Array(WebhookFilter))),
  buildType: Schema.optionalKey(WebhookBuildType),
  manualCreation: Schema.optionalKey(Schema.Boolean),
  scopeConfiguration: Schema.optionalKey(ScopeConfiguration),
  pullRequestBuildPolicy: Schema.optionalKey(PullRequestBuildPolicy),
});

export type CreateWebhookOutput = { readonly webhook?: Webhook };

export const CreateWebhookOutput = Schema.Struct({
  webhook: Schema.optionalKey(Webhook),
});

export type OAuthProviderException = { readonly message?: string };

export const OAuthProviderException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteBuildBatchInput = { readonly id: string };

export const DeleteBuildBatchInput = Schema.Struct({
  id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type DeleteBuildBatchOutput = {
  readonly statusCode?: string;
  readonly buildsDeleted?: globalThis.ReadonlyArray<string>;
  readonly buildsNotDeleted?: globalThis.ReadonlyArray<BuildNotDeleted>;
};

export const DeleteBuildBatchOutput = Schema.Struct({
  statusCode: Schema.optionalKey(Schema.String),
  buildsDeleted: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
  buildsNotDeleted: Schema.optionalKey(Schema.Array(BuildNotDeleted)),
});

export type DeleteFleetInput = { readonly arn: string };

export const DeleteFleetInput = Schema.Struct({
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type DeleteProjectInput = { readonly name: string };

export const DeleteProjectInput = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type DeleteReportInput = { readonly arn: string };

export const DeleteReportInput = Schema.Struct({
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type DeleteReportGroupInput = {
  readonly arn: string;
  readonly deleteReports?: boolean;
};

export const DeleteReportGroupInput = Schema.Struct({
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  deleteReports: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type DeleteResourcePolicyInput = { readonly resourceArn: string };

export const DeleteResourcePolicyInput = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type DeleteSourceCredentialsInput = { readonly arn: string };

export const DeleteSourceCredentialsInput = Schema.Struct({
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type DeleteSourceCredentialsOutput = { readonly arn?: string };

export const DeleteSourceCredentialsOutput = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DeleteWebhookInput = { readonly projectName: string };

export const DeleteWebhookInput = Schema.Struct({
  projectName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$",
      }),
    ),
});

export type DescribeCodeCoveragesInput = {
  readonly reportArn: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly sortOrder?: SortOrderType;
  readonly sortBy?: ReportCodeCoverageSortByType;
  readonly minLineCoveragePercentage?: number;
  readonly maxLineCoveragePercentage?: number;
};

export const DescribeCodeCoveragesInput = Schema.Struct({
  reportArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  sortOrder: Schema.optionalKey(SortOrderType),
  sortBy: Schema.optionalKey(ReportCodeCoverageSortByType),
  minLineCoveragePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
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
  maxLineCoveragePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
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
});

export type DescribeCodeCoveragesOutput = {
  readonly nextToken?: string;
  readonly codeCoverages?: globalThis.ReadonlyArray<CodeCoverage>;
};

export const DescribeCodeCoveragesOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  codeCoverages: Schema.optionalKey(Schema.Array(CodeCoverage)),
});

export type DescribeTestCasesInput = {
  readonly reportArn: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly filter?: TestCaseFilter;
};

export const DescribeTestCasesInput = Schema.Struct({
  reportArn: Schema.String,
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  filter: Schema.optionalKey(TestCaseFilter),
});

export type DescribeTestCasesOutput = {
  readonly nextToken?: string;
  readonly testCases?: globalThis.ReadonlyArray<TestCase>;
};

export const DescribeTestCasesOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  testCases: Schema.optionalKey(Schema.Array(TestCase)),
});

export type GetReportGroupTrendInput = {
  readonly reportGroupArn: string;
  readonly numOfReports?: number;
  readonly trendField: ReportGroupTrendFieldType;
};

export const GetReportGroupTrendInput = Schema.Struct({
  reportGroupArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  numOfReports: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  trendField: ReportGroupTrendFieldType,
});

export type GetReportGroupTrendOutput = {
  readonly stats?: ReportGroupTrendStats;
  readonly rawData?: globalThis.ReadonlyArray<ReportWithRawData>;
};

export const GetReportGroupTrendOutput = Schema.Struct({
  stats: Schema.optionalKey(ReportGroupTrendStats),
  rawData: Schema.optionalKey(Schema.Array(ReportWithRawData)),
});

export type GetResourcePolicyInput = { readonly resourceArn: string };

export const GetResourcePolicyInput = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetResourcePolicyOutput = { readonly policy?: string };

export const GetResourcePolicyOutput = Schema.Struct({
  policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ImportSourceCredentialsInput = {
  readonly username?: string;
  readonly token: string;
  readonly serverType: ServerType;
  readonly authType: AuthType;
  readonly shouldOverwrite?: boolean;
};

export const ImportSourceCredentialsInput = Schema.Struct({
  username: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  token: Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  serverType: ServerType,
  authType: AuthType,
  shouldOverwrite: Schema.optionalKey(Schema.Boolean),
});

export type ImportSourceCredentialsOutput = { readonly arn?: string };

export const ImportSourceCredentialsOutput = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type InvalidateProjectCacheInput = { readonly projectName: string };

export const InvalidateProjectCacheInput = Schema.Struct({
  projectName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type ListBuildBatchesInput = {
  readonly filter?: BuildBatchFilter;
  readonly maxResults?: number;
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
};

export const ListBuildBatchesInput = Schema.Struct({
  filter: Schema.optionalKey(BuildBatchFilter),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListBuildBatchesOutput = {
  readonly ids?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListBuildBatchesOutput = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListBuildBatchesForProjectInput = {
  readonly projectName?: string;
  readonly filter?: BuildBatchFilter;
  readonly maxResults?: number;
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
};

export const ListBuildBatchesForProjectInput = Schema.Struct({
  projectName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  filter: Schema.optionalKey(BuildBatchFilter),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListBuildBatchesForProjectOutput = {
  readonly ids?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListBuildBatchesForProjectOutput = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListBuildsInput = {
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
};

export const ListBuildsInput = Schema.Struct({
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListBuildsOutput = {
  readonly ids?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListBuildsOutput = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListBuildsForProjectInput = {
  readonly projectName: string;
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
};

export const ListBuildsForProjectInput = Schema.Struct({
  projectName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListBuildsForProjectOutput = {
  readonly ids?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListBuildsForProjectOutput = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListCommandExecutionsForSandboxInput = {
  readonly sandboxId: string;
  readonly maxResults?: number;
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
};

export const ListCommandExecutionsForSandboxInput = Schema.Struct({
  sandboxId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
});

export type ListCommandExecutionsForSandboxOutput = {
  readonly commandExecutions?: globalThis.ReadonlyArray<CommandExecution>;
  readonly nextToken?: string;
};

export const ListCommandExecutionsForSandboxOutput = Schema.Struct({
  commandExecutions: Schema.optionalKey(Schema.Array(CommandExecution)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListCuratedEnvironmentImagesInput = { readonly [x: string]: never };

export const ListCuratedEnvironmentImagesInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type ListCuratedEnvironmentImagesOutput = {
  readonly platforms?: globalThis.ReadonlyArray<EnvironmentPlatform>;
};

export const ListCuratedEnvironmentImagesOutput = Schema.Struct({
  platforms: Schema.optionalKey(Schema.Array(EnvironmentPlatform)),
});

export type ListFleetsInput = {
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly sortOrder?: SortOrderType;
  readonly sortBy?: FleetSortByType;
};

export const ListFleetsInput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  sortOrder: Schema.optionalKey(SortOrderType),
  sortBy: Schema.optionalKey(FleetSortByType),
});

export type ListFleetsOutput = {
  readonly nextToken?: string;
  readonly fleets?: globalThis.ReadonlyArray<string>;
};

export const ListFleetsOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  fleets: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type ListProjectsInput = {
  readonly sortBy?: ProjectSortByType;
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
};

export const ListProjectsInput = Schema.Struct({
  sortBy: Schema.optionalKey(ProjectSortByType),
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListProjectsOutput = {
  readonly nextToken?: string;
  readonly projects?: globalThis.ReadonlyArray<string>;
};

export const ListProjectsOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  projects: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type ListReportGroupsInput = {
  readonly sortOrder?: SortOrderType;
  readonly sortBy?: ReportGroupSortByType;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListReportGroupsInput = Schema.Struct({
  sortOrder: Schema.optionalKey(SortOrderType),
  sortBy: Schema.optionalKey(ReportGroupSortByType),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListReportGroupsOutput = {
  readonly nextToken?: string;
  readonly reportGroups?: globalThis.ReadonlyArray<string>;
};

export const ListReportGroupsOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  reportGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type ListReportsInput = {
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly filter?: ReportFilter;
};

export const ListReportsInput = Schema.Struct({
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  filter: Schema.optionalKey(ReportFilter),
});

export type ListReportsOutput = {
  readonly nextToken?: string;
  readonly reports?: globalThis.ReadonlyArray<string>;
};

export const ListReportsOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  reports: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type ListReportsForReportGroupInput = {
  readonly reportGroupArn: string;
  readonly nextToken?: string;
  readonly sortOrder?: SortOrderType;
  readonly maxResults?: number;
  readonly filter?: ReportFilter;
};

export const ListReportsForReportGroupInput = Schema.Struct({
  reportGroupArn: Schema.String,
  nextToken: Schema.optionalKey(Schema.String),
  sortOrder: Schema.optionalKey(SortOrderType),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  filter: Schema.optionalKey(ReportFilter),
});

export type ListReportsForReportGroupOutput = {
  readonly nextToken?: string;
  readonly reports?: globalThis.ReadonlyArray<string>;
};

export const ListReportsForReportGroupOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  reports: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type ListSandboxesInput = {
  readonly maxResults?: number;
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
};

export const ListSandboxesInput = Schema.Struct({
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListSandboxesOutput = {
  readonly ids?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListSandboxesOutput = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListSandboxesForProjectInput = {
  readonly projectName: string;
  readonly maxResults?: number;
  readonly sortOrder?: SortOrderType;
  readonly nextToken?: string;
};

export const ListSandboxesForProjectInput = Schema.Struct({
  projectName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  sortOrder: Schema.optionalKey(SortOrderType),
  nextToken: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
});

export type ListSandboxesForProjectOutput = {
  readonly ids?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListSandboxesForProjectOutput = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListSharedProjectsInput = {
  readonly sortBy?: SharedResourceSortByType;
  readonly sortOrder?: SortOrderType;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListSharedProjectsInput = Schema.Struct({
  sortBy: Schema.optionalKey(SharedResourceSortByType),
  sortOrder: Schema.optionalKey(SortOrderType),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListSharedProjectsOutput = {
  readonly nextToken?: string;
  readonly projects?: globalThis.ReadonlyArray<string>;
};

export const ListSharedProjectsOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  projects: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type ListSharedReportGroupsInput = {
  readonly sortOrder?: SortOrderType;
  readonly sortBy?: SharedResourceSortByType;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListSharedReportGroupsInput = Schema.Struct({
  sortOrder: Schema.optionalKey(SortOrderType),
  sortBy: Schema.optionalKey(SharedResourceSortByType),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListSharedReportGroupsOutput = {
  readonly nextToken?: string;
  readonly reportGroups?: globalThis.ReadonlyArray<string>;
};

export const ListSharedReportGroupsOutput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
  reportGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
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
});

export type ListSourceCredentialsInput = { readonly [x: string]: never };

export const ListSourceCredentialsInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type ListSourceCredentialsOutput = {
  readonly sourceCredentialsInfos?: globalThis.ReadonlyArray<SourceCredentialsInfo>;
};

export const ListSourceCredentialsOutput = Schema.Struct({
  sourceCredentialsInfos: Schema.optionalKey(
    Schema.Array(SourceCredentialsInfo),
  ),
});

export type PutResourcePolicyInput = {
  readonly policy: string;
  readonly resourceArn: string;
};

export const PutResourcePolicyInput = Schema.Struct({
  policy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type PutResourcePolicyOutput = { readonly resourceArn?: string };

export const PutResourcePolicyOutput = Schema.Struct({
  resourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type RetryBuildInput = {
  readonly id?: string;
  readonly idempotencyToken?: string;
};

export const RetryBuildInput = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  idempotencyToken: Schema.optionalKey(Schema.String),
});

export type RetryBuildOutput = { readonly build?: Build };

export const RetryBuildOutput = Schema.Struct({
  build: Schema.optionalKey(Build),
});

export type RetryBuildBatchInput = {
  readonly id?: string;
  readonly idempotencyToken?: string;
  readonly retryType?: RetryBuildBatchType;
};

export const RetryBuildBatchInput = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  idempotencyToken: Schema.optionalKey(Schema.String),
  retryType: Schema.optionalKey(RetryBuildBatchType),
});

export type RetryBuildBatchOutput = { readonly buildBatch?: BuildBatch };

export const RetryBuildBatchOutput = Schema.Struct({
  buildBatch: Schema.optionalKey(BuildBatch),
});

export type StartBuildInput = {
  readonly projectName: string;
  readonly secondarySourcesOverride?: globalThis.ReadonlyArray<ProjectSource>;
  readonly secondarySourcesVersionOverride?: globalThis.ReadonlyArray<ProjectSourceVersion>;
  readonly sourceVersion?: string;
  readonly artifactsOverride?: ProjectArtifacts;
  readonly secondaryArtifactsOverride?: globalThis.ReadonlyArray<ProjectArtifacts>;
  readonly environmentVariablesOverride?: globalThis.ReadonlyArray<EnvironmentVariable>;
  readonly sourceTypeOverride?: SourceType;
  readonly sourceLocationOverride?: string;
  readonly sourceAuthOverride?: SourceAuth;
  readonly gitCloneDepthOverride?: number;
  readonly gitSubmodulesConfigOverride?: GitSubmodulesConfig;
  readonly buildspecOverride?: string;
  readonly insecureSslOverride?: boolean;
  readonly reportBuildStatusOverride?: boolean;
  readonly buildStatusConfigOverride?: BuildStatusConfig;
  readonly environmentTypeOverride?: EnvironmentType;
  readonly imageOverride?: string;
  readonly computeTypeOverride?: ComputeType;
  readonly certificateOverride?: string;
  readonly cacheOverride?: ProjectCache;
  readonly serviceRoleOverride?: string;
  readonly privilegedModeOverride?: boolean;
  readonly timeoutInMinutesOverride?: number;
  readonly queuedTimeoutInMinutesOverride?: number;
  readonly encryptionKeyOverride?: string;
  readonly idempotencyToken?: string;
  readonly logsConfigOverride?: LogsConfig;
  readonly registryCredentialOverride?: RegistryCredential;
  readonly imagePullCredentialsTypeOverride?: ImagePullCredentialsType;
  readonly debugSessionEnabled?: boolean;
  readonly fleetOverride?: ProjectFleet;
  readonly autoRetryLimitOverride?: number;
  readonly hostKernelOverride?: HostKernel;
};

export const StartBuildInput = Schema.Struct({
  projectName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  secondarySourcesOverride: Schema.optionalKey(
    Schema.Array(ProjectSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  secondarySourcesVersionOverride: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  sourceVersion: Schema.optionalKey(Schema.String),
  artifactsOverride: Schema.optionalKey(ProjectArtifacts),
  secondaryArtifactsOverride: Schema.optionalKey(
    Schema.Array(ProjectArtifacts)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  environmentVariablesOverride: Schema.optionalKey(
    Schema.Array(EnvironmentVariable),
  ),
  sourceTypeOverride: Schema.optionalKey(SourceType),
  sourceLocationOverride: Schema.optionalKey(Schema.String),
  sourceAuthOverride: Schema.optionalKey(SourceAuth),
  gitCloneDepthOverride: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  gitSubmodulesConfigOverride: Schema.optionalKey(GitSubmodulesConfig),
  buildspecOverride: Schema.optionalKey(Schema.String),
  insecureSslOverride: Schema.optionalKey(Schema.Boolean),
  reportBuildStatusOverride: Schema.optionalKey(Schema.Boolean),
  buildStatusConfigOverride: Schema.optionalKey(BuildStatusConfig),
  environmentTypeOverride: Schema.optionalKey(EnvironmentType),
  imageOverride: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  computeTypeOverride: Schema.optionalKey(ComputeType),
  certificateOverride: Schema.optionalKey(Schema.String),
  cacheOverride: Schema.optionalKey(ProjectCache),
  serviceRoleOverride: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  privilegedModeOverride: Schema.optionalKey(Schema.Boolean),
  timeoutInMinutesOverride: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
  ),
  queuedTimeoutInMinutesOverride: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
  ),
  encryptionKeyOverride: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  idempotencyToken: Schema.optionalKey(Schema.String),
  logsConfigOverride: Schema.optionalKey(LogsConfig),
  registryCredentialOverride: Schema.optionalKey(RegistryCredential),
  imagePullCredentialsTypeOverride: Schema.optionalKey(
    ImagePullCredentialsType,
  ),
  debugSessionEnabled: Schema.optionalKey(Schema.Boolean),
  fleetOverride: Schema.optionalKey(ProjectFleet),
  autoRetryLimitOverride: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  hostKernelOverride: Schema.optionalKey(HostKernel),
});

export type StartBuildOutput = { readonly build?: Build };

export const StartBuildOutput = Schema.Struct({
  build: Schema.optionalKey(Build),
});

export type StartBuildBatchInput = {
  readonly projectName: string;
  readonly secondarySourcesOverride?: globalThis.ReadonlyArray<ProjectSource>;
  readonly secondarySourcesVersionOverride?: globalThis.ReadonlyArray<ProjectSourceVersion>;
  readonly sourceVersion?: string;
  readonly artifactsOverride?: ProjectArtifacts;
  readonly secondaryArtifactsOverride?: globalThis.ReadonlyArray<ProjectArtifacts>;
  readonly environmentVariablesOverride?: globalThis.ReadonlyArray<EnvironmentVariable>;
  readonly sourceTypeOverride?: SourceType;
  readonly sourceLocationOverride?: string;
  readonly sourceAuthOverride?: SourceAuth;
  readonly gitCloneDepthOverride?: number;
  readonly gitSubmodulesConfigOverride?: GitSubmodulesConfig;
  readonly buildspecOverride?: string;
  readonly insecureSslOverride?: boolean;
  readonly reportBuildBatchStatusOverride?: boolean;
  readonly environmentTypeOverride?: EnvironmentType;
  readonly imageOverride?: string;
  readonly computeTypeOverride?: ComputeType;
  readonly certificateOverride?: string;
  readonly cacheOverride?: ProjectCache;
  readonly serviceRoleOverride?: string;
  readonly privilegedModeOverride?: boolean;
  readonly buildTimeoutInMinutesOverride?: number;
  readonly queuedTimeoutInMinutesOverride?: number;
  readonly encryptionKeyOverride?: string;
  readonly idempotencyToken?: string;
  readonly logsConfigOverride?: LogsConfig;
  readonly registryCredentialOverride?: RegistryCredential;
  readonly imagePullCredentialsTypeOverride?: ImagePullCredentialsType;
  readonly buildBatchConfigOverride?: ProjectBuildBatchConfig;
  readonly debugSessionEnabled?: boolean;
};

export const StartBuildBatchInput = Schema.Struct({
  projectName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  secondarySourcesOverride: Schema.optionalKey(
    Schema.Array(ProjectSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  secondarySourcesVersionOverride: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  sourceVersion: Schema.optionalKey(Schema.String),
  artifactsOverride: Schema.optionalKey(ProjectArtifacts),
  secondaryArtifactsOverride: Schema.optionalKey(
    Schema.Array(ProjectArtifacts)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  environmentVariablesOverride: Schema.optionalKey(
    Schema.Array(EnvironmentVariable),
  ),
  sourceTypeOverride: Schema.optionalKey(SourceType),
  sourceLocationOverride: Schema.optionalKey(Schema.String),
  sourceAuthOverride: Schema.optionalKey(SourceAuth),
  gitCloneDepthOverride: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  gitSubmodulesConfigOverride: Schema.optionalKey(GitSubmodulesConfig),
  buildspecOverride: Schema.optionalKey(Schema.String),
  insecureSslOverride: Schema.optionalKey(Schema.Boolean),
  reportBuildBatchStatusOverride: Schema.optionalKey(Schema.Boolean),
  environmentTypeOverride: Schema.optionalKey(EnvironmentType),
  imageOverride: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  computeTypeOverride: Schema.optionalKey(ComputeType),
  certificateOverride: Schema.optionalKey(Schema.String),
  cacheOverride: Schema.optionalKey(ProjectCache),
  serviceRoleOverride: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  privilegedModeOverride: Schema.optionalKey(Schema.Boolean),
  buildTimeoutInMinutesOverride: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
  ),
  queuedTimeoutInMinutesOverride: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
  ),
  encryptionKeyOverride: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  idempotencyToken: Schema.optionalKey(Schema.String),
  logsConfigOverride: Schema.optionalKey(LogsConfig),
  registryCredentialOverride: Schema.optionalKey(RegistryCredential),
  imagePullCredentialsTypeOverride: Schema.optionalKey(
    ImagePullCredentialsType,
  ),
  buildBatchConfigOverride: Schema.optionalKey(ProjectBuildBatchConfig),
  debugSessionEnabled: Schema.optionalKey(Schema.Boolean),
});

export type StartBuildBatchOutput = { readonly buildBatch?: BuildBatch };

export const StartBuildBatchOutput = Schema.Struct({
  buildBatch: Schema.optionalKey(BuildBatch),
});

export type StartCommandExecutionInput = {
  readonly sandboxId: string;
  readonly command: string;
  readonly type?: CommandType;
};

export const StartCommandExecutionInput = Schema.Struct({
  sandboxId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  command: Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  type: Schema.optionalKey(CommandType),
});

export type StartCommandExecutionOutput = {
  readonly commandExecution?: CommandExecution;
};

export const StartCommandExecutionOutput = Schema.Struct({
  commandExecution: Schema.optionalKey(CommandExecution),
});

export type StartSandboxInput = {
  readonly projectName?: string;
  readonly idempotencyToken?: string;
};

export const StartSandboxInput = Schema.Struct({
  projectName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  idempotencyToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
});

export type StartSandboxOutput = { readonly sandbox?: Sandbox };

export const StartSandboxOutput = Schema.Struct({
  sandbox: Schema.optionalKey(Sandbox),
});

export type AccountSuspendedException = { readonly message?: string };

export const AccountSuspendedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StartSandboxConnectionInput = { readonly sandboxId: string };

export const StartSandboxConnectionInput = Schema.Struct({
  sandboxId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type StartSandboxConnectionOutput = { readonly ssmSession?: SSMSession };

export const StartSandboxConnectionOutput = Schema.Struct({
  ssmSession: Schema.optionalKey(SSMSession),
});

export type StopBuildInput = { readonly id: string };

export const StopBuildInput = Schema.Struct({
  id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type StopBuildOutput = { readonly build?: Build };

export const StopBuildOutput = Schema.Struct({
  build: Schema.optionalKey(Build),
});

export type StopBuildBatchInput = { readonly id: string };

export const StopBuildBatchInput = Schema.Struct({
  id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type StopBuildBatchOutput = { readonly buildBatch?: BuildBatch };

export const StopBuildBatchOutput = Schema.Struct({
  buildBatch: Schema.optionalKey(BuildBatch),
});

export type StopSandboxInput = { readonly id: string };

export const StopSandboxInput = Schema.Struct({
  id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type StopSandboxOutput = { readonly sandbox?: Sandbox };

export const StopSandboxOutput = Schema.Struct({
  sandbox: Schema.optionalKey(Sandbox),
});

export type UpdateFleetInput = {
  readonly arn: string;
  readonly baseCapacity?: number;
  readonly environmentType?: EnvironmentType;
  readonly computeType?: ComputeType;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly scalingConfiguration?: ScalingConfigurationInput;
  readonly overflowBehavior?: FleetOverflowBehavior;
  readonly vpcConfig?: VpcConfig;
  readonly proxyConfiguration?: ProxyConfiguration;
  readonly imageId?: string;
  readonly fleetServiceRole?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const UpdateFleetInput = Schema.Struct({
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  baseCapacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  environmentType: Schema.optionalKey(EnvironmentType),
  computeType: Schema.optionalKey(ComputeType),
  computeConfiguration: Schema.optionalKey(ComputeConfiguration),
  scalingConfiguration: Schema.optionalKey(ScalingConfigurationInput),
  overflowBehavior: Schema.optionalKey(FleetOverflowBehavior),
  vpcConfig: Schema.optionalKey(VpcConfig),
  proxyConfiguration: Schema.optionalKey(ProxyConfiguration),
  imageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  fleetServiceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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

export type UpdateFleetOutput = { readonly fleet?: Fleet };

export const UpdateFleetOutput = Schema.Struct({
  fleet: Schema.optionalKey(Fleet),
});

export type UpdateProjectInput = {
  readonly name: string;
  readonly description?: string;
  readonly source?: ProjectSource;
  readonly secondarySources?: globalThis.ReadonlyArray<ProjectSource>;
  readonly sourceVersion?: string;
  readonly secondarySourceVersions?: globalThis.ReadonlyArray<ProjectSourceVersion>;
  readonly artifacts?: ProjectArtifacts;
  readonly secondaryArtifacts?: globalThis.ReadonlyArray<ProjectArtifacts>;
  readonly cache?: ProjectCache;
  readonly environment?: ProjectEnvironment;
  readonly serviceRole?: string;
  readonly timeoutInMinutes?: number;
  readonly queuedTimeoutInMinutes?: number;
  readonly encryptionKey?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly vpcConfig?: VpcConfig;
  readonly badgeEnabled?: boolean;
  readonly logsConfig?: LogsConfig;
  readonly fileSystemLocations?: globalThis.ReadonlyArray<ProjectFileSystemLocation>;
  readonly buildBatchConfig?: ProjectBuildBatchConfig;
  readonly concurrentBuildLimit?: number;
  readonly autoRetryLimit?: number;
};

export const UpdateProjectInput = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  source: Schema.optionalKey(ProjectSource),
  secondarySources: Schema.optionalKey(
    Schema.Array(ProjectSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  sourceVersion: Schema.optionalKey(Schema.String),
  secondarySourceVersions: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  artifacts: Schema.optionalKey(ProjectArtifacts),
  secondaryArtifacts: Schema.optionalKey(
    Schema.Array(ProjectArtifacts)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  cache: Schema.optionalKey(ProjectCache),
  environment: Schema.optionalKey(ProjectEnvironment),
  serviceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  timeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
  ),
  queuedTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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
  vpcConfig: Schema.optionalKey(VpcConfig),
  badgeEnabled: Schema.optionalKey(Schema.Boolean),
  logsConfig: Schema.optionalKey(LogsConfig),
  fileSystemLocations: Schema.optionalKey(
    Schema.Array(ProjectFileSystemLocation),
  ),
  buildBatchConfig: Schema.optionalKey(ProjectBuildBatchConfig),
  concurrentBuildLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  autoRetryLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type UpdateProjectOutput = { readonly project?: Project };

export const UpdateProjectOutput = Schema.Struct({
  project: Schema.optionalKey(Project),
});

export type UpdateProjectVisibilityInput = {
  readonly projectArn: string;
  readonly projectVisibility: ProjectVisibilityType;
  readonly resourceAccessRole?: string;
};

export const UpdateProjectVisibilityInput = Schema.Struct({
  projectArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  projectVisibility: ProjectVisibilityType,
  resourceAccessRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type UpdateProjectVisibilityOutput = {
  readonly projectArn?: string;
  readonly publicProjectAlias?: string;
  readonly projectVisibility?: ProjectVisibilityType;
};

export const UpdateProjectVisibilityOutput = Schema.Struct({
  projectArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  publicProjectAlias: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  projectVisibility: Schema.optionalKey(ProjectVisibilityType),
});

export type UpdateReportGroupInput = {
  readonly arn: string;
  readonly exportConfig?: ReportExportConfig;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const UpdateReportGroupInput = Schema.Struct({
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  exportConfig: Schema.optionalKey(ReportExportConfig),
  tags: Schema.optionalKey(
    Schema.Array(Tag)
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

export type UpdateReportGroupOutput = { readonly reportGroup?: ReportGroup };

export const UpdateReportGroupOutput = Schema.Struct({
  reportGroup: Schema.optionalKey(ReportGroup),
});

export type UpdateWebhookInput = {
  readonly projectName: string;
  readonly branchFilter?: string;
  readonly rotateSecret?: boolean;
  readonly filterGroups?: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<WebhookFilter>
  >;
  readonly buildType?: WebhookBuildType;
  readonly pullRequestBuildPolicy?: PullRequestBuildPolicy;
};

export const UpdateWebhookInput = Schema.Struct({
  projectName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$",
      }),
    ),
  branchFilter: Schema.optionalKey(Schema.String),
  rotateSecret: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  filterGroups: Schema.optionalKey(Schema.Array(Schema.Array(WebhookFilter))),
  buildType: Schema.optionalKey(WebhookBuildType),
  pullRequestBuildPolicy: Schema.optionalKey(PullRequestBuildPolicy),
});

export type UpdateWebhookOutput = { readonly webhook?: Webhook };

export const UpdateWebhookOutput = Schema.Struct({
  webhook: Schema.optionalKey(Webhook),
});
