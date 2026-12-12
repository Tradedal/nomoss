// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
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

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const AccessDeniedException = InvalidParameterValueException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const MissingAuthenticationToken = InvalidParameterValueException;

export type MissingAuthenticationToken = typeof MissingAuthenticationToken.Type;

export const OptInRequiredException = InvalidParameterValueException;

export type OptInRequiredException = typeof OptInRequiredException.Type;

export const ResourceNotFoundException = InvalidParameterValueException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = InvalidParameterValueException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceUnavailableException = InvalidParameterValueException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const LimitExceededException = InvalidParameterValueException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const GetEffectiveRecommendationPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_String,
    }),
  );

export type GetEffectiveRecommendationPreferencesRequest =
  typeof GetEffectiveRecommendationPreferencesRequest.Type;

export const GetEnrollmentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetEnrollmentStatusRequest = typeof GetEnrollmentStatusRequest.Type;

export const GetRecommendationSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type GetRecommendationSummariesRequest =
  typeof GetRecommendationSummariesRequest.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Ec2Instance"),
    Schema_Literal("AutoScalingGroup"),
    Schema_Literal("EbsVolume"),
    Schema_Literal("LambdaFunction"),
    Schema_Literal("NotApplicable"),
    Schema_Literal("EcsService"),
    Schema_Literal("License"),
    Schema_Literal("RdsDBInstance"),
    Schema_Literal("AuroraDBClusterStorage"),
    Schema_Literal("Idle"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const RecommendationPreferenceName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("EnhancedInfrastructureMetrics"),
      Schema_Literal("InferredWorkloadTypes"),
      Schema_Literal("ExternalMetricsPreference"),
      Schema_Literal("LookBackPeriodPreference"),
      Schema_Literal("PreferredResources"),
      Schema_Literal("UtilizationPreferences"),
    ]).annotate({ identifier: "RecommendationPreferenceName" }),
);

export type RecommendationPreferenceName =
  typeof RecommendationPreferenceName.Type;

export const ExportableAutoScalingGroupField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("AccountId"),
      Schema_Literal("AutoScalingGroupArn"),
      Schema_Literal("AutoScalingGroupName"),
      Schema_Literal("Finding"),
      Schema_Literal("UtilizationMetricsCpuMaximum"),
      Schema_Literal("UtilizationMetricsMemoryMaximum"),
      Schema_Literal("UtilizationMetricsEbsReadOpsPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsEbsWriteOpsPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsEbsReadBytesPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsEbsWriteBytesPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsDiskReadOpsPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsDiskWriteOpsPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsDiskReadBytesPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsDiskWriteBytesPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsNetworkInBytesPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsNetworkOutBytesPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsNetworkPacketsInPerSecondMaximum"),
      Schema_Literal("UtilizationMetricsNetworkPacketsOutPerSecondMaximum"),
      Schema_Literal("LookbackPeriodInDays"),
      Schema_Literal("CurrentConfigurationInstanceType"),
      Schema_Literal("CurrentConfigurationDesiredCapacity"),
      Schema_Literal("CurrentConfigurationMinSize"),
      Schema_Literal("CurrentConfigurationMaxSize"),
      Schema_Literal("CurrentConfigurationAllocationStrategy"),
      Schema_Literal("CurrentConfigurationMixedInstanceTypes"),
      Schema_Literal("CurrentConfigurationType"),
      Schema_Literal("CurrentOnDemandPrice"),
      Schema_Literal("CurrentStandardOneYearNoUpfrontReservedPrice"),
      Schema_Literal("CurrentStandardThreeYearNoUpfrontReservedPrice"),
      Schema_Literal("CurrentVCpus"),
      Schema_Literal("CurrentMemory"),
      Schema_Literal("CurrentStorage"),
      Schema_Literal("CurrentNetwork"),
      Schema_Literal("RecommendationOptionsConfigurationInstanceType"),
      Schema_Literal("RecommendationOptionsConfigurationDesiredCapacity"),
      Schema_Literal("RecommendationOptionsConfigurationMinSize"),
      Schema_Literal("RecommendationOptionsConfigurationMaxSize"),
      Schema_Literal(
        "RecommendationOptionsConfigurationEstimatedInstanceHourReductionPercentage",
      ),
      Schema_Literal("RecommendationOptionsConfigurationAllocationStrategy"),
      Schema_Literal("RecommendationOptionsConfigurationMixedInstanceTypes"),
      Schema_Literal("RecommendationOptionsConfigurationType"),
      Schema_Literal(
        "RecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
      ),
      Schema_Literal(
        "RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum",
      ),
      Schema_Literal("RecommendationOptionsPerformanceRisk"),
      Schema_Literal("RecommendationOptionsOnDemandPrice"),
      Schema_Literal(
        "RecommendationOptionsStandardOneYearNoUpfrontReservedPrice",
      ),
      Schema_Literal(
        "RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice",
      ),
      Schema_Literal("RecommendationOptionsVcpus"),
      Schema_Literal("RecommendationOptionsMemory"),
      Schema_Literal("RecommendationOptionsStorage"),
      Schema_Literal("RecommendationOptionsNetwork"),
      Schema_Literal("LastRefreshTimestamp"),
      Schema_Literal("CurrentPerformanceRisk"),
      Schema_Literal("RecommendationOptionsSavingsOpportunityPercentage"),
      Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
      Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
      Schema_Literal(
        "EffectiveRecommendationPreferencesCpuVendorArchitectures",
      ),
      Schema_Literal(
        "EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics",
      ),
      Schema_Literal("EffectiveRecommendationPreferencesInferredWorkloadTypes"),
      Schema_Literal("EffectiveRecommendationPreferencesPreferredResources"),
      Schema_Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
      Schema_Literal("InferredWorkloadTypes"),
      Schema_Literal("RecommendationOptionsMigrationEffort"),
      Schema_Literal("CurrentInstanceGpuInfo"),
      Schema_Literal("RecommendationOptionsInstanceGpuInfo"),
      Schema_Literal("UtilizationMetricsGpuPercentageMaximum"),
      Schema_Literal("UtilizationMetricsGpuMemoryPercentageMaximum"),
      Schema_Literal(
        "RecommendationOptionsProjectedUtilizationMetricsGpuPercentageMaximum",
      ),
      Schema_Literal(
        "RecommendationOptionsProjectedUtilizationMetricsGpuMemoryPercentageMaximum",
      ),
      Schema_Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
      Schema_Literal(
        "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
      ),
      Schema_Literal(
        "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
      ),
      Schema_Literal(
        "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
      ),
    ]).annotate({ identifier: "ExportableAutoScalingGroupField" }),
);

export type ExportableAutoScalingGroupField =
  typeof ExportableAutoScalingGroupField.Type;

export const S3DestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(Schema_String),
    keyPrefix: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "S3DestinationConfig" }),
);

export type S3DestinationConfig = typeof S3DestinationConfig.Type;

export const FileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Csv").annotate({ identifier: "FileFormat" }),
);

export type FileFormat = typeof FileFormat.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(Schema_String),
    key: Schema_optionalKey(Schema_String),
    metadataKey: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = typeof S3Destination.Type;

export const ExportableVolumeField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AccountId"),
    Schema_Literal("VolumeArn"),
    Schema_Literal("Finding"),
    Schema_Literal("UtilizationMetricsVolumeReadOpsPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsVolumeWriteOpsPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsVolumeReadBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsVolumeWriteBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsVolumeIOPSExceededMaximum"),
    Schema_Literal("UtilizationMetricsVolumeThroughputExceededMaximum"),
    Schema_Literal("LookbackPeriodInDays"),
    Schema_Literal("CurrentConfigurationVolumeType"),
    Schema_Literal("CurrentConfigurationVolumeBaselineIOPS"),
    Schema_Literal("CurrentConfigurationVolumeBaselineThroughput"),
    Schema_Literal("CurrentConfigurationVolumeBurstIOPS"),
    Schema_Literal("CurrentConfigurationVolumeBurstThroughput"),
    Schema_Literal("CurrentConfigurationVolumeSize"),
    Schema_Literal("CurrentMonthlyPrice"),
    Schema_Literal("RecommendationOptionsConfigurationVolumeType"),
    Schema_Literal("RecommendationOptionsConfigurationVolumeBaselineIOPS"),
    Schema_Literal(
      "RecommendationOptionsConfigurationVolumeBaselineThroughput",
    ),
    Schema_Literal("RecommendationOptionsConfigurationVolumeBurstIOPS"),
    Schema_Literal("RecommendationOptionsConfigurationVolumeBurstThroughput"),
    Schema_Literal("RecommendationOptionsConfigurationVolumeSize"),
    Schema_Literal("RecommendationOptionsMonthlyPrice"),
    Schema_Literal("RecommendationOptionsPerformanceRisk"),
    Schema_Literal("LastRefreshTimestamp"),
    Schema_Literal("CurrentPerformanceRisk"),
    Schema_Literal("RecommendationOptionsSavingsOpportunityPercentage"),
    Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
    Schema_Literal("Tags"),
    Schema_Literal("RootVolume"),
    Schema_Literal("CurrentConfigurationRootVolume"),
    Schema_Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
    Schema_Literal(
      "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
    ),
    Schema_Literal(
      "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Schema_Literal(
      "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
    ),
    Schema_Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
  ]).annotate({ identifier: "ExportableVolumeField" }),
);

export type ExportableVolumeField = typeof ExportableVolumeField.Type;

export const ExportableInstanceField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AccountId"),
    Schema_Literal("InstanceArn"),
    Schema_Literal("InstanceName"),
    Schema_Literal("Finding"),
    Schema_Literal("FindingReasonCodes"),
    Schema_Literal("LookbackPeriodInDays"),
    Schema_Literal("CurrentInstanceType"),
    Schema_Literal("UtilizationMetricsCpuMaximum"),
    Schema_Literal("UtilizationMetricsMemoryMaximum"),
    Schema_Literal("UtilizationMetricsEbsReadOpsPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsEbsWriteOpsPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsEbsReadBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsEbsWriteBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsDiskReadOpsPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsDiskWriteOpsPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsDiskReadBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsDiskWriteBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsNetworkInBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsNetworkOutBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsNetworkPacketsInPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsNetworkPacketsOutPerSecondMaximum"),
    Schema_Literal("CurrentOnDemandPrice"),
    Schema_Literal("CurrentStandardOneYearNoUpfrontReservedPrice"),
    Schema_Literal("CurrentStandardThreeYearNoUpfrontReservedPrice"),
    Schema_Literal("CurrentVCpus"),
    Schema_Literal("CurrentMemory"),
    Schema_Literal("CurrentStorage"),
    Schema_Literal("CurrentNetwork"),
    Schema_Literal("RecommendationOptionsInstanceType"),
    Schema_Literal(
      "RecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
    ),
    Schema_Literal(
      "RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum",
    ),
    Schema_Literal("RecommendationOptionsPlatformDifferences"),
    Schema_Literal("RecommendationOptionsPerformanceRisk"),
    Schema_Literal("RecommendationOptionsVcpus"),
    Schema_Literal("RecommendationOptionsMemory"),
    Schema_Literal("RecommendationOptionsStorage"),
    Schema_Literal("RecommendationOptionsNetwork"),
    Schema_Literal("RecommendationOptionsOnDemandPrice"),
    Schema_Literal(
      "RecommendationOptionsStandardOneYearNoUpfrontReservedPrice",
    ),
    Schema_Literal(
      "RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice",
    ),
    Schema_Literal("RecommendationsSourcesRecommendationSourceArn"),
    Schema_Literal("RecommendationsSourcesRecommendationSourceType"),
    Schema_Literal("LastRefreshTimestamp"),
    Schema_Literal("CurrentPerformanceRisk"),
    Schema_Literal("RecommendationOptionsSavingsOpportunityPercentage"),
    Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
    Schema_Literal("EffectiveRecommendationPreferencesCpuVendorArchitectures"),
    Schema_Literal(
      "EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics",
    ),
    Schema_Literal("EffectiveRecommendationPreferencesInferredWorkloadTypes"),
    Schema_Literal("InferredWorkloadTypes"),
    Schema_Literal("RecommendationOptionsMigrationEffort"),
    Schema_Literal("EffectiveRecommendationPreferencesExternalMetricsSource"),
    Schema_Literal("Tags"),
    Schema_Literal("InstanceState"),
    Schema_Literal("ExternalMetricStatusCode"),
    Schema_Literal("ExternalMetricStatusReason"),
    Schema_Literal("CurrentInstanceGpuInfo"),
    Schema_Literal("RecommendationOptionsInstanceGpuInfo"),
    Schema_Literal("UtilizationMetricsGpuPercentageMaximum"),
    Schema_Literal("UtilizationMetricsGpuMemoryPercentageMaximum"),
    Schema_Literal(
      "RecommendationOptionsProjectedUtilizationMetricsGpuPercentageMaximum",
    ),
    Schema_Literal(
      "RecommendationOptionsProjectedUtilizationMetricsGpuMemoryPercentageMaximum",
    ),
    Schema_Literal("Idle"),
    Schema_Literal("EffectiveRecommendationPreferencesPreferredResources"),
    Schema_Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
    Schema_Literal("EffectiveRecommendationPreferencesUtilizationPreferences"),
    Schema_Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
    Schema_Literal(
      "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
    ),
    Schema_Literal(
      "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Schema_Literal(
      "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
    ),
  ]).annotate({ identifier: "ExportableInstanceField" }),
);

export type ExportableInstanceField = typeof ExportableInstanceField.Type;

