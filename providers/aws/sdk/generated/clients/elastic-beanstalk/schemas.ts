// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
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
  isPattern(new globalThis.RegExp("^.+\\/.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

export const InsufficientPrivilegesException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        message: optionalKey(Schema_String),
      }),
    ),
);

export type InsufficientPrivilegesException =
  typeof InsufficientPrivilegesException.Type;

export const ApplyEnvironmentManagedActionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnvironmentName: optionalKey(Schema_String),
      EnvironmentId: optionalKey(Schema_String),
      ActionId: Schema_String,
    }),
  );

export type ApplyEnvironmentManagedActionRequest =
  typeof ApplyEnvironmentManagedActionRequest.Type;

export const ElasticBeanstalkServiceException = InsufficientPrivilegesException;

export type ElasticBeanstalkServiceException =
  typeof ElasticBeanstalkServiceException.Type;

export const ManagedActionInvalidStateException =
  InsufficientPrivilegesException;

export type ManagedActionInvalidStateException =
  typeof ManagedActionInvalidStateException.Type;

export const TooManyEnvironmentsException = InsufficientPrivilegesException;

export type TooManyEnvironmentsException =
  typeof TooManyEnvironmentsException.Type;

export const TooManyApplicationsException = InsufficientPrivilegesException;

export type TooManyApplicationsException =
  typeof TooManyApplicationsException.Type;

export const CodeBuildNotInServiceRegionException =
  InsufficientPrivilegesException;

export type CodeBuildNotInServiceRegionException =
  typeof CodeBuildNotInServiceRegionException.Type;

export const S3LocationNotInServiceRegionException =
  InsufficientPrivilegesException;

export type S3LocationNotInServiceRegionException =
  typeof S3LocationNotInServiceRegionException.Type;

export const TooManyApplicationVersionsException =
  InsufficientPrivilegesException;

export type TooManyApplicationVersionsException =
  typeof TooManyApplicationVersionsException.Type;

export const TooManyBucketsException = InsufficientPrivilegesException;

export type TooManyBucketsException = typeof TooManyBucketsException.Type;

export const TooManyConfigurationTemplatesException =
  InsufficientPrivilegesException;

export type TooManyConfigurationTemplatesException =
  typeof TooManyConfigurationTemplatesException.Type;

export const TooManyPlatformsException = InsufficientPrivilegesException;

export type TooManyPlatformsException = typeof TooManyPlatformsException.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const S3SubscriptionRequiredException = InsufficientPrivilegesException;

export type S3SubscriptionRequiredException =
  typeof S3SubscriptionRequiredException.Type;

export const OperationInProgressException = InsufficientPrivilegesException;

export type OperationInProgressException =
  typeof OperationInProgressException.Type;

export const SourceBundleDeletionException = InsufficientPrivilegesException;

export type SourceBundleDeletionException =
  typeof SourceBundleDeletionException.Type;

export const DeletePlatformVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PlatformArn: optionalKey(Schema_String),
      }),
    ),
);

export type DeletePlatformVersionRequest =
  typeof DeletePlatformVersionRequest.Type;

export const PlatformVersionStillReferencedException =
  InsufficientPrivilegesException;

export type PlatformVersionStillReferencedException =
  typeof PlatformVersionStillReferencedException.Type;

export const InvalidRequestException = InsufficientPrivilegesException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const DescribePlatformVersionRequest = DeletePlatformVersionRequest;

export type DescribePlatformVersionRequest =
  typeof DescribePlatformVersionRequest.Type;

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

export const ResourceNotFoundException = InsufficientPrivilegesException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ResourceTypeNotSupportedException =
  InsufficientPrivilegesException;

export type ResourceTypeNotSupportedException =
  typeof ResourceTypeNotSupportedException.Type;

export const TooManyTagsException = InsufficientPrivilegesException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const EnvironmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(40).annotate({ identifier: "EnvironmentName" }),
  ),
);

export type EnvironmentName = typeof EnvironmentName.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InstanceRefresh"),
    Literal("PlatformUpdate"),
    Literal("Unknown"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const OperationsRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "OperationsRole" }),
  ),
);

export type OperationsRole = typeof OperationsRole.Type;

export const DNSCnamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(63).annotate({ identifier: "DNSCnamePrefix" }),
  ),
);

export type DNSCnamePrefix = typeof DNSCnamePrefix.Type;

export const DNSCname = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "DNSCname" }),
  ),
);

export type DNSCname = typeof DNSCname.Type;

export const ApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "ApplicationName" }),
  ),
);

export type ApplicationName = typeof ApplicationName.Type;

export const GroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(19).annotate({ identifier: "GroupName" }),
  ),
);

export type GroupName = typeof GroupName.Type;

export const VersionLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "VersionLabel" }),
  ),
);

export type VersionLabel = typeof VersionLabel.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(200).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ConfigurationTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "ConfigurationTemplateName" }),
  ),
);

export type ConfigurationTemplateName = typeof ConfigurationTemplateName.Type;

export const ConfigurationDeploymentStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("deployed"),
      Literal("pending"),
      Literal("failed"),
    ]).annotate({ identifier: "ConfigurationDeploymentStatus" }),
);

export type ConfigurationDeploymentStatus =
  typeof ConfigurationDeploymentStatus.Type;

export const EnvironmentTier = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Type: optionalKey(Schema_String),
      Version: optionalKey(Schema_String),
    }).annotate({ identifier: "EnvironmentTier" }),
  ),
);

export type EnvironmentTier = typeof EnvironmentTier.Type;

export const EnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Aborting"),
    Literal("Launching"),
    Literal("Updating"),
    Literal("LinkingFrom"),
    Literal("LinkingTo"),
    Literal("Ready"),
    Literal("Terminating"),
    Literal("Terminated"),
  ]).annotate({ identifier: "EnvironmentStatus" }),
);

export type EnvironmentStatus = typeof EnvironmentStatus.Type;

export const EnvironmentHealth = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Green"),
    Literal("Yellow"),
    Literal("Red"),
    Literal("Grey"),
  ]).annotate({ identifier: "EnvironmentHealth" }),
);

export type EnvironmentHealth = typeof EnvironmentHealth.Type;

export const EnvironmentHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NoData"),
    Literal("Unknown"),
    Literal("Pending"),
    Literal("Ok"),
    Literal("Info"),
    Literal("Warning"),
    Literal("Degraded"),
    Literal("Severe"),
    Literal("Suspended"),
  ]).annotate({ identifier: "EnvironmentHealthStatus" }),
);

export type EnvironmentHealthStatus = typeof EnvironmentHealthStatus.Type;

export const EnvironmentLink = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LinkName: optionalKey(Schema_String),
      EnvironmentName: optionalKey(Schema_String),
    }).annotate({ identifier: "EnvironmentLink" }),
  ),
);

export type EnvironmentLink = typeof EnvironmentLink.Type;

export const Builder = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ARN: optionalKey(Schema_String),
    }).annotate({ identifier: "Builder" }),
  ),
);

export type Builder = typeof Builder.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const EnvironmentHealthAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Status"),
    Literal("Color"),
    Literal("Causes"),
    Literal("ApplicationMetrics"),
    Literal("InstancesHealth"),
    Literal("All"),
    Literal("HealthStatus"),
    Literal("RefreshedAt"),
  ]).annotate({ identifier: "EnvironmentHealthAttribute" }),
);

