// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+\\/.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

export const InsufficientPrivilegesException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        message: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type InsufficientPrivilegesException =
  typeof InsufficientPrivilegesException.Type;

export const ApplyEnvironmentManagedActionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnvironmentName: Schema_optionalKey(Schema_String),
      EnvironmentId: Schema_optionalKey(Schema_String),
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
  Schema_Record(Schema_String, Schema_Never),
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
      Schema_Struct({
        PlatformArn: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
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
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(40).annotate({ identifier: "EnvironmentName" }),
  ),
);

export type EnvironmentName = typeof EnvironmentName.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InstanceRefresh"),
    Schema_Literal("PlatformUpdate"),
    Schema_Literal("Unknown"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const OperationsRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "OperationsRole" }),
  ),
);

export type OperationsRole = typeof OperationsRole.Type;

export const DNSCnamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(63).annotate({ identifier: "DNSCnamePrefix" }),
  ),
);

export type DNSCnamePrefix = typeof DNSCnamePrefix.Type;

export const DNSCname = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "DNSCname" }),
  ),
);

export type DNSCname = typeof DNSCname.Type;

export const ApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "ApplicationName" }),
  ),
);

export type ApplicationName = typeof ApplicationName.Type;

export const GroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(19).annotate({ identifier: "GroupName" }),
  ),
);

export type GroupName = typeof GroupName.Type;

export const VersionLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "VersionLabel" }),
  ),
);

export type VersionLabel = typeof VersionLabel.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(200).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ConfigurationTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({
      identifier: "ConfigurationTemplateName",
    }),
  ),
);

export type ConfigurationTemplateName = typeof ConfigurationTemplateName.Type;

export const ConfigurationDeploymentStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("deployed"),
      Schema_Literal("pending"),
      Schema_Literal("failed"),
    ]).annotate({ identifier: "ConfigurationDeploymentStatus" }),
);

export type ConfigurationDeploymentStatus =
  typeof ConfigurationDeploymentStatus.Type;

export const EnvironmentTier = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      Type: Schema_optionalKey(Schema_String),
      Version: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "EnvironmentTier" }),
  ),
);

export type EnvironmentTier = typeof EnvironmentTier.Type;

export const EnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Aborting"),
    Schema_Literal("Launching"),
    Schema_Literal("Updating"),
    Schema_Literal("LinkingFrom"),
    Schema_Literal("LinkingTo"),
    Schema_Literal("Ready"),
    Schema_Literal("Terminating"),
    Schema_Literal("Terminated"),
  ]).annotate({ identifier: "EnvironmentStatus" }),
);

export type EnvironmentStatus = typeof EnvironmentStatus.Type;

export const EnvironmentHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Green"),
    Schema_Literal("Yellow"),
    Schema_Literal("Red"),
    Schema_Literal("Grey"),
  ]).annotate({ identifier: "EnvironmentHealth" }),
);

export type EnvironmentHealth = typeof EnvironmentHealth.Type;

export const EnvironmentHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NoData"),
    Schema_Literal("Unknown"),
    Schema_Literal("Pending"),
    Schema_Literal("Ok"),
    Schema_Literal("Info"),
    Schema_Literal("Warning"),
    Schema_Literal("Degraded"),
    Schema_Literal("Severe"),
    Schema_Literal("Suspended"),
  ]).annotate({ identifier: "EnvironmentHealthStatus" }),
);

export type EnvironmentHealthStatus = typeof EnvironmentHealthStatus.Type;

export const EnvironmentLink = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LinkName: Schema_optionalKey(Schema_String),
      EnvironmentName: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "EnvironmentLink" }),
  ),
);

export type EnvironmentLink = typeof EnvironmentLink.Type;

export const Builder = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ARN: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Builder" }),
  ),
);

export type Builder = typeof Builder.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const EnvironmentHealthAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Status"),
    Schema_Literal("Color"),
    Schema_Literal("Causes"),
    Schema_Literal("ApplicationMetrics"),
    Schema_Literal("InstancesHealth"),
    Schema_Literal("All"),
    Schema_Literal("HealthStatus"),
    Schema_Literal("RefreshedAt"),
  ]).annotate({ identifier: "EnvironmentHealthAttribute" }),
);

export type EnvironmentHealthAttribute = typeof EnvironmentHealthAttribute.Type;

export const Cause = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "Cause" }),
  ),
);

export type Cause = typeof Cause.Type;

export const InstanceHealthSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NoData: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Unknown: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Pending: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Ok: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Info: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Warning: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Degraded: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Severe: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "InstanceHealthSummary" }),
  ),
);

export type InstanceHealthSummary = typeof InstanceHealthSummary.Type;

export const ActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Scheduled"),
    Schema_Literal("Pending"),
    Schema_Literal("Running"),
    Schema_Literal("Unknown"),
  ]).annotate({ identifier: "ActionStatus" }),
);

export type ActionStatus = typeof ActionStatus.Type;

export const EventSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRACE"),
    Schema_Literal("DEBUG"),
    Schema_Literal("INFO"),
    Schema_Literal("WARN"),
    Schema_Literal("ERROR"),
    Schema_Literal("FATAL"),
  ]).annotate({ identifier: "EventSeverity" }),
);

export type EventSeverity = typeof EventSeverity.Type;

export const InstancesHealthAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HealthStatus"),
    Schema_Literal("Color"),
    Schema_Literal("Causes"),
    Schema_Literal("ApplicationMetrics"),
    Schema_Literal("RefreshedAt"),
    Schema_Literal("LaunchedAt"),
    Schema_Literal("System"),
    Schema_Literal("Deployment"),
    Schema_Literal("AvailabilityZone"),
    Schema_Literal("InstanceType"),
    Schema_Literal("All"),
  ]).annotate({ identifier: "InstancesHealthAttribute" }),
);

export type InstancesHealthAttribute = typeof InstancesHealthAttribute.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const SearchFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Attribute: Schema_optionalKey(Schema_String),
      Operator: Schema_optionalKey(Schema_String),
      Values: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "SearchFilter" }),
  ),
);

export type SearchFilter = typeof SearchFilter.Type;

export const PlatformBranchSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PlatformName: Schema_optionalKey(Schema_String),
      BranchName: Schema_optionalKey(Schema_String),
      LifecycleState: Schema_optionalKey(Schema_String),
      BranchOrder: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      SupportedTierList: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "PlatformBranchSummary" }),
  ),
);

