// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,127}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{1,149}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$", "u"),
  ),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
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
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(Schema.String, Schema.Never),
  );

export type ListCuratedEnvironmentImagesInput =
  typeof ListCuratedEnvironmentImagesInput.Type;

export const ListSourceCredentialsInput = ListCuratedEnvironmentImagesInput;

export type ListSourceCredentialsInput = typeof ListSourceCredentialsInput.Type;

export const AccountSuspendedException = InvalidInputException;

export type AccountSuspendedException = typeof AccountSuspendedException.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "NonEmptyString",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const FleetName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "FleetName" }),
  ),
);

export type FleetName = typeof FleetName.Type;

export const EnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("WINDOWS_CONTAINER"),
    Schema.Literal("LINUX_CONTAINER"),
    Schema.Literal("LINUX_GPU_CONTAINER"),
    Schema.Literal("ARM_CONTAINER"),
    Schema.Literal("WINDOWS_SERVER_2019_CONTAINER"),
    Schema.Literal("WINDOWS_SERVER_2022_CONTAINER"),
    Schema.Literal("LINUX_LAMBDA_CONTAINER"),
    Schema.Literal("ARM_LAMBDA_CONTAINER"),
    Schema.Literal("LINUX_EC2"),
    Schema.Literal("ARM_EC2"),
    Schema.Literal("WINDOWS_EC2"),
    Schema.Literal("MAC_ARM"),
  ]).annotate({ identifier: "EnvironmentType" }),
);

export type EnvironmentType = typeof EnvironmentType.Type;

export const ComputeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("BUILD_GENERAL1_SMALL"),
    Schema.Literal("BUILD_GENERAL1_MEDIUM"),
    Schema.Literal("BUILD_GENERAL1_LARGE"),
    Schema.Literal("BUILD_GENERAL1_XLARGE"),
    Schema.Literal("BUILD_GENERAL1_2XLARGE"),
    Schema.Literal("BUILD_LAMBDA_1GB"),
    Schema.Literal("BUILD_LAMBDA_2GB"),
    Schema.Literal("BUILD_LAMBDA_4GB"),
    Schema.Literal("BUILD_LAMBDA_8GB"),
    Schema.Literal("BUILD_LAMBDA_10GB"),
    Schema.Literal("ATTRIBUTE_BASED_COMPUTE"),
    Schema.Literal("CUSTOM_INSTANCE_TYPE"),
  ]).annotate({ identifier: "ComputeType" }),
);

export type ComputeType = typeof ComputeType.Type;

export const FleetOverflowBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("QUEUE"), Schema.Literal("ON_DEMAND")]).annotate(
    { identifier: "FleetOverflowBehavior" },
  ),
);

export type FleetOverflowBehavior = typeof FleetOverflowBehavior.Type;

export const ProjectName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(150).annotate({
      expected: "a string with at most 150 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ProjectName" }),
  ),
);

export type ProjectName = typeof ProjectName.Type;

export const ProjectDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ProjectDescription",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ProjectDescription = typeof ProjectDescription.Type;

export const ProjectSourceVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sourceIdentifier: Schema.String,
    sourceVersion: Schema.String,
  }).annotate({ identifier: "ProjectSourceVersion" }),
);

export type ProjectSourceVersion = typeof ProjectSourceVersion.Type;

export const ReportGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ReportGroupName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ReportGroupName = typeof ReportGroupName.Type;

export const ReportType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TEST"),
    Schema.Literal("CODE_COVERAGE"),
  ]).annotate({ identifier: "ReportType" }),
);

export type ReportType = typeof ReportType.Type;

export const WebhookBuildType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("BUILD"),
    Schema.Literal("BUILD_BATCH"),
    Schema.Literal("RUNNER_BUILDKITE_BUILD"),
  ]).annotate({ identifier: "WebhookBuildType" }),
);

export type WebhookBuildType = typeof WebhookBuildType.Type;

export const SortOrderType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ASCENDING"),
    Schema.Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrderType" }),
);

export type SortOrderType = typeof SortOrderType.Type;

export const ReportCodeCoverageSortByType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("LINE_COVERAGE_PERCENTAGE"),
      Schema.Literal("FILE_PATH"),
    ]).annotate({ identifier: "ReportCodeCoverageSortByType" }),
);

export type ReportCodeCoverageSortByType =
  typeof ReportCodeCoverageSortByType.Type;

export const TestCaseFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(Schema.String),
    keyword: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TestCaseFilter" }),
);

export type TestCaseFilter = typeof TestCaseFilter.Type;

export const ReportGroupTrendFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PASS_RATE"),
    Schema.Literal("DURATION"),
    Schema.Literal("TOTAL"),
    Schema.Literal("LINE_COVERAGE"),
    Schema.Literal("LINES_COVERED"),
    Schema.Literal("LINES_MISSED"),
    Schema.Literal("BRANCH_COVERAGE"),
    Schema.Literal("BRANCHES_COVERED"),
    Schema.Literal("BRANCHES_MISSED"),
  ]).annotate({ identifier: "ReportGroupTrendFieldType" }),
);

export type ReportGroupTrendFieldType = typeof ReportGroupTrendFieldType.Type;

export const ReportGroupTrendStats = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    average: Schema.optionalKey(Schema.String),
    max: Schema.optionalKey(Schema.String),
    min: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ReportGroupTrendStats" }),
);

export type ReportGroupTrendStats = typeof ReportGroupTrendStats.Type;

export const SensitiveNonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      identifier: "SensitiveNonEmptyString",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type SensitiveNonEmptyString = typeof SensitiveNonEmptyString.Type;

export const ServerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GITHUB"),
    Schema.Literal("BITBUCKET"),
    Schema.Literal("GITHUB_ENTERPRISE"),
    Schema.Literal("GITLAB"),
    Schema.Literal("GITLAB_SELF_MANAGED"),
  ]).annotate({ identifier: "ServerType" }),
);

export type ServerType = typeof ServerType.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OAUTH"),
    Schema.Literal("BASIC_AUTH"),
    Schema.Literal("PERSONAL_ACCESS_TOKEN"),
    Schema.Literal("CODECONNECTIONS"),
    Schema.Literal("SECRETS_MANAGER"),
  ]).annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const FleetSortByType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NAME"),
    Schema.Literal("CREATED_TIME"),
    Schema.Literal("LAST_MODIFIED_TIME"),
  ]).annotate({ identifier: "FleetSortByType" }),
);

export type FleetSortByType = typeof FleetSortByType.Type;

export const ProjectSortByType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NAME"),
    Schema.Literal("CREATED_TIME"),
    Schema.Literal("LAST_MODIFIED_TIME"),
  ]).annotate({ identifier: "ProjectSortByType" }),
);

export type ProjectSortByType = typeof ProjectSortByType.Type;

export const ReportGroupSortByType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NAME"),
    Schema.Literal("CREATED_TIME"),
    Schema.Literal("LAST_MODIFIED_TIME"),
  ]).annotate({ identifier: "ReportGroupSortByType" }),
);

export type ReportGroupSortByType = typeof ReportGroupSortByType.Type;

export const SharedResourceSortByType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ARN"),
    Schema.Literal("MODIFIED_TIME"),
  ]).annotate({ identifier: "SharedResourceSortByType" }),
);

export type SharedResourceSortByType = typeof SharedResourceSortByType.Type;

export const RetryBuildBatchType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RETRY_ALL_BUILDS"),
    Schema.Literal("RETRY_FAILED_BUILDS"),
  ]).annotate({ identifier: "RetryBuildBatchType" }),
);

export type RetryBuildBatchType = typeof RetryBuildBatchType.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CODECOMMIT"),
    Schema.Literal("CODEPIPELINE"),
    Schema.Literal("GITHUB"),
    Schema.Literal("GITLAB"),
    Schema.Literal("GITLAB_SELF_MANAGED"),
    Schema.Literal("S3"),
    Schema.Literal("BITBUCKET"),
    Schema.Literal("GITHUB_ENTERPRISE"),
    Schema.Literal("NO_SOURCE"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const GitSubmodulesConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fetchSubmodules: Schema.Boolean,
  }).annotate({ identifier: "GitSubmodulesConfig" }),
);

