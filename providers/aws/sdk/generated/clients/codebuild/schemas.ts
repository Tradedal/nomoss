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
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,127}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$", "u")),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const AccountLimitExceededException = InvalidInputException;

export type AccountLimitExceededException =
  typeof AccountLimitExceededException.Type;

export const ResourceAlreadyExistsException = InvalidInputException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const OAuthProviderException = InvalidInputException;

export type OAuthProviderException = typeof OAuthProviderException.Type;

export const ResourceNotFoundException = InvalidInputException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ListCuratedEnvironmentImagesInput =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type ListCuratedEnvironmentImagesInput =
  typeof ListCuratedEnvironmentImagesInput.Type;

export const ListSourceCredentialsInput = ListCuratedEnvironmentImagesInput;

export type ListSourceCredentialsInput = typeof ListSourceCredentialsInput.Type;

export const AccountSuspendedException = InvalidInputException;

export type AccountSuspendedException = typeof AccountSuspendedException.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const FleetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "FleetName" }),
  ),
);

export type FleetName = typeof FleetName.Type;

export const EnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WINDOWS_CONTAINER"),
    Literal("LINUX_CONTAINER"),
    Literal("LINUX_GPU_CONTAINER"),
    Literal("ARM_CONTAINER"),
    Literal("WINDOWS_SERVER_2019_CONTAINER"),
    Literal("WINDOWS_SERVER_2022_CONTAINER"),
    Literal("LINUX_LAMBDA_CONTAINER"),
    Literal("ARM_LAMBDA_CONTAINER"),
    Literal("LINUX_EC2"),
    Literal("ARM_EC2"),
    Literal("WINDOWS_EC2"),
    Literal("MAC_ARM"),
    Literal("ARM_LAMBDA_MICROVM"),
  ]).annotate({ identifier: "EnvironmentType" }),
);

export type EnvironmentType = typeof EnvironmentType.Type;

export const ComputeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BUILD_GENERAL1_SMALL"),
    Literal("BUILD_GENERAL1_MEDIUM"),
    Literal("BUILD_GENERAL1_LARGE"),
    Literal("BUILD_GENERAL1_XLARGE"),
    Literal("BUILD_GENERAL1_2XLARGE"),
    Literal("BUILD_LAMBDA_1GB"),
    Literal("BUILD_LAMBDA_2GB"),
    Literal("BUILD_LAMBDA_4GB"),
    Literal("BUILD_LAMBDA_8GB"),
    Literal("BUILD_LAMBDA_10GB"),
    Literal("ATTRIBUTE_BASED_COMPUTE"),
    Literal("CUSTOM_INSTANCE_TYPE"),
    Literal("BUILD_MICROVM_BASE_512MB"),
    Literal("BUILD_MICROVM_BASE_1GB"),
    Literal("BUILD_MICROVM_BASE_2GB"),
    Literal("BUILD_MICROVM_BASE_4GB"),
    Literal("BUILD_MICROVM_BASE_8GB"),
  ]).annotate({ identifier: "ComputeType" }),
);

export type ComputeType = typeof ComputeType.Type;

export const FleetOverflowBehavior = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("QUEUE"), Literal("ON_DEMAND")]).annotate({
    identifier: "FleetOverflowBehavior",
  }),
);

export type FleetOverflowBehavior = typeof FleetOverflowBehavior.Type;

export const ProjectName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(150),
    schemaPattern_2.annotate({ identifier: "ProjectName" }),
  ),
);

export type ProjectName = typeof ProjectName.Type;

export const ProjectDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "ProjectDescription" }),
  ),
);

export type ProjectDescription = typeof ProjectDescription.Type;

export const ProjectSourceVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceIdentifier: Schema_String,
    sourceVersion: Schema_String,
  }).annotate({ identifier: "ProjectSourceVersion" }),
);

export type ProjectSourceVersion = typeof ProjectSourceVersion.Type;

export const ReportGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(128).annotate({ identifier: "ReportGroupName" }),
  ),
);

export type ReportGroupName = typeof ReportGroupName.Type;

export const ReportType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TEST"), Literal("CODE_COVERAGE")]).annotate({
    identifier: "ReportType",
  }),
);

export type ReportType = typeof ReportType.Type;

export const WebhookBuildType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BUILD"),
    Literal("BUILD_BATCH"),
    Literal("RUNNER_BUILDKITE_BUILD"),
  ]).annotate({ identifier: "WebhookBuildType" }),
);

export type WebhookBuildType = typeof WebhookBuildType.Type;

export const SortOrderType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrderType",
  }),
);

export type SortOrderType = typeof SortOrderType.Type;

export const ReportCodeCoverageSortByType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("LINE_COVERAGE_PERCENTAGE"), Literal("FILE_PATH")]).annotate(
      { identifier: "ReportCodeCoverageSortByType" },
    ),
);

export type ReportCodeCoverageSortByType =
  typeof ReportCodeCoverageSortByType.Type;

export const TestCaseFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(Schema_String),
    keyword: optionalKey(Schema_String),
  }).annotate({ identifier: "TestCaseFilter" }),
);

export type TestCaseFilter = typeof TestCaseFilter.Type;

export const ReportGroupTrendFieldType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PASS_RATE"),
    Literal("DURATION"),
    Literal("TOTAL"),
    Literal("LINE_COVERAGE"),
    Literal("LINES_COVERED"),
    Literal("LINES_MISSED"),
    Literal("BRANCH_COVERAGE"),
    Literal("BRANCHES_COVERED"),
    Literal("BRANCHES_MISSED"),
  ]).annotate({ identifier: "ReportGroupTrendFieldType" }),
);

export type ReportGroupTrendFieldType = typeof ReportGroupTrendFieldType.Type;

export const ReportGroupTrendStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    average: optionalKey(Schema_String),
    max: optionalKey(Schema_String),
    min: optionalKey(Schema_String),
  }).annotate({ identifier: "ReportGroupTrendStats" }),
);

export type ReportGroupTrendStats = typeof ReportGroupTrendStats.Type;

export const SensitiveNonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1).annotate({ identifier: "SensitiveNonEmptyString" }),
  ),
);

export type SensitiveNonEmptyString = typeof SensitiveNonEmptyString.Type;

export const ServerType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GITHUB"),
    Literal("BITBUCKET"),
    Literal("GITHUB_ENTERPRISE"),
    Literal("GITLAB"),
    Literal("GITLAB_SELF_MANAGED"),
  ]).annotate({ identifier: "ServerType" }),
);

export type ServerType = typeof ServerType.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OAUTH"),
    Literal("BASIC_AUTH"),
    Literal("PERSONAL_ACCESS_TOKEN"),
    Literal("CODECONNECTIONS"),
    Literal("SECRETS_MANAGER"),
  ]).annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const FleetSortByType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NAME"),
    Literal("CREATED_TIME"),
    Literal("LAST_MODIFIED_TIME"),
  ]).annotate({ identifier: "FleetSortByType" }),
);

export type FleetSortByType = typeof FleetSortByType.Type;

export const ProjectSortByType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NAME"),
    Literal("CREATED_TIME"),
    Literal("LAST_MODIFIED_TIME"),
  ]).annotate({ identifier: "ProjectSortByType" }),
);

export type ProjectSortByType = typeof ProjectSortByType.Type;

export const ReportGroupSortByType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NAME"),
    Literal("CREATED_TIME"),
    Literal("LAST_MODIFIED_TIME"),
  ]).annotate({ identifier: "ReportGroupSortByType" }),
);

export type ReportGroupSortByType = typeof ReportGroupSortByType.Type;

export const SharedResourceSortByType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ARN"), Literal("MODIFIED_TIME")]).annotate({
    identifier: "SharedResourceSortByType",
  }),
);

export type SharedResourceSortByType = typeof SharedResourceSortByType.Type;

export const RetryBuildBatchType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RETRY_ALL_BUILDS"), Literal("RETRY_FAILED_BUILDS")]).annotate(
    { identifier: "RetryBuildBatchType" },
  ),
);

export type RetryBuildBatchType = typeof RetryBuildBatchType.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CODECOMMIT"),
    Literal("CODEPIPELINE"),
    Literal("GITHUB"),
    Literal("GITLAB"),
    Literal("GITLAB_SELF_MANAGED"),
    Literal("S3"),
    Literal("BITBUCKET"),
    Literal("GITHUB_ENTERPRISE"),
    Literal("NO_SOURCE"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const GitSubmodulesConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fetchSubmodules: Schema_Boolean,
  }).annotate({ identifier: "GitSubmodulesConfig" }),
);

export type GitSubmodulesConfig = typeof GitSubmodulesConfig.Type;

export const BuildStatusConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    context: optionalKey(Schema_String),
    targetUrl: optionalKey(Schema_String),
  }).annotate({ identifier: "BuildStatusConfig" }),
);

export type BuildStatusConfig = typeof BuildStatusConfig.Type;

export const ImagePullCredentialsType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CODEBUILD"), Literal("SERVICE_ROLE")]).annotate({
    identifier: "ImagePullCredentialsType",
  }),
);

export type ImagePullCredentialsType = typeof ImagePullCredentialsType.Type;

export const ProjectFleet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fleetArn: optionalKey(Schema_String),
  }).annotate({ identifier: "ProjectFleet" }),
);

export type ProjectFleet = typeof ProjectFleet.Type;

export const HostKernel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LINUX_KERNEL_4"),
    Literal("LINUX_KERNEL_6"),
    Literal("LINUX_KERNEL_LATEST"),
  ]).annotate({ identifier: "HostKernel" }),
);

export type HostKernel = typeof HostKernel.Type;