export type PlatformBranchSummary = typeof PlatformBranchSummary.Type;

export const PlatformFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Type: Schema_optionalKey(Schema_String),
      Operator: Schema_optionalKey(Schema_String),
      Values: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "PlatformFilter" }),
  ),
);

export type PlatformFilter = typeof PlatformFilter.Type;

export const EnvironmentInfoType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("tail"),
    Schema_Literal("bundle"),
    Schema_Literal("analyze"),
  ]).annotate({ identifier: "EnvironmentInfoType" }),
);

export type EnvironmentInfoType = typeof EnvironmentInfoType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Git"), Schema_Literal("Zip")]).annotate({
    identifier: "SourceType",
  }),
);

export type SourceType = typeof SourceType.Type;

export const SourceRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CodeCommit"), Schema_Literal("S3")]).annotate({
    identifier: "SourceRepository",
  }),
);

export type SourceRepository = typeof SourceRepository.Type;

export const SourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "SourceLocation" }),
  ),
);

export type SourceLocation = typeof SourceLocation.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3Key" }),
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
  Schema_Union([
    Schema_Literal("BUILD_GENERAL1_SMALL"),
    Schema_Literal("BUILD_GENERAL1_MEDIUM"),
    Schema_Literal("BUILD_GENERAL1_LARGE"),
  ]).annotate({ identifier: "ComputeType" }),
);

export type ComputeType = typeof ComputeType.Type;

export const ImageSource = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Uri: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ImageSource" }),
  ),
);

export type ImageSource = typeof ImageSource.Type;

export const ApplicationVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Processed"),
    Schema_Literal("Unprocessed"),
    Schema_Literal("Failed"),
    Schema_Literal("Processing"),
    Schema_Literal("Building"),
  ]).annotate({ identifier: "ApplicationVersionStatus" }),
);

export type ApplicationVersionStatus = typeof ApplicationVersionStatus.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const PlatformStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Creating"),
    Schema_Literal("Failed"),
    Schema_Literal("Ready"),
    Schema_Literal("Deleting"),
    Schema_Literal("Deleted"),
  ]).annotate({ identifier: "PlatformStatus" }),
);

export type PlatformStatus = typeof PlatformStatus.Type;

export const ResourceQuota = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Maximum: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ResourceQuota" }),
  ),
);

export type ResourceQuota = typeof ResourceQuota.Type;

export const ConfigurationOptionValueType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("Scalar"), Schema_Literal("List")]).annotate({
      identifier: "ConfigurationOptionValueType",
    }),
);

export type ConfigurationOptionValueType =
  typeof ConfigurationOptionValueType.Type;

export const OptionRestrictionRegex = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Pattern: Schema_optionalKey(Schema_String),
      Label: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "OptionRestrictionRegex" }),
  ),
);

export type OptionRestrictionRegex = typeof OptionRestrictionRegex.Type;

export const StatusCodes = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status2xx: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Status3xx: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Status4xx: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Status5xx: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "StatusCodes" }),
  ),
);

export type StatusCodes = typeof StatusCodes.Type;

export const Latency = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      P999: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P99: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P95: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P90: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P85: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P75: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P50: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      P10: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "Latency" }),
  ),
);

export type Latency = typeof Latency.Type;

export const FailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UpdateCancelled"),
    Schema_Literal("CancellationFailed"),
    Schema_Literal("RollbackFailed"),
    Schema_Literal("RollbackSuccessful"),
    Schema_Literal("InternalFailure"),
    Schema_Literal("InvalidEnvironmentState"),
    Schema_Literal("PermissionsError"),
  ]).annotate({ identifier: "FailureType" }),
);

export type FailureType = typeof FailureType.Type;

export const ActionHistoryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Completed"),
    Schema_Literal("Failed"),
    Schema_Literal("Unknown"),
  ]).annotate({ identifier: "ActionHistoryStatus" }),
);

export type ActionHistoryStatus = typeof ActionHistoryStatus.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AutoScalingGroup" }),
  ),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Cluster" }),
  ),
);

export type Cluster = typeof Cluster.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Id: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Instance" }),
  ),
);

export type Instance = typeof Instance.Type;

export const LaunchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LaunchConfiguration" }),
  ),
);

export type LaunchConfiguration = typeof LaunchConfiguration.Type;

export const LaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Id: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LaunchTemplate" }),
  ),
);

export type LaunchTemplate = typeof LaunchTemplate.Type;

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LoadBalancer" }),
  ),
);

export type LoadBalancer = typeof LoadBalancer.Type;

export const Trigger = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Trigger" }),
  ),
);

export type Trigger = typeof Trigger.Type;

export const Queue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      URL: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Queue" }),
  ),
);

export type Queue = typeof Queue.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "InstanceId" }),
  ),
);

export type InstanceId = typeof InstanceId.Type;

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      VersionLabel: Schema_optionalKey(Schema_String),
      DeploymentId: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Status: Schema_optionalKey(Schema_String),
      DeploymentTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "Deployment" }),
  ),
);

export type Deployment = typeof Deployment.Type;

export const PlatformProgrammingLanguage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Name: Schema_optionalKey(Schema_String),
        Version: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "PlatformProgrammingLanguage" }),
    ),
);

export type PlatformProgrammingLanguage =
  typeof PlatformProgrammingLanguage.Type;

export const PlatformFramework = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      Version: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PlatformFramework" }),
  ),
);

export type PlatformFramework = typeof PlatformFramework.Type;

export const CustomAmi = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      VirtualizationType: Schema_optionalKey(Schema_String),
      ImageId: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CustomAmi" }),
  ),
);

export type CustomAmi = typeof CustomAmi.Type;

export const FileTypeExtension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "FileTypeExtension" }),
  ),
);

export type FileTypeExtension = typeof FileTypeExtension.Type;

export const ValidationSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("error"), Schema_Literal("warning")]).annotate({
    identifier: "ValidationSeverity",
  }),
);

export type ValidationSeverity = typeof ValidationSeverity.Type;

export const MaxCountRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
    MaxCount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    DeleteSourceFromS3: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MaxCountRule" }),
);

export type MaxCountRule = typeof MaxCountRule.Type;

export const MaxAgeRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
    MaxAgeInDays: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    DeleteSourceFromS3: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MaxAgeRule" }),
);

export type MaxAgeRule = typeof MaxAgeRule.Type;

export const ImageBuildType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("docker"),
    Schema_Literal("buildpack"),
  ]).annotate({ identifier: "ImageBuildType" }),
);