export const ExportableECSServiceField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AccountId"),
    Schema_Literal("ServiceArn"),
    Schema_Literal("LookbackPeriodInDays"),
    Schema_Literal("LastRefreshTimestamp"),
    Schema_Literal("LaunchType"),
    Schema_Literal("CurrentPerformanceRisk"),
    Schema_Literal("CurrentServiceConfigurationMemory"),
    Schema_Literal("CurrentServiceConfigurationCpu"),
    Schema_Literal("CurrentServiceConfigurationTaskDefinitionArn"),
    Schema_Literal("CurrentServiceConfigurationAutoScalingConfiguration"),
    Schema_Literal("CurrentServiceContainerConfigurations"),
    Schema_Literal("UtilizationMetricsCpuMaximum"),
    Schema_Literal("UtilizationMetricsMemoryMaximum"),
    Schema_Literal("Finding"),
    Schema_Literal("FindingReasonCodes"),
    Schema_Literal("RecommendationOptionsMemory"),
    Schema_Literal("RecommendationOptionsCpu"),
    Schema_Literal("RecommendationOptionsSavingsOpportunityPercentage"),
    Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
    Schema_Literal("RecommendationOptionsContainerRecommendations"),
    Schema_Literal(
      "RecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
    ),
    Schema_Literal(
      "RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum",
    ),
    Schema_Literal("Tags"),
    Schema_Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
    Schema_Literal(
      "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
    ),
    Schema_Literal(
      "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Schema_Literal(
      "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
    ),
    Schema_Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
  ]).annotate({ identifier: "ExportableECSServiceField" }),
);

export type ExportableECSServiceField = typeof ExportableECSServiceField.Type;

export const ExportableIdleField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AccountId"),
    Schema_Literal("ResourceArn"),
    Schema_Literal("ResourceId"),
    Schema_Literal("ResourceType"),
    Schema_Literal("LastRefreshTimestamp"),
    Schema_Literal("LookbackPeriodInDays"),
    Schema_Literal("SavingsOpportunity"),
    Schema_Literal("SavingsOpportunityAfterDiscount"),
    Schema_Literal("UtilizationMetricsCpuMaximum"),
    Schema_Literal("UtilizationMetricsMemoryMaximum"),
    Schema_Literal("UtilizationMetricsNetworkOutBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsNetworkInBytesPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsDatabaseConnectionsMaximum"),
    Schema_Literal("UtilizationMetricsEBSVolumeReadIOPSMaximum"),
    Schema_Literal("UtilizationMetricsEBSVolumeWriteIOPSMaximum"),
    Schema_Literal("UtilizationMetricsVolumeReadOpsPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsVolumeWriteOpsPerSecondMaximum"),
    Schema_Literal("UtilizationMetricsActiveConnectionCountMaximum"),
    Schema_Literal("UtilizationMetricsPacketsInFromSourceMaximum"),
    Schema_Literal("UtilizationMetricsPacketsInFromDestinationMaximum"),
    Schema_Literal("UtilizationMetricsConsumedReadCapacityUnitsSum"),
    Schema_Literal("UtilizationMetricsConsumedWriteCapacityUnitsSum"),
    Schema_Literal("UtilizationMetricsNewConnectionsSum"),
    Schema_Literal("UtilizationMetricsEngineCPUUtilizationMaximum"),
    Schema_Literal("UtilizationMetricsCacheHitsSum"),
    Schema_Literal("UtilizationMetricsCacheMissesSum"),
    Schema_Literal("UtilizationMetricsKeyspaceHitsSum"),
    Schema_Literal("UtilizationMetricsKeyspaceMissesSum"),
    Schema_Literal("UtilizationMetricsIsIdleMinimum"),
    Schema_Literal("UtilizationMetricsUserConnectedSum"),
    Schema_Literal("UtilizationMetricsInvocationsSum"),
    Schema_Literal("UtilizationMetricsGetTypeCmdsSum"),
    Schema_Literal("UtilizationMetricsSetTypeCmdsSum"),
    Schema_Literal("UtilizationMetricsElastiCacheProcessingUnitsSum"),
    Schema_Literal("UtilizationMetricsCurrConnectionsSum"),
    Schema_Literal("UtilizationMetricsDatabaseConnectionsSum"),
    Schema_Literal("Finding"),
    Schema_Literal("FindingDescription"),
    Schema_Literal("Tags"),
  ]).annotate({ identifier: "ExportableIdleField" }),
);

export type ExportableIdleField = typeof ExportableIdleField.Type;

export const ExportableLambdaFunctionField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("AccountId"),
      Schema_Literal("FunctionArn"),
      Schema_Literal("FunctionVersion"),
      Schema_Literal("Finding"),
      Schema_Literal("FindingReasonCodes"),
      Schema_Literal("NumberOfInvocations"),
      Schema_Literal("UtilizationMetricsDurationMaximum"),
      Schema_Literal("UtilizationMetricsDurationAverage"),
      Schema_Literal("UtilizationMetricsMemoryMaximum"),
      Schema_Literal("UtilizationMetricsMemoryAverage"),
      Schema_Literal("LookbackPeriodInDays"),
      Schema_Literal("CurrentConfigurationMemorySize"),
      Schema_Literal("CurrentConfigurationTimeout"),
      Schema_Literal("CurrentCostTotal"),
      Schema_Literal("CurrentCostAverage"),
      Schema_Literal("RecommendationOptionsConfigurationMemorySize"),
      Schema_Literal("RecommendationOptionsCostLow"),
      Schema_Literal("RecommendationOptionsCostHigh"),
      Schema_Literal(
        "RecommendationOptionsProjectedUtilizationMetricsDurationLowerBound",
      ),
      Schema_Literal(
        "RecommendationOptionsProjectedUtilizationMetricsDurationUpperBound",
      ),
      Schema_Literal(
        "RecommendationOptionsProjectedUtilizationMetricsDurationExpected",
      ),
      Schema_Literal("LastRefreshTimestamp"),
      Schema_Literal("CurrentPerformanceRisk"),
      Schema_Literal("RecommendationOptionsSavingsOpportunityPercentage"),
      Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
      Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
      Schema_Literal("Tags"),
      Schema_Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
      Schema_Literal(
        "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
      ),
      Schema_Literal(
        "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
      ),
      Schema_Literal(
        "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
      ),
    ]).annotate({ identifier: "ExportableLambdaFunctionField" }),
);

export type ExportableLambdaFunctionField =
  typeof ExportableLambdaFunctionField.Type;

export const ExportableLicenseField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AccountId"),
    Schema_Literal("ResourceArn"),
    Schema_Literal("LookbackPeriodInDays"),
    Schema_Literal("LastRefreshTimestamp"),
    Schema_Literal("Finding"),
    Schema_Literal("FindingReasonCodes"),
    Schema_Literal("CurrentLicenseConfigurationNumberOfCores"),
    Schema_Literal("CurrentLicenseConfigurationInstanceType"),
    Schema_Literal("CurrentLicenseConfigurationOperatingSystem"),
    Schema_Literal("CurrentLicenseConfigurationLicenseName"),
    Schema_Literal("CurrentLicenseConfigurationLicenseEdition"),
    Schema_Literal("CurrentLicenseConfigurationLicenseModel"),
    Schema_Literal("CurrentLicenseConfigurationLicenseVersion"),
    Schema_Literal("CurrentLicenseConfigurationMetricsSource"),
    Schema_Literal("RecommendationOptionsOperatingSystem"),
    Schema_Literal("RecommendationOptionsLicenseEdition"),
    Schema_Literal("RecommendationOptionsLicenseModel"),
    Schema_Literal("RecommendationOptionsSavingsOpportunityPercentage"),
    Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Schema_Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
    Schema_Literal("Tags"),
  ]).annotate({ identifier: "ExportableLicenseField" }),
);

export type ExportableLicenseField = typeof ExportableLicenseField.Type;

export const ExportableRDSDBField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ResourceArn"),
    Schema_Literal("AccountId"),
    Schema_Literal("Engine"),
    Schema_Literal("EngineVersion"),
    Schema_Literal("Idle"),
    Schema_Literal("MultiAZDBInstance"),
    Schema_Literal("ClusterWriter"),
    Schema_Literal("CurrentDBInstanceClass"),
    Schema_Literal("CurrentStorageConfigurationStorageType"),
    Schema_Literal("CurrentStorageConfigurationAllocatedStorage"),
    Schema_Literal("CurrentStorageConfigurationMaxAllocatedStorage"),
    Schema_Literal("CurrentStorageConfigurationIOPS"),
    Schema_Literal("CurrentStorageConfigurationStorageThroughput"),
    Schema_Literal("CurrentStorageEstimatedMonthlyVolumeIOPsCostVariation"),
    Schema_Literal("CurrentInstanceOnDemandHourlyPrice"),
    Schema_Literal("CurrentStorageOnDemandMonthlyPrice"),
    Schema_Literal("LookbackPeriodInDays"),
    Schema_Literal("CurrentStorageEstimatedClusterInstanceOnDemandMonthlyCost"),
    Schema_Literal("CurrentStorageEstimatedClusterStorageOnDemandMonthlyCost"),
    Schema_Literal(
      "CurrentStorageEstimatedClusterStorageIOOnDemandMonthlyCost",
    ),
    Schema_Literal("CurrentInstancePerformanceRisk"),
    Schema_Literal("UtilizationMetricsCpuMaximum"),
    Schema_Literal("UtilizationMetricsMemoryMaximum"),
    Schema_Literal("UtilizationMetricsEBSVolumeStorageSpaceUtilizationMaximum"),
    Schema_Literal("UtilizationMetricsNetworkReceiveThroughputMaximum"),
    Schema_Literal("UtilizationMetricsNetworkTransmitThroughputMaximum"),
    Schema_Literal("UtilizationMetricsEBSVolumeReadIOPSMaximum"),
    Schema_Literal("UtilizationMetricsEBSVolumeWriteIOPSMaximum"),
    Schema_Literal("UtilizationMetricsEBSVolumeReadThroughputMaximum"),
    Schema_Literal("UtilizationMetricsEBSVolumeWriteThroughputMaximum"),
    Schema_Literal("UtilizationMetricsDatabaseConnectionsMaximum"),
    Schema_Literal("UtilizationMetricsStorageNetworkReceiveThroughputMaximum"),
    Schema_Literal("UtilizationMetricsStorageNetworkTransmitThroughputMaximum"),
    Schema_Literal("UtilizationMetricsAuroraMemoryHealthStateMaximum"),
    Schema_Literal("UtilizationMetricsAuroraMemoryNumDeclinedSqlTotalMaximum"),
    Schema_Literal("UtilizationMetricsAuroraMemoryNumKillConnTotalMaximum"),
    Schema_Literal("UtilizationMetricsAuroraMemoryNumKillQueryTotalMaximum"),
    Schema_Literal("UtilizationMetricsReadIOPSEphemeralStorageMaximum"),
    Schema_Literal("UtilizationMetricsWriteIOPSEphemeralStorageMaximum"),
    Schema_Literal("UtilizationMetricsVolumeBytesUsedAverage"),
    Schema_Literal("UtilizationMetricsVolumeReadIOPsAverage"),
    Schema_Literal("UtilizationMetricsVolumeWriteIOPsAverage"),
    Schema_Literal("InstanceFinding"),
    Schema_Literal("InstanceFindingReasonCodes"),
    Schema_Literal("StorageFinding"),
    Schema_Literal("StorageFindingReasonCodes"),
    Schema_Literal("InstanceRecommendationOptionsDBInstanceClass"),
    Schema_Literal("InstanceRecommendationOptionsRank"),
    Schema_Literal("InstanceRecommendationOptionsPerformanceRisk"),
    Schema_Literal(
      "InstanceRecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
    ),
    Schema_Literal("StorageRecommendationOptionsStorageType"),
    Schema_Literal("StorageRecommendationOptionsAllocatedStorage"),
    Schema_Literal("StorageRecommendationOptionsMaxAllocatedStorage"),
    Schema_Literal("StorageRecommendationOptionsIOPS"),
    Schema_Literal("StorageRecommendationOptionsStorageThroughput"),
    Schema_Literal("StorageRecommendationOptionsRank"),
    Schema_Literal(
      "StorageRecommendationOptionsEstimatedMonthlyVolumeIOPsCostVariation",
    ),
    Schema_Literal("InstanceRecommendationOptionsInstanceOnDemandHourlyPrice"),
    Schema_Literal("InstanceRecommendationOptionsSavingsOpportunityPercentage"),
    Schema_Literal(
      "InstanceRecommendationOptionsEstimatedMonthlySavingsCurrency",
    ),
    Schema_Literal("InstanceRecommendationOptionsEstimatedMonthlySavingsValue"),
    Schema_Literal(
      "InstanceRecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
    ),
    Schema_Literal(
      "InstanceRecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Schema_Literal(
      "InstanceRecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
    ),
    Schema_Literal("StorageRecommendationOptionsOnDemandMonthlyPrice"),
    Schema_Literal(
      "StorageRecommendationOptionsEstimatedClusterInstanceOnDemandMonthlyCost",
    ),
    Schema_Literal(
      "StorageRecommendationOptionsEstimatedClusterStorageOnDemandMonthlyCost",
    ),
    Schema_Literal(
      "StorageRecommendationOptionsEstimatedClusterStorageIOOnDemandMonthlyCost",
    ),
    Schema_Literal("StorageRecommendationOptionsSavingsOpportunityPercentage"),
    Schema_Literal(
      "StorageRecommendationOptionsEstimatedMonthlySavingsCurrency",
    ),
    Schema_Literal("StorageRecommendationOptionsEstimatedMonthlySavingsValue"),
    Schema_Literal(
      "StorageRecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
    ),
    Schema_Literal(
      "StorageRecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Schema_Literal(
      "StorageRecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
    ),
    Schema_Literal("EffectiveRecommendationPreferencesCpuVendorArchitectures"),
    Schema_Literal(
      "EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics",
    ),
    Schema_Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
    Schema_Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
    Schema_Literal("LastRefreshTimestamp"),
    Schema_Literal("Tags"),
    Schema_Literal("DBClusterIdentifier"),
    Schema_Literal("PromotionTier"),
  ]).annotate({ identifier: "ExportableRDSDBField" }),
);

export type ExportableRDSDBField = typeof ExportableRDSDBField.Type;

export const GetRecommendationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_optionalKey(Schema_String),
    code: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "GetRecommendationError" }),
);

export type GetRecommendationError = typeof GetRecommendationError.Type;

export const MetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Maximum"), Schema_Literal("Average")]).annotate(
    { identifier: "MetricStatistic" },
  ),
);

export type MetricStatistic = typeof MetricStatistic.Type;