export const CommandType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SHELL").annotate({ identifier: "CommandType" }),
);

export type CommandType = typeof CommandType.Type;

export const SSMSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: optionalKey(Schema_String),
    tokenValue: optionalKey(Schema_String),
    streamUrl: optionalKey(Schema_String),
  }).annotate({ identifier: "SSMSession" }),
);

export type SSMSession = typeof SSMSession.Type;

export const ProjectVisibilityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLIC_READ"), Literal("PRIVATE")]).annotate({
    identifier: "ProjectVisibilityType",
  }),
);

export type ProjectVisibilityType = typeof ProjectVisibilityType.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("FAULT"),
    Literal("TIMED_OUT"),
    Literal("IN_PROGRESS"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const AutoRetryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoRetryLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    autoRetryNumber: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nextAutoRetry: optionalKey(Schema_String),
    previousAutoRetry: optionalKey(Schema_String),
  }).annotate({ identifier: "AutoRetryConfig" }),
);

export type AutoRetryConfig = typeof AutoRetryConfig.Type;

export const ProjectBadge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    badgeEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    badgeRequestUrl: optionalKey(Schema_String),
  }).annotate({ identifier: "ProjectBadge" }),
);

export type ProjectBadge = typeof ProjectBadge.Type;

export const ReportGroupStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DELETING")]).annotate({
    identifier: "ReportGroupStatusType",
  }),
);

export type ReportGroupStatusType = typeof ReportGroupStatusType.Type;

export const ReportStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GENERATING"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("INCOMPLETE"),
    Literal("DELETING"),
  ]).annotate({ identifier: "ReportStatusType" }),
);

export type ReportStatusType = typeof ReportStatusType.Type;

export const CodeCoverageReportSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lineCoveragePercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    linesCovered: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    linesMissed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    branchCoveragePercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    branchesCovered: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    branchesMissed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "CodeCoverageReportSummary" }),
);

export type CodeCoverageReportSummary = typeof CodeCoverageReportSummary.Type;

export const MachineType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("GENERAL"), Literal("NVME")]).annotate({
    identifier: "MachineType",
  }),
);

export type MachineType = typeof MachineType.Type;

export const FleetScalingType = /* @__PURE__ */ initializeSchema(() =>
  Literal("TARGET_TRACKING_SCALING").annotate({
    identifier: "FleetScalingType",
  }),
);

export type FleetScalingType = typeof FleetScalingType.Type;

export const FleetProxyRuleBehavior = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOW_ALL"), Literal("DENY_ALL")]).annotate({
    identifier: "FleetProxyRuleBehavior",
  }),
);

export type FleetProxyRuleBehavior = typeof FleetProxyRuleBehavior.Type;

export const KeyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(127),
    schemaPattern_3.annotate({ identifier: "KeyInput" }),
  ),
);

export type KeyInput = typeof KeyInput.Type;

export const ValueInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "ValueInput" }),
  ),
);

export type ValueInput = typeof ValueInput.Type;

export const ArtifactsType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CODEPIPELINE"),
    Literal("S3"),
    Literal("NO_ARTIFACTS"),
  ]).annotate({ identifier: "ArtifactsType" }),
);

export type ArtifactsType = typeof ArtifactsType.Type;

export const ArtifactNamespace = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("BUILD_ID")]).annotate({
    identifier: "ArtifactNamespace",
  }),
);

export type ArtifactNamespace = typeof ArtifactNamespace.Type;

export const ArtifactPackaging = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("ZIP")]).annotate({
    identifier: "ArtifactPackaging",
  }),
);

export type ArtifactPackaging = typeof ArtifactPackaging.Type;

export const BucketOwnerAccess = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("READ_ONLY"), Literal("FULL")]).annotate({
    identifier: "BucketOwnerAccess",
  }),
);

export type BucketOwnerAccess = typeof BucketOwnerAccess.Type;

export const CacheType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NO_CACHE"), Literal("S3"), Literal("LOCAL")]).annotate({
    identifier: "CacheType",
  }),
);

export type CacheType = typeof CacheType.Type;

export const CacheMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LOCAL_DOCKER_LAYER_CACHE"),
    Literal("LOCAL_SOURCE_CACHE"),
    Literal("LOCAL_CUSTOM_CACHE"),
  ]).annotate({ identifier: "CacheMode" }),
);

export type CacheMode = typeof CacheMode.Type;

export const FileSystemType = /* @__PURE__ */ initializeSchema(() =>
  Literal("EFS").annotate({ identifier: "FileSystemType" }),
);

export type FileSystemType = typeof FileSystemType.Type;

export const BatchReportModeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REPORT_INDIVIDUAL_BUILDS"),
    Literal("REPORT_AGGREGATED_BATCH"),
  ]).annotate({ identifier: "BatchReportModeType" }),
);

export type BatchReportModeType = typeof BatchReportModeType.Type;

export const ReportExportConfigType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("S3"), Literal("NO_EXPORT")]).annotate({
    identifier: "ReportExportConfigType",
  }),
);

export type ReportExportConfigType = typeof ReportExportConfigType.Type;

export const WebhookFilterType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EVENT"),
    Literal("BASE_REF"),
    Literal("HEAD_REF"),
    Literal("ACTOR_ACCOUNT_ID"),
    Literal("FILE_PATH"),
    Literal("COMMIT_MESSAGE"),
    Literal("WORKFLOW_NAME"),
    Literal("TAG_NAME"),
    Literal("RELEASE_NAME"),
    Literal("REPOSITORY_NAME"),
    Literal("ORGANIZATION_NAME"),
  ]).annotate({ identifier: "WebhookFilterType" }),
);

export type WebhookFilterType = typeof WebhookFilterType.Type;

export const WebhookScopeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GITHUB_ORGANIZATION"),
    Literal("GITHUB_GLOBAL"),
    Literal("GITLAB_GROUP"),
  ]).annotate({ identifier: "WebhookScopeType" }),
);

export type WebhookScopeType = typeof WebhookScopeType.Type;

export const PullRequestBuildCommentApproval = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("DISABLED"),
      Literal("ALL_PULL_REQUESTS"),
      Literal("FORK_PULL_REQUESTS"),
    ]).annotate({ identifier: "PullRequestBuildCommentApproval" }),
);

export type PullRequestBuildCommentApproval =
  typeof PullRequestBuildCommentApproval.Type;

export const PullRequestBuildApproverRole = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("GITHUB_READ"),
      Literal("GITHUB_TRIAGE"),
      Literal("GITHUB_WRITE"),
      Literal("GITHUB_MAINTAIN"),
      Literal("GITHUB_ADMIN"),
      Literal("GITLAB_GUEST"),
      Literal("GITLAB_PLANNER"),
      Literal("GITLAB_REPORTER"),
      Literal("GITLAB_DEVELOPER"),
      Literal("GITLAB_MAINTAINER"),
      Literal("GITLAB_OWNER"),
      Literal("BITBUCKET_READ"),
      Literal("BITBUCKET_WRITE"),
      Literal("BITBUCKET_ADMIN"),
    ]).annotate({ identifier: "PullRequestBuildApproverRole" }),
);

export type PullRequestBuildApproverRole =
  typeof PullRequestBuildApproverRole.Type;

export const WebhookStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATE_FAILED"),
    Literal("ACTIVE"),
    Literal("DELETING"),
  ]).annotate({ identifier: "WebhookStatus" }),
);

export type WebhookStatus = typeof WebhookStatus.Type;

export const PlatformType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DEBIAN"),
    Literal("AMAZON_LINUX"),
    Literal("UBUNTU"),
    Literal("WINDOWS_SERVER"),
    Literal("ARM_LAMBDA_MICROVM"),
  ]).annotate({ identifier: "PlatformType" }),
);

export type PlatformType = typeof PlatformType.Type;

export const EnvironmentVariableType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PLAINTEXT"),
    Literal("PARAMETER_STORE"),
    Literal("SECRETS_MANAGER"),
  ]).annotate({ identifier: "EnvironmentVariableType" }),
);

export type EnvironmentVariableType = typeof EnvironmentVariableType.Type;

export const SourceAuthType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OAUTH"),
    Literal("CODECONNECTIONS"),
    Literal("SECRETS_MANAGER"),
  ]).annotate({ identifier: "SourceAuthType" }),
);

export type SourceAuthType = typeof SourceAuthType.Type;

export const CredentialProviderType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SECRETS_MANAGER").annotate({ identifier: "CredentialProviderType" }),
);

export type CredentialProviderType = typeof CredentialProviderType.Type;

export const BuildBatchPhaseType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("DOWNLOAD_BATCHSPEC"),
    Literal("IN_PROGRESS"),
    Literal("COMBINE_ARTIFACTS"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "BuildBatchPhaseType" }),
);

export type BuildBatchPhaseType = typeof BuildBatchPhaseType.Type;

export const PhaseContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "PhaseContext" }),
);

export type PhaseContext = typeof PhaseContext.Type;

export const BuildPhaseType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("QUEUED"),
    Literal("PROVISIONING"),
    Literal("DOWNLOAD_SOURCE"),
    Literal("INSTALL"),
    Literal("PRE_BUILD"),
    Literal("BUILD"),
    Literal("POST_BUILD"),
    Literal("UPLOAD_ARTIFACTS"),
    Literal("FINALIZING"),
    Literal("COMPLETED"),
  ]).annotate({ identifier: "BuildPhaseType" }),
);

export type BuildPhaseType = typeof BuildPhaseType.Type;