export type GitSubmodulesConfig = typeof GitSubmodulesConfig.Type;

export const BuildStatusConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    context: Schema.optionalKey(Schema.String),
    targetUrl: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "BuildStatusConfig" }),
);

export type BuildStatusConfig = typeof BuildStatusConfig.Type;

export const ImagePullCredentialsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CODEBUILD"),
    Schema.Literal("SERVICE_ROLE"),
  ]).annotate({ identifier: "ImagePullCredentialsType" }),
);

export type ImagePullCredentialsType = typeof ImagePullCredentialsType.Type;

export const ProjectFleet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fleetArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ProjectFleet" }),
);

export type ProjectFleet = typeof ProjectFleet.Type;

export const HostKernel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LINUX_KERNEL_4"),
    Schema.Literal("LINUX_KERNEL_6"),
    Schema.Literal("LINUX_KERNEL_LATEST"),
  ]).annotate({ identifier: "HostKernel" }),
);

export type HostKernel = typeof HostKernel.Type;

export const CommandType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("SHELL").annotate({ identifier: "CommandType" }),
);

export type CommandType = typeof CommandType.Type;

export const SSMSession = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sessionId: Schema.optionalKey(Schema.String),
    tokenValue: Schema.optionalKey(Schema.String),
    streamUrl: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SSMSession" }),
);

export type SSMSession = typeof SSMSession.Type;

export const ProjectVisibilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PUBLIC_READ"),
    Schema.Literal("PRIVATE"),
  ]).annotate({ identifier: "ProjectVisibilityType" }),
);

export type ProjectVisibilityType = typeof ProjectVisibilityType.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("FAULT"),
    Schema.Literal("TIMED_OUT"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("STOPPED"),
  ]).annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const AutoRetryConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "AutoRetryConfig" }),
);

export type AutoRetryConfig = typeof AutoRetryConfig.Type;

export const ProjectBadge = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    badgeEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    badgeRequestUrl: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ProjectBadge" }),
);

export type ProjectBadge = typeof ProjectBadge.Type;

export const ReportGroupStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("DELETING")]).annotate(
    { identifier: "ReportGroupStatusType" },
  ),
);

export type ReportGroupStatusType = typeof ReportGroupStatusType.Type;

export const ReportStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GENERATING"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("INCOMPLETE"),
    Schema.Literal("DELETING"),
  ]).annotate({ identifier: "ReportStatusType" }),
);

export type ReportStatusType = typeof ReportStatusType.Type;

export const CodeCoverageReportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lineCoveragePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    linesCovered: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    linesMissed: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    branchCoveragePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    branchesCovered: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    branchesMissed: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "CodeCoverageReportSummary" }),
);

export type CodeCoverageReportSummary = typeof CodeCoverageReportSummary.Type;

export const MachineType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("GENERAL"), Schema.Literal("NVME")]).annotate({
    identifier: "MachineType",
  }),
);

export type MachineType = typeof MachineType.Type;

export const FleetScalingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TARGET_TRACKING_SCALING").annotate({
    identifier: "FleetScalingType",
  }),
);

export type FleetScalingType = typeof FleetScalingType.Type;

export const FleetProxyRuleBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALLOW_ALL"),
    Schema.Literal("DENY_ALL"),
  ]).annotate({ identifier: "FleetProxyRuleBehavior" }),
);

export type FleetProxyRuleBehavior = typeof FleetProxyRuleBehavior.Type;

export const KeyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(127).annotate({
      expected: "a string with at most 127 code points",
    }),
    schemaPattern_3.annotate({ identifier: "KeyInput" }),
  ),
);

export type KeyInput = typeof KeyInput.Type;

export const ValueInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ValueInput" }),
  ),
);

export type ValueInput = typeof ValueInput.Type;

export const ArtifactsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CODEPIPELINE"),
    Schema.Literal("S3"),
    Schema.Literal("NO_ARTIFACTS"),
  ]).annotate({ identifier: "ArtifactsType" }),
);

export type ArtifactsType = typeof ArtifactsType.Type;

export const ArtifactNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("BUILD_ID")]).annotate({
    identifier: "ArtifactNamespace",
  }),
);

export type ArtifactNamespace = typeof ArtifactNamespace.Type;

export const ArtifactPackaging = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("ZIP")]).annotate({
    identifier: "ArtifactPackaging",
  }),
);

export type ArtifactPackaging = typeof ArtifactPackaging.Type;

export const BucketOwnerAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("READ_ONLY"),
    Schema.Literal("FULL"),
  ]).annotate({ identifier: "BucketOwnerAccess" }),
);

export type BucketOwnerAccess = typeof BucketOwnerAccess.Type;

export const CacheType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NO_CACHE"),
    Schema.Literal("S3"),
    Schema.Literal("LOCAL"),
  ]).annotate({ identifier: "CacheType" }),
);

export type CacheType = typeof CacheType.Type;

export const CacheMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LOCAL_DOCKER_LAYER_CACHE"),
    Schema.Literal("LOCAL_SOURCE_CACHE"),
    Schema.Literal("LOCAL_CUSTOM_CACHE"),
  ]).annotate({ identifier: "CacheMode" }),
);

export type CacheMode = typeof CacheMode.Type;

export const FileSystemType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("EFS").annotate({ identifier: "FileSystemType" }),
);

export type FileSystemType = typeof FileSystemType.Type;

export const BatchReportModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REPORT_INDIVIDUAL_BUILDS"),
    Schema.Literal("REPORT_AGGREGATED_BATCH"),
  ]).annotate({ identifier: "BatchReportModeType" }),
);

export type BatchReportModeType = typeof BatchReportModeType.Type;

export const ReportExportConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("S3"), Schema.Literal("NO_EXPORT")]).annotate({
    identifier: "ReportExportConfigType",
  }),
);

export type ReportExportConfigType = typeof ReportExportConfigType.Type;

export const WebhookFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EVENT"),
    Schema.Literal("BASE_REF"),
    Schema.Literal("HEAD_REF"),
    Schema.Literal("ACTOR_ACCOUNT_ID"),
    Schema.Literal("FILE_PATH"),
    Schema.Literal("COMMIT_MESSAGE"),
    Schema.Literal("WORKFLOW_NAME"),
    Schema.Literal("TAG_NAME"),
    Schema.Literal("RELEASE_NAME"),
    Schema.Literal("REPOSITORY_NAME"),
    Schema.Literal("ORGANIZATION_NAME"),
  ]).annotate({ identifier: "WebhookFilterType" }),
);

export type WebhookFilterType = typeof WebhookFilterType.Type;

export const WebhookScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GITHUB_ORGANIZATION"),
    Schema.Literal("GITHUB_GLOBAL"),
    Schema.Literal("GITLAB_GROUP"),
  ]).annotate({ identifier: "WebhookScopeType" }),
);

export type WebhookScopeType = typeof WebhookScopeType.Type;

export const PullRequestBuildCommentApproval = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("DISABLED"),
      Schema.Literal("ALL_PULL_REQUESTS"),
      Schema.Literal("FORK_PULL_REQUESTS"),
    ]).annotate({ identifier: "PullRequestBuildCommentApproval" }),
);

export type PullRequestBuildCommentApproval =
  typeof PullRequestBuildCommentApproval.Type;

export const PullRequestBuildApproverRole = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("GITHUB_READ"),
      Schema.Literal("GITHUB_TRIAGE"),
      Schema.Literal("GITHUB_WRITE"),
      Schema.Literal("GITHUB_MAINTAIN"),
      Schema.Literal("GITHUB_ADMIN"),
      Schema.Literal("GITLAB_GUEST"),
      Schema.Literal("GITLAB_PLANNER"),
      Schema.Literal("GITLAB_REPORTER"),
      Schema.Literal("GITLAB_DEVELOPER"),
      Schema.Literal("GITLAB_MAINTAINER"),
      Schema.Literal("GITLAB_OWNER"),
      Schema.Literal("BITBUCKET_READ"),
      Schema.Literal("BITBUCKET_WRITE"),
      Schema.Literal("BITBUCKET_ADMIN"),
    ]).annotate({ identifier: "PullRequestBuildApproverRole" }),
);

export type PullRequestBuildApproverRole =
  typeof PullRequestBuildApproverRole.Type;