export type EnvironmentHealthAttribute = typeof EnvironmentHealthAttribute.Type;

export const Cause = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "Cause" }),
  ),
);

export type Cause = typeof Cause.Type;

export const InstanceHealthSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NoData: optionalKey(Schema_Number.check(Schema_isFinite())),
      Unknown: optionalKey(Schema_Number.check(Schema_isFinite())),
      Pending: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ok: optionalKey(Schema_Number.check(Schema_isFinite())),
      Info: optionalKey(Schema_Number.check(Schema_isFinite())),
      Warning: optionalKey(Schema_Number.check(Schema_isFinite())),
      Degraded: optionalKey(Schema_Number.check(Schema_isFinite())),
      Severe: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "InstanceHealthSummary" }),
  ),
);

export type InstanceHealthSummary = typeof InstanceHealthSummary.Type;

export const ActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Scheduled"),
    Literal("Pending"),
    Literal("Running"),
    Literal("Unknown"),
  ]).annotate({ identifier: "ActionStatus" }),
);

export type ActionStatus = typeof ActionStatus.Type;

export const EventSeverity = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TRACE"),
    Literal("DEBUG"),
    Literal("INFO"),
    Literal("WARN"),
    Literal("ERROR"),
    Literal("FATAL"),
  ]).annotate({ identifier: "EventSeverity" }),
);

export type EventSeverity = typeof EventSeverity.Type;

export const InstancesHealthAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HealthStatus"),
    Literal("Color"),
    Literal("Causes"),
    Literal("ApplicationMetrics"),
    Literal("RefreshedAt"),
    Literal("LaunchedAt"),
    Literal("System"),
    Literal("Deployment"),
    Literal("AvailabilityZone"),
    Literal("InstanceType"),
    Literal("All"),
  ]).annotate({ identifier: "InstancesHealthAttribute" }),
);

export type InstancesHealthAttribute = typeof InstancesHealthAttribute.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const SearchFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Attribute: optionalKey(Schema_String),
      Operator: optionalKey(Schema_String),
      Values: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "SearchFilter" }),
  ),
);

export type SearchFilter = typeof SearchFilter.Type;

export const PlatformBranchSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PlatformName: optionalKey(Schema_String),
      BranchName: optionalKey(Schema_String),
      LifecycleState: optionalKey(Schema_String),
      BranchOrder: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      SupportedTierList: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "PlatformBranchSummary" }),
  ),
);

export type PlatformBranchSummary = typeof PlatformBranchSummary.Type;

export const PlatformFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(Schema_String),
      Operator: optionalKey(Schema_String),
      Values: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "PlatformFilter" }),
  ),
);

export type PlatformFilter = typeof PlatformFilter.Type;

export const EnvironmentInfoType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("tail"), Literal("bundle"), Literal("analyze")]).annotate({
    identifier: "EnvironmentInfoType",
  }),
);

export type EnvironmentInfoType = typeof EnvironmentInfoType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Git"), Literal("Zip")]).annotate({
    identifier: "SourceType",
  }),
);

export type SourceType = typeof SourceType.Type;

export const SourceRepository = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CodeCommit"), Literal("S3")]).annotate({
    identifier: "SourceRepository",
  }),
);

export type SourceRepository = typeof SourceRepository.Type;

export const SourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "SourceLocation" }),
  ),
);

export type SourceLocation = typeof SourceLocation.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const ComputeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BUILD_GENERAL1_SMALL"),
    Literal("BUILD_GENERAL1_MEDIUM"),
    Literal("BUILD_GENERAL1_LARGE"),
  ]).annotate({ identifier: "ComputeType" }),
);

export type ComputeType = typeof ComputeType.Type;

export const ImageSource = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Uri: optionalKey(Schema_String),
    }).annotate({ identifier: "ImageSource" }),
  ),
);

export type ImageSource = typeof ImageSource.Type;

export const ApplicationVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Processed"),
    Literal("Unprocessed"),
    Literal("Failed"),
    Literal("Processing"),
    Literal("Building"),
  ]).annotate({ identifier: "ApplicationVersionStatus" }),
);

export type ApplicationVersionStatus = typeof ApplicationVersionStatus.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const PlatformStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Creating"),
    Literal("Failed"),
    Literal("Ready"),
    Literal("Deleting"),
    Literal("Deleted"),
  ]).annotate({ identifier: "PlatformStatus" }),
);

export type PlatformStatus = typeof PlatformStatus.Type;

export const ResourceQuota = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Maximum: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ResourceQuota" }),
  ),
);

export type ResourceQuota = typeof ResourceQuota.Type;

export const ConfigurationOptionValueType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Scalar"), Literal("List")]).annotate({
      identifier: "ConfigurationOptionValueType",
    }),
);

export type ConfigurationOptionValueType =
  typeof ConfigurationOptionValueType.Type;

export const OptionRestrictionRegex = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Pattern: optionalKey(Schema_String),
      Label: optionalKey(Schema_String),
    }).annotate({ identifier: "OptionRestrictionRegex" }),
  ),
);

export type OptionRestrictionRegex = typeof OptionRestrictionRegex.Type;

export const StatusCodes = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status2xx: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status3xx: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status4xx: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status5xx: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "StatusCodes" }),
  ),
);

export type StatusCodes = typeof StatusCodes.Type;

export const Latency = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      P999: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P99: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P95: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P90: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P85: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P75: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P50: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P10: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "Latency" }),
  ),
);

export type Latency = typeof Latency.Type;

export const FailureType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UpdateCancelled"),
    Literal("CancellationFailed"),
    Literal("RollbackFailed"),
    Literal("RollbackSuccessful"),
    Literal("InternalFailure"),
    Literal("InvalidEnvironmentState"),
    Literal("PermissionsError"),
  ]).annotate({ identifier: "FailureType" }),
);

export type FailureType = typeof FailureType.Type;

export const ActionHistoryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Completed"), Literal("Failed"), Literal("Unknown")]).annotate(
    { identifier: "ActionHistoryStatus" },
  ),
);

export type ActionHistoryStatus = typeof ActionHistoryStatus.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "AutoScalingGroup" }),
  ),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterArn: optionalKey(Schema_String),
    }).annotate({ identifier: "Cluster" }),
  ),
);

export type Cluster = typeof Cluster.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Id: optionalKey(Schema_String),
    }).annotate({ identifier: "Instance" }),
  ),
);

export type Instance = typeof Instance.Type;

export const LaunchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "LaunchConfiguration" }),
  ),
);

export type LaunchConfiguration = typeof LaunchConfiguration.Type;

export const LaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Id: optionalKey(Schema_String),
    }).annotate({ identifier: "LaunchTemplate" }),
  ),
);

export type LaunchTemplate = typeof LaunchTemplate.Type;

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "LoadBalancer" }),
  ),
);

export type LoadBalancer = typeof LoadBalancer.Type;

export const Trigger = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "Trigger" }),
  ),
);

export type Trigger = typeof Trigger.Type;

export const Queue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      URL: optionalKey(Schema_String),
    }).annotate({ identifier: "Queue" }),
  ),
);