export const EnhancedInfrastructureMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Active"),
      Schema_Literal("Inactive"),
    ]).annotate({ identifier: "EnhancedInfrastructureMetrics" }),
);

export type EnhancedInfrastructureMetrics =
  typeof EnhancedInfrastructureMetrics.Type;

export const LookBackPeriodPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DAYS_14"),
    Schema_Literal("DAYS_32"),
    Schema_Literal("DAYS_93"),
  ]).annotate({ identifier: "LookBackPeriodPreference" }),
);

export type LookBackPeriodPreference = typeof LookBackPeriodPreference.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Active"),
    Schema_Literal("Inactive"),
    Schema_Literal("Pending"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const InferredWorkloadTypesPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Active"),
      Schema_Literal("Inactive"),
    ]).annotate({ identifier: "InferredWorkloadTypesPreference" }),
);

export type InferredWorkloadTypesPreference =
  typeof InferredWorkloadTypesPreference.Type;

export const SavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AfterDiscounts"),
    Schema_Literal("BeforeDiscounts"),
  ]).annotate({ identifier: "SavingsEstimationMode" }),
);

export type SavingsEstimationMode = typeof SavingsEstimationMode.Type;

export const ScopeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Organization"),
    Schema_Literal("AccountId"),
    Schema_Literal("ResourceArn"),
  ]).annotate({ identifier: "ScopeName" }),
);

export type ScopeName = typeof ScopeName.Type;

export const JobFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ResourceType"),
    Schema_Literal("JobStatus"),
  ]).annotate({ identifier: "JobFilterName" }),
);

export type JobFilterName = typeof JobFilterName.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Queued"),
    Schema_Literal("InProgress"),
    Schema_Literal("Complete"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Finding"),
    Schema_Literal("FindingReasonCodes"),
    Schema_Literal("RecommendationSourceType"),
    Schema_Literal("InferredWorkloadTypes"),
  ]).annotate({ identifier: "FilterName" }),
);

export type FilterName = typeof FilterName.Type;

export const CpuVendorArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS_ARM64"),
    Schema_Literal("CURRENT"),
  ]).annotate({ identifier: "CpuVendorArchitecture" }),
);

export type CpuVendorArchitecture = typeof CpuVendorArchitecture.Type;

export const EBSFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Finding").annotate({ identifier: "EBSFilterName" }),
);

export type EBSFilterName = typeof EBSFilterName.Type;

export const ECSServiceRecommendationFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("Finding"),
      Schema_Literal("FindingReasonCode"),
    ]).annotate({ identifier: "ECSServiceRecommendationFilterName" }),
  );

export type ECSServiceRecommendationFilterName =
  typeof ECSServiceRecommendationFilterName.Type;

export const IdleRecommendationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Finding"),
      Schema_Literal("ResourceType"),
    ]).annotate({ identifier: "IdleRecommendationFilterName" }),
);

export type IdleRecommendationFilterName =
  typeof IdleRecommendationFilterName.Type;

export const LambdaFunctionRecommendationFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("Finding"),
      Schema_Literal("FindingReasonCode"),
    ]).annotate({ identifier: "LambdaFunctionRecommendationFilterName" }),
  );

export type LambdaFunctionRecommendationFilterName =
  typeof LambdaFunctionRecommendationFilterName.Type;

export const LicenseRecommendationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Finding"),
      Schema_Literal("FindingReasonCode"),
      Schema_Literal("LicenseName"),
    ]).annotate({ identifier: "LicenseRecommendationFilterName" }),
);

export type LicenseRecommendationFilterName =
  typeof LicenseRecommendationFilterName.Type;

export const RDSDBRecommendationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("InstanceFinding"),
      Schema_Literal("InstanceFindingReasonCode"),
      Schema_Literal("StorageFinding"),
      Schema_Literal("StorageFindingReasonCode"),
      Schema_Literal("Idle"),
    ]).annotate({ identifier: "RDSDBRecommendationFilterName" }),
);

export type RDSDBRecommendationFilterName =
  typeof RDSDBRecommendationFilterName.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Underprovisioned"),
    Schema_Literal("Overprovisioned"),
    Schema_Literal("Optimized"),
    Schema_Literal("NotOptimized"),
  ]).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const CurrentPerformanceRisk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VeryLow"),
    Schema_Literal("Low"),
    Schema_Literal("Medium"),
    Schema_Literal("High"),
  ]).annotate({ identifier: "CurrentPerformanceRisk" }),
);

export type CurrentPerformanceRisk = typeof CurrentPerformanceRisk.Type;

export const InferredWorkloadType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AmazonEmr"),
    Schema_Literal("ApacheCassandra"),
    Schema_Literal("ApacheHadoop"),
    Schema_Literal("Memcached"),
    Schema_Literal("Nginx"),
    Schema_Literal("PostgreSql"),
    Schema_Literal("Redis"),
    Schema_Literal("Kafka"),
    Schema_Literal("SQLServer"),
  ]).annotate({ identifier: "InferredWorkloadType" }),
);

export type InferredWorkloadType = typeof InferredWorkloadType.Type;

export const VolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumeType: Schema_optionalKey(Schema_String),
    volumeSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    volumeBaselineIOPS: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    volumeBurstIOPS: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    volumeBaselineThroughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    volumeBurstThroughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    rootVolume: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "VolumeConfiguration" }),
);

export type VolumeConfiguration = typeof VolumeConfiguration.Type;

export const EBSFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Optimized"),
    Schema_Literal("NotOptimized"),
  ]).annotate({ identifier: "EBSFinding" }),
);

export type EBSFinding = typeof EBSFinding.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(Schema_String),
    value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const InstanceRecommendationFindingReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("CPUOverprovisioned"),
      Schema_Literal("CPUUnderprovisioned"),
      Schema_Literal("MemoryOverprovisioned"),
      Schema_Literal("MemoryUnderprovisioned"),
      Schema_Literal("EBSThroughputOverprovisioned"),
      Schema_Literal("EBSThroughputUnderprovisioned"),
      Schema_Literal("EBSIOPSOverprovisioned"),
      Schema_Literal("EBSIOPSUnderprovisioned"),
      Schema_Literal("NetworkBandwidthOverprovisioned"),
      Schema_Literal("NetworkBandwidthUnderprovisioned"),
      Schema_Literal("NetworkPPSOverprovisioned"),
      Schema_Literal("NetworkPPSUnderprovisioned"),
      Schema_Literal("DiskIOPSOverprovisioned"),
      Schema_Literal("DiskIOPSUnderprovisioned"),
      Schema_Literal("DiskThroughputOverprovisioned"),
      Schema_Literal("DiskThroughputUnderprovisioned"),
      Schema_Literal("GPUUnderprovisioned"),
      Schema_Literal("GPUOverprovisioned"),
      Schema_Literal("GPUMemoryUnderprovisioned"),
      Schema_Literal("GPUMemoryOverprovisioned"),
    ]).annotate({ identifier: "InstanceRecommendationFindingReasonCode" }),
  );

export type InstanceRecommendationFindingReasonCode =
  typeof InstanceRecommendationFindingReasonCode.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("pending"),
    Schema_Literal("running"),
    Schema_Literal("shutting-down"),
    Schema_Literal("terminated"),
    Schema_Literal("stopping"),
    Schema_Literal("stopped"),
  ]).annotate({ identifier: "InstanceState" }),
);

export type InstanceState = typeof InstanceState.Type;

export const InstanceIdle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("True"), Schema_Literal("False")]).annotate({
    identifier: "InstanceIdle",
  }),
);

export type InstanceIdle = typeof InstanceIdle.Type;

export const ECSServiceLaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("EC2"), Schema_Literal("Fargate")]).annotate({
    identifier: "ECSServiceLaunchType",
  }),
);

export type ECSServiceLaunchType = typeof ECSServiceLaunchType.Type;

export const ECSServiceRecommendationFinding = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Optimized"),
      Schema_Literal("Underprovisioned"),
      Schema_Literal("Overprovisioned"),
    ]).annotate({ identifier: "ECSServiceRecommendationFinding" }),
);

export type ECSServiceRecommendationFinding =
  typeof ECSServiceRecommendationFinding.Type;

export const ECSServiceRecommendationFindingReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("MemoryOverprovisioned"),
      Schema_Literal("MemoryUnderprovisioned"),
      Schema_Literal("CPUOverprovisioned"),
      Schema_Literal("CPUUnderprovisioned"),
    ]).annotate({ identifier: "ECSServiceRecommendationFindingReasonCode" }),
  );

export type ECSServiceRecommendationFindingReasonCode =
  typeof ECSServiceRecommendationFindingReasonCode.Type;

export const ExternalMetricsSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Datadog"),
    Schema_Literal("Dynatrace"),
    Schema_Literal("NewRelic"),
    Schema_Literal("Instana"),
  ]).annotate({ identifier: "ExternalMetricsSource" }),
);

export type ExternalMetricsSource = typeof ExternalMetricsSource.Type;

export const CustomizableMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CpuUtilization"),
    Schema_Literal("MemoryUtilization"),
  ]).annotate({ identifier: "CustomizableMetricName" }),
);

export type CustomizableMetricName = typeof CustomizableMetricName.Type;

export const PreferredResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Ec2InstanceTypes").annotate({
    identifier: "PreferredResourceName",
  }),
);

export type PreferredResourceName = typeof PreferredResourceName.Type;

export const EnrollmentFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Status").annotate({ identifier: "EnrollmentFilterName" }),
);

export type EnrollmentFilterName = typeof EnrollmentFilterName.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SavingsValue"),
    Schema_Literal("SavingsValueAfterDiscount"),
  ]).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Asc"), Schema_Literal("Desc")]).annotate({
    identifier: "Order",
  }),
);

export type Order = typeof Order.Type;

export const IdleRecommendationResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("EC2Instance"),
      Schema_Literal("AutoScalingGroup"),
      Schema_Literal("EBSVolume"),
      Schema_Literal("ECSService"),
      Schema_Literal("RDSDBInstance"),
      Schema_Literal("NatGateway"),
      Schema_Literal("DynamoDBTable"),
      Schema_Literal("ElastiCacheCluster"),
      Schema_Literal("MemoryDBCluster"),
      Schema_Literal("DocumentDBCluster"),
      Schema_Literal("WorkSpaces"),
      Schema_Literal("SageMakerEndpoint"),
    ]).annotate({ identifier: "IdleRecommendationResourceType" }),
);

export type IdleRecommendationResourceType =
  typeof IdleRecommendationResourceType.Type;

export const IdleFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Idle"),
    Schema_Literal("Unattached"),
    Schema_Literal("Unused"),
  ]).annotate({ identifier: "IdleFinding" }),
);

export type IdleFinding = typeof IdleFinding.Type;

export const LambdaFunctionRecommendationFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("Optimized"),
      Schema_Literal("NotOptimized"),
      Schema_Literal("Unavailable"),
    ]).annotate({ identifier: "LambdaFunctionRecommendationFinding" }),
  );

export type LambdaFunctionRecommendationFinding =
  typeof LambdaFunctionRecommendationFinding.Type;

export const LambdaFunctionRecommendationFindingReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("MemoryOverprovisioned"),
      Schema_Literal("MemoryUnderprovisioned"),
      Schema_Literal("InsufficientData"),
      Schema_Literal("Inconclusive"),
    ]).annotate({
      identifier: "LambdaFunctionRecommendationFindingReasonCode",
    }),
  );

export type LambdaFunctionRecommendationFindingReasonCode =
  typeof LambdaFunctionRecommendationFindingReasonCode.Type;

export const LicenseFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InsufficientMetrics"),
    Schema_Literal("Optimized"),
    Schema_Literal("NotOptimized"),
  ]).annotate({ identifier: "LicenseFinding" }),
);

export type LicenseFinding = typeof LicenseFinding.Type;

export const LicenseFindingReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InvalidCloudWatchApplicationInsightsSetup"),
    Schema_Literal("CloudWatchApplicationInsightsError"),
    Schema_Literal("LicenseOverprovisioned"),
    Schema_Literal("Optimized"),
  ]).annotate({ identifier: "LicenseFindingReasonCode" }),
);

export type LicenseFindingReasonCode = typeof LicenseFindingReasonCode.Type;

export const DBStorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    storageType: Schema_optionalKey(Schema_String),
    allocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    iops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxAllocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    storageThroughput: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DBStorageConfiguration" }),
);

export type DBStorageConfiguration = typeof DBStorageConfiguration.Type;

export const Idle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("True"), Schema_Literal("False")]).annotate({
    identifier: "Idle",
  }),
);

export type Idle = typeof Idle.Type;

export const RDSInstanceFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Optimized"),
    Schema_Literal("Underprovisioned"),
    Schema_Literal("Overprovisioned"),
  ]).annotate({ identifier: "RDSInstanceFinding" }),
);

export type RDSInstanceFinding = typeof RDSInstanceFinding.Type;

export const RDSStorageFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Optimized"),
    Schema_Literal("Underprovisioned"),
    Schema_Literal("Overprovisioned"),
    Schema_Literal("NotOptimized"),
  ]).annotate({ identifier: "RDSStorageFinding" }),
);

export type RDSStorageFinding = typeof RDSStorageFinding.Type;

export const RDSInstanceFindingReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CPUOverprovisioned"),
      Schema_Literal("NetworkBandwidthOverprovisioned"),
      Schema_Literal("EBSIOPSOverprovisioned"),
      Schema_Literal("EBSIOPSUnderprovisioned"),
      Schema_Literal("EBSThroughputOverprovisioned"),
      Schema_Literal("CPUUnderprovisioned"),
      Schema_Literal("NetworkBandwidthUnderprovisioned"),
      Schema_Literal("EBSThroughputUnderprovisioned"),
      Schema_Literal("NewGenerationDBInstanceClassAvailable"),
      Schema_Literal("NewEngineVersionAvailable"),
      Schema_Literal("DBClusterWriterUnderprovisioned"),
      Schema_Literal("MemoryUnderprovisioned"),
      Schema_Literal("InstanceStorageReadIOPSUnderprovisioned"),
      Schema_Literal("InstanceStorageWriteIOPSUnderprovisioned"),
    ]).annotate({ identifier: "RDSInstanceFindingReasonCode" }),
);