export const WebhookStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("DELETING"),
  ]).annotate({ identifier: "WebhookStatus" }),
);

export type WebhookStatus = typeof WebhookStatus.Type;

export const PlatformType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DEBIAN"),
    Schema.Literal("AMAZON_LINUX"),
    Schema.Literal("UBUNTU"),
    Schema.Literal("WINDOWS_SERVER"),
  ]).annotate({ identifier: "PlatformType" }),
);

export type PlatformType = typeof PlatformType.Type;

export const EnvironmentVariableType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PLAINTEXT"),
    Schema.Literal("PARAMETER_STORE"),
    Schema.Literal("SECRETS_MANAGER"),
  ]).annotate({ identifier: "EnvironmentVariableType" }),
);

export type EnvironmentVariableType = typeof EnvironmentVariableType.Type;

export const SourceAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OAUTH"),
    Schema.Literal("CODECONNECTIONS"),
    Schema.Literal("SECRETS_MANAGER"),
  ]).annotate({ identifier: "SourceAuthType" }),
);

export type SourceAuthType = typeof SourceAuthType.Type;

export const CredentialProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("SECRETS_MANAGER").annotate({
    identifier: "CredentialProviderType",
  }),
);

export type CredentialProviderType = typeof CredentialProviderType.Type;

export const BuildBatchPhaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUBMITTED"),
    Schema.Literal("DOWNLOAD_BATCHSPEC"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMBINE_ARTIFACTS"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("STOPPED"),
  ]).annotate({ identifier: "BuildBatchPhaseType" }),
);

export type BuildBatchPhaseType = typeof BuildBatchPhaseType.Type;

export const PhaseContext = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    statusCode: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PhaseContext" }),
);

export type PhaseContext = typeof PhaseContext.Type;

export const BuildPhaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUBMITTED"),
    Schema.Literal("QUEUED"),
    Schema.Literal("PROVISIONING"),
    Schema.Literal("DOWNLOAD_SOURCE"),
    Schema.Literal("INSTALL"),
    Schema.Literal("PRE_BUILD"),
    Schema.Literal("BUILD"),
    Schema.Literal("POST_BUILD"),
    Schema.Literal("UPLOAD_ARTIFACTS"),
    Schema.Literal("FINALIZING"),
    Schema.Literal("COMPLETED"),
  ]).annotate({ identifier: "BuildPhaseType" }),
);

export type BuildPhaseType = typeof BuildPhaseType.Type;

export const FleetStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("ROTATING"),
    Schema.Literal("PENDING_DELETION"),
    Schema.Literal("DELETING"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("UPDATE_ROLLBACK_FAILED"),
    Schema.Literal("ACTIVE"),
  ]).annotate({ identifier: "FleetStatusCode" }),
);

export type FleetStatusCode = typeof FleetStatusCode.Type;

export const FleetContextCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("UPDATE_FAILED"),
    Schema.Literal("ACTION_REQUIRED"),
    Schema.Literal("PENDING_DELETION"),
    Schema.Literal("INSUFFICIENT_CAPACITY"),
  ]).annotate({ identifier: "FleetContextCode" }),
);

export type FleetContextCode = typeof FleetContextCode.Type;

export const ReportStatusCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "ReportStatusCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReportStatusCounts = typeof ReportStatusCounts.Type;

export const FleetScalingMetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("FLEET_UTILIZATION_RATE").annotate({
    identifier: "FleetScalingMetricType",
  }),
);

export type FleetScalingMetricType = typeof FleetScalingMetricType.Type;

export const FleetProxyRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("DOMAIN"), Schema.Literal("IP")]).annotate({
    identifier: "FleetProxyRuleType",
  }),
);

export type FleetProxyRuleType = typeof FleetProxyRuleType.Type;

export const FleetProxyRuleEffectType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ALLOW"), Schema.Literal("DENY")]).annotate({
    identifier: "FleetProxyRuleEffectType",
  }),
);

export type FleetProxyRuleEffectType = typeof FleetProxyRuleEffectType.Type;

export const DockerServerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DockerServerStatus" }),
);

export type DockerServerStatus = typeof DockerServerStatus.Type;

export const LogsConfigStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "LogsConfigStatusType" }),
);

export type LogsConfigStatusType = typeof LogsConfigStatusType.Type;

export const ReportPackagingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ZIP"), Schema.Literal("NONE")]).annotate({
    identifier: "ReportPackagingType",
  }),
);

export type ReportPackagingType = typeof ReportPackagingType.Type;

export const LanguageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("JAVA"),
    Schema.Literal("PYTHON"),
    Schema.Literal("NODE_JS"),
    Schema.Literal("RUBY"),
    Schema.Literal("GOLANG"),
    Schema.Literal("DOCKER"),
    Schema.Literal("ANDROID"),
    Schema.Literal("DOTNET"),
    Schema.Literal("BASE"),
    Schema.Literal("PHP"),
  ]).annotate({ identifier: "LanguageType" }),
);

export type LanguageType = typeof LanguageType.Type;

export const EnvironmentImage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    versions: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "EnvironmentImage" }),
);

export type EnvironmentImage = typeof EnvironmentImage.Type;

export const BatchDeleteBuildsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ids: Schema.Array(NonEmptyString).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type BatchDeleteBuildsInput = typeof BatchDeleteBuildsInput.Type;

export const BatchGetBuildBatchesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ids: Schema.Array(NonEmptyString).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type BatchGetBuildBatchesInput = typeof BatchGetBuildBatchesInput.Type;

export const BatchGetBuildsInput = BatchDeleteBuildsInput;

export type BatchGetBuildsInput = typeof BatchGetBuildsInput.Type;

export const BatchGetCommandExecutionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      sandboxId: NonEmptyString,
      commandExecutionIds: Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    }),
);

export type BatchGetCommandExecutionsInput =
  typeof BatchGetCommandExecutionsInput.Type;

export const BatchGetFleetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    names: Schema.Array(NonEmptyString).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type BatchGetFleetsInput = typeof BatchGetFleetsInput.Type;

export const BatchGetProjectsInput = BatchGetFleetsInput;

export type BatchGetProjectsInput = typeof BatchGetProjectsInput.Type;

export const BatchGetReportGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportGroupArns: Schema.Array(NonEmptyString).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type BatchGetReportGroupsInput = typeof BatchGetReportGroupsInput.Type;

export const BatchGetReportsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportArns: Schema.Array(NonEmptyString).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type BatchGetReportsInput = typeof BatchGetReportsInput.Type;

export const BatchGetSandboxesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ids: Schema.Array(NonEmptyString),
  }),
);

export type BatchGetSandboxesInput = typeof BatchGetSandboxesInput.Type;

export const DeleteBuildBatchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: NonEmptyString,
  }),
);

export type DeleteBuildBatchInput = typeof DeleteBuildBatchInput.Type;

export const DeleteFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: NonEmptyString,
  }),
);

export type DeleteFleetInput = typeof DeleteFleetInput.Type;

export const DeleteProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: NonEmptyString,
  }),
);

export type DeleteProjectInput = typeof DeleteProjectInput.Type;

export const DeleteReportInput = DeleteFleetInput;

export type DeleteReportInput = typeof DeleteReportInput.Type;

export const DeleteReportGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: NonEmptyString,
    deleteReports: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteReportGroupInput = typeof DeleteReportGroupInput.Type;

export const DeleteResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: NonEmptyString,
  }),
);

export type DeleteResourcePolicyInput = typeof DeleteResourcePolicyInput.Type;

export const DeleteSourceCredentialsInput = DeleteFleetInput;

export type DeleteSourceCredentialsInput =
  typeof DeleteSourceCredentialsInput.Type;

export const DeleteSourceCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: Schema.optionalKey(NonEmptyString),
    }),
);

export type DeleteSourceCredentialsOutput =
  typeof DeleteSourceCredentialsOutput.Type;

export const GetResourcePolicyInput = DeleteResourcePolicyInput;

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policy: Schema.optionalKey(NonEmptyString),
  }),
);

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutput.Type;

export const ImportSourceCredentialsOutput = DeleteSourceCredentialsOutput;

export type ImportSourceCredentialsOutput =
  typeof ImportSourceCredentialsOutput.Type;