export type Queue = typeof Queue.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "InstanceId" }),
  ),
);

export type InstanceId = typeof InstanceId.Type;

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VersionLabel: optionalKey(Schema_String),
      DeploymentId: optionalKey(Schema_Number.check(Schema_isFinite())),
      Status: optionalKey(Schema_String),
      DeploymentTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "Deployment" }),
  ),
);

export type Deployment = typeof Deployment.Type;

export const PlatformProgrammingLanguage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Name: optionalKey(Schema_String),
        Version: optionalKey(Schema_String),
      }).annotate({ identifier: "PlatformProgrammingLanguage" }),
    ),
);

export type PlatformProgrammingLanguage =
  typeof PlatformProgrammingLanguage.Type;

export const PlatformFramework = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Version: optionalKey(Schema_String),
    }).annotate({ identifier: "PlatformFramework" }),
  ),
);

export type PlatformFramework = typeof PlatformFramework.Type;

export const CustomAmi = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VirtualizationType: optionalKey(Schema_String),
      ImageId: optionalKey(Schema_String),
    }).annotate({ identifier: "CustomAmi" }),
  ),
);

export type CustomAmi = typeof CustomAmi.Type;

export const FileTypeExtension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "FileTypeExtension" }),
  ),
);

export type FileTypeExtension = typeof FileTypeExtension.Type;

export const ValidationSeverity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("error"), Literal("warning")]).annotate({
    identifier: "ValidationSeverity",
  }),
);

export type ValidationSeverity = typeof ValidationSeverity.Type;

export const MaxCountRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    MaxCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    DeleteSourceFromS3: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MaxCountRule" }),
);

export type MaxCountRule = typeof MaxCountRule.Type;

export const MaxAgeRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    MaxAgeInDays: optionalKey(Schema_Number.check(Schema_isFinite())),
    DeleteSourceFromS3: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MaxAgeRule" }),
);

export type MaxAgeRule = typeof MaxAgeRule.Type;

export const ImageBuildType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("docker"), Literal("buildpack")]).annotate({
    identifier: "ImageBuildType",
  }),
);

export type ImageBuildType = typeof ImageBuildType.Type;

export const ArchitectureType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("amd64"), Literal("arm64")]).annotate({
    identifier: "ArchitectureType",
  }),
);

export type ArchitectureType = typeof ArchitectureType.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Protocol: optionalKey(Schema_String),
      Port: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "Listener" }),
  ),
);

export type Listener = typeof Listener.Type;

export const CPUUtilization = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      User: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Nice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      System: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Idle: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IOWait: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IRQ: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SoftIRQ: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Privileged: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "CPUUtilization" }),
  ),
);

export type CPUUtilization = typeof CPUUtilization.Type;

export const AmiArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("x86_64"), Literal("arm64")]).annotate({
    identifier: "AmiArchitecture",
  }),
);

export type AmiArchitecture = typeof AmiArchitecture.Type;

export const AbortEnvironmentUpdateMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        EnvironmentId: optionalKey(Schema_String),
        EnvironmentName: optionalKey(EnvironmentName),
      }),
    ),
);

export type AbortEnvironmentUpdateMessage =
  typeof AbortEnvironmentUpdateMessage.Type;

export const DescribeEnvironmentManagedActionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EnvironmentId: optionalKey(Schema_String),
        EnvironmentName: optionalKey(EnvironmentName),
        NextToken: optionalKey(Schema_String),
        MaxItems: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }),
    ),
  );

export type DescribeEnvironmentManagedActionHistoryRequest =
  typeof DescribeEnvironmentManagedActionHistoryRequest.Type;

export const DescribeEnvironmentResourcesMessage =
  AbortEnvironmentUpdateMessage;

export type DescribeEnvironmentResourcesMessage =
  typeof DescribeEnvironmentResourcesMessage.Type;

export const DisassociateEnvironmentOperationsRoleMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnvironmentName: EnvironmentName,
    }),
  );

export type DisassociateEnvironmentOperationsRoleMessage =
  typeof DisassociateEnvironmentOperationsRoleMessage.Type;

export const RebuildEnvironmentMessage = AbortEnvironmentUpdateMessage;

export type RebuildEnvironmentMessage = typeof RebuildEnvironmentMessage.Type;

export const RestartAppServerMessage = AbortEnvironmentUpdateMessage;

export type RestartAppServerMessage = typeof RestartAppServerMessage.Type;

export const SwapEnvironmentCNAMEsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        SourceEnvironmentId: optionalKey(Schema_String),
        SourceEnvironmentName: optionalKey(EnvironmentName),
        DestinationEnvironmentId: optionalKey(Schema_String),
        DestinationEnvironmentName: optionalKey(EnvironmentName),
      }),
    ),
);

export type SwapEnvironmentCNAMEsMessage =
  typeof SwapEnvironmentCNAMEsMessage.Type;

export const TerminateEnvironmentMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        EnvironmentId: optionalKey(Schema_String),
        EnvironmentName: optionalKey(EnvironmentName),
        TerminateResources: optionalKey(Schema_Boolean),
        ForceTerminate: optionalKey(Schema_Boolean),
      }),
    ),
);

export type TerminateEnvironmentMessage =
  typeof TerminateEnvironmentMessage.Type;

export const ApplyEnvironmentManagedActionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ActionId: optionalKey(Schema_String),
        ActionDescription: optionalKey(Schema_String),
        ActionType: optionalKey(ActionType),
        Status: optionalKey(Schema_String),
      }),
    ),
  );

export type ApplyEnvironmentManagedActionResult =
  typeof ApplyEnvironmentManagedActionResult.Type;

export const AssociateEnvironmentOperationsRoleMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnvironmentName: EnvironmentName,
      OperationsRole: OperationsRole,
    }),
  );

export type AssociateEnvironmentOperationsRoleMessage =
  typeof AssociateEnvironmentOperationsRoleMessage.Type;

export const CheckDNSAvailabilityMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CNAMEPrefix: DNSCnamePrefix,
    }),
);

export type CheckDNSAvailabilityMessage =
  typeof CheckDNSAvailabilityMessage.Type;

export const CheckDNSAvailabilityResultMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Available: optionalKey(Schema_Boolean),
        FullyQualifiedCNAME: optionalKey(DNSCname),
      }),
    ),
  );

export type CheckDNSAvailabilityResultMessage =
  typeof CheckDNSAvailabilityResultMessage.Type;

export const DeleteApplicationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    TerminateEnvByForce: optionalKey(Schema_Boolean),
  }),
);

export type DeleteApplicationMessage = typeof DeleteApplicationMessage.Type;

export const DeleteEnvironmentConfigurationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      EnvironmentName: EnvironmentName,
    }),
  );

export type DeleteEnvironmentConfigurationMessage =
  typeof DeleteEnvironmentConfigurationMessage.Type;

export const DescribeApplicationsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ApplicationNames: optionalKey(
          awsXmlList(Schema_Array(ApplicationName), "member", true),
        ),
      }),
    ),
);

export type DescribeApplicationsMessage =
  typeof DescribeApplicationsMessage.Type;

export const ComposeEnvironmentsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ApplicationName: optionalKey(ApplicationName),
      GroupName: optionalKey(GroupName),
      VersionLabels: optionalKey(
        awsXmlList(Schema_Array(VersionLabel), "member", true),
      ),
    }),
  ),
);