export const FleetStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("UPDATING"),
    Literal("ROTATING"),
    Literal("PENDING_DELETION"),
    Literal("DELETING"),
    Literal("CREATE_FAILED"),
    Literal("UPDATE_ROLLBACK_FAILED"),
    Literal("ACTIVE"),
  ]).annotate({ identifier: "FleetStatusCode" }),
);

export type FleetStatusCode = typeof FleetStatusCode.Type;

export const FleetContextCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_FAILED"),
    Literal("UPDATE_FAILED"),
    Literal("ACTION_REQUIRED"),
    Literal("PENDING_DELETION"),
    Literal("INSUFFICIENT_CAPACITY"),
  ]).annotate({ identifier: "FleetContextCode" }),
);

export type FleetContextCode = typeof FleetContextCode.Type;

export const ReportStatusCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(isInt()),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ReportStatusCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReportStatusCounts = typeof ReportStatusCounts.Type;

export const FleetScalingMetricType = /* @__PURE__ */ initializeSchema(() =>
  Literal("FLEET_UTILIZATION_RATE").annotate({
    identifier: "FleetScalingMetricType",
  }),
);

export type FleetScalingMetricType = typeof FleetScalingMetricType.Type;

export const FleetProxyRuleType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DOMAIN"), Literal("IP")]).annotate({
    identifier: "FleetProxyRuleType",
  }),
);

export type FleetProxyRuleType = typeof FleetProxyRuleType.Type;

export const FleetProxyRuleEffectType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOW"), Literal("DENY")]).annotate({
    identifier: "FleetProxyRuleEffectType",
  }),
);

export type FleetProxyRuleEffectType = typeof FleetProxyRuleEffectType.Type;

export const DockerServerStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "DockerServerStatus" }),
);

export type DockerServerStatus = typeof DockerServerStatus.Type;

export const LogsConfigStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "LogsConfigStatusType",
  }),
);

export type LogsConfigStatusType = typeof LogsConfigStatusType.Type;

export const ReportPackagingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ZIP"), Literal("NONE")]).annotate({
    identifier: "ReportPackagingType",
  }),
);

export type ReportPackagingType = typeof ReportPackagingType.Type;

export const LanguageType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("JAVA"),
    Literal("PYTHON"),
    Literal("NODE_JS"),
    Literal("RUBY"),
    Literal("GOLANG"),
    Literal("DOCKER"),
    Literal("ANDROID"),
    Literal("DOTNET"),
    Literal("BASE"),
    Literal("PHP"),
  ]).annotate({ identifier: "LanguageType" }),
);

export type LanguageType = typeof LanguageType.Type;

export const EnvironmentImage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    description: optionalKey(Schema_String),
    versions: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EnvironmentImage" }),
);

export type EnvironmentImage = typeof EnvironmentImage.Type;

export const BatchDeleteBuildsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ids: Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
  }),
);

export type BatchDeleteBuildsInput = typeof BatchDeleteBuildsInput.Type;

export const BatchGetBuildBatchesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ids: Schema_Array(NonEmptyString).check(isMinLength(0), isMaxLength(100)),
  }),
);

export type BatchGetBuildBatchesInput = typeof BatchGetBuildBatchesInput.Type;

export const BatchGetBuildsInput = BatchDeleteBuildsInput;

export type BatchGetBuildsInput = typeof BatchGetBuildsInput.Type;

export const BatchGetCommandExecutionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sandboxId: NonEmptyString,
      commandExecutionIds: Schema_Array(NonEmptyString).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type BatchGetCommandExecutionsInput =
  typeof BatchGetCommandExecutionsInput.Type;

export const BatchGetFleetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    names: Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
  }),
);

export type BatchGetFleetsInput = typeof BatchGetFleetsInput.Type;

export const BatchGetProjectsInput = BatchGetFleetsInput;

export type BatchGetProjectsInput = typeof BatchGetProjectsInput.Type;

export const BatchGetReportGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportGroupArns: Schema_Array(NonEmptyString).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type BatchGetReportGroupsInput = typeof BatchGetReportGroupsInput.Type;

export const BatchGetReportsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportArns: Schema_Array(NonEmptyString).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type BatchGetReportsInput = typeof BatchGetReportsInput.Type;

export const BatchGetSandboxesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ids: Schema_Array(NonEmptyString),
  }),
);

export type BatchGetSandboxesInput = typeof BatchGetSandboxesInput.Type;

export const DeleteBuildBatchInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: NonEmptyString,
  }),
);

export type DeleteBuildBatchInput = typeof DeleteBuildBatchInput.Type;

export const DeleteFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: NonEmptyString,
  }),
);

export type DeleteFleetInput = typeof DeleteFleetInput.Type;

export const DeleteProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: NonEmptyString,
  }),
);

export type DeleteProjectInput = typeof DeleteProjectInput.Type;

export const DeleteReportInput = DeleteFleetInput;

export type DeleteReportInput = typeof DeleteReportInput.Type;

export const DeleteReportGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: NonEmptyString,
    deleteReports: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteReportGroupInput = typeof DeleteReportGroupInput.Type;

export const DeleteResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: NonEmptyString,
  }),
);

export type DeleteResourcePolicyInput = typeof DeleteResourcePolicyInput.Type;

export const DeleteSourceCredentialsInput = DeleteFleetInput;

export type DeleteSourceCredentialsInput =
  typeof DeleteSourceCredentialsInput.Type;

export const DeleteSourceCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(NonEmptyString),
    }),
);

export type DeleteSourceCredentialsOutput =
  typeof DeleteSourceCredentialsOutput.Type;

export const GetResourcePolicyInput = DeleteResourcePolicyInput;

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policy: optionalKey(NonEmptyString),
  }),
);

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutput.Type;

export const ImportSourceCredentialsOutput = DeleteSourceCredentialsOutput;

export type ImportSourceCredentialsOutput =
  typeof ImportSourceCredentialsOutput.Type;

export const InvalidateProjectCacheInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectName: NonEmptyString,
    }),
);

export type InvalidateProjectCacheInput =
  typeof InvalidateProjectCacheInput.Type;

export const ListBuildBatchesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ids: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(0), isMaxLength(100)),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListBuildBatchesOutput = typeof ListBuildBatchesOutput.Type;

export const ListBuildBatchesForProjectOutput = ListBuildBatchesOutput;

export type ListBuildBatchesForProjectOutput =
  typeof ListBuildBatchesForProjectOutput.Type;

export const ListBuildsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ids: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListBuildsOutput = typeof ListBuildsOutput.Type;

export const ListBuildsForProjectOutput = ListBuildsOutput;

export type ListBuildsForProjectOutput = typeof ListBuildsForProjectOutput.Type;

export const ListFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    fleets: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type ListFleetsOutput = typeof ListFleetsOutput.Type;

export const ListProjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    projects: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type ListProjectsOutput = typeof ListProjectsOutput.Type;

export const ListReportGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    reportGroups: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type ListReportGroupsOutput = typeof ListReportGroupsOutput.Type;

export const ListReportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    reports: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type ListReportsOutput = typeof ListReportsOutput.Type;

export const ListReportsForReportGroupOutput = ListReportsOutput;

export type ListReportsForReportGroupOutput =
  typeof ListReportsForReportGroupOutput.Type;

export const ListSandboxesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ids: optionalKey(Schema_Array(NonEmptyString)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListSandboxesOutput = typeof ListSandboxesOutput.Type;

export const ListSandboxesForProjectOutput = ListSandboxesOutput;

export type ListSandboxesForProjectOutput =
  typeof ListSandboxesForProjectOutput.Type;

export const ListSharedProjectsOutput = ListProjectsOutput;

export type ListSharedProjectsOutput = typeof ListSharedProjectsOutput.Type;

export const ListSharedReportGroupsOutput = ListReportGroupsOutput;

export type ListSharedReportGroupsOutput =
  typeof ListSharedReportGroupsOutput.Type;

export const PutResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policy: NonEmptyString,
    resourceArn: NonEmptyString,
  }),
);

export type PutResourcePolicyInput = typeof PutResourcePolicyInput.Type;

export const PutResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(NonEmptyString),
  }),
);

export type PutResourcePolicyOutput = typeof PutResourcePolicyOutput.Type;

export const RetryBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    idempotencyToken: optionalKey(Schema_String),
  }),
);

export type RetryBuildInput = typeof RetryBuildInput.Type;

export const StartSandboxInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: optionalKey(NonEmptyString),
    idempotencyToken: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
  }),
);

export type StartSandboxInput = typeof StartSandboxInput.Type;

export const StartSandboxConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sandboxId: NonEmptyString,
    }),
);

export type StartSandboxConnectionInput =
  typeof StartSandboxConnectionInput.Type;

export const StopBuildInput = DeleteBuildBatchInput;

export type StopBuildInput = typeof StopBuildInput.Type;

export const StopBuildBatchInput = DeleteBuildBatchInput;

export type StopBuildBatchInput = typeof StopBuildBatchInput.Type;

export const StopSandboxInput = DeleteBuildBatchInput;

export type StopSandboxInput = typeof StopSandboxInput.Type;

export const BuildNotDeleted = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    statusCode: optionalKey(Schema_String),
  }).annotate({ identifier: "BuildNotDeleted" }),
);

export type BuildNotDeleted = typeof BuildNotDeleted.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcId: optionalKey(NonEmptyString),
    subnets: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(0), isMaxLength(16)),
    ),
    securityGroupIds: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(0), isMaxLength(5)),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const CodeCoverage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    reportARN: optionalKey(NonEmptyString),
    filePath: optionalKey(NonEmptyString),
    lineCoveragePercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    linesCovered: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    linesMissed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    branchCoveragePercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    branchesCovered: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    branchesMissed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    expired: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CodeCoverage" }),
);