export type RDSInstanceFindingReasonCode =
  typeof RDSInstanceFindingReasonCode.Type;

export const RDSCurrentInstancePerformanceRisk =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("VeryLow"),
      Schema_Literal("Low"),
      Schema_Literal("Medium"),
      Schema_Literal("High"),
    ]).annotate({ identifier: "RDSCurrentInstancePerformanceRisk" }),
  );

export type RDSCurrentInstancePerformanceRisk =
  typeof RDSCurrentInstancePerformanceRisk.Type;

export const RDSEstimatedMonthlyVolumeIOPsCostVariation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("None"),
      Schema_Literal("Low"),
      Schema_Literal("Medium"),
      Schema_Literal("High"),
    ]).annotate({ identifier: "RDSEstimatedMonthlyVolumeIOPsCostVariation" }),
  );

export type RDSEstimatedMonthlyVolumeIOPsCostVariation =
  typeof RDSEstimatedMonthlyVolumeIOPsCostVariation.Type;

export const RDSStorageFindingReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("EBSVolumeAllocatedStorageUnderprovisioned"),
      Schema_Literal("EBSVolumeThroughputUnderprovisioned"),
      Schema_Literal("EBSVolumeIOPSOverprovisioned"),
      Schema_Literal("EBSVolumeThroughputOverprovisioned"),
      Schema_Literal("NewGenerationStorageTypeAvailable"),
      Schema_Literal("DBClusterStorageOptionAvailable"),
      Schema_Literal("DBClusterStorageSavingsAvailable"),
    ]).annotate({ identifier: "RDSStorageFindingReasonCode" }),
);

export type RDSStorageFindingReasonCode =
  typeof RDSStorageFindingReasonCode.Type;

export const RecommendationSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Ec2Instance"),
    Schema_Literal("AutoScalingGroup"),
    Schema_Literal("EbsVolume"),
    Schema_Literal("LambdaFunction"),
    Schema_Literal("EcsService"),
    Schema_Literal("License"),
    Schema_Literal("RdsDBInstance"),
    Schema_Literal("RdsDBInstanceStorage"),
    Schema_Literal("AuroraDBClusterStorage"),
    Schema_Literal("NatGateway"),
    Schema_Literal("DynamoDBTable"),
    Schema_Literal("ElastiCacheCluster"),
    Schema_Literal("MemoryDBCluster"),
    Schema_Literal("DocumentDBCluster"),
    Schema_Literal("WorkSpaces"),
    Schema_Literal("SageMakerEndpoint"),
  ]).annotate({ identifier: "RecommendationSourceType" }),
);

export type RecommendationSourceType = typeof RecommendationSourceType.Type;

export const CurrentPerformanceRiskRatings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      high: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      medium: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      low: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      veryLow: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "CurrentPerformanceRiskRatings" }),
);

export type CurrentPerformanceRiskRatings =
  typeof CurrentPerformanceRiskRatings.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Cpu"),
    Schema_Literal("Memory"),
    Schema_Literal("EBS_READ_OPS_PER_SECOND"),
    Schema_Literal("EBS_WRITE_OPS_PER_SECOND"),
    Schema_Literal("EBS_READ_BYTES_PER_SECOND"),
    Schema_Literal("EBS_WRITE_BYTES_PER_SECOND"),
    Schema_Literal("DISK_READ_OPS_PER_SECOND"),
    Schema_Literal("DISK_WRITE_OPS_PER_SECOND"),
    Schema_Literal("DISK_READ_BYTES_PER_SECOND"),
    Schema_Literal("DISK_WRITE_BYTES_PER_SECOND"),
    Schema_Literal("NETWORK_IN_BYTES_PER_SECOND"),
    Schema_Literal("NETWORK_OUT_BYTES_PER_SECOND"),
    Schema_Literal("NETWORK_PACKETS_IN_PER_SECOND"),
    Schema_Literal("NETWORK_PACKETS_OUT_PER_SECOND"),
    Schema_Literal("GPU_PERCENTAGE"),
    Schema_Literal("GPU_MEMORY_PERCENTAGE"),
  ]).annotate({ identifier: "MetricName" }),
);

export type MetricName = typeof MetricName.Type;

export const AllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Prioritized"),
    Schema_Literal("LowestPrice"),
  ]).annotate({ identifier: "AllocationStrategy" }),
);

export type AllocationStrategy = typeof AllocationStrategy.Type;

export const AsgType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SingleInstanceType"),
    Schema_Literal("MixedInstanceTypes"),
  ]).annotate({ identifier: "AsgType" }),
);

export type AsgType = typeof AsgType.Type;

export const Gpu = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    gpuMemorySizeInMiB: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "Gpu" }),
);

export type Gpu = typeof Gpu.Type;

export const MigrationEffort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VeryLow"),
    Schema_Literal("Low"),
    Schema_Literal("Medium"),
    Schema_Literal("High"),
  ]).annotate({ identifier: "MigrationEffort" }),
);

export type MigrationEffort = typeof MigrationEffort.Type;

export const EBSMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VolumeReadOpsPerSecond"),
    Schema_Literal("VolumeWriteOpsPerSecond"),
    Schema_Literal("VolumeReadBytesPerSecond"),
    Schema_Literal("VolumeWriteBytesPerSecond"),
    Schema_Literal("VolumeIOPSExceeded"),
    Schema_Literal("VolumeThroughputExceeded"),
  ]).annotate({ identifier: "EBSMetricName" }),
);

export type EBSMetricName = typeof EBSMetricName.Type;

export const PlatformDifference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Hypervisor"),
    Schema_Literal("NetworkInterface"),
    Schema_Literal("StorageInterface"),
    Schema_Literal("InstanceStoreAvailability"),
    Schema_Literal("VirtualizationType"),
    Schema_Literal("Architecture"),
  ]).annotate({ identifier: "PlatformDifference" }),
);

export type PlatformDifference = typeof PlatformDifference.Type;

export const ExternalMetricStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NO_EXTERNAL_METRIC_SET"),
    Schema_Literal("INTEGRATION_SUCCESS"),
    Schema_Literal("DATADOG_INTEGRATION_ERROR"),
    Schema_Literal("DYNATRACE_INTEGRATION_ERROR"),
    Schema_Literal("NEWRELIC_INTEGRATION_ERROR"),
    Schema_Literal("INSTANA_INTEGRATION_ERROR"),
    Schema_Literal("INSUFFICIENT_DATADOG_METRICS"),
    Schema_Literal("INSUFFICIENT_DYNATRACE_METRICS"),
    Schema_Literal("INSUFFICIENT_NEWRELIC_METRICS"),
    Schema_Literal("INSUFFICIENT_INSTANA_METRICS"),
  ]).annotate({ identifier: "ExternalMetricStatusCode" }),
);

export type ExternalMetricStatusCode = typeof ExternalMetricStatusCode.Type;

export const ECSServiceMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Cpu"), Schema_Literal("Memory")]).annotate({
    identifier: "ECSServiceMetricName",
  }),
);

export type ECSServiceMetricName = typeof ECSServiceMetricName.Type;

export const AutoScalingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TargetTrackingScalingCpu"),
    Schema_Literal("TargetTrackingScalingMemory"),
  ]).annotate({ identifier: "AutoScalingConfiguration" }),
);

export type AutoScalingConfiguration = typeof AutoScalingConfiguration.Type;

export const ECSServiceMetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Maximum"), Schema_Literal("Average")]).annotate(
    { identifier: "ECSServiceMetricStatistic" },
  ),
);

export type ECSServiceMetricStatistic = typeof ECSServiceMetricStatistic.Type;

export const CustomizableMetricThreshold = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("P90"),
      Schema_Literal("P95"),
      Schema_Literal("P99_5"),
    ]).annotate({ identifier: "CustomizableMetricThreshold" }),
);

export type CustomizableMetricThreshold =
  typeof CustomizableMetricThreshold.Type;

export const CustomizableMetricHeadroom = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PERCENT_30"),
    Schema_Literal("PERCENT_20"),
    Schema_Literal("PERCENT_10"),
    Schema_Literal("PERCENT_0"),
  ]).annotate({ identifier: "CustomizableMetricHeadroom" }),
);

export type CustomizableMetricHeadroom = typeof CustomizableMetricHeadroom.Type;

export const IdleMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CPU"),
    Schema_Literal("Memory"),
    Schema_Literal("NetworkOutBytesPerSecond"),
    Schema_Literal("NetworkInBytesPerSecond"),
    Schema_Literal("DatabaseConnections"),
    Schema_Literal("EBSVolumeReadIOPS"),
    Schema_Literal("EBSVolumeWriteIOPS"),
    Schema_Literal("VolumeReadOpsPerSecond"),
    Schema_Literal("VolumeWriteOpsPerSecond"),
    Schema_Literal("ActiveConnectionCount"),
    Schema_Literal("PacketsInFromSource"),
    Schema_Literal("PacketsInFromDestination"),
    Schema_Literal("ConsumedReadCapacityUnits"),
    Schema_Literal("ConsumedWriteCapacityUnits"),
    Schema_Literal("ConsumedChangeDataCaptureUnits"),
    Schema_Literal("NewConnections"),
    Schema_Literal("EngineCPUUtilization"),
    Schema_Literal("CacheHits"),
    Schema_Literal("CacheMisses"),
    Schema_Literal("KeyspaceHits"),
    Schema_Literal("KeyspaceMisses"),
    Schema_Literal("IsIdle"),
    Schema_Literal("UserConnected"),
    Schema_Literal("Invocations"),
    Schema_Literal("GetTypeCmds"),
    Schema_Literal("SetTypeCmds"),
    Schema_Literal("ElastiCacheProcessingUnits"),
    Schema_Literal("CurrConnections"),
  ]).annotate({ identifier: "IdleMetricName" }),
);

export type IdleMetricName = typeof IdleMetricName.Type;

export const IdleDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(Schema_String),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "IdleDimension" }),
);

export type IdleDimension = typeof IdleDimension.Type;

export const LambdaFunctionMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Duration"), Schema_Literal("Memory")]).annotate(
    { identifier: "LambdaFunctionMetricName" },
  ),
);

export type LambdaFunctionMetricName = typeof LambdaFunctionMetricName.Type;

export const LambdaFunctionMetricStatistic = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Maximum"),
      Schema_Literal("Average"),
    ]).annotate({ identifier: "LambdaFunctionMetricStatistic" }),
);

export type LambdaFunctionMetricStatistic =
  typeof LambdaFunctionMetricStatistic.Type;

export const LicenseEdition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Enterprise"),
    Schema_Literal("Standard"),
    Schema_Literal("Free"),
    Schema_Literal("NoLicenseEditionFound"),
  ]).annotate({ identifier: "LicenseEdition" }),
);

export type LicenseEdition = typeof LicenseEdition.Type;

export const LicenseName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SQLServer").annotate({ identifier: "LicenseName" }),
);

export type LicenseName = typeof LicenseName.Type;

export const LicenseModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LicenseIncluded"),
    Schema_Literal("BringYourOwnLicense"),
  ]).annotate({ identifier: "LicenseModel" }),
);

export type LicenseModel = typeof LicenseModel.Type;

export const RDSDBMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CPU"),
    Schema_Literal("Memory"),
    Schema_Literal("EBSVolumeStorageSpaceUtilization"),
    Schema_Literal("NetworkReceiveThroughput"),
    Schema_Literal("NetworkTransmitThroughput"),
    Schema_Literal("EBSVolumeReadIOPS"),
    Schema_Literal("EBSVolumeWriteIOPS"),
    Schema_Literal("EBSVolumeReadThroughput"),
    Schema_Literal("EBSVolumeWriteThroughput"),
    Schema_Literal("DatabaseConnections"),
    Schema_Literal("StorageNetworkReceiveThroughput"),
    Schema_Literal("StorageNetworkTransmitThroughput"),
    Schema_Literal("AuroraMemoryHealthState"),
    Schema_Literal("AuroraMemoryNumDeclinedSql"),
    Schema_Literal("AuroraMemoryNumKillConnTotal"),
    Schema_Literal("AuroraMemoryNumKillQueryTotal"),
    Schema_Literal("ReadIOPSEphemeralStorage"),
    Schema_Literal("WriteIOPSEphemeralStorage"),
    Schema_Literal("VolumeReadIOPs"),
    Schema_Literal("VolumeBytesUsed"),
    Schema_Literal("VolumeWriteIOPs"),
  ]).annotate({ identifier: "RDSDBMetricName" }),
);

export type RDSDBMetricName = typeof RDSDBMetricName.Type;

export const RDSDBMetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Maximum"),
    Schema_Literal("Minimum"),
    Schema_Literal("Average"),
  ]).annotate({ identifier: "RDSDBMetricStatistic" }),
);

export type RDSDBMetricStatistic = typeof RDSDBMetricStatistic.Type;

export const InstanceSavingsEstimationModeSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PublicPricing"),
      Schema_Literal("CostExplorerRightsizing"),
      Schema_Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "InstanceSavingsEstimationModeSource" }),
  );

export type InstanceSavingsEstimationModeSource =
  typeof InstanceSavingsEstimationModeSource.Type;

export const EBSSavingsEstimationModeSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PublicPricing"),
      Schema_Literal("CostExplorerRightsizing"),
      Schema_Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "EBSSavingsEstimationModeSource" }),
);

export type EBSSavingsEstimationModeSource =
  typeof EBSSavingsEstimationModeSource.Type;

export const MemorySizeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memory: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    memoryReservation: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "MemorySizeConfiguration" }),
);

export type MemorySizeConfiguration = typeof MemorySizeConfiguration.Type;

export const ECSSavingsEstimationModeSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PublicPricing"),
      Schema_Literal("CostExplorerRightsizing"),
      Schema_Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "ECSSavingsEstimationModeSource" }),
);

export type ECSSavingsEstimationModeSource =
  typeof ECSSavingsEstimationModeSource.Type;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("USD"), Schema_Literal("CNY")]).annotate({
    identifier: "Currency",
  }),
);