export type ComposeEnvironmentsMessage = typeof ComposeEnvironmentsMessage.Type;

export const DeleteApplicationVersionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationName: ApplicationName,
      VersionLabel: VersionLabel,
      DeleteSourceBundle: optionalKey(Schema_Boolean),
    }),
);

export type DeleteApplicationVersionMessage =
  typeof DeleteApplicationVersionMessage.Type;

export const DescribeApplicationVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ApplicationName: optionalKey(ApplicationName),
        VersionLabels: optionalKey(
          awsXmlList(Schema_Array(VersionLabel), "member", true),
        ),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
        NextToken: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeApplicationVersionsMessage =
  typeof DescribeApplicationVersionsMessage.Type;

export const DescribeEnvironmentsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ApplicationName: optionalKey(ApplicationName),
        VersionLabel: optionalKey(VersionLabel),
        EnvironmentIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        EnvironmentNames: optionalKey(
          awsXmlList(Schema_Array(EnvironmentName), "member", true),
        ),
        IncludeDeleted: optionalKey(Schema_Boolean),
        IncludedDeletedBackTo: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
        NextToken: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeEnvironmentsMessage =
  typeof DescribeEnvironmentsMessage.Type;

export const UpdateApplicationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    Description: optionalKey(Description),
  }),
);

export type UpdateApplicationMessage = typeof UpdateApplicationMessage.Type;

export const UpdateApplicationVersionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationName: ApplicationName,
      VersionLabel: VersionLabel,
      Description: optionalKey(Description),
    }),
);

export type UpdateApplicationVersionMessage =
  typeof UpdateApplicationVersionMessage.Type;

export const DeleteConfigurationTemplateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      TemplateName: ConfigurationTemplateName,
    }),
  );

export type DeleteConfigurationTemplateMessage =
  typeof DeleteConfigurationTemplateMessage.Type;

export const DescribeConfigurationSettingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      TemplateName: optionalKey(ConfigurationTemplateName),
      EnvironmentName: optionalKey(EnvironmentName),
    }),
  );

export type DescribeConfigurationSettingsMessage =
  typeof DescribeConfigurationSettingsMessage.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ApplicationName: optionalKey(ApplicationName),
      TemplateName: optionalKey(ConfigurationTemplateName),
    }).annotate({ identifier: "SourceConfiguration" }),
  ),
);

export type SourceConfiguration = typeof SourceConfiguration.Type;

export const CreateStorageLocationResultMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        S3Bucket: optionalKey(S3Bucket),
      }),
    ),
  );

export type CreateStorageLocationResultMessage =
  typeof CreateStorageLocationResultMessage.Type;

export const DescribeEnvironmentHealthRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EnvironmentName: optionalKey(EnvironmentName),
        EnvironmentId: optionalKey(Schema_String),
        AttributeNames: optionalKey(
          awsXmlList(Schema_Array(EnvironmentHealthAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeEnvironmentHealthRequest =
  typeof DescribeEnvironmentHealthRequest.Type;

export const DescribeEnvironmentManagedActionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EnvironmentName: optionalKey(Schema_String),
        EnvironmentId: optionalKey(Schema_String),
        Status: optionalKey(ActionStatus),
      }),
    ),
  );

export type DescribeEnvironmentManagedActionsRequest =
  typeof DescribeEnvironmentManagedActionsRequest.Type;

export const ManagedAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ActionId: optionalKey(Schema_String),
      ActionDescription: optionalKey(Schema_String),
      ActionType: optionalKey(ActionType),
      Status: optionalKey(ActionStatus),
      WindowStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "ManagedAction" }),
  ),
);

export type ManagedAction = typeof ManagedAction.Type;

export const DescribeEventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ApplicationName: optionalKey(ApplicationName),
      VersionLabel: optionalKey(VersionLabel),
      TemplateName: optionalKey(ConfigurationTemplateName),
      EnvironmentId: optionalKey(Schema_String),
      EnvironmentName: optionalKey(EnvironmentName),
      PlatformArn: optionalKey(Schema_String),
      RequestId: optionalKey(Schema_String),
      Severity: optionalKey(EventSeverity),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      MaxRecords: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const EventDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EventDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Message: optionalKey(Schema_String),
      ApplicationName: optionalKey(ApplicationName),
      VersionLabel: optionalKey(VersionLabel),
      TemplateName: optionalKey(ConfigurationTemplateName),
      EnvironmentName: optionalKey(EnvironmentName),
      PlatformArn: optionalKey(Schema_String),
      RequestId: optionalKey(Schema_String),
      Severity: optionalKey(EventSeverity),
    }).annotate({ identifier: "EventDescription" }),
  ),
);

export type EventDescription = typeof EventDescription.Type;

export const DescribeInstancesHealthRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        EnvironmentName: optionalKey(EnvironmentName),
        EnvironmentId: optionalKey(Schema_String),
        AttributeNames: optionalKey(
          awsXmlList(Schema_Array(InstancesHealthAttribute), "member", true),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
);

export type DescribeInstancesHealthRequest =
  typeof DescribeInstancesHealthRequest.Type;

export const ListPlatformBranchesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Filters: optionalKey(
          awsXmlList(Schema_Array(SearchFilter), "member", true),
        ),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        NextToken: optionalKey(Schema_String),
      }),
    ),
);

export type ListPlatformBranchesRequest =
  typeof ListPlatformBranchesRequest.Type;

export const ListPlatformBranchesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PlatformBranchSummaryList: optionalKey(
        awsXmlList(Schema_Array(PlatformBranchSummary), "member", true),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  ),
);

export type ListPlatformBranchesResult = typeof ListPlatformBranchesResult.Type;

export const ListPlatformVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Filters: optionalKey(
          awsXmlList(Schema_Array(PlatformFilter), "member", true),
        ),
        MaxRecords: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        NextToken: optionalKey(Schema_String),
      }),
    ),
);

export type ListPlatformVersionsRequest =
  typeof ListPlatformVersionsRequest.Type;

export const RequestEnvironmentInfoMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnvironmentId: optionalKey(Schema_String),
      EnvironmentName: optionalKey(EnvironmentName),
      InfoType: EnvironmentInfoType,
    }),
);

export type RequestEnvironmentInfoMessage =
  typeof RequestEnvironmentInfoMessage.Type;

export const RetrieveEnvironmentInfoMessage = RequestEnvironmentInfoMessage;

export type RetrieveEnvironmentInfoMessage =
  typeof RetrieveEnvironmentInfoMessage.Type;

export const EnvironmentInfoDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      InfoType: optionalKey(EnvironmentInfoType),
      Ec2InstanceId: optionalKey(Schema_String),
      SampleTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "EnvironmentInfoDescription" }),
  ),
);

export type EnvironmentInfoDescription = typeof EnvironmentInfoDescription.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(TagKey),
      Value: optionalKey(TagValue),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const SourceBuildInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceType: SourceType,
    SourceRepository: SourceRepository,
    SourceLocation: SourceLocation,
  }).annotate({ identifier: "SourceBuildInformation" }),
);