export type ImageBuildType = typeof ImageBuildType.Type;

export const ArchitectureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("amd64"), Schema_Literal("arm64")]).annotate({
    identifier: "ArchitectureType",
  }),
);

export type ArchitectureType = typeof ArchitectureType.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Protocol: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "Listener" }),
  ),
);

export type Listener = typeof Listener.Type;

export const CPUUtilization = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      User: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Nice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      System: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Idle: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IOWait: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IRQ: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SoftIRQ: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Privileged: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "CPUUtilization" }),
  ),
);

export type CPUUtilization = typeof CPUUtilization.Type;

export const AbortEnvironmentUpdateMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        EnvironmentId: Schema_optionalKey(Schema_String),
        EnvironmentName: Schema_optionalKey(EnvironmentName),
      }),
    ),
);

export type AbortEnvironmentUpdateMessage =
  typeof AbortEnvironmentUpdateMessage.Type;

export const DescribeEnvironmentManagedActionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        EnvironmentId: Schema_optionalKey(Schema_String),
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        NextToken: Schema_optionalKey(Schema_String),
        MaxItems: Schema_optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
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
      Schema_Struct({
        SourceEnvironmentId: Schema_optionalKey(Schema_String),
        SourceEnvironmentName: Schema_optionalKey(EnvironmentName),
        DestinationEnvironmentId: Schema_optionalKey(Schema_String),
        DestinationEnvironmentName: Schema_optionalKey(EnvironmentName),
      }),
    ),
);

export type SwapEnvironmentCNAMEsMessage =
  typeof SwapEnvironmentCNAMEsMessage.Type;

export const TerminateEnvironmentMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        EnvironmentId: Schema_optionalKey(Schema_String),
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        TerminateResources: Schema_optionalKey(Schema_Boolean),
        ForceTerminate: Schema_optionalKey(Schema_Boolean),
      }),
    ),
);

export type TerminateEnvironmentMessage =
  typeof TerminateEnvironmentMessage.Type;

export const ApplyEnvironmentManagedActionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ActionId: Schema_optionalKey(Schema_String),
        ActionDescription: Schema_optionalKey(Schema_String),
        ActionType: Schema_optionalKey(ActionType),
        Status: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type ApplyEnvironmentManagedActionResult =
  typeof ApplyEnvironmentManagedActionResult.Type;

export const AssociateEnvironmentOperationsRoleMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnvironmentName: EnvironmentName,
      OperationsRole: OperationsRole,
    }),
  );

export type AssociateEnvironmentOperationsRoleMessage =
  typeof AssociateEnvironmentOperationsRoleMessage.Type;

export const CheckDNSAvailabilityMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CNAMEPrefix: DNSCnamePrefix,
    }),
);

export type CheckDNSAvailabilityMessage =
  typeof CheckDNSAvailabilityMessage.Type;

export const CheckDNSAvailabilityResultMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Available: Schema_optionalKey(Schema_Boolean),
        FullyQualifiedCNAME: Schema_optionalKey(DNSCname),
      }),
    ),
  );

export type CheckDNSAvailabilityResultMessage =
  typeof CheckDNSAvailabilityResultMessage.Type;

export const DeleteApplicationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    TerminateEnvByForce: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteApplicationMessage = typeof DeleteApplicationMessage.Type;

export const DeleteEnvironmentConfigurationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      EnvironmentName: EnvironmentName,
    }),
  );

export type DeleteEnvironmentConfigurationMessage =
  typeof DeleteEnvironmentConfigurationMessage.Type;

export const DescribeApplicationsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ApplicationNames: Schema_optionalKey(
          awsXmlList(Schema_Array(ApplicationName), "member", true),
        ),
      }),
    ),
);

export type DescribeApplicationsMessage =
  typeof DescribeApplicationsMessage.Type;

export const ComposeEnvironmentsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ApplicationName: Schema_optionalKey(ApplicationName),
      GroupName: Schema_optionalKey(GroupName),
      VersionLabels: Schema_optionalKey(
        awsXmlList(Schema_Array(VersionLabel), "member", true),
      ),
    }),
  ),
);

export type ComposeEnvironmentsMessage = typeof ComposeEnvironmentsMessage.Type;

export const DeleteApplicationVersionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      VersionLabel: VersionLabel,
      DeleteSourceBundle: Schema_optionalKey(Schema_Boolean),
    }),
);

export type DeleteApplicationVersionMessage =
  typeof DeleteApplicationVersionMessage.Type;

export const DescribeApplicationVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ApplicationName: Schema_optionalKey(ApplicationName),
        VersionLabels: Schema_optionalKey(
          awsXmlList(Schema_Array(VersionLabel), "member", true),
        ),
        MaxRecords: Schema_optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeApplicationVersionsMessage =
  typeof DescribeApplicationVersionsMessage.Type;

export const DescribeEnvironmentsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ApplicationName: Schema_optionalKey(ApplicationName),
        VersionLabel: Schema_optionalKey(VersionLabel),
        EnvironmentIds: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        EnvironmentNames: Schema_optionalKey(
          awsXmlList(Schema_Array(EnvironmentName), "member", true),
        ),
        IncludeDeleted: Schema_optionalKey(Schema_Boolean),
        IncludedDeletedBackTo: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        MaxRecords: Schema_optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeEnvironmentsMessage =
  typeof DescribeEnvironmentsMessage.Type;

export const UpdateApplicationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    Description: Schema_optionalKey(Description),
  }),
);

export type UpdateApplicationMessage = typeof UpdateApplicationMessage.Type;

export const UpdateApplicationVersionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      VersionLabel: VersionLabel,
      Description: Schema_optionalKey(Description),
    }),
);

export type UpdateApplicationVersionMessage =
  typeof UpdateApplicationVersionMessage.Type;

export const DeleteConfigurationTemplateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      TemplateName: ConfigurationTemplateName,
    }),
  );

export type DeleteConfigurationTemplateMessage =
  typeof DeleteConfigurationTemplateMessage.Type;

export const DescribeConfigurationSettingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      TemplateName: Schema_optionalKey(ConfigurationTemplateName),
      EnvironmentName: Schema_optionalKey(EnvironmentName),
    }),
  );

export type DescribeConfigurationSettingsMessage =
  typeof DescribeConfigurationSettingsMessage.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ApplicationName: Schema_optionalKey(ApplicationName),
      TemplateName: Schema_optionalKey(ConfigurationTemplateName),
    }).annotate({ identifier: "SourceConfiguration" }),
  ),
);