export type Currency = typeof Currency.Type;

export const LambdaFunctionMemoryMetricName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("Duration").annotate({
      identifier: "LambdaFunctionMemoryMetricName",
    }),
);

export type LambdaFunctionMemoryMetricName =
  typeof LambdaFunctionMemoryMetricName.Type;

export const LambdaFunctionMemoryMetricStatistic =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("LowerBound"),
      Schema_Literal("UpperBound"),
      Schema_Literal("Expected"),
    ]).annotate({ identifier: "LambdaFunctionMemoryMetricStatistic" }),
  );

export type LambdaFunctionMemoryMetricStatistic =
  typeof LambdaFunctionMemoryMetricStatistic.Type;

export const LambdaSavingsEstimationModeSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PublicPricing"),
      Schema_Literal("CostExplorerRightsizing"),
      Schema_Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "LambdaSavingsEstimationModeSource" }),
  );

export type LambdaSavingsEstimationModeSource =
  typeof LambdaSavingsEstimationModeSource.Type;

export const MetricSourceProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CloudWatchApplicationInsights").annotate({
    identifier: "MetricSourceProvider",
  }),
);

export type MetricSourceProvider = typeof MetricSourceProvider.Type;

export const RDSSavingsEstimationModeSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PublicPricing"),
      Schema_Literal("CostExplorerRightsizing"),
      Schema_Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "RDSSavingsEstimationModeSource" }),
);

export type RDSSavingsEstimationModeSource =
  typeof RDSSavingsEstimationModeSource.Type;

export const FindingReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MemoryOverprovisioned"),
    Schema_Literal("MemoryUnderprovisioned"),
  ]).annotate({ identifier: "FindingReasonCode" }),
);

export type FindingReasonCode = typeof FindingReasonCode.Type;

export const ExportAutoScalingGroupRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_optionalKey(Schema_String),
      s3Destination: Schema_optionalKey(S3Destination),
    }),
  );

export type ExportAutoScalingGroupRecommendationsResponse =
  typeof ExportAutoScalingGroupRecommendationsResponse.Type;

export const ExportEBSVolumeRecommendationsResponse =
  ExportAutoScalingGroupRecommendationsResponse;

export type ExportEBSVolumeRecommendationsResponse =
  typeof ExportEBSVolumeRecommendationsResponse.Type;

export const ExportEC2InstanceRecommendationsResponse =
  ExportAutoScalingGroupRecommendationsResponse;

export type ExportEC2InstanceRecommendationsResponse =
  typeof ExportEC2InstanceRecommendationsResponse.Type;

export const ExportECSServiceRecommendationsResponse =
  ExportAutoScalingGroupRecommendationsResponse;

export type ExportECSServiceRecommendationsResponse =
  typeof ExportECSServiceRecommendationsResponse.Type;

export const ExportIdleRecommendationsResponse =
  ExportAutoScalingGroupRecommendationsResponse;

export type ExportIdleRecommendationsResponse =
  typeof ExportIdleRecommendationsResponse.Type;

export const ExportLambdaFunctionRecommendationsResponse =
  ExportAutoScalingGroupRecommendationsResponse;

export type ExportLambdaFunctionRecommendationsResponse =
  typeof ExportLambdaFunctionRecommendationsResponse.Type;

export const ExportLicenseRecommendationsResponse =
  ExportAutoScalingGroupRecommendationsResponse;

export type ExportLicenseRecommendationsResponse =
  typeof ExportLicenseRecommendationsResponse.Type;

export const ExportRDSDatabaseRecommendationsResponse =
  ExportAutoScalingGroupRecommendationsResponse;

export type ExportRDSDatabaseRecommendationsResponse =
  typeof ExportRDSDatabaseRecommendationsResponse.Type;

export const ExportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: Schema_optionalKey(S3Destination),
  }).annotate({ identifier: "ExportDestination" }),
);

export type ExportDestination = typeof ExportDestination.Type;

export const GetECSServiceRecommendationProjectedMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceArn: Schema_String,
      stat: MetricStatistic,
      period: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetECSServiceRecommendationProjectedMetricsRequest =
  typeof GetECSServiceRecommendationProjectedMetricsRequest.Type;

export const GetEnrollmentStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(Status),
      statusReason: Schema_optionalKey(Schema_String),
      memberAccountsEnrolled: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      lastUpdatedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      numberOfMemberAccountsOptedIn: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type GetEnrollmentStatusResponse =
  typeof GetEnrollmentStatusResponse.Type;

export const UpdateEnrollmentStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Status,
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type UpdateEnrollmentStatusRequest =
  typeof UpdateEnrollmentStatusRequest.Type;

export const UpdateEnrollmentStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(Status),
      statusReason: Schema_optionalKey(Schema_String),
    }),
);

export type UpdateEnrollmentStatusResponse =
  typeof UpdateEnrollmentStatusResponse.Type;

export const AccountEnrollmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(Status),
    statusReason: Schema_optionalKey(Schema_String),
    lastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AccountEnrollmentStatus" }),
);

export type AccountEnrollmentStatus = typeof AccountEnrollmentStatus.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ScopeName),
    value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Scope" }),
);

export type Scope = typeof Scope.Type;

export const JobFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(JobFilterName),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "JobFilter" }),
);

export type JobFilter = typeof JobFilter.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(FilterName),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const RecommendationPreferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuVendorArchitectures: Schema_optionalKey(
      Schema_Array(CpuVendorArchitecture),
    ),
  }).annotate({ identifier: "RecommendationPreferences" }),
);

export type RecommendationPreferences = typeof RecommendationPreferences.Type;

export const EBSFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(EBSFilterName),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EBSFilter" }),
);

export type EBSFilter = typeof EBSFilter.Type;

export const ECSServiceRecommendationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(ECSServiceRecommendationFilterName),
      values: Schema_optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "ECSServiceRecommendationFilter" }),
);

export type ECSServiceRecommendationFilter =
  typeof ECSServiceRecommendationFilter.Type;

export const IdleRecommendationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(IdleRecommendationFilterName),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "IdleRecommendationFilter" }),
);

export type IdleRecommendationFilter = typeof IdleRecommendationFilter.Type;

export const LambdaFunctionRecommendationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(LambdaFunctionRecommendationFilterName),
      values: Schema_optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "LambdaFunctionRecommendationFilter" }),
  );

export type LambdaFunctionRecommendationFilter =
  typeof LambdaFunctionRecommendationFilter.Type;

export const LicenseRecommendationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(LicenseRecommendationFilterName),
      values: Schema_optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "LicenseRecommendationFilter" }),
);

export type LicenseRecommendationFilter =
  typeof LicenseRecommendationFilter.Type;

export const RDSDBRecommendationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(RDSDBRecommendationFilterName),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "RDSDBRecommendationFilter" }),
);

export type RDSDBRecommendationFilter = typeof RDSDBRecommendationFilter.Type;

export const ExternalMetricsPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(ExternalMetricsSource),
  }).annotate({ identifier: "ExternalMetricsPreference" }),
);

export type ExternalMetricsPreference = typeof ExternalMetricsPreference.Type;

export const EffectivePreferredResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(PreferredResourceName),
    includeList: Schema_optionalKey(Schema_Array(Schema_String)),
    effectiveIncludeList: Schema_optionalKey(Schema_Array(Schema_String)),
    excludeList: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EffectivePreferredResource" }),
);

export type EffectivePreferredResource = typeof EffectivePreferredResource.Type;

export const PreferredResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(PreferredResourceName),
    includeList: Schema_optionalKey(Schema_Array(Schema_String)),
    excludeList: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "PreferredResource" }),
);

export type PreferredResource = typeof PreferredResource.Type;

export const EnrollmentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(EnrollmentFilterName),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EnrollmentFilter" }),
);

export type EnrollmentFilter = typeof EnrollmentFilter.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimension: Schema_optionalKey(Dimension),
    order: Schema_optionalKey(Order),
  }).annotate({ identifier: "OrderBy" }),
);

export type OrderBy = typeof OrderBy.Type;

export const IdleRecommendationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_optionalKey(Schema_String),
    code: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
    resourceType: Schema_optionalKey(IdleRecommendationResourceType),
  }).annotate({ identifier: "IdleRecommendationError" }),
);

export type IdleRecommendationError = typeof IdleRecommendationError.Type;

export const IdleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(IdleFinding),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "IdleSummary" }),
);

export type IdleSummary = typeof IdleSummary.Type;

export const RecommendationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationSourceArn: Schema_optionalKey(Schema_String),
    recommendationSourceType: Schema_optionalKey(RecommendationSourceType),
  }).annotate({ identifier: "RecommendationSource" }),
);

export type RecommendationSource = typeof RecommendationSource.Type;

export const UtilizationMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(MetricName),
    statistic: Schema_optionalKey(MetricStatistic),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "UtilizationMetric" }),
);

export type UtilizationMetric = typeof UtilizationMetric.Type;

export const ProjectedMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(MetricName),
    timestamps: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    values: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "ProjectedMetric" }),
);

export type ProjectedMetric = typeof ProjectedMetric.Type;

export const AutoScalingGroupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      desiredCapacity: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      minSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      maxSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      instanceType: Schema_optionalKey(Schema_String),
      allocationStrategy: Schema_optionalKey(AllocationStrategy),
      estimatedInstanceHourReductionPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      type: Schema_optionalKey(AsgType),
      mixedInstanceTypes: Schema_optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "AutoScalingGroupConfiguration" }),
);

export type AutoScalingGroupConfiguration =
  typeof AutoScalingGroupConfiguration.Type;

export const GpuInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gpus: Schema_optionalKey(Schema_Array(Gpu)),
  }).annotate({ identifier: "GpuInfo" }),
);

export type GpuInfo = typeof GpuInfo.Type;

export const EBSUtilizationMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(EBSMetricName),
    statistic: Schema_optionalKey(MetricStatistic),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "EBSUtilizationMetric" }),
);

export type EBSUtilizationMetric = typeof EBSUtilizationMetric.Type;

export const ExternalMetricStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: Schema_optionalKey(ExternalMetricStatusCode),
    statusReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ExternalMetricStatus" }),
);

export type ExternalMetricStatus = typeof ExternalMetricStatus.Type;

export const ECSServiceProjectedMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ECSServiceMetricName),
    timestamps: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    upperBoundValues: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    lowerBoundValues: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "ECSServiceProjectedMetric" }),
);

export type ECSServiceProjectedMetric = typeof ECSServiceProjectedMetric.Type;

export const ECSServiceUtilizationMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(ECSServiceMetricName),
      statistic: Schema_optionalKey(ECSServiceMetricStatistic),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "ECSServiceUtilizationMetric" }),
);

export type ECSServiceUtilizationMetric =
  typeof ECSServiceUtilizationMetric.Type;

export const ECSServiceProjectedUtilizationMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(ECSServiceMetricName),
      statistic: Schema_optionalKey(ECSServiceMetricStatistic),
      lowerBoundValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      upperBoundValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "ECSServiceProjectedUtilizationMetric" }),
  );

export type ECSServiceProjectedUtilizationMetric =
  typeof ECSServiceProjectedUtilizationMetric.Type;

export const CustomizableMetricParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      threshold: Schema_optionalKey(CustomizableMetricThreshold),
      headroom: Schema_optionalKey(CustomizableMetricHeadroom),
    }).annotate({ identifier: "CustomizableMetricParameters" }),
);

export type CustomizableMetricParameters =
  typeof CustomizableMetricParameters.Type;

export const IdleUtilizationMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(IdleMetricName),
    statistic: Schema_optionalKey(MetricStatistic),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    dimensions: Schema_optionalKey(Schema_Array(IdleDimension)),
  }).annotate({ identifier: "IdleUtilizationMetric" }),
);

export type IdleUtilizationMetric = typeof IdleUtilizationMetric.Type;

export const LambdaFunctionUtilizationMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(LambdaFunctionMetricName),
      statistic: Schema_optionalKey(LambdaFunctionMetricStatistic),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "LambdaFunctionUtilizationMetric" }),
);

export type LambdaFunctionUtilizationMetric =
  typeof LambdaFunctionUtilizationMetric.Type;

export const RDSDatabaseProjectedMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(RDSDBMetricName),
    timestamps: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    values: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "RDSDatabaseProjectedMetric" }),
);

export type RDSDatabaseProjectedMetric = typeof RDSDatabaseProjectedMetric.Type;

export const RDSDBUtilizationMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(RDSDBMetricName),
    statistic: Schema_optionalKey(RDSDBMetricStatistic),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "RDSDBUtilizationMetric" }),
);

export type RDSDBUtilizationMetric = typeof RDSDBUtilizationMetric.Type;

export const InstanceSavingsEstimationMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      source: Schema_optionalKey(InstanceSavingsEstimationModeSource),
    }).annotate({ identifier: "InstanceSavingsEstimationMode" }),
);

export type InstanceSavingsEstimationMode =
  typeof InstanceSavingsEstimationMode.Type;

export const EBSSavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(EBSSavingsEstimationModeSource),
  }).annotate({ identifier: "EBSSavingsEstimationMode" }),
);

export type EBSSavingsEstimationMode = typeof EBSSavingsEstimationMode.Type;

export const ContainerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerName: Schema_optionalKey(Schema_String),
    memorySizeConfiguration: Schema_optionalKey(MemorySizeConfiguration),
    cpu: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ContainerConfiguration" }),
);

export type ContainerConfiguration = typeof ContainerConfiguration.Type;

export const ContainerRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerName: Schema_optionalKey(Schema_String),
    memorySizeConfiguration: Schema_optionalKey(MemorySizeConfiguration),
    cpu: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ContainerRecommendation" }),
);

export type ContainerRecommendation = typeof ContainerRecommendation.Type;

export const ECSSavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(ECSSavingsEstimationModeSource),
  }).annotate({ identifier: "ECSSavingsEstimationMode" }),
);

export type ECSSavingsEstimationMode = typeof ECSSavingsEstimationMode.Type;