export type SourceBuildInformation = typeof SourceBuildInformation.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      S3Bucket: optionalKey(S3Bucket),
      S3Key: optionalKey(S3Key),
    }).annotate({ identifier: "S3Location" }),
  ),
);

export type S3Location = typeof S3Location.Type;

export const BuildConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArtifactName: optionalKey(Schema_String),
    CodeBuildServiceRole: NonEmptyString,
    ComputeType: optionalKey(ComputeType),
    Image: NonEmptyString,
    TimeoutInMinutes: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "BuildConfiguration" }),
);

export type BuildConfiguration = typeof BuildConfiguration.Type;

export const ConfigurationOptionSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceName: optionalKey(ResourceName),
      Namespace: optionalKey(Schema_String),
      OptionName: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "ConfigurationOptionSetting" }),
  ),
);

export type ConfigurationOptionSetting = typeof ConfigurationOptionSetting.Type;

export const OptionSpecification = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceName: optionalKey(ResourceName),
      Namespace: optionalKey(Schema_String),
      OptionName: optionalKey(Schema_String),
    }).annotate({ identifier: "OptionSpecification" }),
  ),
);

export type OptionSpecification = typeof OptionSpecification.Type;

export const PlatformSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PlatformArn: optionalKey(Schema_String),
      PlatformOwner: optionalKey(Schema_String),
      PlatformStatus: optionalKey(PlatformStatus),
      PlatformCategory: optionalKey(Schema_String),
      OperatingSystemName: optionalKey(Schema_String),
      OperatingSystemVersion: optionalKey(Schema_String),
      SupportedTierList: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportedAddonList: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      PlatformLifecycleState: optionalKey(Schema_String),
      PlatformVersion: optionalKey(Schema_String),
      PlatformBranchName: optionalKey(Schema_String),
      PlatformBranchLifecycleState: optionalKey(Schema_String),
    }).annotate({ identifier: "PlatformSummary" }),
  ),
);

export type PlatformSummary = typeof PlatformSummary.Type;

export const ResourceQuotas = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ApplicationQuota: optionalKey(ResourceQuota),
      ApplicationVersionQuota: optionalKey(ResourceQuota),
      EnvironmentQuota: optionalKey(ResourceQuota),
      ConfigurationTemplateQuota: optionalKey(ResourceQuota),
      CustomPlatformQuota: optionalKey(ResourceQuota),
    }).annotate({ identifier: "ResourceQuotas" }),
  ),
);

export type ResourceQuotas = typeof ResourceQuotas.Type;

export const ConfigurationOptionDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Namespace: optionalKey(Schema_String),
        Name: optionalKey(Schema_String),
        DefaultValue: optionalKey(Schema_String),
        ChangeSeverity: optionalKey(Schema_String),
        UserDefined: optionalKey(Schema_Boolean),
        ValueType: optionalKey(ConfigurationOptionValueType),
        ValueOptions: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        MinValue: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxValue: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxLength: optionalKey(Schema_Number.check(Schema_isFinite())),
        Regex: optionalKey(OptionRestrictionRegex),
      }).annotate({ identifier: "ConfigurationOptionDescription" }),
    ),
);

export type ConfigurationOptionDescription =
  typeof ConfigurationOptionDescription.Type;

export const ApplicationMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      RequestCount: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      StatusCodes: optionalKey(StatusCodes),
      Latency: optionalKey(Latency),
    }).annotate({ identifier: "ApplicationMetrics" }),
  ),
);

export type ApplicationMetrics = typeof ApplicationMetrics.Type;

export const ManagedActionHistoryItem = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ActionId: optionalKey(Schema_String),
      ActionType: optionalKey(ActionType),
      ActionDescription: optionalKey(Schema_String),
      FailureType: optionalKey(FailureType),
      Status: optionalKey(ActionHistoryStatus),
      FailureDescription: optionalKey(Schema_String),
      ExecutedTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      FinishedTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "ManagedActionHistoryItem" }),
  ),
);

export type ManagedActionHistoryItem = typeof ManagedActionHistoryItem.Type;

export const EnvironmentResourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        EnvironmentName: optionalKey(EnvironmentName),
        AutoScalingGroups: optionalKey(
          awsXmlList(Schema_Array(AutoScalingGroup), "member", true),
        ),
        Cluster: optionalKey(Cluster),
        Instances: optionalKey(
          awsXmlList(Schema_Array(Instance), "member", true),
        ),
        LaunchConfigurations: optionalKey(
          awsXmlList(Schema_Array(LaunchConfiguration), "member", true),
        ),
        LaunchTemplates: optionalKey(
          awsXmlList(Schema_Array(LaunchTemplate), "member", true),
        ),
        LoadBalancers: optionalKey(
          awsXmlList(Schema_Array(LoadBalancer), "member", true),
        ),
        Triggers: optionalKey(
          awsXmlList(Schema_Array(Trigger), "member", true),
        ),
        Queues: optionalKey(awsXmlList(Schema_Array(Queue), "member", true)),
      }).annotate({ identifier: "EnvironmentResourceDescription" }),
    ),
);

export type EnvironmentResourceDescription =
  typeof EnvironmentResourceDescription.Type;

export const SolutionStackDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SolutionStackName: optionalKey(Schema_String),
      PermittedFileTypes: optionalKey(
        awsXmlList(Schema_Array(FileTypeExtension), "member", true),
      ),
    }).annotate({ identifier: "SolutionStackDescription" }),
  ),
);

export type SolutionStackDescription = typeof SolutionStackDescription.Type;

export const ValidationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Message: optionalKey(Schema_String),
      Severity: optionalKey(ValidationSeverity),
      Namespace: optionalKey(Schema_String),
      OptionName: optionalKey(Schema_String),
    }).annotate({ identifier: "ValidationMessage" }),
  ),
);

export type ValidationMessage = typeof ValidationMessage.Type;

export const ApplicationVersionLifecycleConfig =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        MaxCountRule: optionalKey(MaxCountRule),
        MaxAgeRule: optionalKey(MaxAgeRule),
      }).annotate({ identifier: "ApplicationVersionLifecycleConfig" }),
    ),
  );

export type ApplicationVersionLifecycleConfig =
  typeof ApplicationVersionLifecycleConfig.Type;

export const ImageBuildConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(ImageBuildType),
      DockerfileLocation: optionalKey(Schema_String),
      Buildpack: optionalKey(Schema_String),
      Architecture: optionalKey(ArchitectureType),
      CodeBuildServiceRole: optionalKey(NonEmptyString),
      ComputeType: optionalKey(ComputeType),
      TimeoutInMinutes: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ImageBuildConfiguration" }),
  ),
);

export type ImageBuildConfiguration = typeof ImageBuildConfiguration.Type;

export const LoadBalancerDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoadBalancerName: optionalKey(Schema_String),
      Domain: optionalKey(Schema_String),
      Listeners: optionalKey(
        awsXmlList(Schema_Array(Listener), "member", true),
      ),
    }).annotate({ identifier: "LoadBalancerDescription" }),
  ),
);

export type LoadBalancerDescription = typeof LoadBalancerDescription.Type;

export const SystemStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CPUUtilization: optionalKey(CPUUtilization),
      LoadAverage: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "SystemStatus" }),
  ),
);

export type SystemStatus = typeof SystemStatus.Type;