export const InvalidateProjectCacheInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      projectName: NonEmptyString,
    }),
);

export type InvalidateProjectCacheInput =
  typeof InvalidateProjectCacheInput.Type;

export const ListBuildBatchesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ids: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListBuildBatchesOutput = typeof ListBuildBatchesOutput.Type;

export const ListBuildBatchesForProjectOutput = ListBuildBatchesOutput;

export type ListBuildBatchesForProjectOutput =
  typeof ListBuildBatchesForProjectOutput.Type;

export const ListBuildsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ids: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListBuildsOutput = typeof ListBuildsOutput.Type;

export const ListBuildsForProjectOutput = ListBuildsOutput;

export type ListBuildsForProjectOutput = typeof ListBuildsForProjectOutput.Type;

export const ListFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(Schema.String),
    fleets: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type ListFleetsOutput = typeof ListFleetsOutput.Type;

export const ListProjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(Schema.String),
    projects: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type ListProjectsOutput = typeof ListProjectsOutput.Type;

export const ListReportGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(Schema.String),
    reportGroups: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type ListReportGroupsOutput = typeof ListReportGroupsOutput.Type;

export const ListReportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(Schema.String),
    reports: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type ListReportsOutput = typeof ListReportsOutput.Type;

export const ListReportsForReportGroupOutput = ListReportsOutput;

export type ListReportsForReportGroupOutput =
  typeof ListReportsForReportGroupOutput.Type;

export const ListSandboxesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ids: Schema.optionalKey(Schema.Array(NonEmptyString)),
    nextToken: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    policy: NonEmptyString,
    resourceArn: NonEmptyString,
  }),
);

export type PutResourcePolicyInput = typeof PutResourcePolicyInput.Type;

export const PutResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.optionalKey(NonEmptyString),
  }),
);

export type PutResourcePolicyOutput = typeof PutResourcePolicyOutput.Type;

export const RetryBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
    idempotencyToken: Schema.optionalKey(Schema.String),
  }),
);

export type RetryBuildInput = typeof RetryBuildInput.Type;

export const StartSandboxInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    projectName: Schema.optionalKey(NonEmptyString),
    idempotencyToken: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
  }),
);

export type StartSandboxInput = typeof StartSandboxInput.Type;

export const StartSandboxConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
    statusCode: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "BuildNotDeleted" }),
);

export type BuildNotDeleted = typeof BuildNotDeleted.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    vpcId: Schema.optionalKey(NonEmptyString),
    subnets: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(16).annotate({
          expected: "a value with a length of at most 16",
        }),
      ),
    ),
    securityGroupIds: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const CodeCoverage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
    reportARN: Schema.optionalKey(NonEmptyString),
    filePath: Schema.optionalKey(NonEmptyString),
    lineCoveragePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    linesCovered: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    linesMissed: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    branchCoveragePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    branchesCovered: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    branchesMissed: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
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
  }).annotate({ identifier: "CodeCoverage" }),
);

export type CodeCoverage = typeof CodeCoverage.Type;

export const TestCase = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportArn: Schema.optionalKey(NonEmptyString),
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
  }).annotate({ identifier: "TestCase" }),
);

export type TestCase = typeof TestCase.Type;

export const ReportWithRawData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportArn: Schema.optionalKey(NonEmptyString),
    data: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ReportWithRawData" }),
);

export type ReportWithRawData = typeof ReportWithRawData.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    subnetId: Schema.optionalKey(NonEmptyString),
    networkInterfaceId: Schema.optionalKey(NonEmptyString),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const ExportedEnvironmentVariable = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: Schema.optionalKey(NonEmptyString),
      value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ExportedEnvironmentVariable" }),
);

export type ExportedEnvironmentVariable =
  typeof ExportedEnvironmentVariable.Type;

export const DebugSession = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sessionEnabled: Schema.optionalKey(Schema.Boolean),
    sessionTarget: Schema.optionalKey(NonEmptyString),
  }).annotate({ identifier: "DebugSession" }),
);

export type DebugSession = typeof DebugSession.Type;

export const BatchRestrictions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    maximumBuildsAllowed: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    computeTypesAllowed: Schema.optionalKey(Schema.Array(NonEmptyString)),
    fleetsAllowed: Schema.optionalKey(Schema.Array(NonEmptyString)),
  }).annotate({ identifier: "BatchRestrictions" }),
);

export type BatchRestrictions = typeof BatchRestrictions.Type;

export const DeleteWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    projectName: ProjectName,
  }),
);

export type DeleteWebhookInput = typeof DeleteWebhookInput.Type;

export const ListBuildsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sortOrder: Schema.optionalKey(SortOrderType),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListBuildsInput = typeof ListBuildsInput.Type;

export const ListBuildsForProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    projectName: NonEmptyString,
    sortOrder: Schema.optionalKey(SortOrderType),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListBuildsForProjectInput = typeof ListBuildsForProjectInput.Type;

export const ListCommandExecutionsForSandboxInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      sandboxId: NonEmptyString,
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      sortOrder: Schema.optionalKey(SortOrderType),
      nextToken: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
    }),
  );

export type ListCommandExecutionsForSandboxInput =
  typeof ListCommandExecutionsForSandboxInput.Type;

export const ListSandboxesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    sortOrder: Schema.optionalKey(SortOrderType),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListSandboxesInput = typeof ListSandboxesInput.Type;

export const ListSandboxesForProjectInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      projectName: NonEmptyString,
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      sortOrder: Schema.optionalKey(SortOrderType),
      nextToken: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
    }),
);

export type ListSandboxesForProjectInput =
  typeof ListSandboxesForProjectInput.Type;

export const DescribeCodeCoveragesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportArn: NonEmptyString,
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    sortOrder: Schema.optionalKey(SortOrderType),
    sortBy: Schema.optionalKey(ReportCodeCoverageSortByType),
    minLineCoveragePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    maxLineCoveragePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeCodeCoveragesInput = typeof DescribeCodeCoveragesInput.Type;

export const DescribeTestCasesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportArn: Schema.String,
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    filter: Schema.optionalKey(TestCaseFilter),
  }),
);

export type DescribeTestCasesInput = typeof DescribeTestCasesInput.Type;

export const GetReportGroupTrendInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportGroupArn: NonEmptyString,
    numOfReports: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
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
    Schema.Struct({
      username: Schema.optionalKey(NonEmptyString),
      token: SensitiveNonEmptyString,
      serverType: ServerType,
      authType: AuthType,
      shouldOverwrite: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ImportSourceCredentialsInput =
  typeof ImportSourceCredentialsInput.Type;

export const SourceCredentialsInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(NonEmptyString),
    serverType: Schema.optionalKey(ServerType),
    authType: Schema.optionalKey(AuthType),
    resource: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SourceCredentialsInfo" }),
);

export type SourceCredentialsInfo = typeof SourceCredentialsInfo.Type;

export const ListFleetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    sortOrder: Schema.optionalKey(SortOrderType),
    sortBy: Schema.optionalKey(FleetSortByType),
  }),
);

export type ListFleetsInput = typeof ListFleetsInput.Type;

export const ListProjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sortBy: Schema.optionalKey(ProjectSortByType),
    sortOrder: Schema.optionalKey(SortOrderType),
    nextToken: Schema.optionalKey(NonEmptyString),
  }),
);

export type ListProjectsInput = typeof ListProjectsInput.Type;

export const ListReportGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sortOrder: Schema.optionalKey(SortOrderType),
    sortBy: Schema.optionalKey(ReportGroupSortByType),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListReportGroupsInput = typeof ListReportGroupsInput.Type;

export const ListSharedProjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sortBy: Schema.optionalKey(SharedResourceSortByType),
    sortOrder: Schema.optionalKey(SortOrderType),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(NonEmptyString),
  }),
);

export type ListSharedProjectsInput = typeof ListSharedProjectsInput.Type;

export const ListSharedReportGroupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      sortOrder: Schema.optionalKey(SortOrderType),
      sortBy: Schema.optionalKey(SharedResourceSortByType),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListSharedReportGroupsInput =
  typeof ListSharedReportGroupsInput.Type;