export type SourceConfiguration = typeof SourceConfiguration.Type;

export const CreateStorageLocationResultMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        S3Bucket: Schema_optionalKey(S3Bucket),
      }),
    ),
  );

export type CreateStorageLocationResultMessage =
  typeof CreateStorageLocationResultMessage.Type;

export const DescribeEnvironmentHealthRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        EnvironmentId: Schema_optionalKey(Schema_String),
        AttributeNames: Schema_optionalKey(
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
      Schema_Struct({
        EnvironmentName: Schema_optionalKey(Schema_String),
        EnvironmentId: Schema_optionalKey(Schema_String),
        Status: Schema_optionalKey(ActionStatus),
      }),
    ),
  );

export type DescribeEnvironmentManagedActionsRequest =
  typeof DescribeEnvironmentManagedActionsRequest.Type;

export const ManagedAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ActionId: Schema_optionalKey(Schema_String),
      ActionDescription: Schema_optionalKey(Schema_String),
      ActionType: Schema_optionalKey(ActionType),
      Status: Schema_optionalKey(ActionStatus),
      WindowStartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "ManagedAction" }),
  ),
);

export type ManagedAction = typeof ManagedAction.Type;

export const DescribeEventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ApplicationName: Schema_optionalKey(ApplicationName),
      VersionLabel: Schema_optionalKey(VersionLabel),
      TemplateName: Schema_optionalKey(ConfigurationTemplateName),
      EnvironmentId: Schema_optionalKey(Schema_String),
      EnvironmentName: Schema_optionalKey(EnvironmentName),
      PlatformArn: Schema_optionalKey(Schema_String),
      RequestId: Schema_optionalKey(Schema_String),
      Severity: Schema_optionalKey(EventSeverity),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MaxRecords: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const EventDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EventDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Message: Schema_optionalKey(Schema_String),
      ApplicationName: Schema_optionalKey(ApplicationName),
      VersionLabel: Schema_optionalKey(VersionLabel),
      TemplateName: Schema_optionalKey(ConfigurationTemplateName),
      EnvironmentName: Schema_optionalKey(EnvironmentName),
      PlatformArn: Schema_optionalKey(Schema_String),
      RequestId: Schema_optionalKey(Schema_String),
      Severity: Schema_optionalKey(EventSeverity),
    }).annotate({ identifier: "EventDescription" }),
  ),
);

export type EventDescription = typeof EventDescription.Type;

export const DescribeInstancesHealthRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        EnvironmentId: Schema_optionalKey(Schema_String),
        AttributeNames: Schema_optionalKey(
          awsXmlList(Schema_Array(InstancesHealthAttribute), "member", true),
        ),
        NextToken: Schema_optionalKey(NextToken),
      }),
    ),
);

export type DescribeInstancesHealthRequest =
  typeof DescribeInstancesHealthRequest.Type;

export const ListPlatformBranchesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(SearchFilter), "member", true),
        ),
        MaxRecords: Schema_optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type ListPlatformBranchesRequest =
  typeof ListPlatformBranchesRequest.Type;

export const ListPlatformBranchesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PlatformBranchSummaryList: Schema_optionalKey(
        awsXmlList(Schema_Array(PlatformBranchSummary), "member", true),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type ListPlatformBranchesResult = typeof ListPlatformBranchesResult.Type;

export const ListPlatformVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Filters: Schema_optionalKey(
          awsXmlList(Schema_Array(PlatformFilter), "member", true),
        ),
        MaxRecords: Schema_optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type ListPlatformVersionsRequest =
  typeof ListPlatformVersionsRequest.Type;

export const RequestEnvironmentInfoMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnvironmentId: Schema_optionalKey(Schema_String),
      EnvironmentName: Schema_optionalKey(EnvironmentName),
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
    Schema_Struct({
      InfoType: Schema_optionalKey(EnvironmentInfoType),
      Ec2InstanceId: Schema_optionalKey(Schema_String),
      SampleTimestamp: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "EnvironmentInfoDescription" }),
  ),
);

export type EnvironmentInfoDescription = typeof EnvironmentInfoDescription.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(TagKey),
      Value: Schema_optionalKey(TagValue),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const SourceBuildInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceType: SourceType,
    SourceRepository: SourceRepository,
    SourceLocation: SourceLocation,
  }).annotate({ identifier: "SourceBuildInformation" }),
);

export type SourceBuildInformation = typeof SourceBuildInformation.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      S3Bucket: Schema_optionalKey(S3Bucket),
      S3Key: Schema_optionalKey(S3Key),
    }).annotate({ identifier: "S3Location" }),
  ),
);

export type S3Location = typeof S3Location.Type;

export const BuildConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArtifactName: Schema_optionalKey(Schema_String),
    CodeBuildServiceRole: NonEmptyString,
    ComputeType: Schema_optionalKey(ComputeType),
    Image: NonEmptyString,
    TimeoutInMinutes: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BuildConfiguration" }),
);

export type BuildConfiguration = typeof BuildConfiguration.Type;

export const ConfigurationOptionSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResourceName: Schema_optionalKey(ResourceName),
      Namespace: Schema_optionalKey(Schema_String),
      OptionName: Schema_optionalKey(Schema_String),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ConfigurationOptionSetting" }),
  ),
);

export type ConfigurationOptionSetting = typeof ConfigurationOptionSetting.Type;

export const OptionSpecification = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResourceName: Schema_optionalKey(ResourceName),
      Namespace: Schema_optionalKey(Schema_String),
      OptionName: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "OptionSpecification" }),
  ),
);

export type OptionSpecification = typeof OptionSpecification.Type;

export const PlatformSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PlatformArn: Schema_optionalKey(Schema_String),
      PlatformOwner: Schema_optionalKey(Schema_String),
      PlatformStatus: Schema_optionalKey(PlatformStatus),
      PlatformCategory: Schema_optionalKey(Schema_String),
      OperatingSystemName: Schema_optionalKey(Schema_String),
      OperatingSystemVersion: Schema_optionalKey(Schema_String),
      SupportedTierList: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportedAddonList: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      PlatformLifecycleState: Schema_optionalKey(Schema_String),
      PlatformVersion: Schema_optionalKey(Schema_String),
      PlatformBranchName: Schema_optionalKey(Schema_String),
      PlatformBranchLifecycleState: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PlatformSummary" }),
  ),
);