export const IdleEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      currency: Schema_optionalKey(Currency),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "IdleEstimatedMonthlySavings" }),
);

export type IdleEstimatedMonthlySavings =
  typeof IdleEstimatedMonthlySavings.Type;

export const EstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currency: Schema_optionalKey(Currency),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "EstimatedMonthlySavings" }),
);

export type EstimatedMonthlySavings = typeof EstimatedMonthlySavings.Type;

export const AutoScalingGroupEstimatedMonthlySavings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      currency: Schema_optionalKey(Currency),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "AutoScalingGroupEstimatedMonthlySavings" }),
  );

export type AutoScalingGroupEstimatedMonthlySavings =
  typeof AutoScalingGroupEstimatedMonthlySavings.Type;

export const EBSEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currency: Schema_optionalKey(Currency),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "EBSEstimatedMonthlySavings" }),
);

export type EBSEstimatedMonthlySavings = typeof EBSEstimatedMonthlySavings.Type;

export const InstanceEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      currency: Schema_optionalKey(Currency),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "InstanceEstimatedMonthlySavings" }),
);

export type InstanceEstimatedMonthlySavings =
  typeof InstanceEstimatedMonthlySavings.Type;

export const ECSEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currency: Schema_optionalKey(Currency),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "ECSEstimatedMonthlySavings" }),
);

export type ECSEstimatedMonthlySavings = typeof ECSEstimatedMonthlySavings.Type;

export const LambdaEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      currency: Schema_optionalKey(Currency),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "LambdaEstimatedMonthlySavings" }),
);

export type LambdaEstimatedMonthlySavings =
  typeof LambdaEstimatedMonthlySavings.Type;

export const RDSInstanceEstimatedMonthlySavings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      currency: Schema_optionalKey(Currency),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "RDSInstanceEstimatedMonthlySavings" }),
  );

export type RDSInstanceEstimatedMonthlySavings =
  typeof RDSInstanceEstimatedMonthlySavings.Type;

export const RDSStorageEstimatedMonthlySavings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      currency: Schema_optionalKey(Currency),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "RDSStorageEstimatedMonthlySavings" }),
  );

export type RDSStorageEstimatedMonthlySavings =
  typeof RDSStorageEstimatedMonthlySavings.Type;

export const LambdaFunctionMemoryProjectedMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(LambdaFunctionMemoryMetricName),
      statistic: Schema_optionalKey(LambdaFunctionMemoryMetricStatistic),
      value: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "LambdaFunctionMemoryProjectedMetric" }),
  );

export type LambdaFunctionMemoryProjectedMetric =
  typeof LambdaFunctionMemoryProjectedMetric.Type;

export const LambdaSavingsEstimationMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      source: Schema_optionalKey(LambdaSavingsEstimationModeSource),
    }).annotate({ identifier: "LambdaSavingsEstimationMode" }),
);

export type LambdaSavingsEstimationMode =
  typeof LambdaSavingsEstimationMode.Type;

export const MetricSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: Schema_optionalKey(MetricSourceProvider),
    providerArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MetricSource" }),
);

export type MetricSource = typeof MetricSource.Type;

export const RDSSavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(RDSSavingsEstimationModeSource),
  }).annotate({ identifier: "RDSSavingsEstimationMode" }),
);

export type RDSSavingsEstimationMode = typeof RDSSavingsEstimationMode.Type;

export const ReasonCodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(FindingReasonCode),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "ReasonCodeSummary" }),
);

export type ReasonCodeSummary = typeof ReasonCodeSummary.Type;

export const RecommendationExportJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(Schema_String),
    destination: Schema_optionalKey(ExportDestination),
    resourceType: Schema_optionalKey(ResourceType),
    status: Schema_optionalKey(JobStatus),
    creationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RecommendationExportJob" }),
);

export type RecommendationExportJob = typeof RecommendationExportJob.Type;

export const GetEnrollmentStatusesForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountEnrollmentStatuses: Schema_optionalKey(
        Schema_Array(AccountEnrollmentStatus),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetEnrollmentStatusesForOrganizationResponse =
  typeof GetEnrollmentStatusesForOrganizationResponse.Type;

export const DeleteRecommendationPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceType: ResourceType,
      scope: Schema_optionalKey(Scope),
      recommendationPreferenceNames: Schema_Array(RecommendationPreferenceName),
    }),
  );

export type DeleteRecommendationPreferencesRequest =
  typeof DeleteRecommendationPreferencesRequest.Type;

export const GetRecommendationPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceType: ResourceType,
      scope: Schema_optionalKey(Scope),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type GetRecommendationPreferencesRequest =
  typeof GetRecommendationPreferencesRequest.Type;

export const DescribeRecommendationExportJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(Schema_Array(JobFilter)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type DescribeRecommendationExportJobsRequest =
  typeof DescribeRecommendationExportJobsRequest.Type;

export const ExportAutoScalingGroupRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(Schema_Array(Filter)),
      fieldsToExport: Schema_optionalKey(
        Schema_Array(ExportableAutoScalingGroupField),
      ),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: Schema_optionalKey(FileFormat),
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      recommendationPreferences: Schema_optionalKey(RecommendationPreferences),
    }),
  );

export type ExportAutoScalingGroupRecommendationsRequest =
  typeof ExportAutoScalingGroupRecommendationsRequest.Type;

export const ExportEC2InstanceRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(Schema_Array(Filter)),
      fieldsToExport: Schema_optionalKey(Schema_Array(ExportableInstanceField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: Schema_optionalKey(FileFormat),
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      recommendationPreferences: Schema_optionalKey(RecommendationPreferences),
    }),
  );

export type ExportEC2InstanceRecommendationsRequest =
  typeof ExportEC2InstanceRecommendationsRequest.Type;

export const GetAutoScalingGroupRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      autoScalingGroupArns: Schema_optionalKey(Schema_Array(Schema_String)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: Schema_optionalKey(Schema_Array(Filter)),
      recommendationPreferences: Schema_optionalKey(RecommendationPreferences),
    }),
  );

export type GetAutoScalingGroupRecommendationsRequest =
  typeof GetAutoScalingGroupRecommendationsRequest.Type;

export const GetEC2InstanceRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceArns: Schema_optionalKey(Schema_Array(Schema_String)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: Schema_optionalKey(Schema_Array(Filter)),
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      recommendationPreferences: Schema_optionalKey(RecommendationPreferences),
    }),
  );

export type GetEC2InstanceRecommendationsRequest =
  typeof GetEC2InstanceRecommendationsRequest.Type;

export const GetEC2RecommendationProjectedMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceArn: Schema_String,
      stat: MetricStatistic,
      period: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      recommendationPreferences: Schema_optionalKey(RecommendationPreferences),
    }),
  );

export type GetEC2RecommendationProjectedMetricsRequest =
  typeof GetEC2RecommendationProjectedMetricsRequest.Type;

export const GetRDSDatabaseRecommendationProjectedMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_String,
      stat: MetricStatistic,
      period: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      recommendationPreferences: Schema_optionalKey(RecommendationPreferences),
    }),
  );

export type GetRDSDatabaseRecommendationProjectedMetricsRequest =
  typeof GetRDSDatabaseRecommendationProjectedMetricsRequest.Type;

export const ExportEBSVolumeRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(Schema_Array(EBSFilter)),
      fieldsToExport: Schema_optionalKey(Schema_Array(ExportableVolumeField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: Schema_optionalKey(FileFormat),
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportEBSVolumeRecommendationsRequest =
  typeof ExportEBSVolumeRecommendationsRequest.Type;

export const GetEBSVolumeRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      volumeArns: Schema_optionalKey(Schema_Array(Schema_String)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: Schema_optionalKey(Schema_Array(EBSFilter)),
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type GetEBSVolumeRecommendationsRequest =
  typeof GetEBSVolumeRecommendationsRequest.Type;

export const ExportECSServiceRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(Schema_Array(ECSServiceRecommendationFilter)),
      fieldsToExport: Schema_optionalKey(
        Schema_Array(ExportableECSServiceField),
      ),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: Schema_optionalKey(FileFormat),
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportECSServiceRecommendationsRequest =
  typeof ExportECSServiceRecommendationsRequest.Type;

export const GetECSServiceRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceArns: Schema_optionalKey(Schema_Array(Schema_String)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: Schema_optionalKey(Schema_Array(ECSServiceRecommendationFilter)),
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type GetECSServiceRecommendationsRequest =
  typeof GetECSServiceRecommendationsRequest.Type;

export const ExportIdleRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(Schema_Array(IdleRecommendationFilter)),
      fieldsToExport: Schema_optionalKey(Schema_Array(ExportableIdleField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: Schema_optionalKey(FileFormat),
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportIdleRecommendationsRequest =
  typeof ExportIdleRecommendationsRequest.Type;

export const ExportLambdaFunctionRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(
        Schema_Array(LambdaFunctionRecommendationFilter),
      ),
      fieldsToExport: Schema_optionalKey(
        Schema_Array(ExportableLambdaFunctionField),
      ),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: Schema_optionalKey(FileFormat),
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportLambdaFunctionRecommendationsRequest =
  typeof ExportLambdaFunctionRecommendationsRequest.Type;

export const GetLambdaFunctionRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionArns: Schema_optionalKey(Schema_Array(Schema_String)),
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(
        Schema_Array(LambdaFunctionRecommendationFilter),
      ),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type GetLambdaFunctionRecommendationsRequest =
  typeof GetLambdaFunctionRecommendationsRequest.Type;

export const ExportLicenseRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(Schema_Array(LicenseRecommendationFilter)),
      fieldsToExport: Schema_optionalKey(Schema_Array(ExportableLicenseField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: Schema_optionalKey(FileFormat),
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportLicenseRecommendationsRequest =
  typeof ExportLicenseRecommendationsRequest.Type;

export const GetLicenseRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArns: Schema_optionalKey(Schema_Array(Schema_String)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: Schema_optionalKey(Schema_Array(LicenseRecommendationFilter)),
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type GetLicenseRecommendationsRequest =
  typeof GetLicenseRecommendationsRequest.Type;

export const ExportRDSDatabaseRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      filters: Schema_optionalKey(Schema_Array(RDSDBRecommendationFilter)),
      fieldsToExport: Schema_optionalKey(Schema_Array(ExportableRDSDBField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: Schema_optionalKey(FileFormat),
      includeMemberAccounts: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      recommendationPreferences: Schema_optionalKey(RecommendationPreferences),
    }),
  );

export type ExportRDSDatabaseRecommendationsRequest =
  typeof ExportRDSDatabaseRecommendationsRequest.Type;

export const GetRDSDatabaseRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArns: Schema_optionalKey(Schema_Array(Schema_String)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: Schema_optionalKey(Schema_Array(RDSDBRecommendationFilter)),
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      recommendationPreferences: Schema_optionalKey(RecommendationPreferences),
    }),
  );

export type GetRDSDatabaseRecommendationsRequest =
  typeof GetRDSDatabaseRecommendationsRequest.Type;

export const GetEnrollmentStatusesForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(Schema_Array(EnrollmentFilter)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type GetEnrollmentStatusesForOrganizationRequest =
  typeof GetEnrollmentStatusesForOrganizationRequest.Type;

export const GetIdleRecommendationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArns: Schema_optionalKey(Schema_Array(Schema_String)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      filters: Schema_optionalKey(Schema_Array(IdleRecommendationFilter)),
      accountIds: Schema_optionalKey(Schema_Array(Schema_String)),
      orderBy: Schema_optionalKey(OrderBy),
    }),
);

export type GetIdleRecommendationsRequest =
  typeof GetIdleRecommendationsRequest.Type;

export const RecommendedOptionProjectedMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedInstanceType: Schema_optionalKey(Schema_String),
      rank: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      projectedMetrics: Schema_optionalKey(Schema_Array(ProjectedMetric)),
    }).annotate({ identifier: "RecommendedOptionProjectedMetric" }),
  );

export type RecommendedOptionProjectedMetric =
  typeof RecommendedOptionProjectedMetric.Type;

export const ECSServiceRecommendedOptionProjectedMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedCpuUnits: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      recommendedMemorySize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      projectedMetrics: Schema_optionalKey(
        Schema_Array(ECSServiceProjectedMetric),
      ),
    }).annotate({ identifier: "ECSServiceRecommendedOptionProjectedMetric" }),
  );

export type ECSServiceRecommendedOptionProjectedMetric =
  typeof ECSServiceRecommendedOptionProjectedMetric.Type;

export const UtilizationPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_optionalKey(CustomizableMetricName),
    metricParameters: Schema_optionalKey(CustomizableMetricParameters),
  }).annotate({ identifier: "UtilizationPreference" }),
);

export type UtilizationPreference = typeof UtilizationPreference.Type;

export const RDSDatabaseRecommendedOptionProjectedMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedDBInstanceClass: Schema_optionalKey(Schema_String),
      rank: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      projectedMetrics: Schema_optionalKey(
        Schema_Array(RDSDatabaseProjectedMetric),
      ),
    }).annotate({ identifier: "RDSDatabaseRecommendedOptionProjectedMetric" }),
  );

export type RDSDatabaseRecommendedOptionProjectedMetric =
  typeof RDSDatabaseRecommendedOptionProjectedMetric.Type;

export const EBSEffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsEstimationMode: Schema_optionalKey(EBSSavingsEstimationMode),
      lookBackPeriod: Schema_optionalKey(LookBackPeriodPreference),
    }).annotate({ identifier: "EBSEffectiveRecommendationPreferences" }),
  );

export type EBSEffectiveRecommendationPreferences =
  typeof EBSEffectiveRecommendationPreferences.Type;

export const ServiceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memory: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    cpu: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    containerConfigurations: Schema_optionalKey(
      Schema_Array(ContainerConfiguration),
    ),
    autoScalingConfiguration: Schema_optionalKey(AutoScalingConfiguration),
    taskDefinitionArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceConfiguration" }),
);

export type ServiceConfiguration = typeof ServiceConfiguration.Type;