export type CodeCoverage = typeof CodeCoverage.Type;

export const TestCase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportArn: optionalKey(NonEmptyString),
    testRawDataPath: optionalKey(Schema_String),
    prefix: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    durationInNanoSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    message: optionalKey(Schema_String),
    expired: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    testSuiteName: optionalKey(Schema_String),
  }).annotate({ identifier: "TestCase" }),
);

export type TestCase = typeof TestCase.Type;

export const ReportWithRawData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportArn: optionalKey(NonEmptyString),
    data: optionalKey(Schema_String),
  }).annotate({ identifier: "ReportWithRawData" }),
);

export type ReportWithRawData = typeof ReportWithRawData.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetId: optionalKey(NonEmptyString),
    networkInterfaceId: optionalKey(NonEmptyString),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const ExportedEnvironmentVariable = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(NonEmptyString),
      value: optionalKey(Schema_String),
    }).annotate({ identifier: "ExportedEnvironmentVariable" }),
);

export type ExportedEnvironmentVariable =
  typeof ExportedEnvironmentVariable.Type;

export const DebugSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionEnabled: optionalKey(Schema_Boolean),
    sessionTarget: optionalKey(NonEmptyString),
  }).annotate({ identifier: "DebugSession" }),
);

export type DebugSession = typeof DebugSession.Type;

export const BatchRestrictions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maximumBuildsAllowed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    computeTypesAllowed: optionalKey(Schema_Array(NonEmptyString)),
    fleetsAllowed: optionalKey(Schema_Array(NonEmptyString)),
  }).annotate({ identifier: "BatchRestrictions" }),
);

export type BatchRestrictions = typeof BatchRestrictions.Type;

export const DeleteWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: ProjectName,
  }),
);

export type DeleteWebhookInput = typeof DeleteWebhookInput.Type;

export const ListBuildsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortOrder: optionalKey(SortOrderType),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListBuildsInput = typeof ListBuildsInput.Type;

export const ListBuildsForProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: NonEmptyString,
    sortOrder: optionalKey(SortOrderType),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListBuildsForProjectInput = typeof ListBuildsForProjectInput.Type;

export const ListCommandExecutionsForSandboxInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sandboxId: NonEmptyString,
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
      sortOrder: optionalKey(SortOrderType),
      nextToken: optionalKey(Schema_String.annotate({ format: "password" })),
    }),
  );

export type ListCommandExecutionsForSandboxInput =
  typeof ListCommandExecutionsForSandboxInput.Type;

export const ListSandboxesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    sortOrder: optionalKey(SortOrderType),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListSandboxesInput = typeof ListSandboxesInput.Type;

export const ListSandboxesForProjectInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectName: NonEmptyString,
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
      sortOrder: optionalKey(SortOrderType),
      nextToken: optionalKey(Schema_String.annotate({ format: "password" })),
    }),
);

export type ListSandboxesForProjectInput =
  typeof ListSandboxesForProjectInput.Type;

export const DescribeCodeCoveragesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportArn: NonEmptyString,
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
    sortOrder: optionalKey(SortOrderType),
    sortBy: optionalKey(ReportCodeCoverageSortByType),
    minLineCoveragePercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    maxLineCoveragePercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeCodeCoveragesInput = typeof DescribeCodeCoveragesInput.Type;

export const DescribeTestCasesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportArn: Schema_String,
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
    filter: optionalKey(TestCaseFilter),
  }),
);

export type DescribeTestCasesInput = typeof DescribeTestCasesInput.Type;

export const GetReportGroupTrendInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportGroupArn: NonEmptyString,
    numOfReports: optionalKey(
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
    trendField: ReportGroupTrendFieldType,
  }),
);

export type GetReportGroupTrendInput = typeof GetReportGroupTrendInput.Type;

export const ImportSourceCredentialsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      username: optionalKey(NonEmptyString),
      token: SensitiveNonEmptyString,
      serverType: ServerType,
      authType: AuthType,
      shouldOverwrite: optionalKey(Schema_Boolean),
    }),
);

export type ImportSourceCredentialsInput =
  typeof ImportSourceCredentialsInput.Type;

export const SourceCredentialsInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(NonEmptyString),
    serverType: optionalKey(ServerType),
    authType: optionalKey(AuthType),
    resource: optionalKey(Schema_String),
  }).annotate({ identifier: "SourceCredentialsInfo" }),
);

export type SourceCredentialsInfo = typeof SourceCredentialsInfo.Type;

export const ListFleetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String.annotate({ format: "password" })),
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
    sortOrder: optionalKey(SortOrderType),
    sortBy: optionalKey(FleetSortByType),
  }),
);

export type ListFleetsInput = typeof ListFleetsInput.Type;

export const ListProjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortBy: optionalKey(ProjectSortByType),
    sortOrder: optionalKey(SortOrderType),
    nextToken: optionalKey(NonEmptyString),
  }),
);

export type ListProjectsInput = typeof ListProjectsInput.Type;

export const ListReportGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortOrder: optionalKey(SortOrderType),
    sortBy: optionalKey(ReportGroupSortByType),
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

export type ListReportGroupsInput = typeof ListReportGroupsInput.Type;

export const ListSharedProjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortBy: optionalKey(SharedResourceSortByType),
    sortOrder: optionalKey(SortOrderType),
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
    nextToken: optionalKey(NonEmptyString),
  }),
);

export type ListSharedProjectsInput = typeof ListSharedProjectsInput.Type;

export const ListSharedReportGroupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sortOrder: optionalKey(SortOrderType),
      sortBy: optionalKey(SharedResourceSortByType),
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

export type ListSharedReportGroupsInput =
  typeof ListSharedReportGroupsInput.Type;

export const RetryBuildBatchInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    idempotencyToken: optionalKey(Schema_String),
    retryType: optionalKey(RetryBuildBatchType),
  }),
);

export type RetryBuildBatchInput = typeof RetryBuildBatchInput.Type;

export const StartCommandExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sandboxId: NonEmptyString,
    command: SensitiveNonEmptyString,
    type: optionalKey(CommandType),
  }),
);

export type StartCommandExecutionInput = typeof StartCommandExecutionInput.Type;

export const StartSandboxConnectionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ssmSession: optionalKey(SSMSession),
    }),
);

export type StartSandboxConnectionOutput =
  typeof StartSandboxConnectionOutput.Type;

export const UpdateProjectVisibilityInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectArn: NonEmptyString,
      projectVisibility: ProjectVisibilityType,
      resourceAccessRole: optionalKey(NonEmptyString),
    }),
);

export type UpdateProjectVisibilityInput =
  typeof UpdateProjectVisibilityInput.Type;

export const UpdateProjectVisibilityOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectArn: optionalKey(NonEmptyString),
      publicProjectAlias: optionalKey(NonEmptyString),
      projectVisibility: optionalKey(ProjectVisibilityType),
    }),
);

export type UpdateProjectVisibilityOutput =
  typeof UpdateProjectVisibilityOutput.Type;

export const BuildBatchFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(StatusType),
  }).annotate({ identifier: "BuildBatchFilter" }),
);

export type BuildBatchFilter = typeof BuildBatchFilter.Type;

export const ReportFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ReportStatusType),
  }).annotate({ identifier: "ReportFilter" }),
);

export type ReportFilter = typeof ReportFilter.Type;

export const ComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vCpu: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    memory: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    disk: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    machineType: optionalKey(MachineType),
    instanceType: optionalKey(NonEmptyString),
  }).annotate({ identifier: "ComputeConfiguration" }),
);

export type ComputeConfiguration = typeof ComputeConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(KeyInput),
    value: optionalKey(ValueInput),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ResolvedArtifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(ArtifactsType),
    location: optionalKey(Schema_String),
    identifier: optionalKey(Schema_String),
  }).annotate({ identifier: "ResolvedArtifact" }),
);

export type ResolvedArtifact = typeof ResolvedArtifact.Type;

export const ProjectArtifacts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ArtifactsType,
    location: optionalKey(Schema_String),
    path: optionalKey(Schema_String),
    namespaceType: optionalKey(ArtifactNamespace),
    name: optionalKey(Schema_String),
    packaging: optionalKey(ArtifactPackaging),
    overrideArtifactName: optionalKey(Schema_Boolean),
    encryptionDisabled: optionalKey(Schema_Boolean),
    artifactIdentifier: optionalKey(Schema_String),
    bucketOwnerAccess: optionalKey(BucketOwnerAccess),
  }).annotate({ identifier: "ProjectArtifacts" }),
);

export type ProjectArtifacts = typeof ProjectArtifacts.Type;

export const BuildArtifacts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    location: optionalKey(Schema_String),
    sha256sum: optionalKey(Schema_String),
    md5sum: optionalKey(Schema_String),
    overrideArtifactName: optionalKey(Schema_Boolean),
    encryptionDisabled: optionalKey(Schema_Boolean),
    artifactIdentifier: optionalKey(Schema_String),
    bucketOwnerAccess: optionalKey(BucketOwnerAccess),
  }).annotate({ identifier: "BuildArtifacts" }),
);

export type BuildArtifacts = typeof BuildArtifacts.Type;

export const ProjectCache = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: CacheType,
    location: optionalKey(Schema_String),
    modes: optionalKey(Schema_Array(CacheMode)),
    cacheNamespace: optionalKey(Schema_String),
  }).annotate({ identifier: "ProjectCache" }),
);

export type ProjectCache = typeof ProjectCache.Type;