export type PlatformSummary = typeof PlatformSummary.Type;

export const ResourceQuotas = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ApplicationQuota: Schema_optionalKey(ResourceQuota),
      ApplicationVersionQuota: Schema_optionalKey(ResourceQuota),
      EnvironmentQuota: Schema_optionalKey(ResourceQuota),
      ConfigurationTemplateQuota: Schema_optionalKey(ResourceQuota),
      CustomPlatformQuota: Schema_optionalKey(ResourceQuota),
    }).annotate({ identifier: "ResourceQuotas" }),
  ),
);

export type ResourceQuotas = typeof ResourceQuotas.Type;

export const ConfigurationOptionDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Namespace: Schema_optionalKey(Schema_String),
        Name: Schema_optionalKey(Schema_String),
        DefaultValue: Schema_optionalKey(Schema_String),
        ChangeSeverity: Schema_optionalKey(Schema_String),
        UserDefined: Schema_optionalKey(Schema_Boolean),
        ValueType: Schema_optionalKey(ConfigurationOptionValueType),
        ValueOptions: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        MinValue: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxValue: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxLength: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Regex: Schema_optionalKey(OptionRestrictionRegex),
      }).annotate({ identifier: "ConfigurationOptionDescription" }),
    ),
);

export type ConfigurationOptionDescription =
  typeof ConfigurationOptionDescription.Type;

export const ApplicationMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Duration: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      RequestCount: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      StatusCodes: Schema_optionalKey(StatusCodes),
      Latency: Schema_optionalKey(Latency),
    }).annotate({ identifier: "ApplicationMetrics" }),
  ),
);

export type ApplicationMetrics = typeof ApplicationMetrics.Type;

export const ManagedActionHistoryItem = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ActionId: Schema_optionalKey(Schema_String),
      ActionType: Schema_optionalKey(ActionType),
      ActionDescription: Schema_optionalKey(Schema_String),
      FailureType: Schema_optionalKey(FailureType),
      Status: Schema_optionalKey(ActionHistoryStatus),
      FailureDescription: Schema_optionalKey(Schema_String),
      ExecutedTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      FinishedTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "ManagedActionHistoryItem" }),
  ),
);

export type ManagedActionHistoryItem = typeof ManagedActionHistoryItem.Type;

export const EnvironmentResourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        AutoScalingGroups: Schema_optionalKey(
          awsXmlList(Schema_Array(AutoScalingGroup), "member", true),
        ),
        Cluster: Schema_optionalKey(Cluster),
        Instances: Schema_optionalKey(
          awsXmlList(Schema_Array(Instance), "member", true),
        ),
        LaunchConfigurations: Schema_optionalKey(
          awsXmlList(Schema_Array(LaunchConfiguration), "member", true),
        ),
        LaunchTemplates: Schema_optionalKey(
          awsXmlList(Schema_Array(LaunchTemplate), "member", true),
        ),
        LoadBalancers: Schema_optionalKey(
          awsXmlList(Schema_Array(LoadBalancer), "member", true),
        ),
        Triggers: Schema_optionalKey(
          awsXmlList(Schema_Array(Trigger), "member", true),
        ),
        Queues: Schema_optionalKey(
          awsXmlList(Schema_Array(Queue), "member", true),
        ),
      }).annotate({ identifier: "EnvironmentResourceDescription" }),
    ),
);

export type EnvironmentResourceDescription =
  typeof EnvironmentResourceDescription.Type;

export const PlatformDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PlatformArn: Schema_optionalKey(Schema_String),
      PlatformOwner: Schema_optionalKey(Schema_String),
      PlatformName: Schema_optionalKey(Schema_String),
      PlatformVersion: Schema_optionalKey(Schema_String),
      SolutionStackName: Schema_optionalKey(Schema_String),
      PlatformStatus: Schema_optionalKey(PlatformStatus),
      DateCreated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DateUpdated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PlatformCategory: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Description),
      Maintainer: Schema_optionalKey(Schema_String),
      OperatingSystemName: Schema_optionalKey(Schema_String),
      OperatingSystemVersion: Schema_optionalKey(Schema_String),
      ProgrammingLanguages: Schema_optionalKey(
        awsXmlList(Schema_Array(PlatformProgrammingLanguage), "member", true),
      ),
      Frameworks: Schema_optionalKey(
        awsXmlList(Schema_Array(PlatformFramework), "member", true),
      ),
      CustomAmiList: Schema_optionalKey(
        awsXmlList(Schema_Array(CustomAmi), "member", true),
      ),
      SupportedTierList: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      SupportedAddonList: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      PlatformLifecycleState: Schema_optionalKey(Schema_String),
      PlatformBranchName: Schema_optionalKey(Schema_String),
      PlatformBranchLifecycleState: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PlatformDescription" }),
  ),
);

export type PlatformDescription = typeof PlatformDescription.Type;

export const SolutionStackDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SolutionStackName: Schema_optionalKey(Schema_String),
      PermittedFileTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(FileTypeExtension), "member", true),
      ),
    }).annotate({ identifier: "SolutionStackDescription" }),
  ),
);

export type SolutionStackDescription = typeof SolutionStackDescription.Type;

export const ValidationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
      Severity: Schema_optionalKey(ValidationSeverity),
      Namespace: Schema_optionalKey(Schema_String),
      OptionName: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ValidationMessage" }),
  ),
);

export type ValidationMessage = typeof ValidationMessage.Type;

export const ApplicationVersionLifecycleConfig =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        MaxCountRule: Schema_optionalKey(MaxCountRule),
        MaxAgeRule: Schema_optionalKey(MaxAgeRule),
      }).annotate({ identifier: "ApplicationVersionLifecycleConfig" }),
    ),
  );

export type ApplicationVersionLifecycleConfig =
  typeof ApplicationVersionLifecycleConfig.Type;

export const ImageBuildConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Type: Schema_optionalKey(ImageBuildType),
      DockerfileLocation: Schema_optionalKey(Schema_String),
      Buildpack: Schema_optionalKey(Schema_String),
      Architecture: Schema_optionalKey(ArchitectureType),
      CodeBuildServiceRole: Schema_optionalKey(NonEmptyString),
      ComputeType: Schema_optionalKey(ComputeType),
      TimeoutInMinutes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ImageBuildConfiguration" }),
  ),
);

export type ImageBuildConfiguration = typeof ImageBuildConfiguration.Type;