export const DefaultAmi = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Architecture: optionalKey(AmiArchitecture),
      ImageId: optionalKey(Schema_String),
    }).annotate({ identifier: "DefaultAmi" }),
  ),
);

export type DefaultAmi = typeof DefaultAmi.Type;

export const DescribeEnvironmentManagedActionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ManagedActions: optionalKey(
          awsXmlList(
            Schema_Array(ManagedAction).check(isMinLength(1), isMaxLength(100)),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type DescribeEnvironmentManagedActionsResult =
  typeof DescribeEnvironmentManagedActionsResult.Type;

export const EventDescriptionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Events: optionalKey(
        awsXmlList(Schema_Array(EventDescription), "member", true),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  ),
);

export type EventDescriptionsMessage = typeof EventDescriptionsMessage.Type;

export const RetrieveEnvironmentInfoResultMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EnvironmentInfo: optionalKey(
          awsXmlList(Schema_Array(EnvironmentInfoDescription), "member", true),
        ),
      }),
    ),
  );

export type RetrieveEnvironmentInfoResultMessage =
  typeof RetrieveEnvironmentInfoResultMessage.Type;

export const ResourceTagsDescriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ResourceArn: optionalKey(Schema_String),
        ResourceTags: optionalKey(
          awsXmlList(Schema_Array(Tag), "member", true),
        ),
      }),
    ),
);

export type ResourceTagsDescriptionMessage =
  typeof ResourceTagsDescriptionMessage.Type;

export const UpdateTagsForResourceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: Schema_String,
      TagsToAdd: optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
      TagsToRemove: optionalKey(
        awsXmlList(Schema_Array(TagKey), "member", true),
      ),
    }),
);

export type UpdateTagsForResourceMessage =
  typeof UpdateTagsForResourceMessage.Type;

export const CreateConfigurationTemplateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      TemplateName: ConfigurationTemplateName,
      SolutionStackName: optionalKey(Schema_String),
      PlatformArn: optionalKey(Schema_String),
      SourceConfiguration: optionalKey(SourceConfiguration),
      EnvironmentId: optionalKey(Schema_String),
      Description: optionalKey(Description),
      OptionSettings: optionalKey(
        awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
    }),
  );

export type CreateConfigurationTemplateMessage =
  typeof CreateConfigurationTemplateMessage.Type;

export const ConfigurationSettingsDescription1 =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        SolutionStackName: optionalKey(Schema_String),
        PlatformArn: optionalKey(Schema_String),
        ApplicationName: optionalKey(ApplicationName),
        TemplateName: optionalKey(ConfigurationTemplateName),
        Description: optionalKey(Description),
        EnvironmentName: optionalKey(EnvironmentName),
        DeploymentStatus: optionalKey(ConfigurationDeploymentStatus),
        DateCreated: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DateUpdated: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        OptionSettings: optionalKey(
          awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
        ),
      }),
    ),
  );

export type ConfigurationSettingsDescription1 =
  typeof ConfigurationSettingsDescription1.Type;

export const CreatePlatformVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PlatformName: Schema_String,
      PlatformVersion: Schema_String,
      PlatformDefinitionBundle: S3Location,
      EnvironmentName: optionalKey(EnvironmentName),
      OptionSettings: optionalKey(
        awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
    }),
);

export type CreatePlatformVersionRequest =
  typeof CreatePlatformVersionRequest.Type;

export const ValidateConfigurationSettingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      TemplateName: optionalKey(ConfigurationTemplateName),
      EnvironmentName: optionalKey(EnvironmentName),
      OptionSettings: awsXmlList(
        Schema_Array(ConfigurationOptionSetting),
        "member",
        true,
      ),
    }),
  );

export type ValidateConfigurationSettingsMessage =
  typeof ValidateConfigurationSettingsMessage.Type;

export const ConfigurationSettingsDescription =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        SolutionStackName: optionalKey(Schema_String),
        PlatformArn: optionalKey(Schema_String),
        ApplicationName: optionalKey(ApplicationName),
        TemplateName: optionalKey(ConfigurationTemplateName),
        Description: optionalKey(Description),
        EnvironmentName: optionalKey(EnvironmentName),
        DeploymentStatus: optionalKey(ConfigurationDeploymentStatus),
        DateCreated: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DateUpdated: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        OptionSettings: optionalKey(
          awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
        ),
      }).annotate({ identifier: "ConfigurationSettingsDescription" }),
    ),
  );

export type ConfigurationSettingsDescription =
  typeof ConfigurationSettingsDescription.Type;

export const CreateEnvironmentMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    EnvironmentName: optionalKey(EnvironmentName),
    GroupName: optionalKey(GroupName),
    Description: optionalKey(Description),
    CNAMEPrefix: optionalKey(DNSCnamePrefix),
    Tier: optionalKey(EnvironmentTier),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
    VersionLabel: optionalKey(VersionLabel),
    TemplateName: optionalKey(ConfigurationTemplateName),
    SolutionStackName: optionalKey(Schema_String),
    PlatformArn: optionalKey(Schema_String),
    OptionSettings: optionalKey(
      awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
    ),
    OptionsToRemove: optionalKey(
      awsXmlList(Schema_Array(OptionSpecification), "member", true),
    ),
    OperationsRole: optionalKey(OperationsRole),
  }),
);

export type CreateEnvironmentMessage = typeof CreateEnvironmentMessage.Type;

export const DescribeConfigurationOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ApplicationName: optionalKey(ApplicationName),
        TemplateName: optionalKey(ConfigurationTemplateName),
        EnvironmentName: optionalKey(EnvironmentName),
        SolutionStackName: optionalKey(Schema_String),
        PlatformArn: optionalKey(Schema_String),
        Options: optionalKey(
          awsXmlList(Schema_Array(OptionSpecification), "member", true),
        ),
      }),
    ),
  );

export type DescribeConfigurationOptionsMessage =
  typeof DescribeConfigurationOptionsMessage.Type;

export const UpdateConfigurationTemplateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      TemplateName: ConfigurationTemplateName,
      Description: optionalKey(Description),
      OptionSettings: optionalKey(
        awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
      ),
      OptionsToRemove: optionalKey(
        awsXmlList(Schema_Array(OptionSpecification), "member", true),
      ),
    }),
  );

export type UpdateConfigurationTemplateMessage =
  typeof UpdateConfigurationTemplateMessage.Type;

export const UpdateEnvironmentMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ApplicationName: optionalKey(ApplicationName),
      EnvironmentId: optionalKey(Schema_String),
      EnvironmentName: optionalKey(EnvironmentName),
      GroupName: optionalKey(GroupName),
      Description: optionalKey(Description),
      Tier: optionalKey(EnvironmentTier),
      VersionLabel: optionalKey(VersionLabel),
      TemplateName: optionalKey(ConfigurationTemplateName),
      SolutionStackName: optionalKey(Schema_String),
      PlatformArn: optionalKey(Schema_String),
      OptionSettings: optionalKey(
        awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
      ),
      OptionsToRemove: optionalKey(
        awsXmlList(Schema_Array(OptionSpecification), "member", true),
      ),
    }),
  ),
);

export type UpdateEnvironmentMessage = typeof UpdateEnvironmentMessage.Type;