export const ProjectFileSystemLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(FileSystemType),
    location: optionalKey(Schema_String),
    mountPoint: optionalKey(Schema_String),
    identifier: optionalKey(Schema_String),
    mountOptions: optionalKey(Schema_String),
  }).annotate({ identifier: "ProjectFileSystemLocation" }),
);

export type ProjectFileSystemLocation = typeof ProjectFileSystemLocation.Type;

export const WebhookFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: WebhookFilterType,
    pattern: Schema_String,
    excludeMatchedPattern: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "WebhookFilter" }),
);

export type WebhookFilter = typeof WebhookFilter.Type;

export const ScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    domain: optionalKey(Schema_String),
    scope: WebhookScopeType,
  }).annotate({ identifier: "ScopeConfiguration" }),
);

export type ScopeConfiguration = typeof ScopeConfiguration.Type;

export const PullRequestBuildPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requiresCommentApproval: PullRequestBuildCommentApproval,
    approverRoles: optionalKey(Schema_Array(PullRequestBuildApproverRole)),
  }).annotate({ identifier: "PullRequestBuildPolicy" }),
);

export type PullRequestBuildPolicy = typeof PullRequestBuildPolicy.Type;

export const EnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: NonEmptyString,
    value: Schema_String,
    type: optionalKey(EnvironmentVariableType),
  }).annotate({ identifier: "EnvironmentVariable" }),
);

export type EnvironmentVariable = typeof EnvironmentVariable.Type;

export const SourceAuth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: SourceAuthType,
    resource: optionalKey(Schema_String),
  }).annotate({ identifier: "SourceAuth" }),
);

export type SourceAuth = typeof SourceAuth.Type;

export const RegistryCredential = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credential: NonEmptyString,
    credentialProvider: CredentialProviderType,
  }).annotate({ identifier: "RegistryCredential" }),
);

export type RegistryCredential = typeof RegistryCredential.Type;

export const BuildBatchPhase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    phaseType: optionalKey(BuildBatchPhaseType),
    phaseStatus: optionalKey(StatusType),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    durationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    contexts: optionalKey(Schema_Array(PhaseContext)),
  }).annotate({ identifier: "BuildBatchPhase" }),
);

export type BuildBatchPhase = typeof BuildBatchPhase.Type;

export const SandboxSessionPhase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    phaseType: optionalKey(Schema_String),
    phaseStatus: optionalKey(StatusType),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    durationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    contexts: optionalKey(Schema_Array(PhaseContext)),
  }).annotate({ identifier: "SandboxSessionPhase" }),
);

export type SandboxSessionPhase = typeof SandboxSessionPhase.Type;

export const BuildPhase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    phaseType: optionalKey(BuildPhaseType),
    phaseStatus: optionalKey(StatusType),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    durationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    contexts: optionalKey(Schema_Array(PhaseContext)),
  }).annotate({ identifier: "BuildPhase" }),
);

export type BuildPhase = typeof BuildPhase.Type;

export const FleetStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: optionalKey(FleetStatusCode),
    context: optionalKey(FleetContextCode),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "FleetStatus" }),
);

export type FleetStatus = typeof FleetStatus.Type;

export const TestReportSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    total: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    statusCounts: ReportStatusCounts,
    durationInNanoSeconds: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
    ),
  }).annotate({ identifier: "TestReportSummary" }),
);

export type TestReportSummary = typeof TestReportSummary.Type;

export const TargetTrackingScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metricType: optionalKey(FleetScalingMetricType),
      targetValue: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "TargetTrackingScalingConfiguration" }),
  );

export type TargetTrackingScalingConfiguration =
  typeof TargetTrackingScalingConfiguration.Type;

export const FleetProxyRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: FleetProxyRuleType,
    effect: FleetProxyRuleEffectType,
    entities: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "FleetProxyRule" }),
);

export type FleetProxyRule = typeof FleetProxyRule.Type;

export const DockerServer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    computeType: ComputeType,
    securityGroupIds: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(0), isMaxLength(5)),
    ),
    status: optionalKey(DockerServerStatus),
  }).annotate({ identifier: "DockerServer" }),
);

export type DockerServer = typeof DockerServer.Type;

export const CloudWatchLogsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: LogsConfigStatusType,
    groupName: optionalKey(Schema_String),
    streamName: optionalKey(Schema_String),
  }).annotate({ identifier: "CloudWatchLogsConfig" }),
);

export type CloudWatchLogsConfig = typeof CloudWatchLogsConfig.Type;

export const S3LogsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: LogsConfigStatusType,
    location: optionalKey(Schema_String),
    encryptionDisabled: optionalKey(Schema_Boolean),
    bucketOwnerAccess: optionalKey(BucketOwnerAccess),
  }).annotate({ identifier: "S3LogsConfig" }),
);

export type S3LogsConfig = typeof S3LogsConfig.Type;

export const S3ReportExportConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: optionalKey(NonEmptyString),
    bucketOwner: optionalKey(Schema_String),
    path: optionalKey(Schema_String),
    packaging: optionalKey(ReportPackagingType),
    encryptionKey: optionalKey(NonEmptyString),
    encryptionDisabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "S3ReportExportConfig" }),
);

export type S3ReportExportConfig = typeof S3ReportExportConfig.Type;

export const EnvironmentLanguage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    language: optionalKey(LanguageType),
    images: optionalKey(Schema_Array(EnvironmentImage)),
  }).annotate({ identifier: "EnvironmentLanguage" }),
);

export type EnvironmentLanguage = typeof EnvironmentLanguage.Type;

export const BatchDeleteBuildsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    buildsDeleted: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
    buildsNotDeleted: optionalKey(Schema_Array(BuildNotDeleted)),
  }),
);

export type BatchDeleteBuildsOutput = typeof BatchDeleteBuildsOutput.Type;

export const DeleteBuildBatchOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: optionalKey(Schema_String),
    buildsDeleted: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
    buildsNotDeleted: optionalKey(Schema_Array(BuildNotDeleted)),
  }),
);

export type DeleteBuildBatchOutput = typeof DeleteBuildBatchOutput.Type;

export const DescribeCodeCoveragesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(Schema_String),
      codeCoverages: optionalKey(Schema_Array(CodeCoverage)),
    }),
);

export type DescribeCodeCoveragesOutput =
  typeof DescribeCodeCoveragesOutput.Type;

export const DescribeTestCasesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    testCases: optionalKey(Schema_Array(TestCase)),
  }),
);

export type DescribeTestCasesOutput = typeof DescribeTestCasesOutput.Type;

export const GetReportGroupTrendOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stats: optionalKey(ReportGroupTrendStats),
    rawData: optionalKey(Schema_Array(ReportWithRawData)),
  }),
);

export type GetReportGroupTrendOutput = typeof GetReportGroupTrendOutput.Type;

export const ProjectBuildBatchConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceRole: optionalKey(NonEmptyString),
    combineArtifacts: optionalKey(Schema_Boolean),
    restrictions: optionalKey(BatchRestrictions),
    timeoutInMins: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    batchReportMode: optionalKey(BatchReportModeType),
  }).annotate({ identifier: "ProjectBuildBatchConfig" }),
);

export type ProjectBuildBatchConfig = typeof ProjectBuildBatchConfig.Type;

export const ListSourceCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceCredentialsInfos: optionalKey(Schema_Array(SourceCredentialsInfo)),
    }),
);

export type ListSourceCredentialsOutput =
  typeof ListSourceCredentialsOutput.Type;

export const ListBuildBatchesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: optionalKey(BuildBatchFilter),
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
    sortOrder: optionalKey(SortOrderType),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListBuildBatchesInput = typeof ListBuildBatchesInput.Type;

export const ListBuildBatchesForProjectInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectName: optionalKey(NonEmptyString),
      filter: optionalKey(BuildBatchFilter),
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
      sortOrder: optionalKey(SortOrderType),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListBuildBatchesForProjectInput =
  typeof ListBuildBatchesForProjectInput.Type;

export const ListReportsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortOrder: optionalKey(SortOrderType),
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
    filter: optionalKey(ReportFilter),
  }),
);

export type ListReportsInput = typeof ListReportsInput.Type;

export const ListReportsForReportGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reportGroupArn: Schema_String,
      nextToken: optionalKey(Schema_String),
      sortOrder: optionalKey(SortOrderType),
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
      filter: optionalKey(ReportFilter),
    }),
);

export type ListReportsForReportGroupInput =
  typeof ListReportsForReportGroupInput.Type;

export const BuildSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    requestedOn: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    buildStatus: optionalKey(StatusType),
    primaryArtifact: optionalKey(ResolvedArtifact),
    secondaryArtifacts: optionalKey(Schema_Array(ResolvedArtifact)),
  }).annotate({ identifier: "BuildSummary" }),
);

export type BuildSummary = typeof BuildSummary.Type;

export const CreateWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: ProjectName,
    branchFilter: optionalKey(Schema_String),
    filterGroups: optionalKey(Schema_Array(Schema_Array(WebhookFilter))),
    buildType: optionalKey(WebhookBuildType),
    manualCreation: optionalKey(Schema_Boolean),
    scopeConfiguration: optionalKey(ScopeConfiguration),
    pullRequestBuildPolicy: optionalKey(PullRequestBuildPolicy),
  }),
);

export type CreateWebhookInput = typeof CreateWebhookInput.Type;

export const UpdateWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: ProjectName,
    branchFilter: optionalKey(Schema_String),
    rotateSecret: optionalKey(Schema_Boolean.annotate({ default: false })),
    filterGroups: optionalKey(Schema_Array(Schema_Array(WebhookFilter))),
    buildType: optionalKey(WebhookBuildType),
    pullRequestBuildPolicy: optionalKey(PullRequestBuildPolicy),
  }),
);