export const RetryBuildBatchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
    idempotencyToken: Schema.optionalKey(Schema.String),
    retryType: Schema.optionalKey(RetryBuildBatchType),
  }),
);

export type RetryBuildBatchInput = typeof RetryBuildBatchInput.Type;

export const StartCommandExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sandboxId: NonEmptyString,
    command: SensitiveNonEmptyString,
    type: Schema.optionalKey(CommandType),
  }),
);

export type StartCommandExecutionInput = typeof StartCommandExecutionInput.Type;

export const StartSandboxConnectionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ssmSession: Schema.optionalKey(SSMSession),
    }),
);

export type StartSandboxConnectionOutput =
  typeof StartSandboxConnectionOutput.Type;

export const UpdateProjectVisibilityInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      projectArn: NonEmptyString,
      projectVisibility: ProjectVisibilityType,
      resourceAccessRole: Schema.optionalKey(NonEmptyString),
    }),
);

export type UpdateProjectVisibilityInput =
  typeof UpdateProjectVisibilityInput.Type;

export const UpdateProjectVisibilityOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      projectArn: Schema.optionalKey(NonEmptyString),
      publicProjectAlias: Schema.optionalKey(NonEmptyString),
      projectVisibility: Schema.optionalKey(ProjectVisibilityType),
    }),
);

export type UpdateProjectVisibilityOutput =
  typeof UpdateProjectVisibilityOutput.Type;

export const BuildBatchFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(StatusType),
  }).annotate({ identifier: "BuildBatchFilter" }),
);

export type BuildBatchFilter = typeof BuildBatchFilter.Type;

export const ReportFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(ReportStatusType),
  }).annotate({ identifier: "ReportFilter" }),
);

export type ReportFilter = typeof ReportFilter.Type;

export const ComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    instanceType: Schema.optionalKey(NonEmptyString),
  }).annotate({ identifier: "ComputeConfiguration" }),
);

export type ComputeConfiguration = typeof ComputeConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Schema.optionalKey(KeyInput),
    value: Schema.optionalKey(ValueInput),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ResolvedArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(ArtifactsType),
    location: Schema.optionalKey(Schema.String),
    identifier: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ResolvedArtifact" }),
);

export type ResolvedArtifact = typeof ResolvedArtifact.Type;

export const ProjectArtifacts = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "ProjectArtifacts" }),
);

export type ProjectArtifacts = typeof ProjectArtifacts.Type;

export const BuildArtifacts = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    location: Schema.optionalKey(Schema.String),
    sha256sum: Schema.optionalKey(Schema.String),
    md5sum: Schema.optionalKey(Schema.String),
    overrideArtifactName: Schema.optionalKey(Schema.Boolean),
    encryptionDisabled: Schema.optionalKey(Schema.Boolean),
    artifactIdentifier: Schema.optionalKey(Schema.String),
    bucketOwnerAccess: Schema.optionalKey(BucketOwnerAccess),
  }).annotate({ identifier: "BuildArtifacts" }),
);

export type BuildArtifacts = typeof BuildArtifacts.Type;

export const ProjectCache = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: CacheType,
    location: Schema.optionalKey(Schema.String),
    modes: Schema.optionalKey(Schema.Array(CacheMode)),
    cacheNamespace: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ProjectCache" }),
);

export type ProjectCache = typeof ProjectCache.Type;

export const ProjectFileSystemLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(FileSystemType),
    location: Schema.optionalKey(Schema.String),
    mountPoint: Schema.optionalKey(Schema.String),
    identifier: Schema.optionalKey(Schema.String),
    mountOptions: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ProjectFileSystemLocation" }),
);

export type ProjectFileSystemLocation = typeof ProjectFileSystemLocation.Type;

export const WebhookFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: WebhookFilterType,
    pattern: Schema.String,
    excludeMatchedPattern: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "WebhookFilter" }),
);

export type WebhookFilter = typeof WebhookFilter.Type;

export const ScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    domain: Schema.optionalKey(Schema.String),
    scope: WebhookScopeType,
  }).annotate({ identifier: "ScopeConfiguration" }),
);

export type ScopeConfiguration = typeof ScopeConfiguration.Type;

export const PullRequestBuildPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    requiresCommentApproval: PullRequestBuildCommentApproval,
    approverRoles: Schema.optionalKey(
      Schema.Array(PullRequestBuildApproverRole),
    ),
  }).annotate({ identifier: "PullRequestBuildPolicy" }),
);

export type PullRequestBuildPolicy = typeof PullRequestBuildPolicy.Type;

export const EnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: NonEmptyString,
    value: Schema.String,
    type: Schema.optionalKey(EnvironmentVariableType),
  }).annotate({ identifier: "EnvironmentVariable" }),
);

export type EnvironmentVariable = typeof EnvironmentVariable.Type;

export const SourceAuth = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: SourceAuthType,
    resource: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SourceAuth" }),
);

export type SourceAuth = typeof SourceAuth.Type;

export const RegistryCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    credential: NonEmptyString,
    credentialProvider: CredentialProviderType,
  }).annotate({ identifier: "RegistryCredential" }),
);

export type RegistryCredential = typeof RegistryCredential.Type;

export const BuildBatchPhase = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "BuildBatchPhase" }),
);

export type BuildBatchPhase = typeof BuildBatchPhase.Type;

export const SandboxSessionPhase = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "SandboxSessionPhase" }),
);

export type SandboxSessionPhase = typeof SandboxSessionPhase.Type;

export const BuildPhase = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "BuildPhase" }),
);

export type BuildPhase = typeof BuildPhase.Type;

export const FleetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    statusCode: Schema.optionalKey(FleetStatusCode),
    context: Schema.optionalKey(FleetContextCode),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "FleetStatus" }),
);

export type FleetStatus = typeof FleetStatus.Type;

export const TestReportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    total: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    statusCounts: ReportStatusCounts,
    durationInNanoSeconds: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "TestReportSummary" }),
);

export type TestReportSummary = typeof TestReportSummary.Type;

export const TargetTrackingScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      metricType: Schema.optionalKey(FleetScalingMetricType),
      targetValue: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "TargetTrackingScalingConfiguration" }),
  );

export type TargetTrackingScalingConfiguration =
  typeof TargetTrackingScalingConfiguration.Type;

export const FleetProxyRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: FleetProxyRuleType,
    effect: FleetProxyRuleEffectType,
    entities: Schema.Array(Schema.String).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }).annotate({ identifier: "FleetProxyRule" }),
);

export type FleetProxyRule = typeof FleetProxyRule.Type;

export const DockerServer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    computeType: ComputeType,
    securityGroupIds: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    status: Schema.optionalKey(DockerServerStatus),
  }).annotate({ identifier: "DockerServer" }),
);

export type DockerServer = typeof DockerServer.Type;

export const CloudWatchLogsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: LogsConfigStatusType,
    groupName: Schema.optionalKey(Schema.String),
    streamName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CloudWatchLogsConfig" }),
);

export type CloudWatchLogsConfig = typeof CloudWatchLogsConfig.Type;

export const S3LogsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: LogsConfigStatusType,
    location: Schema.optionalKey(Schema.String),
    encryptionDisabled: Schema.optionalKey(Schema.Boolean),
    bucketOwnerAccess: Schema.optionalKey(BucketOwnerAccess),
  }).annotate({ identifier: "S3LogsConfig" }),
);

export type S3LogsConfig = typeof S3LogsConfig.Type;

export const S3ReportExportConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bucket: Schema.optionalKey(NonEmptyString),
    bucketOwner: Schema.optionalKey(Schema.String),
    path: Schema.optionalKey(Schema.String),
    packaging: Schema.optionalKey(ReportPackagingType),
    encryptionKey: Schema.optionalKey(NonEmptyString),
    encryptionDisabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "S3ReportExportConfig" }),
);

export type S3ReportExportConfig = typeof S3ReportExportConfig.Type;

export const EnvironmentLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    language: Schema.optionalKey(LanguageType),
    images: Schema.optionalKey(Schema.Array(EnvironmentImage)),
  }).annotate({ identifier: "EnvironmentLanguage" }),
);

export type EnvironmentLanguage = typeof EnvironmentLanguage.Type;