export const CreatePlatformVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PlatformSummary: optionalKey(PlatformSummary),
        Builder: optionalKey(Builder),
      }),
    ),
);

export type CreatePlatformVersionResult =
  typeof CreatePlatformVersionResult.Type;

export const DeletePlatformVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PlatformSummary: optionalKey(PlatformSummary),
      }),
    ),
);

export type DeletePlatformVersionResult =
  typeof DeletePlatformVersionResult.Type;

export const ListPlatformVersionsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PlatformSummaryList: optionalKey(
        awsXmlList(Schema_Array(PlatformSummary), "member", true),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  ),
);

export type ListPlatformVersionsResult = typeof ListPlatformVersionsResult.Type;

export const DescribeAccountAttributesResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ResourceQuotas: optionalKey(ResourceQuotas),
      }),
    ),
);

export type DescribeAccountAttributesResult =
  typeof DescribeAccountAttributesResult.Type;

export const ConfigurationOptionsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        SolutionStackName: optionalKey(Schema_String),
        PlatformArn: optionalKey(Schema_String),
        Options: optionalKey(
          awsXmlList(
            Schema_Array(ConfigurationOptionDescription),
            "member",
            true,
          ),
        ),
      }),
    ),
);

export type ConfigurationOptionsDescription =
  typeof ConfigurationOptionsDescription.Type;

export const DescribeEnvironmentHealthResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        EnvironmentName: optionalKey(EnvironmentName),
        HealthStatus: optionalKey(Schema_String),
        Status: optionalKey(EnvironmentHealth),
        Color: optionalKey(Schema_String),
        Causes: optionalKey(awsXmlList(Schema_Array(Cause), "member", true)),
        ApplicationMetrics: optionalKey(ApplicationMetrics),
        InstancesHealth: optionalKey(InstanceHealthSummary),
        RefreshedAt: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }),
    ),
);

export type DescribeEnvironmentHealthResult =
  typeof DescribeEnvironmentHealthResult.Type;

export const DescribeEnvironmentManagedActionHistoryResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ManagedActionHistoryItems: optionalKey(
          awsXmlList(
            Schema_Array(ManagedActionHistoryItem).check(
              isMinLength(1),
              isMaxLength(100),
            ),
            "member",
            true,
          ),
        ),
        NextToken: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeEnvironmentManagedActionHistoryResult =
  typeof DescribeEnvironmentManagedActionHistoryResult.Type;

export const EnvironmentResourceDescriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EnvironmentResources: optionalKey(EnvironmentResourceDescription),
      }),
    ),
  );

export type EnvironmentResourceDescriptionsMessage =
  typeof EnvironmentResourceDescriptionsMessage.Type;

export const ListAvailableSolutionStacksResultMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        SolutionStacks: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        SolutionStackDetails: optionalKey(
          awsXmlList(Schema_Array(SolutionStackDescription), "member", true),
        ),
      }),
    ),
  );

export type ListAvailableSolutionStacksResultMessage =
  typeof ListAvailableSolutionStacksResultMessage.Type;

export const ConfigurationSettingsValidationMessages =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Messages: optionalKey(
          awsXmlList(Schema_Array(ValidationMessage), "member", true),
        ),
      }),
    ),
  );

export type ConfigurationSettingsValidationMessages =
  typeof ConfigurationSettingsValidationMessages.Type;

export const ApplicationResourceLifecycleConfig =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ServiceRole: optionalKey(Schema_String),
        VersionLifecycleConfig: optionalKey(ApplicationVersionLifecycleConfig),
      }).annotate({ identifier: "ApplicationResourceLifecycleConfig" }),
    ),
  );

export type ApplicationResourceLifecycleConfig =
  typeof ApplicationResourceLifecycleConfig.Type;

export const ImageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Source: optionalKey(ImageSource),
      Build: optionalKey(ImageBuildConfiguration),
    }).annotate({ identifier: "ImageConfiguration" }),
  ),
);

export type ImageConfiguration = typeof ImageConfiguration.Type;

export const ApplicationVersionDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ApplicationVersionArn: optionalKey(Schema_String),
        ApplicationName: optionalKey(ApplicationName),
        Description: optionalKey(Description),
        VersionLabel: optionalKey(VersionLabel),
        SourceBuildInformation: optionalKey(SourceBuildInformation),
        BuildArn: optionalKey(Schema_String),
        SourceBundle: optionalKey(S3Location),
        ImageSource: optionalKey(ImageSource),
        ImageBuildConfiguration: optionalKey(ImageBuildConfiguration),
        Process: optionalKey(Schema_Boolean),
        DateCreated: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DateUpdated: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Status: optionalKey(ApplicationVersionStatus),
      }).annotate({ identifier: "ApplicationVersionDescription" }),
    ),
);

export type ApplicationVersionDescription =
  typeof ApplicationVersionDescription.Type;

export const EnvironmentResourcesDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LoadBalancer: optionalKey(LoadBalancerDescription),
      }).annotate({ identifier: "EnvironmentResourcesDescription" }),
    ),
);

export type EnvironmentResourcesDescription =
  typeof EnvironmentResourcesDescription.Type;

export const SingleInstanceHealth = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      InstanceId: optionalKey(InstanceId),
      HealthStatus: optionalKey(Schema_String),
      Color: optionalKey(Schema_String),
      Causes: optionalKey(awsXmlList(Schema_Array(Cause), "member", true)),
      LaunchedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ApplicationMetrics: optionalKey(ApplicationMetrics),
      System: optionalKey(SystemStatus),
      Deployment: optionalKey(Deployment),
      AvailabilityZone: optionalKey(Schema_String),
      InstanceType: optionalKey(Schema_String),
    }).annotate({ identifier: "SingleInstanceHealth" }),
  ),
);

export type SingleInstanceHealth = typeof SingleInstanceHealth.Type;

export const PlatformDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PlatformArn: optionalKey(Schema_String),
      PlatformOwner: optionalKey(Schema_String),
      PlatformName: optionalKey(Schema_String),
      PlatformVersion: optionalKey(Schema_String),
      SolutionStackName: optionalKey(Schema_String),
      PlatformStatus: optionalKey(PlatformStatus),
      DateCreated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      DateUpdated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      PlatformCategory: optionalKey(Schema_String),
      Description: optionalKey(Description),
      Maintainer: optionalKey(Schema_String),
      OperatingSystemName: optionalKey(Schema_String),
      OperatingSystemVersion: optionalKey(Schema_String),
      ProgrammingLanguages: optionalKey(
        awsXmlList(Schema_Array(PlatformProgrammingLanguage), "member", true),
      ),
      Frameworks: optionalKey(
        awsXmlList(Schema_Array(PlatformFramework), "member", true),
      ),
      CustomAmiList: optionalKey(
        awsXmlList(Schema_Array(CustomAmi), "member", true),
      ),
      DefaultAmiList: optionalKey(
        awsXmlList(Schema_Array(DefaultAmi), "member", true),
      ),
      SupportedTierList: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportedAddonList: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      PlatformLifecycleState: optionalKey(Schema_String),
      PlatformBranchName: optionalKey(Schema_String),
      PlatformBranchLifecycleState: optionalKey(Schema_String),
    }).annotate({ identifier: "PlatformDescription" }),
  ),
);