export type UpdateWebhookInput = typeof UpdateWebhookInput.Type;

export const Webhook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(NonEmptyString),
    payloadUrl: optionalKey(NonEmptyString),
    secret: optionalKey(NonEmptyString),
    branchFilter: optionalKey(Schema_String),
    filterGroups: optionalKey(Schema_Array(Schema_Array(WebhookFilter))),
    buildType: optionalKey(WebhookBuildType),
    manualCreation: optionalKey(Schema_Boolean),
    lastModifiedSecret: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    scopeConfiguration: optionalKey(ScopeConfiguration),
    status: optionalKey(WebhookStatus),
    statusMessage: optionalKey(Schema_String),
    pullRequestBuildPolicy: optionalKey(PullRequestBuildPolicy),
  }).annotate({ identifier: "Webhook" }),
);

export type Webhook = typeof Webhook.Type;

export const ProjectSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: SourceType,
    location: optionalKey(Schema_String),
    gitCloneDepth: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    gitSubmodulesConfig: optionalKey(GitSubmodulesConfig),
    buildspec: optionalKey(Schema_String),
    auth: optionalKey(SourceAuth),
    reportBuildStatus: optionalKey(Schema_Boolean),
    buildStatusConfig: optionalKey(BuildStatusConfig),
    insecureSsl: optionalKey(Schema_Boolean),
    sourceIdentifier: optionalKey(Schema_String),
  }).annotate({ identifier: "ProjectSource" }),
);

export type ProjectSource = typeof ProjectSource.Type;

export const ScalingConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scalingType: optionalKey(FleetScalingType),
    targetTrackingScalingConfigs: optionalKey(
      Schema_Array(TargetTrackingScalingConfiguration),
    ),
    maxCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ScalingConfigurationInput" }),
);

export type ScalingConfigurationInput = typeof ScalingConfigurationInput.Type;

export const ScalingConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scalingType: optionalKey(FleetScalingType),
    targetTrackingScalingConfigs: optionalKey(
      Schema_Array(TargetTrackingScalingConfiguration),
    ),
    maxCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    desiredCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ScalingConfigurationOutput" }),
);

export type ScalingConfigurationOutput = typeof ScalingConfigurationOutput.Type;

export const ProxyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultBehavior: optionalKey(FleetProxyRuleBehavior),
    orderedProxyRules: optionalKey(
      Schema_Array(FleetProxyRule).check(isMinLength(0), isMaxLength(100)),
    ),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = typeof ProxyConfiguration.Type;

export const ProjectEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: EnvironmentType,
    image: NonEmptyString,
    computeType: ComputeType,
    computeConfiguration: optionalKey(ComputeConfiguration),
    fleet: optionalKey(ProjectFleet),
    environmentVariables: optionalKey(Schema_Array(EnvironmentVariable)),
    privilegedMode: optionalKey(Schema_Boolean),
    certificate: optionalKey(Schema_String),
    registryCredential: optionalKey(RegistryCredential),
    imagePullCredentialsType: optionalKey(ImagePullCredentialsType),
    dockerServer: optionalKey(DockerServer),
    hostKernel: optionalKey(HostKernel),
  }).annotate({ identifier: "ProjectEnvironment" }),
);

export type ProjectEnvironment = typeof ProjectEnvironment.Type;

export const LogsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchLogs: optionalKey(CloudWatchLogsConfig),
    s3Logs: optionalKey(S3LogsConfig),
  }).annotate({ identifier: "LogsConfig" }),
);

export type LogsConfig = typeof LogsConfig.Type;

export const LogsLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    groupName: optionalKey(Schema_String),
    streamName: optionalKey(Schema_String),
    deepLink: optionalKey(Schema_String),
    s3DeepLink: optionalKey(Schema_String),
    cloudWatchLogsArn: optionalKey(Schema_String),
    s3LogsArn: optionalKey(Schema_String),
    cloudWatchLogs: optionalKey(CloudWatchLogsConfig),
    s3Logs: optionalKey(S3LogsConfig),
  }).annotate({ identifier: "LogsLocation" }),
);

export type LogsLocation = typeof LogsLocation.Type;

export const ReportExportConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exportConfigType: optionalKey(ReportExportConfigType),
    s3Destination: optionalKey(S3ReportExportConfig),
  }).annotate({ identifier: "ReportExportConfig" }),
);

export type ReportExportConfig = typeof ReportExportConfig.Type;

export const EnvironmentPlatform = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    platform: optionalKey(PlatformType),
    languages: optionalKey(Schema_Array(EnvironmentLanguage)),
  }).annotate({ identifier: "EnvironmentPlatform" }),
);

export type EnvironmentPlatform = typeof EnvironmentPlatform.Type;

export const BuildGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(Schema_String),
    dependsOn: optionalKey(Schema_Array(NonEmptyString)),
    ignoreFailure: optionalKey(Schema_Boolean.annotate({ default: false })),
    currentBuildSummary: optionalKey(BuildSummary),
    priorBuildSummaryList: optionalKey(Schema_Array(BuildSummary)),
  }).annotate({ identifier: "BuildGroup" }),
);

export type BuildGroup = typeof BuildGroup.Type;

export const CreateWebhookOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    webhook: optionalKey(Webhook),
  }),
);

export type CreateWebhookOutput = typeof CreateWebhookOutput.Type;

export const UpdateWebhookOutput = CreateWebhookOutput;

export type UpdateWebhookOutput = typeof UpdateWebhookOutput.Type;

export const CreateFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: FleetName,
    baseCapacity: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    environmentType: EnvironmentType,
    computeType: ComputeType,
    computeConfiguration: optionalKey(ComputeConfiguration),
    scalingConfiguration: optionalKey(ScalingConfigurationInput),
    overflowBehavior: optionalKey(FleetOverflowBehavior),
    vpcConfig: optionalKey(VpcConfig),
    proxyConfiguration: optionalKey(ProxyConfiguration),
    imageId: optionalKey(NonEmptyString),
    fleetServiceRole: optionalKey(NonEmptyString),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateFleetInput = typeof CreateFleetInput.Type;

export const UpdateFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: NonEmptyString,
    baseCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    environmentType: optionalKey(EnvironmentType),
    computeType: optionalKey(ComputeType),
    computeConfiguration: optionalKey(ComputeConfiguration),
    scalingConfiguration: optionalKey(ScalingConfigurationInput),
    overflowBehavior: optionalKey(FleetOverflowBehavior),
    vpcConfig: optionalKey(VpcConfig),
    proxyConfiguration: optionalKey(ProxyConfiguration),
    imageId: optionalKey(NonEmptyString),
    fleetServiceRole: optionalKey(NonEmptyString),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type UpdateFleetInput = typeof UpdateFleetInput.Type;

export const Fleet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(NonEmptyString),
    name: optionalKey(FleetName),
    id: optionalKey(NonEmptyString),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModified: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(FleetStatus),
    baseCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    environmentType: optionalKey(EnvironmentType),
    computeType: optionalKey(ComputeType),
    computeConfiguration: optionalKey(ComputeConfiguration),
    scalingConfiguration: optionalKey(ScalingConfigurationOutput),
    overflowBehavior: optionalKey(FleetOverflowBehavior),
    vpcConfig: optionalKey(VpcConfig),
    proxyConfiguration: optionalKey(ProxyConfiguration),
    imageId: optionalKey(NonEmptyString),
    fleetServiceRole: optionalKey(NonEmptyString),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }).annotate({ identifier: "Fleet" }),
);

export type Fleet = typeof Fleet.Type;

export const CreateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ProjectName,
    description: optionalKey(ProjectDescription),
    source: ProjectSource,
    secondarySources: optionalKey(
      Schema_Array(ProjectSource).check(isMinLength(0), isMaxLength(12)),
    ),
    sourceVersion: optionalKey(Schema_String),
    secondarySourceVersions: optionalKey(
      Schema_Array(ProjectSourceVersion).check(isMinLength(0), isMaxLength(12)),
    ),
    artifacts: ProjectArtifacts,
    secondaryArtifacts: optionalKey(
      Schema_Array(ProjectArtifacts).check(isMinLength(0), isMaxLength(12)),
    ),
    cache: optionalKey(ProjectCache),
    environment: ProjectEnvironment,
    serviceRole: NonEmptyString,
    timeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKey: optionalKey(NonEmptyString),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    vpcConfig: optionalKey(VpcConfig),
    badgeEnabled: optionalKey(Schema_Boolean),
    logsConfig: optionalKey(LogsConfig),
    fileSystemLocations: optionalKey(Schema_Array(ProjectFileSystemLocation)),
    buildBatchConfig: optionalKey(ProjectBuildBatchConfig),
    concurrentBuildLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    autoRetryLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type CreateProjectInput = typeof CreateProjectInput.Type;