export const BatchDeleteBuildsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    buildsDeleted: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    buildsNotDeleted: Schema.optionalKey(Schema.Array(BuildNotDeleted)),
  }),
);

export type BatchDeleteBuildsOutput = typeof BatchDeleteBuildsOutput.Type;

export const DeleteBuildBatchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    statusCode: Schema.optionalKey(Schema.String),
    buildsDeleted: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    buildsNotDeleted: Schema.optionalKey(Schema.Array(BuildNotDeleted)),
  }),
);

export type DeleteBuildBatchOutput = typeof DeleteBuildBatchOutput.Type;

export const DescribeCodeCoveragesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nextToken: Schema.optionalKey(Schema.String),
      codeCoverages: Schema.optionalKey(Schema.Array(CodeCoverage)),
    }),
);

export type DescribeCodeCoveragesOutput =
  typeof DescribeCodeCoveragesOutput.Type;

export const DescribeTestCasesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(Schema.String),
    testCases: Schema.optionalKey(Schema.Array(TestCase)),
  }),
);

export type DescribeTestCasesOutput = typeof DescribeTestCasesOutput.Type;

export const GetReportGroupTrendOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stats: Schema.optionalKey(ReportGroupTrendStats),
    rawData: Schema.optionalKey(Schema.Array(ReportWithRawData)),
  }),
);

export type GetReportGroupTrendOutput = typeof GetReportGroupTrendOutput.Type;

export const ProjectBuildBatchConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serviceRole: Schema.optionalKey(NonEmptyString),
    combineArtifacts: Schema.optionalKey(Schema.Boolean),
    restrictions: Schema.optionalKey(BatchRestrictions),
    timeoutInMins: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    batchReportMode: Schema.optionalKey(BatchReportModeType),
  }).annotate({ identifier: "ProjectBuildBatchConfig" }),
);

export type ProjectBuildBatchConfig = typeof ProjectBuildBatchConfig.Type;

export const ListSourceCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      sourceCredentialsInfos: Schema.optionalKey(
        Schema.Array(SourceCredentialsInfo),
      ),
    }),
);

export type ListSourceCredentialsOutput =
  typeof ListSourceCredentialsOutput.Type;

export const ListBuildBatchesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    filter: Schema.optionalKey(BuildBatchFilter),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    sortOrder: Schema.optionalKey(SortOrderType),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListBuildBatchesInput = typeof ListBuildBatchesInput.Type;

export const ListBuildBatchesForProjectInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      projectName: Schema.optionalKey(NonEmptyString),
      filter: Schema.optionalKey(BuildBatchFilter),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      sortOrder: Schema.optionalKey(SortOrderType),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListBuildBatchesForProjectInput =
  typeof ListBuildBatchesForProjectInput.Type;

export const ListReportsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sortOrder: Schema.optionalKey(SortOrderType),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    filter: Schema.optionalKey(ReportFilter),
  }),
);

export type ListReportsInput = typeof ListReportsInput.Type;

export const ListReportsForReportGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      reportGroupArn: Schema.String,
      nextToken: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(SortOrderType),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      filter: Schema.optionalKey(ReportFilter),
    }),
);

export type ListReportsForReportGroupInput =
  typeof ListReportsForReportGroupInput.Type;

export const BuildSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    requestedOn: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    buildStatus: Schema.optionalKey(StatusType),
    primaryArtifact: Schema.optionalKey(ResolvedArtifact),
    secondaryArtifacts: Schema.optionalKey(Schema.Array(ResolvedArtifact)),
  }).annotate({ identifier: "BuildSummary" }),
);

export type BuildSummary = typeof BuildSummary.Type;

export const CreateWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    projectName: ProjectName,
    branchFilter: Schema.optionalKey(Schema.String),
    filterGroups: Schema.optionalKey(Schema.Array(Schema.Array(WebhookFilter))),
    buildType: Schema.optionalKey(WebhookBuildType),
    manualCreation: Schema.optionalKey(Schema.Boolean),
    scopeConfiguration: Schema.optionalKey(ScopeConfiguration),
    pullRequestBuildPolicy: Schema.optionalKey(PullRequestBuildPolicy),
  }),
);

export type CreateWebhookInput = typeof CreateWebhookInput.Type;

export const UpdateWebhookInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    projectName: ProjectName,
    branchFilter: Schema.optionalKey(Schema.String),
    rotateSecret: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    filterGroups: Schema.optionalKey(Schema.Array(Schema.Array(WebhookFilter))),
    buildType: Schema.optionalKey(WebhookBuildType),
    pullRequestBuildPolicy: Schema.optionalKey(PullRequestBuildPolicy),
  }),
);

export type UpdateWebhookInput = typeof UpdateWebhookInput.Type;

export const Webhook = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    url: Schema.optionalKey(NonEmptyString),
    payloadUrl: Schema.optionalKey(NonEmptyString),
    secret: Schema.optionalKey(NonEmptyString),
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
  }).annotate({ identifier: "Webhook" }),
);

export type Webhook = typeof Webhook.Type;

export const ProjectSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: SourceType,
    location: Schema.optionalKey(Schema.String),
    gitCloneDepth: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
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
  }).annotate({ identifier: "ProjectSource" }),
);

export type ProjectSource = typeof ProjectSource.Type;

export const ScalingConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scalingType: Schema.optionalKey(FleetScalingType),
    targetTrackingScalingConfigs: Schema.optionalKey(
      Schema.Array(TargetTrackingScalingConfiguration),
    ),
    maxCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "ScalingConfigurationInput" }),
);

export type ScalingConfigurationInput = typeof ScalingConfigurationInput.Type;

export const ScalingConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "ScalingConfigurationOutput" }),
);

export type ScalingConfigurationOutput = typeof ScalingConfigurationOutput.Type;

export const ProxyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    defaultBehavior: Schema.optionalKey(FleetProxyRuleBehavior),
    orderedProxyRules: Schema.optionalKey(
      Schema.Array(FleetProxyRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = typeof ProxyConfiguration.Type;

export const ProjectEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: EnvironmentType,
    image: NonEmptyString,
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
  }).annotate({ identifier: "ProjectEnvironment" }),
);

export type ProjectEnvironment = typeof ProjectEnvironment.Type;

export const LogsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cloudWatchLogs: Schema.optionalKey(CloudWatchLogsConfig),
    s3Logs: Schema.optionalKey(S3LogsConfig),
  }).annotate({ identifier: "LogsConfig" }),
);

export type LogsConfig = typeof LogsConfig.Type;

export const LogsLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    groupName: Schema.optionalKey(Schema.String),
    streamName: Schema.optionalKey(Schema.String),
    deepLink: Schema.optionalKey(Schema.String),
    s3DeepLink: Schema.optionalKey(Schema.String),
    cloudWatchLogsArn: Schema.optionalKey(Schema.String),
    s3LogsArn: Schema.optionalKey(Schema.String),
    cloudWatchLogs: Schema.optionalKey(CloudWatchLogsConfig),
    s3Logs: Schema.optionalKey(S3LogsConfig),
  }).annotate({ identifier: "LogsLocation" }),
);

export type LogsLocation = typeof LogsLocation.Type;

export const ReportExportConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    exportConfigType: Schema.optionalKey(ReportExportConfigType),
    s3Destination: Schema.optionalKey(S3ReportExportConfig),
  }).annotate({ identifier: "ReportExportConfig" }),
);

export type ReportExportConfig = typeof ReportExportConfig.Type;

export const EnvironmentPlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    platform: Schema.optionalKey(PlatformType),
    languages: Schema.optionalKey(Schema.Array(EnvironmentLanguage)),
  }).annotate({ identifier: "EnvironmentPlatform" }),
);

export type EnvironmentPlatform = typeof EnvironmentPlatform.Type;

export const BuildGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    identifier: Schema.optionalKey(Schema.String),
    dependsOn: Schema.optionalKey(Schema.Array(NonEmptyString)),
    ignoreFailure: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    currentBuildSummary: Schema.optionalKey(BuildSummary),
    priorBuildSummaryList: Schema.optionalKey(Schema.Array(BuildSummary)),
  }).annotate({ identifier: "BuildGroup" }),
);

export type BuildGroup = typeof BuildGroup.Type;