export const ECSEffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsEstimationMode: Schema_optionalKey(ECSSavingsEstimationMode),
      lookBackPeriod: Schema_optionalKey(LookBackPeriodPreference),
    }).annotate({ identifier: "ECSEffectiveRecommendationPreferences" }),
  );

export type ECSEffectiveRecommendationPreferences =
  typeof ECSEffectiveRecommendationPreferences.Type;

export const IdleSavingsOpportunity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsOpportunityPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    estimatedMonthlySavings: Schema_optionalKey(IdleEstimatedMonthlySavings),
  }).annotate({ identifier: "IdleSavingsOpportunity" }),
);

export type IdleSavingsOpportunity = typeof IdleSavingsOpportunity.Type;

export const IdleSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsOpportunityPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: Schema_optionalKey(IdleEstimatedMonthlySavings),
    }).annotate({ identifier: "IdleSavingsOpportunityAfterDiscounts" }),
  );

export type IdleSavingsOpportunityAfterDiscounts =
  typeof IdleSavingsOpportunityAfterDiscounts.Type;

export const SavingsOpportunity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsOpportunityPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    estimatedMonthlySavings: Schema_optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "SavingsOpportunity" }),
);

export type SavingsOpportunity = typeof SavingsOpportunity.Type;

export const InferredWorkloadSaving = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inferredWorkloadTypes: Schema_optionalKey(
      Schema_Array(InferredWorkloadType),
    ),
    estimatedMonthlySavings: Schema_optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "InferredWorkloadSaving" }),
);

export type InferredWorkloadSaving = typeof InferredWorkloadSaving.Type;

export const AutoScalingGroupSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsOpportunityPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: Schema_optionalKey(
        AutoScalingGroupEstimatedMonthlySavings,
      ),
    }).annotate({
      identifier: "AutoScalingGroupSavingsOpportunityAfterDiscounts",
    }),
  );

export type AutoScalingGroupSavingsOpportunityAfterDiscounts =
  typeof AutoScalingGroupSavingsOpportunityAfterDiscounts.Type;

export const EBSSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsOpportunityPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: Schema_optionalKey(EBSEstimatedMonthlySavings),
    }).annotate({ identifier: "EBSSavingsOpportunityAfterDiscounts" }),
  );

export type EBSSavingsOpportunityAfterDiscounts =
  typeof EBSSavingsOpportunityAfterDiscounts.Type;

export const InstanceSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsOpportunityPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: Schema_optionalKey(
        InstanceEstimatedMonthlySavings,
      ),
    }).annotate({ identifier: "InstanceSavingsOpportunityAfterDiscounts" }),
  );

export type InstanceSavingsOpportunityAfterDiscounts =
  typeof InstanceSavingsOpportunityAfterDiscounts.Type;

export const ECSSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsOpportunityPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: Schema_optionalKey(ECSEstimatedMonthlySavings),
    }).annotate({ identifier: "ECSSavingsOpportunityAfterDiscounts" }),
  );

export type ECSSavingsOpportunityAfterDiscounts =
  typeof ECSSavingsOpportunityAfterDiscounts.Type;

export const LambdaSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsOpportunityPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: Schema_optionalKey(
        LambdaEstimatedMonthlySavings,
      ),
    }).annotate({ identifier: "LambdaSavingsOpportunityAfterDiscounts" }),
  );

export type LambdaSavingsOpportunityAfterDiscounts =
  typeof LambdaSavingsOpportunityAfterDiscounts.Type;

export const RDSInstanceSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsOpportunityPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: Schema_optionalKey(
        RDSInstanceEstimatedMonthlySavings,
      ),
    }).annotate({ identifier: "RDSInstanceSavingsOpportunityAfterDiscounts" }),
  );

export type RDSInstanceSavingsOpportunityAfterDiscounts =
  typeof RDSInstanceSavingsOpportunityAfterDiscounts.Type;

export const RDSStorageSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsOpportunityPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: Schema_optionalKey(
        RDSStorageEstimatedMonthlySavings,
      ),
    }).annotate({ identifier: "RDSStorageSavingsOpportunityAfterDiscounts" }),
  );

export type RDSStorageSavingsOpportunityAfterDiscounts =
  typeof RDSStorageSavingsOpportunityAfterDiscounts.Type;

export const LambdaEffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsEstimationMode: Schema_optionalKey(LambdaSavingsEstimationMode),
    }).annotate({ identifier: "LambdaEffectiveRecommendationPreferences" }),
  );

export type LambdaEffectiveRecommendationPreferences =
  typeof LambdaEffectiveRecommendationPreferences.Type;

export const LicenseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfCores: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    instanceType: Schema_optionalKey(Schema_String),
    operatingSystem: Schema_optionalKey(Schema_String),
    licenseEdition: Schema_optionalKey(LicenseEdition),
    licenseName: Schema_optionalKey(LicenseName),
    licenseModel: Schema_optionalKey(LicenseModel),
    licenseVersion: Schema_optionalKey(Schema_String),
    metricsSource: Schema_optionalKey(Schema_Array(MetricSource)),
  }).annotate({ identifier: "LicenseConfiguration" }),
);

export type LicenseConfiguration = typeof LicenseConfiguration.Type;

export const RDSEffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cpuVendorArchitectures: Schema_optionalKey(
        Schema_Array(CpuVendorArchitecture),
      ),
      enhancedInfrastructureMetrics: Schema_optionalKey(
        EnhancedInfrastructureMetrics,
      ),
      lookBackPeriod: Schema_optionalKey(LookBackPeriodPreference),
      savingsEstimationMode: Schema_optionalKey(RDSSavingsEstimationMode),
    }).annotate({ identifier: "RDSEffectiveRecommendationPreferences" }),
  );

export type RDSEffectiveRecommendationPreferences =
  typeof RDSEffectiveRecommendationPreferences.Type;

export const Summary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Finding),
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    reasonCodeSummaries: Schema_optionalKey(Schema_Array(ReasonCodeSummary)),
  }).annotate({ identifier: "Summary" }),
);

export type Summary = typeof Summary.Type;

export const DescribeRecommendationExportJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationExportJobs: Schema_optionalKey(
        Schema_Array(RecommendationExportJob),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeRecommendationExportJobsResponse =
  typeof DescribeRecommendationExportJobsResponse.Type;

export const GetEC2RecommendationProjectedMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedOptionProjectedMetrics: Schema_optionalKey(
        Schema_Array(RecommendedOptionProjectedMetric),
      ),
    }),
  );

export type GetEC2RecommendationProjectedMetricsResponse =
  typeof GetEC2RecommendationProjectedMetricsResponse.Type;

export const GetECSServiceRecommendationProjectedMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedOptionProjectedMetrics: Schema_optionalKey(
        Schema_Array(ECSServiceRecommendedOptionProjectedMetric),
      ),
    }),
  );

export type GetECSServiceRecommendationProjectedMetricsResponse =
  typeof GetECSServiceRecommendationProjectedMetricsResponse.Type;

export const GetEffectiveRecommendationPreferencesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enhancedInfrastructureMetrics: Schema_optionalKey(
        EnhancedInfrastructureMetrics,
      ),
      externalMetricsPreference: Schema_optionalKey(ExternalMetricsPreference),
      lookBackPeriod: Schema_optionalKey(LookBackPeriodPreference),
      utilizationPreferences: Schema_optionalKey(
        Schema_Array(UtilizationPreference),
      ),
      preferredResources: Schema_optionalKey(
        Schema_Array(EffectivePreferredResource),
      ),
    }),
  );

export type GetEffectiveRecommendationPreferencesResponse =
  typeof GetEffectiveRecommendationPreferencesResponse.Type;

export const PutRecommendationPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceType: ResourceType,
      scope: Schema_optionalKey(Scope),
      enhancedInfrastructureMetrics: Schema_optionalKey(
        EnhancedInfrastructureMetrics,
      ),
      inferredWorkloadTypes: Schema_optionalKey(
        InferredWorkloadTypesPreference,
      ),
      externalMetricsPreference: Schema_optionalKey(ExternalMetricsPreference),
      lookBackPeriod: Schema_optionalKey(LookBackPeriodPreference),
      utilizationPreferences: Schema_optionalKey(
        Schema_Array(UtilizationPreference),
      ),
      preferredResources: Schema_optionalKey(Schema_Array(PreferredResource)),
      savingsEstimationMode: Schema_optionalKey(SavingsEstimationMode),
    }),
  );

export type PutRecommendationPreferencesRequest =
  typeof PutRecommendationPreferencesRequest.Type;

export const RecommendationPreferencesDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scope: Schema_optionalKey(Scope),
      resourceType: Schema_optionalKey(ResourceType),
      enhancedInfrastructureMetrics: Schema_optionalKey(
        EnhancedInfrastructureMetrics,
      ),
      inferredWorkloadTypes: Schema_optionalKey(
        InferredWorkloadTypesPreference,
      ),
      externalMetricsPreference: Schema_optionalKey(ExternalMetricsPreference),
      lookBackPeriod: Schema_optionalKey(LookBackPeriodPreference),
      utilizationPreferences: Schema_optionalKey(
        Schema_Array(UtilizationPreference),
      ),
      preferredResources: Schema_optionalKey(
        Schema_Array(EffectivePreferredResource),
      ),
      savingsEstimationMode: Schema_optionalKey(SavingsEstimationMode),
    }).annotate({ identifier: "RecommendationPreferencesDetail" }),
);

export type RecommendationPreferencesDetail =
  typeof RecommendationPreferencesDetail.Type;

export const EffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cpuVendorArchitectures: Schema_optionalKey(
        Schema_Array(CpuVendorArchitecture),
      ),
      enhancedInfrastructureMetrics: Schema_optionalKey(
        EnhancedInfrastructureMetrics,
      ),
      inferredWorkloadTypes: Schema_optionalKey(
        InferredWorkloadTypesPreference,
      ),
      externalMetricsPreference: Schema_optionalKey(ExternalMetricsPreference),
      lookBackPeriod: Schema_optionalKey(LookBackPeriodPreference),
      utilizationPreferences: Schema_optionalKey(
        Schema_Array(UtilizationPreference),
      ),
      preferredResources: Schema_optionalKey(
        Schema_Array(EffectivePreferredResource),
      ),
      savingsEstimationMode: Schema_optionalKey(InstanceSavingsEstimationMode),
    }).annotate({ identifier: "EffectiveRecommendationPreferences" }),
  );

export type EffectiveRecommendationPreferences =
  typeof EffectiveRecommendationPreferences.Type;

export const GetRDSDatabaseRecommendationProjectedMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedOptionProjectedMetrics: Schema_optionalKey(
        Schema_Array(RDSDatabaseRecommendedOptionProjectedMetric),
      ),
    }),
  );

export type GetRDSDatabaseRecommendationProjectedMetricsResponse =
  typeof GetRDSDatabaseRecommendationProjectedMetricsResponse.Type;

export const IdleRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(Schema_String),
    resourceId: Schema_optionalKey(Schema_String),
    resourceType: Schema_optionalKey(IdleRecommendationResourceType),
    accountId: Schema_optionalKey(Schema_String),
    finding: Schema_optionalKey(IdleFinding),
    findingDescription: Schema_optionalKey(Schema_String),
    savingsOpportunity: Schema_optionalKey(IdleSavingsOpportunity),
    savingsOpportunityAfterDiscounts: Schema_optionalKey(
      IdleSavingsOpportunityAfterDiscounts,
    ),
    utilizationMetrics: Schema_optionalKey(Schema_Array(IdleUtilizationMetric)),
    lookBackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    lastRefreshTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "IdleRecommendation" }),
);

export type IdleRecommendation = typeof IdleRecommendation.Type;

export const LicenseRecommendationOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      rank: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      operatingSystem: Schema_optionalKey(Schema_String),
      licenseEdition: Schema_optionalKey(LicenseEdition),
      licenseModel: Schema_optionalKey(LicenseModel),
      savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
    }).annotate({ identifier: "LicenseRecommendationOption" }),
);

export type LicenseRecommendationOption =
  typeof LicenseRecommendationOption.Type;

export const AutoScalingGroupRecommendationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: Schema_optionalKey(AutoScalingGroupConfiguration),
      instanceGpuInfo: Schema_optionalKey(GpuInfo),
      projectedUtilizationMetrics: Schema_optionalKey(
        Schema_Array(UtilizationMetric),
      ),
      performanceRisk: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
      rank: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: Schema_optionalKey(
        AutoScalingGroupSavingsOpportunityAfterDiscounts,
      ),
      migrationEffort: Schema_optionalKey(MigrationEffort),
    }).annotate({ identifier: "AutoScalingGroupRecommendationOption" }),
  );

export type AutoScalingGroupRecommendationOption =
  typeof AutoScalingGroupRecommendationOption.Type;

export const VolumeRecommendationOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(VolumeConfiguration),
    performanceRisk: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4).annotate({
          expected: "a value less than or equal to 4",
        }),
      ),
    ),
    rank: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
    savingsOpportunityAfterDiscounts: Schema_optionalKey(
      EBSSavingsOpportunityAfterDiscounts,
    ),
  }).annotate({ identifier: "VolumeRecommendationOption" }),
);

export type VolumeRecommendationOption = typeof VolumeRecommendationOption.Type;

export const InstanceRecommendationOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceType: Schema_optionalKey(Schema_String),
      instanceGpuInfo: Schema_optionalKey(GpuInfo),
      projectedUtilizationMetrics: Schema_optionalKey(
        Schema_Array(UtilizationMetric),
      ),
      platformDifferences: Schema_optionalKey(Schema_Array(PlatformDifference)),
      performanceRisk: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
      rank: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: Schema_optionalKey(
        InstanceSavingsOpportunityAfterDiscounts,
      ),
      migrationEffort: Schema_optionalKey(MigrationEffort),
    }).annotate({ identifier: "InstanceRecommendationOption" }),
);

export type InstanceRecommendationOption =
  typeof InstanceRecommendationOption.Type;

export const ECSServiceRecommendationOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      memory: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      cpu: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: Schema_optionalKey(
        ECSSavingsOpportunityAfterDiscounts,
      ),
      projectedUtilizationMetrics: Schema_optionalKey(
        Schema_Array(ECSServiceProjectedUtilizationMetric),
      ),
      containerRecommendations: Schema_optionalKey(
        Schema_Array(ContainerRecommendation),
      ),
    }).annotate({ identifier: "ECSServiceRecommendationOption" }),
);