export const StartBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: NonEmptyString,
    secondarySourcesOverride: optionalKey(
      Schema_Array(ProjectSource).check(isMinLength(0), isMaxLength(12)),
    ),
    secondarySourcesVersionOverride: optionalKey(
      Schema_Array(ProjectSourceVersion).check(isMinLength(0), isMaxLength(12)),
    ),
    sourceVersion: optionalKey(Schema_String),
    artifactsOverride: optionalKey(ProjectArtifacts),
    secondaryArtifactsOverride: optionalKey(
      Schema_Array(ProjectArtifacts).check(isMinLength(0), isMaxLength(12)),
    ),
    environmentVariablesOverride: optionalKey(
      Schema_Array(EnvironmentVariable),
    ),
    sourceTypeOverride: optionalKey(SourceType),
    sourceLocationOverride: optionalKey(Schema_String),
    sourceAuthOverride: optionalKey(SourceAuth),
    gitCloneDepthOverride: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    gitSubmodulesConfigOverride: optionalKey(GitSubmodulesConfig),
    buildspecOverride: optionalKey(Schema_String),
    insecureSslOverride: optionalKey(Schema_Boolean),
    reportBuildStatusOverride: optionalKey(Schema_Boolean),
    buildStatusConfigOverride: optionalKey(BuildStatusConfig),
    environmentTypeOverride: optionalKey(EnvironmentType),
    imageOverride: optionalKey(NonEmptyString),
    computeTypeOverride: optionalKey(ComputeType),
    certificateOverride: optionalKey(Schema_String),
    cacheOverride: optionalKey(ProjectCache),
    serviceRoleOverride: optionalKey(NonEmptyString),
    privilegedModeOverride: optionalKey(Schema_Boolean),
    timeoutInMinutesOverride: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutesOverride: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKeyOverride: optionalKey(NonEmptyString),
    idempotencyToken: optionalKey(Schema_String),
    logsConfigOverride: optionalKey(LogsConfig),
    registryCredentialOverride: optionalKey(RegistryCredential),
    imagePullCredentialsTypeOverride: optionalKey(ImagePullCredentialsType),
    debugSessionEnabled: optionalKey(Schema_Boolean),
    fleetOverride: optionalKey(ProjectFleet),
    autoRetryLimitOverride: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    hostKernelOverride: optionalKey(HostKernel),
  }),
);

export type StartBuildInput = typeof StartBuildInput.Type;

export const StartBuildBatchInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: NonEmptyString,
    secondarySourcesOverride: optionalKey(
      Schema_Array(ProjectSource).check(isMinLength(0), isMaxLength(12)),
    ),
    secondarySourcesVersionOverride: optionalKey(
      Schema_Array(ProjectSourceVersion).check(isMinLength(0), isMaxLength(12)),
    ),
    sourceVersion: optionalKey(Schema_String),
    artifactsOverride: optionalKey(ProjectArtifacts),
    secondaryArtifactsOverride: optionalKey(
      Schema_Array(ProjectArtifacts).check(isMinLength(0), isMaxLength(12)),
    ),
    environmentVariablesOverride: optionalKey(
      Schema_Array(EnvironmentVariable),
    ),
    sourceTypeOverride: optionalKey(SourceType),
    sourceLocationOverride: optionalKey(Schema_String),
    sourceAuthOverride: optionalKey(SourceAuth),
    gitCloneDepthOverride: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    gitSubmodulesConfigOverride: optionalKey(GitSubmodulesConfig),
    buildspecOverride: optionalKey(Schema_String),
    insecureSslOverride: optionalKey(Schema_Boolean),
    reportBuildBatchStatusOverride: optionalKey(Schema_Boolean),
    environmentTypeOverride: optionalKey(EnvironmentType),
    imageOverride: optionalKey(NonEmptyString),
    computeTypeOverride: optionalKey(ComputeType),
    certificateOverride: optionalKey(Schema_String),
    cacheOverride: optionalKey(ProjectCache),
    serviceRoleOverride: optionalKey(NonEmptyString),
    privilegedModeOverride: optionalKey(Schema_Boolean),
    buildTimeoutInMinutesOverride: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutesOverride: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKeyOverride: optionalKey(NonEmptyString),
    idempotencyToken: optionalKey(Schema_String),
    logsConfigOverride: optionalKey(LogsConfig),
    registryCredentialOverride: optionalKey(RegistryCredential),
    imagePullCredentialsTypeOverride: optionalKey(ImagePullCredentialsType),
    buildBatchConfigOverride: optionalKey(ProjectBuildBatchConfig),
    debugSessionEnabled: optionalKey(Schema_Boolean),
  }),
);

export type StartBuildBatchInput = typeof StartBuildBatchInput.Type;

export const UpdateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: NonEmptyString,
    description: optionalKey(ProjectDescription),
    source: optionalKey(ProjectSource),
    secondarySources: optionalKey(
      Schema_Array(ProjectSource).check(isMinLength(0), isMaxLength(12)),
    ),
    sourceVersion: optionalKey(Schema_String),
    secondarySourceVersions: optionalKey(
      Schema_Array(ProjectSourceVersion).check(isMinLength(0), isMaxLength(12)),
    ),
    artifacts: optionalKey(ProjectArtifacts),
    secondaryArtifacts: optionalKey(
      Schema_Array(ProjectArtifacts).check(isMinLength(0), isMaxLength(12)),
    ),
    cache: optionalKey(ProjectCache),
    environment: optionalKey(ProjectEnvironment),
    serviceRole: optionalKey(NonEmptyString),
    timeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKey: optionalKey(NonEmptyString),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    vpcConfig: optionalKey(VpcConfig),
    badgeEnabled: optionalKey(Schema_Boolean),
    logsConfig: optionalKey(LogsConfig),
    fileSystemLocations: optionalKey(Schema_Array(ProjectFileSystemLocation)),
    buildBatchConfig: optionalKey(ProjectBuildBatchConfig),
    concurrentBuildLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    autoRetryLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type UpdateProjectInput = typeof UpdateProjectInput.Type;

export const Project = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ProjectName),
    arn: optionalKey(Schema_String),
    description: optionalKey(ProjectDescription),
    source: optionalKey(ProjectSource),
    secondarySources: optionalKey(
      Schema_Array(ProjectSource).check(isMinLength(0), isMaxLength(12)),
    ),
    sourceVersion: optionalKey(Schema_String),
    secondarySourceVersions: optionalKey(
      Schema_Array(ProjectSourceVersion).check(isMinLength(0), isMaxLength(12)),
    ),
    artifacts: optionalKey(ProjectArtifacts),
    secondaryArtifacts: optionalKey(
      Schema_Array(ProjectArtifacts).check(isMinLength(0), isMaxLength(12)),
    ),
    cache: optionalKey(ProjectCache),
    environment: optionalKey(ProjectEnvironment),
    serviceRole: optionalKey(NonEmptyString),
    timeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKey: optionalKey(NonEmptyString),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModified: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    webhook: optionalKey(Webhook),
    vpcConfig: optionalKey(VpcConfig),
    badge: optionalKey(ProjectBadge),
    logsConfig: optionalKey(LogsConfig),
    fileSystemLocations: optionalKey(Schema_Array(ProjectFileSystemLocation)),
    buildBatchConfig: optionalKey(ProjectBuildBatchConfig),
    concurrentBuildLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    projectVisibility: optionalKey(ProjectVisibilityType),
    publicProjectAlias: optionalKey(NonEmptyString),
    resourceAccessRole: optionalKey(NonEmptyString),
    autoRetryLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "Project" }),
);

export type Project = typeof Project.Type;

export const Build = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    arn: optionalKey(NonEmptyString),
    buildNumber: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentPhase: optionalKey(Schema_String),
    buildStatus: optionalKey(StatusType),
    sourceVersion: optionalKey(NonEmptyString),
    resolvedSourceVersion: optionalKey(NonEmptyString),
    projectName: optionalKey(NonEmptyString),
    phases: optionalKey(Schema_Array(BuildPhase)),
    source: optionalKey(ProjectSource),
    secondarySources: optionalKey(
      Schema_Array(ProjectSource).check(isMinLength(0), isMaxLength(12)),
    ),
    secondarySourceVersions: optionalKey(
      Schema_Array(ProjectSourceVersion).check(isMinLength(0), isMaxLength(12)),
    ),
    artifacts: optionalKey(BuildArtifacts),
    secondaryArtifacts: optionalKey(
      Schema_Array(BuildArtifacts).check(isMinLength(0), isMaxLength(12)),
    ),
    cache: optionalKey(ProjectCache),
    environment: optionalKey(ProjectEnvironment),
    serviceRole: optionalKey(NonEmptyString),
    logs: optionalKey(LogsLocation),
    timeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    queuedTimeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    buildComplete: optionalKey(Schema_Boolean.annotate({ default: false })),
    initiator: optionalKey(Schema_String),
    vpcConfig: optionalKey(VpcConfig),
    networkInterface: optionalKey(NetworkInterface),
    encryptionKey: optionalKey(NonEmptyString),
    exportedEnvironmentVariables: optionalKey(
      Schema_Array(ExportedEnvironmentVariable),
    ),
    reportArns: optionalKey(Schema_Array(Schema_String)),
    fileSystemLocations: optionalKey(Schema_Array(ProjectFileSystemLocation)),
    debugSession: optionalKey(DebugSession),
    buildBatchArn: optionalKey(Schema_String),
    autoRetryConfig: optionalKey(AutoRetryConfig),
  }).annotate({ identifier: "Build" }),
);

export type Build = typeof Build.Type;

export const CommandExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    sandboxId: optionalKey(NonEmptyString),
    submitTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(NonEmptyString),
    command: optionalKey(SensitiveNonEmptyString),
    type: optionalKey(CommandType),
    exitCode: optionalKey(NonEmptyString),
    standardOutputContent: optionalKey(SensitiveNonEmptyString),
    standardErrContent: optionalKey(SensitiveNonEmptyString),
    logs: optionalKey(LogsLocation),
    sandboxArn: optionalKey(NonEmptyString),
  }).annotate({ identifier: "CommandExecution" }),
);

export type CommandExecution = typeof CommandExecution.Type;