export const CreateWebhookOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    webhook: Schema.optionalKey(Webhook),
  }),
);

export type CreateWebhookOutput = typeof CreateWebhookOutput.Type;

export const UpdateWebhookOutput = CreateWebhookOutput;

export type UpdateWebhookOutput = typeof UpdateWebhookOutput.Type;

export const CreateFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: FleetName,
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
    imageId: Schema.optionalKey(NonEmptyString),
    fleetServiceRole: Schema.optionalKey(NonEmptyString),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type CreateFleetInput = typeof CreateFleetInput.Type;

export const UpdateFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: NonEmptyString,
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
    imageId: Schema.optionalKey(NonEmptyString),
    fleetServiceRole: Schema.optionalKey(NonEmptyString),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type UpdateFleetInput = typeof UpdateFleetInput.Type;

export const Fleet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(NonEmptyString),
    name: Schema.optionalKey(FleetName),
    id: Schema.optionalKey(NonEmptyString),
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
    imageId: Schema.optionalKey(NonEmptyString),
    fleetServiceRole: Schema.optionalKey(NonEmptyString),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "Fleet" }),
);

export type Fleet = typeof Fleet.Type;

export const CreateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: ProjectName,
    description: Schema.optionalKey(ProjectDescription),
    source: ProjectSource,
    secondarySources: Schema.optionalKey(
      Schema.Array(ProjectSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    sourceVersion: Schema.optionalKey(Schema.String),
    secondarySourceVersions: Schema.optionalKey(
      Schema.Array(ProjectSourceVersion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    artifacts: ProjectArtifacts,
    secondaryArtifacts: Schema.optionalKey(
      Schema.Array(ProjectArtifacts).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    cache: Schema.optionalKey(ProjectCache),
    environment: ProjectEnvironment,
    serviceRole: NonEmptyString,
    timeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKey: Schema.optionalKey(NonEmptyString),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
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
  }),
);

export type CreateProjectInput = typeof CreateProjectInput.Type;

export const StartBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    projectName: NonEmptyString,
    secondarySourcesOverride: Schema.optionalKey(
      Schema.Array(ProjectSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    secondarySourcesVersionOverride: Schema.optionalKey(
      Schema.Array(ProjectSourceVersion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    sourceVersion: Schema.optionalKey(Schema.String),
    artifactsOverride: Schema.optionalKey(ProjectArtifacts),
    secondaryArtifactsOverride: Schema.optionalKey(
      Schema.Array(ProjectArtifacts).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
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
    imageOverride: Schema.optionalKey(NonEmptyString),
    computeTypeOverride: Schema.optionalKey(ComputeType),
    certificateOverride: Schema.optionalKey(Schema.String),
    cacheOverride: Schema.optionalKey(ProjectCache),
    serviceRoleOverride: Schema.optionalKey(NonEmptyString),
    privilegedModeOverride: Schema.optionalKey(Schema.Boolean),
    timeoutInMinutesOverride: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutesOverride: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKeyOverride: Schema.optionalKey(NonEmptyString),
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
  }),
);

export type StartBuildInput = typeof StartBuildInput.Type;

export const StartBuildBatchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    projectName: NonEmptyString,
    secondarySourcesOverride: Schema.optionalKey(
      Schema.Array(ProjectSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    secondarySourcesVersionOverride: Schema.optionalKey(
      Schema.Array(ProjectSourceVersion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    sourceVersion: Schema.optionalKey(Schema.String),
    artifactsOverride: Schema.optionalKey(ProjectArtifacts),
    secondaryArtifactsOverride: Schema.optionalKey(
      Schema.Array(ProjectArtifacts).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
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
    imageOverride: Schema.optionalKey(NonEmptyString),
    computeTypeOverride: Schema.optionalKey(ComputeType),
    certificateOverride: Schema.optionalKey(Schema.String),
    cacheOverride: Schema.optionalKey(ProjectCache),
    serviceRoleOverride: Schema.optionalKey(NonEmptyString),
    privilegedModeOverride: Schema.optionalKey(Schema.Boolean),
    buildTimeoutInMinutesOverride: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutesOverride: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKeyOverride: Schema.optionalKey(NonEmptyString),
    idempotencyToken: Schema.optionalKey(Schema.String),
    logsConfigOverride: Schema.optionalKey(LogsConfig),
    registryCredentialOverride: Schema.optionalKey(RegistryCredential),
    imagePullCredentialsTypeOverride: Schema.optionalKey(
      ImagePullCredentialsType,
    ),
    buildBatchConfigOverride: Schema.optionalKey(ProjectBuildBatchConfig),
    debugSessionEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type StartBuildBatchInput = typeof StartBuildBatchInput.Type;

export const UpdateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: NonEmptyString,
    description: Schema.optionalKey(ProjectDescription),
    source: Schema.optionalKey(ProjectSource),
    secondarySources: Schema.optionalKey(
      Schema.Array(ProjectSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    sourceVersion: Schema.optionalKey(Schema.String),
    secondarySourceVersions: Schema.optionalKey(
      Schema.Array(ProjectSourceVersion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    artifacts: Schema.optionalKey(ProjectArtifacts),
    secondaryArtifacts: Schema.optionalKey(
      Schema.Array(ProjectArtifacts).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    cache: Schema.optionalKey(ProjectCache),
    environment: Schema.optionalKey(ProjectEnvironment),
    serviceRole: Schema.optionalKey(NonEmptyString),
    timeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKey: Schema.optionalKey(NonEmptyString),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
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
  }),
);

export type UpdateProjectInput = typeof UpdateProjectInput.Type;

export const Project = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(ProjectName),
    arn: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(ProjectDescription),
    source: Schema.optionalKey(ProjectSource),
    secondarySources: Schema.optionalKey(
      Schema.Array(ProjectSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    sourceVersion: Schema.optionalKey(Schema.String),
    secondarySourceVersions: Schema.optionalKey(
      Schema.Array(ProjectSourceVersion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    artifacts: Schema.optionalKey(ProjectArtifacts),
    secondaryArtifacts: Schema.optionalKey(
      Schema.Array(ProjectArtifacts).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    cache: Schema.optionalKey(ProjectCache),
    environment: Schema.optionalKey(ProjectEnvironment),
    serviceRole: Schema.optionalKey(NonEmptyString),
    timeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    queuedTimeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    encryptionKey: Schema.optionalKey(NonEmptyString),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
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
    publicProjectAlias: Schema.optionalKey(NonEmptyString),
    resourceAccessRole: Schema.optionalKey(NonEmptyString),
    autoRetryLimit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "Project" }),
);

export type Project = typeof Project.Type;

export const Build = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
    arn: Schema.optionalKey(NonEmptyString),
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
    sourceVersion: Schema.optionalKey(NonEmptyString),
    resolvedSourceVersion: Schema.optionalKey(NonEmptyString),
    projectName: Schema.optionalKey(NonEmptyString),
    phases: Schema.optionalKey(Schema.Array(BuildPhase)),
    source: Schema.optionalKey(ProjectSource),
    secondarySources: Schema.optionalKey(
      Schema.Array(ProjectSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    secondarySourceVersions: Schema.optionalKey(
      Schema.Array(ProjectSourceVersion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    artifacts: Schema.optionalKey(BuildArtifacts),
    secondaryArtifacts: Schema.optionalKey(
      Schema.Array(BuildArtifacts).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    cache: Schema.optionalKey(ProjectCache),
    environment: Schema.optionalKey(ProjectEnvironment),
    serviceRole: Schema.optionalKey(NonEmptyString),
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
    encryptionKey: Schema.optionalKey(NonEmptyString),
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
  }).annotate({ identifier: "Build" }),
);

export type Build = typeof Build.Type;

export const CommandExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
    sandboxId: Schema.optionalKey(NonEmptyString),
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
    status: Schema.optionalKey(NonEmptyString),
    command: Schema.optionalKey(SensitiveNonEmptyString),
    type: Schema.optionalKey(CommandType),
    exitCode: Schema.optionalKey(NonEmptyString),
    standardOutputContent: Schema.optionalKey(SensitiveNonEmptyString),
    standardErrContent: Schema.optionalKey(SensitiveNonEmptyString),
    logs: Schema.optionalKey(LogsLocation),
    sandboxArn: Schema.optionalKey(NonEmptyString),
  }).annotate({ identifier: "CommandExecution" }),
);

export type CommandExecution = typeof CommandExecution.Type;

export const SandboxSession = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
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
    resolvedSourceVersion: Schema.optionalKey(NonEmptyString),
    logs: Schema.optionalKey(LogsLocation),
    networkInterface: Schema.optionalKey(NetworkInterface),
  }).annotate({ identifier: "SandboxSession" }),
);

export type SandboxSession = typeof SandboxSession.Type;

export const CreateReportGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: ReportGroupName,
    type: ReportType,
    exportConfig: ReportExportConfig,
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type CreateReportGroupInput = typeof CreateReportGroupInput.Type;

export const UpdateReportGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: NonEmptyString,
    exportConfig: Schema.optionalKey(ReportExportConfig),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type UpdateReportGroupInput = typeof UpdateReportGroupInput.Type;

export const ReportGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(NonEmptyString),
    name: Schema.optionalKey(ReportGroupName),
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
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    status: Schema.optionalKey(ReportGroupStatusType),
  }).annotate({ identifier: "ReportGroup" }),
);

export type ReportGroup = typeof ReportGroup.Type;

export const Report = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(NonEmptyString),
    type: Schema.optionalKey(ReportType),
    name: Schema.optionalKey(Schema.String),
    reportGroupArn: Schema.optionalKey(NonEmptyString),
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
  }).annotate({ identifier: "Report" }),
);

export type Report = typeof Report.Type;

export const ListCuratedEnvironmentImagesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      platforms: Schema.optionalKey(Schema.Array(EnvironmentPlatform)),
    }),
  );