export const LoadBalancerDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoadBalancerName: Schema_optionalKey(Schema_String),
      Domain: Schema_optionalKey(Schema_String),
      Listeners: Schema_optionalKey(
        awsXmlList(Schema_Array(Listener), "member", true),
      ),
    }).annotate({ identifier: "LoadBalancerDescription" }),
  ),
);

export type LoadBalancerDescription = typeof LoadBalancerDescription.Type;

export const SystemStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CPUUtilization: Schema_optionalKey(CPUUtilization),
      LoadAverage: Schema_optionalKey(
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

export const DescribeEnvironmentManagedActionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ManagedActions: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ManagedAction).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(100),
            ),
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
    Schema_Struct({
      Events: Schema_optionalKey(
        awsXmlList(Schema_Array(EventDescription), "member", true),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type EventDescriptionsMessage = typeof EventDescriptionsMessage.Type;

export const RetrieveEnvironmentInfoResultMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        EnvironmentInfo: Schema_optionalKey(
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
      Schema_Struct({
        ResourceArn: Schema_optionalKey(Schema_String),
        ResourceTags: Schema_optionalKey(
          awsXmlList(Schema_Array(Tag), "member", true),
        ),
      }),
    ),
);

export type ResourceTagsDescriptionMessage =
  typeof ResourceTagsDescriptionMessage.Type;

export const UpdateTagsForResourceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String,
      TagsToAdd: Schema_optionalKey(
        awsXmlList(Schema_Array(Tag), "member", true),
      ),
      TagsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(TagKey), "member", true),
      ),
    }),
);

export type UpdateTagsForResourceMessage =
  typeof UpdateTagsForResourceMessage.Type;

export const CreateConfigurationTemplateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      TemplateName: ConfigurationTemplateName,
      SolutionStackName: Schema_optionalKey(Schema_String),
      PlatformArn: Schema_optionalKey(Schema_String),
      SourceConfiguration: Schema_optionalKey(SourceConfiguration),
      EnvironmentId: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Description),
      OptionSettings: Schema_optionalKey(
        awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
    }),
  );

export type CreateConfigurationTemplateMessage =
  typeof CreateConfigurationTemplateMessage.Type;

export const ConfigurationSettingsDescription1 =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        SolutionStackName: Schema_optionalKey(Schema_String),
        PlatformArn: Schema_optionalKey(Schema_String),
        ApplicationName: Schema_optionalKey(ApplicationName),
        TemplateName: Schema_optionalKey(ConfigurationTemplateName),
        Description: Schema_optionalKey(Description),
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        DeploymentStatus: Schema_optionalKey(ConfigurationDeploymentStatus),
        DateCreated: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DateUpdated: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        OptionSettings: Schema_optionalKey(
          awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
        ),
      }),
    ),
  );

export type ConfigurationSettingsDescription1 =
  typeof ConfigurationSettingsDescription1.Type;

export const CreatePlatformVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PlatformName: Schema_String,
      PlatformVersion: Schema_String,
      PlatformDefinitionBundle: S3Location,
      EnvironmentName: Schema_optionalKey(EnvironmentName),
      OptionSettings: Schema_optionalKey(
        awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
    }),
);

export type CreatePlatformVersionRequest =
  typeof CreatePlatformVersionRequest.Type;

export const ValidateConfigurationSettingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      TemplateName: Schema_optionalKey(ConfigurationTemplateName),
      EnvironmentName: Schema_optionalKey(EnvironmentName),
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
      Schema_Struct({
        SolutionStackName: Schema_optionalKey(Schema_String),
        PlatformArn: Schema_optionalKey(Schema_String),
        ApplicationName: Schema_optionalKey(ApplicationName),
        TemplateName: Schema_optionalKey(ConfigurationTemplateName),
        Description: Schema_optionalKey(Description),
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        DeploymentStatus: Schema_optionalKey(ConfigurationDeploymentStatus),
        DateCreated: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DateUpdated: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        OptionSettings: Schema_optionalKey(
          awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
        ),
      }).annotate({ identifier: "ConfigurationSettingsDescription" }),
    ),
  );

export type ConfigurationSettingsDescription =
  typeof ConfigurationSettingsDescription.Type;

export const CreateEnvironmentMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    EnvironmentName: Schema_optionalKey(EnvironmentName),
    GroupName: Schema_optionalKey(GroupName),
    Description: Schema_optionalKey(Description),
    CNAMEPrefix: Schema_optionalKey(DNSCnamePrefix),
    Tier: Schema_optionalKey(EnvironmentTier),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
    VersionLabel: Schema_optionalKey(VersionLabel),
    TemplateName: Schema_optionalKey(ConfigurationTemplateName),
    SolutionStackName: Schema_optionalKey(Schema_String),
    PlatformArn: Schema_optionalKey(Schema_String),
    OptionSettings: Schema_optionalKey(
      awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
    ),
    OptionsToRemove: Schema_optionalKey(
      awsXmlList(Schema_Array(OptionSpecification), "member", true),
    ),
    OperationsRole: Schema_optionalKey(OperationsRole),
  }),
);

export type CreateEnvironmentMessage = typeof CreateEnvironmentMessage.Type;

export const DescribeConfigurationOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ApplicationName: Schema_optionalKey(ApplicationName),
        TemplateName: Schema_optionalKey(ConfigurationTemplateName),
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        SolutionStackName: Schema_optionalKey(Schema_String),
        PlatformArn: Schema_optionalKey(Schema_String),
        Options: Schema_optionalKey(
          awsXmlList(Schema_Array(OptionSpecification), "member", true),
        ),
      }),
    ),
  );

export type DescribeConfigurationOptionsMessage =
  typeof DescribeConfigurationOptionsMessage.Type;

export const UpdateConfigurationTemplateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      TemplateName: ConfigurationTemplateName,
      Description: Schema_optionalKey(Description),
      OptionSettings: Schema_optionalKey(
        awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
      ),
      OptionsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(OptionSpecification), "member", true),
      ),
    }),
  );

export type UpdateConfigurationTemplateMessage =
  typeof UpdateConfigurationTemplateMessage.Type;