export type ECSServiceRecommendationOption =
  typeof ECSServiceRecommendationOption.Type;

export const LambdaFunctionMemoryRecommendationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rank: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      memorySize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      projectedUtilizationMetrics: Schema_optionalKey(
        Schema_Array(LambdaFunctionMemoryProjectedMetric),
      ),
      savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: Schema_optionalKey(
        LambdaSavingsOpportunityAfterDiscounts,
      ),
    }).annotate({ identifier: "LambdaFunctionMemoryRecommendationOption" }),
  );

export type LambdaFunctionMemoryRecommendationOption =
  typeof LambdaFunctionMemoryRecommendationOption.Type;

export const RDSDBInstanceRecommendationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dbInstanceClass: Schema_optionalKey(Schema_String),
      projectedUtilizationMetrics: Schema_optionalKey(
        Schema_Array(RDSDBUtilizationMetric),
      ),
      performanceRisk: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
      rank: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: Schema_optionalKey(
        RDSInstanceSavingsOpportunityAfterDiscounts,
      ),
    }).annotate({ identifier: "RDSDBInstanceRecommendationOption" }),
  );

export type RDSDBInstanceRecommendationOption =
  typeof RDSDBInstanceRecommendationOption.Type;

export const RDSDBStorageRecommendationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageConfiguration: Schema_optionalKey(DBStorageConfiguration),
      rank: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: Schema_optionalKey(
        RDSStorageSavingsOpportunityAfterDiscounts,
      ),
      estimatedMonthlyVolumeIOPsCostVariation: Schema_optionalKey(
        RDSEstimatedMonthlyVolumeIOPsCostVariation,
      ),
    }).annotate({ identifier: "RDSDBStorageRecommendationOption" }),
  );

export type RDSDBStorageRecommendationOption =
  typeof RDSDBStorageRecommendationOption.Type;

export const RecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summaries: Schema_optionalKey(Schema_Array(Summary)),
    idleSummaries: Schema_optionalKey(Schema_Array(IdleSummary)),
    recommendationResourceType: Schema_optionalKey(RecommendationSourceType),
    accountId: Schema_optionalKey(Schema_String),
    savingsOpportunity: Schema_optionalKey(SavingsOpportunity),
    idleSavingsOpportunity: Schema_optionalKey(SavingsOpportunity),
    aggregatedSavingsOpportunity: Schema_optionalKey(SavingsOpportunity),
    currentPerformanceRiskRatings: Schema_optionalKey(
      CurrentPerformanceRiskRatings,
    ),
    inferredWorkloadSavings: Schema_optionalKey(
      Schema_Array(InferredWorkloadSaving),
    ),
  }).annotate({ identifier: "RecommendationSummary" }),
);

export type RecommendationSummary = typeof RecommendationSummary.Type;

export const GetRecommendationPreferencesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      recommendationPreferencesDetails: Schema_optionalKey(
        Schema_Array(RecommendationPreferencesDetail),
      ),
    }),
  );

export type GetRecommendationPreferencesResponse =
  typeof GetRecommendationPreferencesResponse.Type;

export const GetIdleRecommendationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      idleRecommendations: Schema_optionalKey(Schema_Array(IdleRecommendation)),
      errors: Schema_optionalKey(Schema_Array(IdleRecommendationError)),
    }),
);

export type GetIdleRecommendationsResponse =
  typeof GetIdleRecommendationsResponse.Type;

export const LicenseRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(Schema_String),
    accountId: Schema_optionalKey(Schema_String),
    currentLicenseConfiguration: Schema_optionalKey(LicenseConfiguration),
    lookbackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    lastRefreshTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    finding: Schema_optionalKey(LicenseFinding),
    findingReasonCodes: Schema_optionalKey(
      Schema_Array(LicenseFindingReasonCode),
    ),
    licenseRecommendationOptions: Schema_optionalKey(
      Schema_Array(LicenseRecommendationOption),
    ),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "LicenseRecommendation" }),
);

export type LicenseRecommendation = typeof LicenseRecommendation.Type;

export const AutoScalingGroupRecommendation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_optionalKey(Schema_String),
      autoScalingGroupArn: Schema_optionalKey(Schema_String),
      autoScalingGroupName: Schema_optionalKey(Schema_String),
      finding: Schema_optionalKey(Finding),
      utilizationMetrics: Schema_optionalKey(Schema_Array(UtilizationMetric)),
      lookBackPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      currentConfiguration: Schema_optionalKey(AutoScalingGroupConfiguration),
      currentInstanceGpuInfo: Schema_optionalKey(GpuInfo),
      recommendationOptions: Schema_optionalKey(
        Schema_Array(AutoScalingGroupRecommendationOption),
      ),
      lastRefreshTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      currentPerformanceRisk: Schema_optionalKey(CurrentPerformanceRisk),
      effectiveRecommendationPreferences: Schema_optionalKey(
        EffectiveRecommendationPreferences,
      ),
      inferredWorkloadTypes: Schema_optionalKey(
        Schema_Array(InferredWorkloadType),
      ),
    }).annotate({ identifier: "AutoScalingGroupRecommendation" }),
);

export type AutoScalingGroupRecommendation =
  typeof AutoScalingGroupRecommendation.Type;

export const VolumeRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumeArn: Schema_optionalKey(Schema_String),
    accountId: Schema_optionalKey(Schema_String),
    currentConfiguration: Schema_optionalKey(VolumeConfiguration),
    finding: Schema_optionalKey(EBSFinding),
    utilizationMetrics: Schema_optionalKey(Schema_Array(EBSUtilizationMetric)),
    lookBackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    volumeRecommendationOptions: Schema_optionalKey(
      Schema_Array(VolumeRecommendationOption),
    ),
    lastRefreshTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentPerformanceRisk: Schema_optionalKey(CurrentPerformanceRisk),
    effectiveRecommendationPreferences: Schema_optionalKey(
      EBSEffectiveRecommendationPreferences,
    ),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "VolumeRecommendation" }),
);

export type VolumeRecommendation = typeof VolumeRecommendation.Type;

export const InstanceRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceArn: Schema_optionalKey(Schema_String),
    accountId: Schema_optionalKey(Schema_String),
    instanceName: Schema_optionalKey(Schema_String),
    currentInstanceType: Schema_optionalKey(Schema_String),
    finding: Schema_optionalKey(Finding),
    findingReasonCodes: Schema_optionalKey(
      Schema_Array(InstanceRecommendationFindingReasonCode),
    ),
    utilizationMetrics: Schema_optionalKey(Schema_Array(UtilizationMetric)),
    lookBackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    recommendationOptions: Schema_optionalKey(
      Schema_Array(InstanceRecommendationOption),
    ),
    recommendationSources: Schema_optionalKey(
      Schema_Array(RecommendationSource),
    ),
    lastRefreshTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentPerformanceRisk: Schema_optionalKey(CurrentPerformanceRisk),
    effectiveRecommendationPreferences: Schema_optionalKey(
      EffectiveRecommendationPreferences,
    ),
    inferredWorkloadTypes: Schema_optionalKey(
      Schema_Array(InferredWorkloadType),
    ),
    instanceState: Schema_optionalKey(InstanceState),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    externalMetricStatus: Schema_optionalKey(ExternalMetricStatus),
    currentInstanceGpuInfo: Schema_optionalKey(GpuInfo),
    idle: Schema_optionalKey(InstanceIdle),
  }).annotate({ identifier: "InstanceRecommendation" }),
);

export type InstanceRecommendation = typeof InstanceRecommendation.Type;

export const ECSServiceRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_optionalKey(Schema_String),
    accountId: Schema_optionalKey(Schema_String),
    currentServiceConfiguration: Schema_optionalKey(ServiceConfiguration),
    utilizationMetrics: Schema_optionalKey(
      Schema_Array(ECSServiceUtilizationMetric),
    ),
    lookbackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    launchType: Schema_optionalKey(ECSServiceLaunchType),
    lastRefreshTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    finding: Schema_optionalKey(ECSServiceRecommendationFinding),
    findingReasonCodes: Schema_optionalKey(
      Schema_Array(ECSServiceRecommendationFindingReasonCode),
    ),
    serviceRecommendationOptions: Schema_optionalKey(
      Schema_Array(ECSServiceRecommendationOption),
    ),
    currentPerformanceRisk: Schema_optionalKey(CurrentPerformanceRisk),
    effectiveRecommendationPreferences: Schema_optionalKey(
      ECSEffectiveRecommendationPreferences,
    ),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "ECSServiceRecommendation" }),
);

export type ECSServiceRecommendation = typeof ECSServiceRecommendation.Type;

export const LambdaFunctionRecommendation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      functionArn: Schema_optionalKey(Schema_String),
      functionVersion: Schema_optionalKey(Schema_String),
      accountId: Schema_optionalKey(Schema_String),
      currentMemorySize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      numberOfInvocations: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      utilizationMetrics: Schema_optionalKey(
        Schema_Array(LambdaFunctionUtilizationMetric),
      ),
      lookbackPeriodInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      lastRefreshTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      finding: Schema_optionalKey(LambdaFunctionRecommendationFinding),
      findingReasonCodes: Schema_optionalKey(
        Schema_Array(LambdaFunctionRecommendationFindingReasonCode),
      ),
      memorySizeRecommendationOptions: Schema_optionalKey(
        Schema_Array(LambdaFunctionMemoryRecommendationOption),
      ),
      currentPerformanceRisk: Schema_optionalKey(CurrentPerformanceRisk),
      effectiveRecommendationPreferences: Schema_optionalKey(
        LambdaEffectiveRecommendationPreferences,
      ),
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }).annotate({ identifier: "LambdaFunctionRecommendation" }),
);

export type LambdaFunctionRecommendation =
  typeof LambdaFunctionRecommendation.Type;

export const RDSDBRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(Schema_String),
    accountId: Schema_optionalKey(Schema_String),
    engine: Schema_optionalKey(Schema_String),
    engineVersion: Schema_optionalKey(Schema_String),
    promotionTier: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    currentDBInstanceClass: Schema_optionalKey(Schema_String),
    currentStorageConfiguration: Schema_optionalKey(DBStorageConfiguration),
    dbClusterIdentifier: Schema_optionalKey(Schema_String),
    idle: Schema_optionalKey(Idle),
    instanceFinding: Schema_optionalKey(RDSInstanceFinding),
    storageFinding: Schema_optionalKey(RDSStorageFinding),
    instanceFindingReasonCodes: Schema_optionalKey(
      Schema_Array(RDSInstanceFindingReasonCode),
    ),
    currentInstancePerformanceRisk: Schema_optionalKey(
      RDSCurrentInstancePerformanceRisk,
    ),
    currentStorageEstimatedMonthlyVolumeIOPsCostVariation: Schema_optionalKey(
      RDSEstimatedMonthlyVolumeIOPsCostVariation,
    ),
    storageFindingReasonCodes: Schema_optionalKey(
      Schema_Array(RDSStorageFindingReasonCode),
    ),
    instanceRecommendationOptions: Schema_optionalKey(
      Schema_Array(RDSDBInstanceRecommendationOption),
    ),
    storageRecommendationOptions: Schema_optionalKey(
      Schema_Array(RDSDBStorageRecommendationOption),
    ),
    utilizationMetrics: Schema_optionalKey(
      Schema_Array(RDSDBUtilizationMetric),
    ),
    effectiveRecommendationPreferences: Schema_optionalKey(
      RDSEffectiveRecommendationPreferences,
    ),
    lookbackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    lastRefreshTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "RDSDBRecommendation" }),
);

export type RDSDBRecommendation = typeof RDSDBRecommendation.Type;

export const GetRecommendationSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      recommendationSummaries: Schema_optionalKey(
        Schema_Array(RecommendationSummary),
      ),
    }),
  );

export type GetRecommendationSummariesResponse =
  typeof GetRecommendationSummariesResponse.Type;

export const GetLicenseRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      licenseRecommendations: Schema_optionalKey(
        Schema_Array(LicenseRecommendation),
      ),
      errors: Schema_optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetLicenseRecommendationsResponse =
  typeof GetLicenseRecommendationsResponse.Type;

export const GetAutoScalingGroupRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      autoScalingGroupRecommendations: Schema_optionalKey(
        Schema_Array(AutoScalingGroupRecommendation),
      ),
      errors: Schema_optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetAutoScalingGroupRecommendationsResponse =
  typeof GetAutoScalingGroupRecommendationsResponse.Type;

export const GetEBSVolumeRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      volumeRecommendations: Schema_optionalKey(
        Schema_Array(VolumeRecommendation),
      ),
      errors: Schema_optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetEBSVolumeRecommendationsResponse =
  typeof GetEBSVolumeRecommendationsResponse.Type;

export const GetEC2InstanceRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      instanceRecommendations: Schema_optionalKey(
        Schema_Array(InstanceRecommendation),
      ),
      errors: Schema_optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetEC2InstanceRecommendationsResponse =
  typeof GetEC2InstanceRecommendationsResponse.Type;

export const GetECSServiceRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      ecsServiceRecommendations: Schema_optionalKey(
        Schema_Array(ECSServiceRecommendation),
      ),
      errors: Schema_optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetECSServiceRecommendationsResponse =
  typeof GetECSServiceRecommendationsResponse.Type;

export const GetLambdaFunctionRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      lambdaFunctionRecommendations: Schema_optionalKey(
        Schema_Array(LambdaFunctionRecommendation),
      ),
    }),
  );

export type GetLambdaFunctionRecommendationsResponse =
  typeof GetLambdaFunctionRecommendationsResponse.Type;

export const GetRDSDatabaseRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      rdsDBRecommendations: Schema_optionalKey(
        Schema_Array(RDSDBRecommendation),
      ),
      errors: Schema_optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetRDSDatabaseRecommendationsResponse =
  typeof GetRDSDatabaseRecommendationsResponse.Type;