export type ListCuratedEnvironmentImagesOutput =
  typeof ListCuratedEnvironmentImagesOutput.Type;

export const BuildBatch = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
    arn: Schema.optionalKey(NonEmptyString),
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
    sourceVersion: Schema.optionalKey(NonEmptyString),
    resolvedSourceVersion: Schema.optionalKey(NonEmptyString),
    projectName: Schema.optionalKey(NonEmptyString),
    phases: Schema.optionalKey(Schema.Array(BuildBatchPhase)),
    source: Schema.optionalKey(ProjectSource),
    secondarySources: Schema.optionalKey(
      Schema.Array(ProjectSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    secondarySourceVersions: Schema.optionalKey(
      Schema.Array(ProjectSourceVersion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    artifacts: Schema.optionalKey(BuildArtifacts),
    secondaryArtifacts: Schema.optionalKey(
      Schema.Array(BuildArtifacts).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    cache: Schema.optionalKey(ProjectCache),
    environment: Schema.optionalKey(ProjectEnvironment),
    serviceRole: Schema.optionalKey(NonEmptyString),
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
    encryptionKey: Schema.optionalKey(NonEmptyString),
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
  }).annotate({ identifier: "BuildBatch" }),
);

export type BuildBatch = typeof BuildBatch.Type;

export const BatchGetFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fleets: Schema.optionalKey(
      Schema.Array(Fleet).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    fleetsNotFound: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type BatchGetFleetsOutput = typeof BatchGetFleetsOutput.Type;

export const CreateFleetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fleet: Schema.optionalKey(Fleet),
  }),
);

export type CreateFleetOutput = typeof CreateFleetOutput.Type;

export const UpdateFleetOutput = CreateFleetOutput;

export type UpdateFleetOutput = typeof UpdateFleetOutput.Type;

export const BatchGetProjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    projects: Schema.optionalKey(Schema.Array(Project)),
    projectsNotFound: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type BatchGetProjectsOutput = typeof BatchGetProjectsOutput.Type;

export const CreateProjectOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    project: Schema.optionalKey(Project),
  }),
);

export type CreateProjectOutput = typeof CreateProjectOutput.Type;

export const UpdateProjectOutput = CreateProjectOutput;

export type UpdateProjectOutput = typeof UpdateProjectOutput.Type;

export const BatchGetBuildsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    builds: Schema.optionalKey(Schema.Array(Build)),
    buildsNotFound: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type BatchGetBuildsOutput = typeof BatchGetBuildsOutput.Type;

export const RetryBuildOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    build: Schema.optionalKey(Build),
  }),
);

export type RetryBuildOutput = typeof RetryBuildOutput.Type;

export const StartBuildOutput = RetryBuildOutput;

export type StartBuildOutput = typeof StartBuildOutput.Type;

export const StopBuildOutput = RetryBuildOutput;

export type StopBuildOutput = typeof StopBuildOutput.Type;

export const BatchGetCommandExecutionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      commandExecutions: Schema.optionalKey(Schema.Array(CommandExecution)),
      commandExecutionsNotFound: Schema.optionalKey(
        Schema.Array(NonEmptyString).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    }),
);

export type BatchGetCommandExecutionsOutput =
  typeof BatchGetCommandExecutionsOutput.Type;

export const ListCommandExecutionsForSandboxOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      commandExecutions: Schema.optionalKey(Schema.Array(CommandExecution)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListCommandExecutionsForSandboxOutput =
  typeof ListCommandExecutionsForSandboxOutput.Type;

export const StartCommandExecutionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      commandExecution: Schema.optionalKey(CommandExecution),
    }),
);

export type StartCommandExecutionOutput =
  typeof StartCommandExecutionOutput.Type;

export const Sandbox = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(NonEmptyString),
    arn: Schema.optionalKey(NonEmptyString),
    projectName: Schema.optionalKey(NonEmptyString),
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
    sourceVersion: Schema.optionalKey(NonEmptyString),
    secondarySources: Schema.optionalKey(
      Schema.Array(ProjectSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    secondarySourceVersions: Schema.optionalKey(
      Schema.Array(ProjectSourceVersion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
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
    encryptionKey: Schema.optionalKey(NonEmptyString),
    serviceRole: Schema.optionalKey(NonEmptyString),
    currentSession: Schema.optionalKey(SandboxSession),
  }).annotate({ identifier: "Sandbox" }),
);

export type Sandbox = typeof Sandbox.Type;

export const BatchGetReportGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportGroups: Schema.optionalKey(
      Schema.Array(ReportGroup).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    reportGroupsNotFound: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type BatchGetReportGroupsOutput = typeof BatchGetReportGroupsOutput.Type;

export const CreateReportGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reportGroup: Schema.optionalKey(ReportGroup),
  }),
);

export type CreateReportGroupOutput = typeof CreateReportGroupOutput.Type;

export const UpdateReportGroupOutput = CreateReportGroupOutput;

export type UpdateReportGroupOutput = typeof UpdateReportGroupOutput.Type;

export const BatchGetReportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reports: Schema.optionalKey(
      Schema.Array(Report).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    reportsNotFound: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type BatchGetReportsOutput = typeof BatchGetReportsOutput.Type;

export const BatchGetBuildBatchesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    buildBatches: Schema.optionalKey(
      Schema.Array(BuildBatch).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    buildBatchesNotFound: Schema.optionalKey(
      Schema.Array(NonEmptyString).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type BatchGetBuildBatchesOutput = typeof BatchGetBuildBatchesOutput.Type;

export const RetryBuildBatchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    buildBatch: Schema.optionalKey(BuildBatch),
  }),
);

export type RetryBuildBatchOutput = typeof RetryBuildBatchOutput.Type;

export const StartBuildBatchOutput = RetryBuildBatchOutput;

export type StartBuildBatchOutput = typeof StartBuildBatchOutput.Type;

export const StopBuildBatchOutput = RetryBuildBatchOutput;

export type StopBuildBatchOutput = typeof StopBuildBatchOutput.Type;

export const BatchGetSandboxesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sandboxes: Schema.optionalKey(Schema.Array(Sandbox)),
    sandboxesNotFound: Schema.optionalKey(Schema.Array(NonEmptyString)),
  }),
);

export type BatchGetSandboxesOutput = typeof BatchGetSandboxesOutput.Type;

export const StartSandboxOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sandbox: Schema.optionalKey(Sandbox),
  }),
);

export type StartSandboxOutput = typeof StartSandboxOutput.Type;

export const StopSandboxOutput = StartSandboxOutput;

export type StopSandboxOutput = typeof StopSandboxOutput.Type;