export const UpdateEnvironmentMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ApplicationName: Schema_optionalKey(ApplicationName),
      EnvironmentId: Schema_optionalKey(Schema_String),
      EnvironmentName: Schema_optionalKey(EnvironmentName),
      GroupName: Schema_optionalKey(GroupName),
      Description: Schema_optionalKey(Description),
      Tier: Schema_optionalKey(EnvironmentTier),
      VersionLabel: Schema_optionalKey(VersionLabel),
      TemplateName: Schema_optionalKey(ConfigurationTemplateName),
      SolutionStackName: Schema_optionalKey(Schema_String),
      PlatformArn: Schema_optionalKey(Schema_String),
      OptionSettings: Schema_optionalKey(
        awsXmlList(Schema_Array(ConfigurationOptionSetting), "member", true),
      ),
      OptionsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(OptionSpecification), "member", true),
      ),
    }),
  ),
);

export type UpdateEnvironmentMessage = typeof UpdateEnvironmentMessage.Type;

export const CreatePlatformVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        PlatformSummary: Schema_optionalKey(PlatformSummary),
        Builder: Schema_optionalKey(Builder),
      }),
    ),
);

export type CreatePlatformVersionResult =
  typeof CreatePlatformVersionResult.Type;

export const DeletePlatformVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        PlatformSummary: Schema_optionalKey(PlatformSummary),
      }),
    ),
);

export type DeletePlatformVersionResult =
  typeof DeletePlatformVersionResult.Type;

export const ListPlatformVersionsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PlatformSummaryList: Schema_optionalKey(
        awsXmlList(Schema_Array(PlatformSummary), "member", true),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type ListPlatformVersionsResult = typeof ListPlatformVersionsResult.Type;

export const DescribeAccountAttributesResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ResourceQuotas: Schema_optionalKey(ResourceQuotas),
      }),
    ),
);

export type DescribeAccountAttributesResult =
  typeof DescribeAccountAttributesResult.Type;

export const ConfigurationOptionsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        SolutionStackName: Schema_optionalKey(Schema_String),
        PlatformArn: Schema_optionalKey(Schema_String),
        Options: Schema_optionalKey(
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
      Schema_Struct({
        EnvironmentName: Schema_optionalKey(EnvironmentName),
        HealthStatus: Schema_optionalKey(Schema_String),
        Status: Schema_optionalKey(EnvironmentHealth),
        Color: Schema_optionalKey(Schema_String),
        Causes: Schema_optionalKey(
          awsXmlList(Schema_Array(Cause), "member", true),
        ),
        ApplicationMetrics: Schema_optionalKey(ApplicationMetrics),
        InstancesHealth: Schema_optionalKey(InstanceHealthSummary),
        RefreshedAt: Schema_optionalKey(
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
      Schema_Struct({
        ManagedActionHistoryItems: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ManagedActionHistoryItem).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(100),
            ),
            "member",
            true,
          ),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeEnvironmentManagedActionHistoryResult =
  typeof DescribeEnvironmentManagedActionHistoryResult.Type;

export const EnvironmentResourceDescriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        EnvironmentResources: Schema_optionalKey(
          EnvironmentResourceDescription,
        ),
      }),
    ),
  );

export type EnvironmentResourceDescriptionsMessage =
  typeof EnvironmentResourceDescriptionsMessage.Type;

export const DescribePlatformVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        PlatformDescription: Schema_optionalKey(PlatformDescription),
      }),
    ),
);

export type DescribePlatformVersionResult =
  typeof DescribePlatformVersionResult.Type;

export const ListAvailableSolutionStacksResultMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        SolutionStacks: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        SolutionStackDetails: Schema_optionalKey(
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
      Schema_Struct({
        Messages: Schema_optionalKey(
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
      Schema_Struct({
        ServiceRole: Schema_optionalKey(Schema_String),
        VersionLifecycleConfig: Schema_optionalKey(
          ApplicationVersionLifecycleConfig,
        ),
      }).annotate({ identifier: "ApplicationResourceLifecycleConfig" }),
    ),
  );

export type ApplicationResourceLifecycleConfig =
  typeof ApplicationResourceLifecycleConfig.Type;

export const ImageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Source: Schema_optionalKey(ImageSource),
      Build: Schema_optionalKey(ImageBuildConfiguration),
    }).annotate({ identifier: "ImageConfiguration" }),
  ),
);

export type ImageConfiguration = typeof ImageConfiguration.Type;

export const ApplicationVersionDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ApplicationVersionArn: Schema_optionalKey(Schema_String),
        ApplicationName: Schema_optionalKey(ApplicationName),
        Description: Schema_optionalKey(Description),
        VersionLabel: Schema_optionalKey(VersionLabel),
        SourceBuildInformation: Schema_optionalKey(SourceBuildInformation),
        BuildArn: Schema_optionalKey(Schema_String),
        SourceBundle: Schema_optionalKey(S3Location),
        ImageSource: Schema_optionalKey(ImageSource),
        ImageBuildConfiguration: Schema_optionalKey(ImageBuildConfiguration),
        Process: Schema_optionalKey(Schema_Boolean),
        DateCreated: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DateUpdated: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Status: Schema_optionalKey(ApplicationVersionStatus),
      }).annotate({ identifier: "ApplicationVersionDescription" }),
    ),
);

export type ApplicationVersionDescription =
  typeof ApplicationVersionDescription.Type;

export const EnvironmentResourcesDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        LoadBalancer: Schema_optionalKey(LoadBalancerDescription),
      }).annotate({ identifier: "EnvironmentResourcesDescription" }),
    ),
);

export type EnvironmentResourcesDescription =
  typeof EnvironmentResourcesDescription.Type;

export const SingleInstanceHealth = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      InstanceId: Schema_optionalKey(InstanceId),
      HealthStatus: Schema_optionalKey(Schema_String),
      Color: Schema_optionalKey(Schema_String),
      Causes: Schema_optionalKey(
        awsXmlList(Schema_Array(Cause), "member", true),
      ),
      LaunchedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ApplicationMetrics: Schema_optionalKey(ApplicationMetrics),
      System: Schema_optionalKey(SystemStatus),
      Deployment: Schema_optionalKey(Deployment),
      AvailabilityZone: Schema_optionalKey(Schema_String),
      InstanceType: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SingleInstanceHealth" }),
  ),
);

export type SingleInstanceHealth = typeof SingleInstanceHealth.Type;

export const ConfigurationSettingsDescriptions =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ConfigurationSettings: Schema_optionalKey(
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
  Schema_Struct({
    ApplicationName: ApplicationName,
    Description: Schema_optionalKey(Description),
    ResourceLifecycleConfig: Schema_optionalKey(
      ApplicationResourceLifecycleConfig,
    ),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
  }),
);

export type CreateApplicationMessage = typeof CreateApplicationMessage.Type;

export const UpdateApplicationResourceLifecycleMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      ResourceLifecycleConfig: ApplicationResourceLifecycleConfig,
    }),
  );

export type UpdateApplicationResourceLifecycleMessage =
  typeof UpdateApplicationResourceLifecycleMessage.Type;

export const ApplicationResourceLifecycleDescriptionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ApplicationName: Schema_optionalKey(ApplicationName),
        ResourceLifecycleConfig: Schema_optionalKey(
          ApplicationResourceLifecycleConfig,
        ),
      }),
    ),
  );

export type ApplicationResourceLifecycleDescriptionMessage =
  typeof ApplicationResourceLifecycleDescriptionMessage.Type;

export const ApplicationDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ApplicationArn: Schema_optionalKey(Schema_String),
      ApplicationName: Schema_optionalKey(ApplicationName),
      Description: Schema_optionalKey(Description),
      DateCreated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DateUpdated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Versions: Schema_optionalKey(
        awsXmlList(Schema_Array(VersionLabel), "member", true),
      ),
      ConfigurationTemplates: Schema_optionalKey(
        awsXmlList(Schema_Array(ConfigurationTemplateName), "member", true),
      ),
      ResourceLifecycleConfig: Schema_optionalKey(
        ApplicationResourceLifecycleConfig,
      ),
    }).annotate({ identifier: "ApplicationDescription" }),
  ),
);

export type ApplicationDescription = typeof ApplicationDescription.Type;

export const CreateApplicationVersionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      VersionLabel: VersionLabel,
      Description: Schema_optionalKey(Description),
      SourceBuildInformation: Schema_optionalKey(SourceBuildInformation),
      SourceBundle: Schema_optionalKey(S3Location),
      BuildConfiguration: Schema_optionalKey(BuildConfiguration),
      AutoCreateApplication: Schema_optionalKey(Schema_Boolean),
      Process: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
      ImageConfiguration: Schema_optionalKey(ImageConfiguration),
    }),
);

export type CreateApplicationVersionMessage =
  typeof CreateApplicationVersionMessage.Type;

export const ApplicationVersionDescriptionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ApplicationVersion: Schema_optionalKey(ApplicationVersionDescription),
      }),
    ),
  );

export type ApplicationVersionDescriptionMessage =
  typeof ApplicationVersionDescriptionMessage.Type;

export const ApplicationVersionDescriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ApplicationVersions: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ApplicationVersionDescription),
            "member",
            true,
          ),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type ApplicationVersionDescriptionsMessage =
  typeof ApplicationVersionDescriptionsMessage.Type;

export const EnvironmentDescription1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EnvironmentName: Schema_optionalKey(EnvironmentName),
      EnvironmentId: Schema_optionalKey(Schema_String),
      ApplicationName: Schema_optionalKey(ApplicationName),
      VersionLabel: Schema_optionalKey(VersionLabel),
      SolutionStackName: Schema_optionalKey(Schema_String),
      PlatformArn: Schema_optionalKey(Schema_String),
      TemplateName: Schema_optionalKey(ConfigurationTemplateName),
      Description: Schema_optionalKey(Description),
      EndpointURL: Schema_optionalKey(Schema_String),
      CNAME: Schema_optionalKey(DNSCname),
      DateCreated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DateUpdated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Status: Schema_optionalKey(EnvironmentStatus),
      AbortableOperationInProgress: Schema_optionalKey(Schema_Boolean),
      Health: Schema_optionalKey(EnvironmentHealth),
      HealthStatus: Schema_optionalKey(EnvironmentHealthStatus),
      Resources: Schema_optionalKey(EnvironmentResourcesDescription),
      Tier: Schema_optionalKey(EnvironmentTier),
      EnvironmentLinks: Schema_optionalKey(
        awsXmlList(Schema_Array(EnvironmentLink), "member", true),
      ),
      EnvironmentArn: Schema_optionalKey(Schema_String),
      OperationsRole: Schema_optionalKey(OperationsRole),
    }),
  ),
);

export type EnvironmentDescription1 = typeof EnvironmentDescription1.Type;

export const EnvironmentDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EnvironmentName: Schema_optionalKey(EnvironmentName),
      EnvironmentId: Schema_optionalKey(Schema_String),
      ApplicationName: Schema_optionalKey(ApplicationName),
      VersionLabel: Schema_optionalKey(VersionLabel),
      SolutionStackName: Schema_optionalKey(Schema_String),
      PlatformArn: Schema_optionalKey(Schema_String),
      TemplateName: Schema_optionalKey(ConfigurationTemplateName),
      Description: Schema_optionalKey(Description),
      EndpointURL: Schema_optionalKey(Schema_String),
      CNAME: Schema_optionalKey(DNSCname),
      DateCreated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DateUpdated: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Status: Schema_optionalKey(EnvironmentStatus),
      AbortableOperationInProgress: Schema_optionalKey(Schema_Boolean),
      Health: Schema_optionalKey(EnvironmentHealth),
      HealthStatus: Schema_optionalKey(EnvironmentHealthStatus),
      Resources: Schema_optionalKey(EnvironmentResourcesDescription),
      Tier: Schema_optionalKey(EnvironmentTier),
      EnvironmentLinks: Schema_optionalKey(
        awsXmlList(Schema_Array(EnvironmentLink), "member", true),
      ),
      EnvironmentArn: Schema_optionalKey(Schema_String),
      OperationsRole: Schema_optionalKey(OperationsRole),
    }).annotate({ identifier: "EnvironmentDescription" }),
  ),
);

export type EnvironmentDescription = typeof EnvironmentDescription.Type;

export const DescribeInstancesHealthResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        InstanceHealthList: Schema_optionalKey(
          awsXmlList(Schema_Array(SingleInstanceHealth), "member", true),
        ),
        RefreshedAt: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NextToken: Schema_optionalKey(NextToken),
      }),
    ),
);

export type DescribeInstancesHealthResult =
  typeof DescribeInstancesHealthResult.Type;

export const ApplicationDescriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Application: Schema_optionalKey(ApplicationDescription),
      }),
    ),
);

export type ApplicationDescriptionMessage =
  typeof ApplicationDescriptionMessage.Type;

export const ApplicationDescriptionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Applications: Schema_optionalKey(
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
      Schema_Struct({
        Environments: Schema_optionalKey(
          awsXmlList(Schema_Array(EnvironmentDescription), "member", true),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type EnvironmentDescriptionsMessage =
  typeof EnvironmentDescriptionsMessage.Type;