export type PlatformDescription = typeof PlatformDescription.Type;

export const ConfigurationSettingsDescriptions =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ConfigurationSettings: optionalKey(
          awsXmlList(
            Schema_Array(ConfigurationSettingsDescription),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type ConfigurationSettingsDescriptions =
  typeof ConfigurationSettingsDescriptions.Type;

export const CreateApplicationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationName: ApplicationName,
    Description: optionalKey(Description),
    ResourceLifecycleConfig: optionalKey(ApplicationResourceLifecycleConfig),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
  }),
);

export type CreateApplicationMessage = typeof CreateApplicationMessage.Type;

export const UpdateApplicationResourceLifecycleMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationName: ApplicationName,
      ResourceLifecycleConfig: ApplicationResourceLifecycleConfig,
    }),
  );

export type UpdateApplicationResourceLifecycleMessage =
  typeof UpdateApplicationResourceLifecycleMessage.Type;

export const ApplicationResourceLifecycleDescriptionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ApplicationName: optionalKey(ApplicationName),
        ResourceLifecycleConfig: optionalKey(
          ApplicationResourceLifecycleConfig,
        ),
      }),
    ),
  );

export type ApplicationResourceLifecycleDescriptionMessage =
  typeof ApplicationResourceLifecycleDescriptionMessage.Type;

export const ApplicationDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ApplicationArn: optionalKey(Schema_String),
      ApplicationName: optionalKey(ApplicationName),
      Description: optionalKey(Description),
      DateCreated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      DateUpdated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Versions: optionalKey(
        awsXmlList(Schema_Array(VersionLabel), "member", true),
      ),
      ConfigurationTemplates: optionalKey(
        awsXmlList(Schema_Array(ConfigurationTemplateName), "member", true),
      ),
      ResourceLifecycleConfig: optionalKey(ApplicationResourceLifecycleConfig),
    }).annotate({ identifier: "ApplicationDescription" }),
  ),
);

export type ApplicationDescription = typeof ApplicationDescription.Type;

export const CreateApplicationVersionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationName: ApplicationName,
      VersionLabel: VersionLabel,
      Description: optionalKey(Description),
      SourceBuildInformation: optionalKey(SourceBuildInformation),
      SourceBundle: optionalKey(S3Location),
      BuildConfiguration: optionalKey(BuildConfiguration),
      AutoCreateApplication: optionalKey(Schema_Boolean),
      Process: optionalKey(Schema_Boolean),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
      ImageConfiguration: optionalKey(ImageConfiguration),
    }),
);

export type CreateApplicationVersionMessage =
  typeof CreateApplicationVersionMessage.Type;

export const ApplicationVersionDescriptionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ApplicationVersion: optionalKey(ApplicationVersionDescription),
      }),
    ),
  );

export type ApplicationVersionDescriptionMessage =
  typeof ApplicationVersionDescriptionMessage.Type;

export const ApplicationVersionDescriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ApplicationVersions: optionalKey(
          awsXmlList(
            Schema_Array(ApplicationVersionDescription),
            "member",
            true,
          ),
        ),
        NextToken: optionalKey(Schema_String),
      }),
    ),
  );

export type ApplicationVersionDescriptionsMessage =
  typeof ApplicationVersionDescriptionsMessage.Type;

export const EnvironmentDescription1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EnvironmentName: optionalKey(EnvironmentName),
      EnvironmentId: optionalKey(Schema_String),
      ApplicationName: optionalKey(ApplicationName),
      VersionLabel: optionalKey(VersionLabel),
      SolutionStackName: optionalKey(Schema_String),
      PlatformArn: optionalKey(Schema_String),
      TemplateName: optionalKey(ConfigurationTemplateName),
      Description: optionalKey(Description),
      EndpointURL: optionalKey(Schema_String),
      CNAME: optionalKey(DNSCname),
      DateCreated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      DateUpdated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Status: optionalKey(EnvironmentStatus),
      AbortableOperationInProgress: optionalKey(Schema_Boolean),
      Health: optionalKey(EnvironmentHealth),
      HealthStatus: optionalKey(EnvironmentHealthStatus),
      Resources: optionalKey(EnvironmentResourcesDescription),
      Tier: optionalKey(EnvironmentTier),
      EnvironmentLinks: optionalKey(
        awsXmlList(Schema_Array(EnvironmentLink), "member", true),
      ),
      EnvironmentArn: optionalKey(Schema_String),
      OperationsRole: optionalKey(OperationsRole),
    }),
  ),
);

export type EnvironmentDescription1 = typeof EnvironmentDescription1.Type;

export const EnvironmentDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EnvironmentName: optionalKey(EnvironmentName),
      EnvironmentId: optionalKey(Schema_String),
      ApplicationName: optionalKey(ApplicationName),
      VersionLabel: optionalKey(VersionLabel),
      SolutionStackName: optionalKey(Schema_String),
      PlatformArn: optionalKey(Schema_String),
      TemplateName: optionalKey(ConfigurationTemplateName),
      Description: optionalKey(Description),
      EndpointURL: optionalKey(Schema_String),
      CNAME: optionalKey(DNSCname),
      DateCreated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      DateUpdated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Status: optionalKey(EnvironmentStatus),
      AbortableOperationInProgress: optionalKey(Schema_Boolean),
      Health: optionalKey(EnvironmentHealth),
      HealthStatus: optionalKey(EnvironmentHealthStatus),
      Resources: optionalKey(EnvironmentResourcesDescription),
      Tier: optionalKey(EnvironmentTier),
      EnvironmentLinks: optionalKey(
        awsXmlList(Schema_Array(EnvironmentLink), "member", true),
      ),
      EnvironmentArn: optionalKey(Schema_String),
      OperationsRole: optionalKey(OperationsRole),
    }).annotate({ identifier: "EnvironmentDescription" }),
  ),
);

export type EnvironmentDescription = typeof EnvironmentDescription.Type;

export const DescribeInstancesHealthResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        InstanceHealthList: optionalKey(
          awsXmlList(Schema_Array(SingleInstanceHealth), "member", true),
        ),
        RefreshedAt: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
);

export type DescribeInstancesHealthResult =
  typeof DescribeInstancesHealthResult.Type;

export const DescribePlatformVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PlatformDescription: optionalKey(PlatformDescription),
      }),
    ),
);

export type DescribePlatformVersionResult =
  typeof DescribePlatformVersionResult.Type;

export const ApplicationDescriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Application: optionalKey(ApplicationDescription),
      }),
    ),
);

export type ApplicationDescriptionMessage =
  typeof ApplicationDescriptionMessage.Type;

export const ApplicationDescriptionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Applications: optionalKey(
          awsXmlList(Schema_Array(ApplicationDescription), "member", true),
        ),
      }),
    ),
);

export type ApplicationDescriptionsMessage =
  typeof ApplicationDescriptionsMessage.Type;

export const EnvironmentDescriptionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Environments: optionalKey(
          awsXmlList(Schema_Array(EnvironmentDescription), "member", true),
        ),
        NextToken: optionalKey(Schema_String),
      }),
    ),
);

export type EnvironmentDescriptionsMessage =
  typeof EnvironmentDescriptionsMessage.Type;