export const SandboxSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    status: optionalKey(Schema_String),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentPhase: optionalKey(Schema_String),
    phases: optionalKey(Schema_Array(SandboxSessionPhase)),
    resolvedSourceVersion: optionalKey(NonEmptyString),
    logs: optionalKey(LogsLocation),
    networkInterface: optionalKey(NetworkInterface),
  }).annotate({ identifier: "SandboxSession" }),
);

export type SandboxSession = typeof SandboxSession.Type;

export const CreateReportGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ReportGroupName,
    type: ReportType,
    exportConfig: ReportExportConfig,
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateReportGroupInput = typeof CreateReportGroupInput.Type;

export const UpdateReportGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: NonEmptyString,
    exportConfig: optionalKey(ReportExportConfig),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type UpdateReportGroupInput = typeof UpdateReportGroupInput.Type;

export const ReportGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(NonEmptyString),
    name: optionalKey(ReportGroupName),
    type: optionalKey(ReportType),
    exportConfig: optionalKey(ReportExportConfig),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModified: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    status: optionalKey(ReportGroupStatusType),
  }).annotate({ identifier: "ReportGroup" }),
);

export type ReportGroup = typeof ReportGroup.Type;

export const Report = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(NonEmptyString),
    type: optionalKey(ReportType),
    name: optionalKey(Schema_String),
    reportGroupArn: optionalKey(NonEmptyString),
    executionId: optionalKey(Schema_String),
    status: optionalKey(ReportStatusType),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expired: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    exportConfig: optionalKey(ReportExportConfig),
    truncated: optionalKey(Schema_Boolean),
    testSummary: optionalKey(TestReportSummary),
    codeCoverageSummary: optionalKey(CodeCoverageReportSummary),
  }).annotate({ identifier: "Report" }),
);

export type Report = typeof Report.Type;

export const ListCuratedEnvironmentImagesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      platforms: optionalKey(Schema_Array(EnvironmentPlatform)),
    }),
  );

export type ListCuratedEnvironmentImagesOutput =
  typeof ListCuratedEnvironmentImagesOutput.Type;

export const BuildBatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    arn: optionalKey(NonEmptyString),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentPhase: optionalKey(Schema_String),
    buildBatchStatus: optionalKey(StatusType),
    sourceVersion: optionalKey(NonEmptyString),
    resolvedSourceVersion: optionalKey(NonEmptyString),
    projectName: optionalKey(NonEmptyString),
    phases: optionalKey(Schema_Array(BuildBatchPhase)),
    source: optionalKey(ProjectSource),
    secondarySources: optionalKey(
      Schema_Array(ProjectSource).check(isMinLength(0), isMaxLength(12)),
    ),
    secondarySourceVersions: optionalKey(
      Schema_Array(ProjectSourceVersion).check(isMinLength(0), isMaxLength(12)),
    ),
    artifacts: optionalKey(BuildArtifacts),
    secondaryArtifacts: optionalKey(
      Schema_Array(BuildArtifacts).check(isMinLength(0), isMaxLength(12)),
    ),
    cache: optionalKey(ProjectCache),
    environment: optionalKey(ProjectEnvironment),
    serviceRole: optionalKey(NonEmptyString),
    logConfig: optionalKey(LogsConfig),
    buildTimeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    queuedTimeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    complete: optionalKey(Schema_Boolean.annotate({ default: false })),
    initiator: optionalKey(Schema_String),
    vpcConfig: optionalKey(VpcConfig),
    encryptionKey: optionalKey(NonEmptyString),
    buildBatchNumber: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    fileSystemLocations: optionalKey(Schema_Array(ProjectFileSystemLocation)),
    buildBatchConfig: optionalKey(ProjectBuildBatchConfig),
    buildGroups: optionalKey(Schema_Array(BuildGroup)),
    debugSessionEnabled: optionalKey(Schema_Boolean),
    reportArns: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "BuildBatch" }),
);

export type BuildBatch = typeof BuildBatch.Type;

export const BatchGetFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fleets: optionalKey(
      Schema_Array(Fleet).check(isMinLength(1), isMaxLength(100)),
    ),
    fleetsNotFound: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type BatchGetFleetsOutput = typeof BatchGetFleetsOutput.Type;

export const CreateFleetOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fleet: optionalKey(Fleet),
  }),
);

export type CreateFleetOutput = typeof CreateFleetOutput.Type;

export const UpdateFleetOutput = CreateFleetOutput;

export type UpdateFleetOutput = typeof UpdateFleetOutput.Type;

export const BatchGetProjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projects: optionalKey(Schema_Array(Project)),
    projectsNotFound: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type BatchGetProjectsOutput = typeof BatchGetProjectsOutput.Type;

export const CreateProjectOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    project: optionalKey(Project),
  }),
);

export type CreateProjectOutput = typeof CreateProjectOutput.Type;

export const UpdateProjectOutput = CreateProjectOutput;

export type UpdateProjectOutput = typeof UpdateProjectOutput.Type;

export const BatchGetBuildsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    builds: optionalKey(Schema_Array(Build)),
    buildsNotFound: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type BatchGetBuildsOutput = typeof BatchGetBuildsOutput.Type;

export const RetryBuildOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    build: optionalKey(Build),
  }),
);

export type RetryBuildOutput = typeof RetryBuildOutput.Type;

export const StartBuildOutput = RetryBuildOutput;

export type StartBuildOutput = typeof StartBuildOutput.Type;

export const StopBuildOutput = RetryBuildOutput;

export type StopBuildOutput = typeof StopBuildOutput.Type;

export const BatchGetCommandExecutionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      commandExecutions: optionalKey(Schema_Array(CommandExecution)),
      commandExecutionsNotFound: optionalKey(
        Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
      ),
    }),
);

export type BatchGetCommandExecutionsOutput =
  typeof BatchGetCommandExecutionsOutput.Type;

export const ListCommandExecutionsForSandboxOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      commandExecutions: optionalKey(Schema_Array(CommandExecution)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListCommandExecutionsForSandboxOutput =
  typeof ListCommandExecutionsForSandboxOutput.Type;

export const StartCommandExecutionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      commandExecution: optionalKey(CommandExecution),
    }),
);

export type StartCommandExecutionOutput =
  typeof StartCommandExecutionOutput.Type;

export const Sandbox = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(NonEmptyString),
    arn: optionalKey(NonEmptyString),
    projectName: optionalKey(NonEmptyString),
    requestTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(Schema_String),
    source: optionalKey(ProjectSource),
    sourceVersion: optionalKey(NonEmptyString),
    secondarySources: optionalKey(
      Schema_Array(ProjectSource).check(isMinLength(0), isMaxLength(12)),
    ),
    secondarySourceVersions: optionalKey(
      Schema_Array(ProjectSourceVersion).check(isMinLength(0), isMaxLength(12)),
    ),
    environment: optionalKey(ProjectEnvironment),
    fileSystemLocations: optionalKey(Schema_Array(ProjectFileSystemLocation)),
    timeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    queuedTimeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    vpcConfig: optionalKey(VpcConfig),
    logConfig: optionalKey(LogsConfig),
    encryptionKey: optionalKey(NonEmptyString),
    serviceRole: optionalKey(NonEmptyString),
    currentSession: optionalKey(SandboxSession),
  }).annotate({ identifier: "Sandbox" }),
);

export type Sandbox = typeof Sandbox.Type;

export const BatchGetReportGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportGroups: optionalKey(
      Schema_Array(ReportGroup).check(isMinLength(1), isMaxLength(100)),
    ),
    reportGroupsNotFound: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type BatchGetReportGroupsOutput = typeof BatchGetReportGroupsOutput.Type;

export const CreateReportGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportGroup: optionalKey(ReportGroup),
  }),
);

export type CreateReportGroupOutput = typeof CreateReportGroupOutput.Type;

export const UpdateReportGroupOutput = CreateReportGroupOutput;

export type UpdateReportGroupOutput = typeof UpdateReportGroupOutput.Type;

export const BatchGetReportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reports: optionalKey(
      Schema_Array(Report).check(isMinLength(1), isMaxLength(100)),
    ),
    reportsNotFound: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type BatchGetReportsOutput = typeof BatchGetReportsOutput.Type;

export const BatchGetBuildBatchesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    buildBatches: optionalKey(
      Schema_Array(BuildBatch).check(isMinLength(0), isMaxLength(100)),
    ),
    buildBatchesNotFound: optionalKey(
      Schema_Array(NonEmptyString).check(isMinLength(0), isMaxLength(100)),
    ),
  }),
);

export type BatchGetBuildBatchesOutput = typeof BatchGetBuildBatchesOutput.Type;

export const RetryBuildBatchOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    buildBatch: optionalKey(BuildBatch),
  }),
);

export type RetryBuildBatchOutput = typeof RetryBuildBatchOutput.Type;

export const StartBuildBatchOutput = RetryBuildBatchOutput;

export type StartBuildBatchOutput = typeof StartBuildBatchOutput.Type;

export const StopBuildBatchOutput = RetryBuildBatchOutput;

export type StopBuildBatchOutput = typeof StopBuildBatchOutput.Type;

export const BatchGetSandboxesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sandboxes: optionalKey(Schema_Array(Sandbox)),
    sandboxesNotFound: optionalKey(Schema_Array(NonEmptyString)),
  }),
);

export type BatchGetSandboxesOutput = typeof BatchGetSandboxesOutput.Type;

export const StartSandboxOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sandbox: optionalKey(Sandbox),
  }),
);

export type StartSandboxOutput = typeof StartSandboxOutput.Type;

export const StopSandboxOutput = StartSandboxOutput;

export type StopSandboxOutput = typeof StopSandboxOutput.Type;
