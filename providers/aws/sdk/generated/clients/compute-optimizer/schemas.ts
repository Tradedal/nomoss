// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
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

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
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
  Struct({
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
    Struct({
      resourceArn: Schema_String,
    }),
  );

export type GetEffectiveRecommendationPreferencesRequest =
  typeof GetEffectiveRecommendationPreferencesRequest.Type;

export const GetEnrollmentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetEnrollmentStatusRequest = typeof GetEnrollmentStatusRequest.Type;

export const GetRecommendationSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type GetRecommendationSummariesRequest =
  typeof GetRecommendationSummariesRequest.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Ec2Instance"),
    Literal("AutoScalingGroup"),
    Literal("EbsVolume"),
    Literal("LambdaFunction"),
    Literal("NotApplicable"),
    Literal("EcsService"),
    Literal("License"),
    Literal("RdsDBInstance"),
    Literal("AuroraDBClusterStorage"),
    Literal("Idle"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const RecommendationPreferenceName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("EnhancedInfrastructureMetrics"),
      Literal("InferredWorkloadTypes"),
      Literal("ExternalMetricsPreference"),
      Literal("LookBackPeriodPreference"),
      Literal("PreferredResources"),
      Literal("UtilizationPreferences"),
    ]).annotate({ identifier: "RecommendationPreferenceName" }),
);

export type RecommendationPreferenceName =
  typeof RecommendationPreferenceName.Type;

export const ExportableAutoScalingGroupField = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("AccountId"),
      Literal("AutoScalingGroupArn"),
      Literal("AutoScalingGroupName"),
      Literal("Finding"),
      Literal("UtilizationMetricsCpuMaximum"),
      Literal("UtilizationMetricsMemoryMaximum"),
      Literal("UtilizationMetricsEbsReadOpsPerSecondMaximum"),
      Literal("UtilizationMetricsEbsWriteOpsPerSecondMaximum"),
      Literal("UtilizationMetricsEbsReadBytesPerSecondMaximum"),
      Literal("UtilizationMetricsEbsWriteBytesPerSecondMaximum"),
      Literal("UtilizationMetricsDiskReadOpsPerSecondMaximum"),
      Literal("UtilizationMetricsDiskWriteOpsPerSecondMaximum"),
      Literal("UtilizationMetricsDiskReadBytesPerSecondMaximum"),
      Literal("UtilizationMetricsDiskWriteBytesPerSecondMaximum"),
      Literal("UtilizationMetricsNetworkInBytesPerSecondMaximum"),
      Literal("UtilizationMetricsNetworkOutBytesPerSecondMaximum"),
      Literal("UtilizationMetricsNetworkPacketsInPerSecondMaximum"),
      Literal("UtilizationMetricsNetworkPacketsOutPerSecondMaximum"),
      Literal("LookbackPeriodInDays"),
      Literal("CurrentConfigurationInstanceType"),
      Literal("CurrentConfigurationDesiredCapacity"),
      Literal("CurrentConfigurationMinSize"),
      Literal("CurrentConfigurationMaxSize"),
      Literal("CurrentConfigurationAllocationStrategy"),
      Literal("CurrentConfigurationMixedInstanceTypes"),
      Literal("CurrentConfigurationType"),
      Literal("CurrentOnDemandPrice"),
      Literal("CurrentStandardOneYearNoUpfrontReservedPrice"),
      Literal("CurrentStandardThreeYearNoUpfrontReservedPrice"),
      Literal("CurrentVCpus"),
      Literal("CurrentMemory"),
      Literal("CurrentStorage"),
      Literal("CurrentNetwork"),
      Literal("RecommendationOptionsConfigurationInstanceType"),
      Literal("RecommendationOptionsConfigurationDesiredCapacity"),
      Literal("RecommendationOptionsConfigurationMinSize"),
      Literal("RecommendationOptionsConfigurationMaxSize"),
      Literal(
        "RecommendationOptionsConfigurationEstimatedInstanceHourReductionPercentage",
      ),
      Literal("RecommendationOptionsConfigurationAllocationStrategy"),
      Literal("RecommendationOptionsConfigurationMixedInstanceTypes"),
      Literal("RecommendationOptionsConfigurationType"),
      Literal("RecommendationOptionsProjectedUtilizationMetricsCpuMaximum"),
      Literal("RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum"),
      Literal("RecommendationOptionsPerformanceRisk"),
      Literal("RecommendationOptionsOnDemandPrice"),
      Literal("RecommendationOptionsStandardOneYearNoUpfrontReservedPrice"),
      Literal("RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice"),
      Literal("RecommendationOptionsVcpus"),
      Literal("RecommendationOptionsMemory"),
      Literal("RecommendationOptionsStorage"),
      Literal("RecommendationOptionsNetwork"),
      Literal("LastRefreshTimestamp"),
      Literal("CurrentPerformanceRisk"),
      Literal("RecommendationOptionsSavingsOpportunityPercentage"),
      Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
      Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
      Literal("EffectiveRecommendationPreferencesCpuVendorArchitectures"),
      Literal(
        "EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics",
      ),
      Literal("EffectiveRecommendationPreferencesInferredWorkloadTypes"),
      Literal("EffectiveRecommendationPreferencesPreferredResources"),
      Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
      Literal("InferredWorkloadTypes"),
      Literal("RecommendationOptionsMigrationEffort"),
      Literal("CurrentInstanceGpuInfo"),
      Literal("RecommendationOptionsInstanceGpuInfo"),
      Literal("UtilizationMetricsGpuPercentageMaximum"),
      Literal("UtilizationMetricsGpuMemoryPercentageMaximum"),
      Literal(
        "RecommendationOptionsProjectedUtilizationMetricsGpuPercentageMaximum",
      ),
      Literal(
        "RecommendationOptionsProjectedUtilizationMetricsGpuMemoryPercentageMaximum",
      ),
      Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
      Literal(
        "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
      ),
      Literal(
        "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
      ),
      Literal(
        "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
      ),
    ]).annotate({ identifier: "ExportableAutoScalingGroupField" }),
);

export type ExportableAutoScalingGroupField =
  typeof ExportableAutoScalingGroupField.Type;

export const S3DestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: optionalKey(Schema_String),
    keyPrefix: optionalKey(Schema_String),
  }).annotate({ identifier: "S3DestinationConfig" }),
);

export type S3DestinationConfig = typeof S3DestinationConfig.Type;

export const FileFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("Csv").annotate({ identifier: "FileFormat" }),
);

export type FileFormat = typeof FileFormat.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: optionalKey(Schema_String),
    key: optionalKey(Schema_String),
    metadataKey: optionalKey(Schema_String),
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = typeof S3Destination.Type;

export const ExportableVolumeField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AccountId"),
    Literal("VolumeArn"),
    Literal("Finding"),
    Literal("UtilizationMetricsVolumeReadOpsPerSecondMaximum"),
    Literal("UtilizationMetricsVolumeWriteOpsPerSecondMaximum"),
    Literal("UtilizationMetricsVolumeReadBytesPerSecondMaximum"),
    Literal("UtilizationMetricsVolumeWriteBytesPerSecondMaximum"),
    Literal("UtilizationMetricsVolumeIOPSExceededMaximum"),
    Literal("UtilizationMetricsVolumeThroughputExceededMaximum"),
    Literal("LookbackPeriodInDays"),
    Literal("CurrentConfigurationVolumeType"),
    Literal("CurrentConfigurationVolumeBaselineIOPS"),
    Literal("CurrentConfigurationVolumeBaselineThroughput"),
    Literal("CurrentConfigurationVolumeBurstIOPS"),
    Literal("CurrentConfigurationVolumeBurstThroughput"),
    Literal("CurrentConfigurationVolumeSize"),
    Literal("CurrentMonthlyPrice"),
    Literal("RecommendationOptionsConfigurationVolumeType"),
    Literal("RecommendationOptionsConfigurationVolumeBaselineIOPS"),
    Literal("RecommendationOptionsConfigurationVolumeBaselineThroughput"),
    Literal("RecommendationOptionsConfigurationVolumeBurstIOPS"),
    Literal("RecommendationOptionsConfigurationVolumeBurstThroughput"),
    Literal("RecommendationOptionsConfigurationVolumeSize"),
    Literal("RecommendationOptionsMonthlyPrice"),
    Literal("RecommendationOptionsPerformanceRisk"),
    Literal("LastRefreshTimestamp"),
    Literal("CurrentPerformanceRisk"),
    Literal("RecommendationOptionsSavingsOpportunityPercentage"),
    Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
    Literal("Tags"),
    Literal("RootVolume"),
    Literal("CurrentConfigurationRootVolume"),
    Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
    Literal("RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage"),
    Literal(
      "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Literal("RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts"),
    Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
    Literal("UtilizationMetricsVolumeConsumedBytesMaximum"),
  ]).annotate({ identifier: "ExportableVolumeField" }),
);

export type ExportableVolumeField = typeof ExportableVolumeField.Type;

export const ExportableInstanceField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AccountId"),
    Literal("InstanceArn"),
    Literal("InstanceName"),
    Literal("Finding"),
    Literal("FindingReasonCodes"),
    Literal("LookbackPeriodInDays"),
    Literal("CurrentInstanceType"),
    Literal("UtilizationMetricsCpuMaximum"),
    Literal("UtilizationMetricsMemoryMaximum"),
    Literal("UtilizationMetricsEbsReadOpsPerSecondMaximum"),
    Literal("UtilizationMetricsEbsWriteOpsPerSecondMaximum"),
    Literal("UtilizationMetricsEbsReadBytesPerSecondMaximum"),
    Literal("UtilizationMetricsEbsWriteBytesPerSecondMaximum"),
    Literal("UtilizationMetricsDiskReadOpsPerSecondMaximum"),
    Literal("UtilizationMetricsDiskWriteOpsPerSecondMaximum"),
    Literal("UtilizationMetricsDiskReadBytesPerSecondMaximum"),
    Literal("UtilizationMetricsDiskWriteBytesPerSecondMaximum"),
    Literal("UtilizationMetricsNetworkInBytesPerSecondMaximum"),
    Literal("UtilizationMetricsNetworkOutBytesPerSecondMaximum"),
    Literal("UtilizationMetricsNetworkPacketsInPerSecondMaximum"),
    Literal("UtilizationMetricsNetworkPacketsOutPerSecondMaximum"),
    Literal("CurrentOnDemandPrice"),
    Literal("CurrentStandardOneYearNoUpfrontReservedPrice"),
    Literal("CurrentStandardThreeYearNoUpfrontReservedPrice"),
    Literal("CurrentVCpus"),
    Literal("CurrentMemory"),
    Literal("CurrentStorage"),
    Literal("CurrentNetwork"),
    Literal("RecommendationOptionsInstanceType"),
    Literal("RecommendationOptionsProjectedUtilizationMetricsCpuMaximum"),
    Literal("RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum"),
    Literal("RecommendationOptionsPlatformDifferences"),
    Literal("RecommendationOptionsPerformanceRisk"),
    Literal("RecommendationOptionsVcpus"),
    Literal("RecommendationOptionsMemory"),
    Literal("RecommendationOptionsStorage"),
    Literal("RecommendationOptionsNetwork"),
    Literal("RecommendationOptionsOnDemandPrice"),
    Literal("RecommendationOptionsStandardOneYearNoUpfrontReservedPrice"),
    Literal("RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice"),
    Literal("RecommendationsSourcesRecommendationSourceArn"),
    Literal("RecommendationsSourcesRecommendationSourceType"),
    Literal("LastRefreshTimestamp"),
    Literal("CurrentPerformanceRisk"),
    Literal("RecommendationOptionsSavingsOpportunityPercentage"),
    Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
    Literal("EffectiveRecommendationPreferencesCpuVendorArchitectures"),
    Literal("EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics"),
    Literal("EffectiveRecommendationPreferencesInferredWorkloadTypes"),
    Literal("InferredWorkloadTypes"),
    Literal("RecommendationOptionsMigrationEffort"),
    Literal("EffectiveRecommendationPreferencesExternalMetricsSource"),
    Literal("Tags"),
    Literal("InstanceState"),
    Literal("ExternalMetricStatusCode"),
    Literal("ExternalMetricStatusReason"),
    Literal("CurrentInstanceGpuInfo"),
    Literal("RecommendationOptionsInstanceGpuInfo"),
    Literal("UtilizationMetricsGpuPercentageMaximum"),
    Literal("UtilizationMetricsGpuMemoryPercentageMaximum"),
    Literal(
      "RecommendationOptionsProjectedUtilizationMetricsGpuPercentageMaximum",
    ),
    Literal(
      "RecommendationOptionsProjectedUtilizationMetricsGpuMemoryPercentageMaximum",
    ),
    Literal("Idle"),
    Literal("EffectiveRecommendationPreferencesPreferredResources"),
    Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
    Literal("EffectiveRecommendationPreferencesUtilizationPreferences"),
    Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
    Literal("RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage"),
    Literal(
      "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Literal("RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts"),
  ]).annotate({ identifier: "ExportableInstanceField" }),
);

export type ExportableInstanceField = typeof ExportableInstanceField.Type;

export const ExportableECSServiceField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AccountId"),
    Literal("ServiceArn"),
    Literal("LookbackPeriodInDays"),
    Literal("LastRefreshTimestamp"),
    Literal("LaunchType"),
    Literal("CurrentPerformanceRisk"),
    Literal("CurrentServiceConfigurationMemory"),
    Literal("CurrentServiceConfigurationCpu"),
    Literal("CurrentServiceConfigurationTaskDefinitionArn"),
    Literal("CurrentServiceConfigurationAutoScalingConfiguration"),
    Literal("CurrentServiceContainerConfigurations"),
    Literal("UtilizationMetricsCpuMaximum"),
    Literal("UtilizationMetricsMemoryMaximum"),
    Literal("Finding"),
    Literal("FindingReasonCodes"),
    Literal("RecommendationOptionsMemory"),
    Literal("RecommendationOptionsCpu"),
    Literal("RecommendationOptionsSavingsOpportunityPercentage"),
    Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
    Literal("RecommendationOptionsContainerRecommendations"),
    Literal("RecommendationOptionsProjectedUtilizationMetricsCpuMaximum"),
    Literal("RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum"),
    Literal("Tags"),
    Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
    Literal("RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage"),
    Literal(
      "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Literal("RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts"),
    Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
  ]).annotate({ identifier: "ExportableECSServiceField" }),
);

export type ExportableECSServiceField = typeof ExportableECSServiceField.Type;

export const ExportableIdleField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AccountId"),
    Literal("ResourceArn"),
    Literal("ResourceId"),
    Literal("ResourceType"),
    Literal("LastRefreshTimestamp"),
    Literal("LookbackPeriodInDays"),
    Literal("SavingsOpportunity"),
    Literal("SavingsOpportunityAfterDiscount"),
    Literal("UtilizationMetricsCpuMaximum"),
    Literal("UtilizationMetricsMemoryMaximum"),
    Literal("UtilizationMetricsNetworkOutBytesPerSecondMaximum"),
    Literal("UtilizationMetricsNetworkInBytesPerSecondMaximum"),
    Literal("UtilizationMetricsDatabaseConnectionsMaximum"),
    Literal("UtilizationMetricsEBSVolumeReadIOPSMaximum"),
    Literal("UtilizationMetricsEBSVolumeWriteIOPSMaximum"),
    Literal("UtilizationMetricsVolumeReadOpsPerSecondMaximum"),
    Literal("UtilizationMetricsVolumeWriteOpsPerSecondMaximum"),
    Literal("UtilizationMetricsActiveConnectionCountMaximum"),
    Literal("UtilizationMetricsPacketsInFromSourceMaximum"),
    Literal("UtilizationMetricsPacketsInFromDestinationMaximum"),
    Literal("UtilizationMetricsConsumedReadCapacityUnitsSum"),
    Literal("UtilizationMetricsConsumedWriteCapacityUnitsSum"),
    Literal("UtilizationMetricsNewConnectionsSum"),
    Literal("UtilizationMetricsEngineCPUUtilizationMaximum"),
    Literal("UtilizationMetricsCacheHitsSum"),
    Literal("UtilizationMetricsCacheMissesSum"),
    Literal("UtilizationMetricsKeyspaceHitsSum"),
    Literal("UtilizationMetricsKeyspaceMissesSum"),
    Literal("UtilizationMetricsIsIdleMinimum"),
    Literal("UtilizationMetricsUserConnectedSum"),
    Literal("UtilizationMetricsInvocationsSum"),
    Literal("UtilizationMetricsGetTypeCmdsSum"),
    Literal("UtilizationMetricsSetTypeCmdsSum"),
    Literal("UtilizationMetricsElastiCacheProcessingUnitsSum"),
    Literal("UtilizationMetricsCurrConnectionsSum"),
    Literal("UtilizationMetricsDatabaseConnectionsSum"),
    Literal("Finding"),
    Literal("FindingDescription"),
    Literal("Tags"),
    Literal("UtilizationMetricsVolumeConsumedBytesMaximum"),
  ]).annotate({ identifier: "ExportableIdleField" }),
);

export type ExportableIdleField = typeof ExportableIdleField.Type;

export const ExportableLambdaFunctionField = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("AccountId"),
      Literal("FunctionArn"),
      Literal("FunctionVersion"),
      Literal("Finding"),
      Literal("FindingReasonCodes"),
      Literal("NumberOfInvocations"),
      Literal("UtilizationMetricsDurationMaximum"),
      Literal("UtilizationMetricsDurationAverage"),
      Literal("UtilizationMetricsMemoryMaximum"),
      Literal("UtilizationMetricsMemoryAverage"),
      Literal("LookbackPeriodInDays"),
      Literal("CurrentConfigurationMemorySize"),
      Literal("CurrentConfigurationTimeout"),
      Literal("CurrentCostTotal"),
      Literal("CurrentCostAverage"),
      Literal("RecommendationOptionsConfigurationMemorySize"),
      Literal("RecommendationOptionsCostLow"),
      Literal("RecommendationOptionsCostHigh"),
      Literal(
        "RecommendationOptionsProjectedUtilizationMetricsDurationLowerBound",
      ),
      Literal(
        "RecommendationOptionsProjectedUtilizationMetricsDurationUpperBound",
      ),
      Literal(
        "RecommendationOptionsProjectedUtilizationMetricsDurationExpected",
      ),
      Literal("LastRefreshTimestamp"),
      Literal("CurrentPerformanceRisk"),
      Literal("RecommendationOptionsSavingsOpportunityPercentage"),
      Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
      Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
      Literal("Tags"),
      Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
      Literal(
        "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
      ),
      Literal(
        "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
      ),
      Literal(
        "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
      ),
    ]).annotate({ identifier: "ExportableLambdaFunctionField" }),
);

export type ExportableLambdaFunctionField =
  typeof ExportableLambdaFunctionField.Type;

export const ExportableLicenseField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AccountId"),
    Literal("ResourceArn"),
    Literal("LookbackPeriodInDays"),
    Literal("LastRefreshTimestamp"),
    Literal("Finding"),
    Literal("FindingReasonCodes"),
    Literal("CurrentLicenseConfigurationNumberOfCores"),
    Literal("CurrentLicenseConfigurationInstanceType"),
    Literal("CurrentLicenseConfigurationOperatingSystem"),
    Literal("CurrentLicenseConfigurationLicenseName"),
    Literal("CurrentLicenseConfigurationLicenseEdition"),
    Literal("CurrentLicenseConfigurationLicenseModel"),
    Literal("CurrentLicenseConfigurationLicenseVersion"),
    Literal("CurrentLicenseConfigurationMetricsSource"),
    Literal("RecommendationOptionsOperatingSystem"),
    Literal("RecommendationOptionsLicenseEdition"),
    Literal("RecommendationOptionsLicenseModel"),
    Literal("RecommendationOptionsSavingsOpportunityPercentage"),
    Literal("RecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Literal("RecommendationOptionsEstimatedMonthlySavingsValue"),
    Literal("Tags"),
  ]).annotate({ identifier: "ExportableLicenseField" }),
);

export type ExportableLicenseField = typeof ExportableLicenseField.Type;

export const ExportableRDSDBField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ResourceArn"),
    Literal("AccountId"),
    Literal("Engine"),
    Literal("EngineVersion"),
    Literal("Idle"),
    Literal("MultiAZDBInstance"),
    Literal("ClusterWriter"),
    Literal("CurrentDBInstanceClass"),
    Literal("CurrentStorageConfigurationStorageType"),
    Literal("CurrentStorageConfigurationAllocatedStorage"),
    Literal("CurrentStorageConfigurationMaxAllocatedStorage"),
    Literal("CurrentStorageConfigurationIOPS"),
    Literal("CurrentStorageConfigurationStorageThroughput"),
    Literal("CurrentStorageEstimatedMonthlyVolumeIOPsCostVariation"),
    Literal("CurrentInstanceOnDemandHourlyPrice"),
    Literal("CurrentStorageOnDemandMonthlyPrice"),
    Literal("LookbackPeriodInDays"),
    Literal("CurrentStorageEstimatedClusterInstanceOnDemandMonthlyCost"),
    Literal("CurrentStorageEstimatedClusterStorageOnDemandMonthlyCost"),
    Literal("CurrentStorageEstimatedClusterStorageIOOnDemandMonthlyCost"),
    Literal("CurrentInstancePerformanceRisk"),
    Literal("UtilizationMetricsCpuMaximum"),
    Literal("UtilizationMetricsMemoryMaximum"),
    Literal("UtilizationMetricsEBSVolumeStorageSpaceUtilizationMaximum"),
    Literal("UtilizationMetricsNetworkReceiveThroughputMaximum"),
    Literal("UtilizationMetricsNetworkTransmitThroughputMaximum"),
    Literal("UtilizationMetricsEBSVolumeReadIOPSMaximum"),
    Literal("UtilizationMetricsEBSVolumeWriteIOPSMaximum"),
    Literal("UtilizationMetricsEBSVolumeReadThroughputMaximum"),
    Literal("UtilizationMetricsEBSVolumeWriteThroughputMaximum"),
    Literal("UtilizationMetricsDatabaseConnectionsMaximum"),
    Literal("UtilizationMetricsStorageNetworkReceiveThroughputMaximum"),
    Literal("UtilizationMetricsStorageNetworkTransmitThroughputMaximum"),
    Literal("UtilizationMetricsAuroraMemoryHealthStateMaximum"),
    Literal("UtilizationMetricsAuroraMemoryNumDeclinedSqlTotalMaximum"),
    Literal("UtilizationMetricsAuroraMemoryNumKillConnTotalMaximum"),
    Literal("UtilizationMetricsAuroraMemoryNumKillQueryTotalMaximum"),
    Literal("UtilizationMetricsReadIOPSEphemeralStorageMaximum"),
    Literal("UtilizationMetricsWriteIOPSEphemeralStorageMaximum"),
    Literal("UtilizationMetricsVolumeBytesUsedAverage"),
    Literal("UtilizationMetricsVolumeReadIOPsAverage"),
    Literal("UtilizationMetricsVolumeWriteIOPsAverage"),
    Literal("InstanceFinding"),
    Literal("InstanceFindingReasonCodes"),
    Literal("StorageFinding"),
    Literal("StorageFindingReasonCodes"),
    Literal("InstanceRecommendationOptionsDBInstanceClass"),
    Literal("InstanceRecommendationOptionsRank"),
    Literal("InstanceRecommendationOptionsPerformanceRisk"),
    Literal(
      "InstanceRecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
    ),
    Literal("StorageRecommendationOptionsStorageType"),
    Literal("StorageRecommendationOptionsAllocatedStorage"),
    Literal("StorageRecommendationOptionsMaxAllocatedStorage"),
    Literal("StorageRecommendationOptionsIOPS"),
    Literal("StorageRecommendationOptionsStorageThroughput"),
    Literal("StorageRecommendationOptionsRank"),
    Literal(
      "StorageRecommendationOptionsEstimatedMonthlyVolumeIOPsCostVariation",
    ),
    Literal("InstanceRecommendationOptionsInstanceOnDemandHourlyPrice"),
    Literal("InstanceRecommendationOptionsSavingsOpportunityPercentage"),
    Literal("InstanceRecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Literal("InstanceRecommendationOptionsEstimatedMonthlySavingsValue"),
    Literal(
      "InstanceRecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
    ),
    Literal(
      "InstanceRecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Literal(
      "InstanceRecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
    ),
    Literal("StorageRecommendationOptionsOnDemandMonthlyPrice"),
    Literal(
      "StorageRecommendationOptionsEstimatedClusterInstanceOnDemandMonthlyCost",
    ),
    Literal(
      "StorageRecommendationOptionsEstimatedClusterStorageOnDemandMonthlyCost",
    ),
    Literal(
      "StorageRecommendationOptionsEstimatedClusterStorageIOOnDemandMonthlyCost",
    ),
    Literal("StorageRecommendationOptionsSavingsOpportunityPercentage"),
    Literal("StorageRecommendationOptionsEstimatedMonthlySavingsCurrency"),
    Literal("StorageRecommendationOptionsEstimatedMonthlySavingsValue"),
    Literal(
      "StorageRecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
    ),
    Literal(
      "StorageRecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
    ),
    Literal(
      "StorageRecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
    ),
    Literal("EffectiveRecommendationPreferencesCpuVendorArchitectures"),
    Literal("EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics"),
    Literal("EffectiveRecommendationPreferencesLookBackPeriod"),
    Literal("EffectiveRecommendationPreferencesSavingsEstimationMode"),
    Literal("LastRefreshTimestamp"),
    Literal("Tags"),
    Literal("DBClusterIdentifier"),
    Literal("PromotionTier"),
  ]).annotate({ identifier: "ExportableRDSDBField" }),
);

export type ExportableRDSDBField = typeof ExportableRDSDBField.Type;

export const GetRecommendationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(Schema_String),
    code: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "GetRecommendationError" }),
);

export type GetRecommendationError = typeof GetRecommendationError.Type;

export const MetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Maximum"), Literal("Average")]).annotate({
    identifier: "MetricStatistic",
  }),
);

export type MetricStatistic = typeof MetricStatistic.Type;

export const EnhancedInfrastructureMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Active"), Literal("Inactive")]).annotate({
      identifier: "EnhancedInfrastructureMetrics",
    }),
);

export type EnhancedInfrastructureMetrics =
  typeof EnhancedInfrastructureMetrics.Type;

export const LookBackPeriodPreference = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DAYS_14"), Literal("DAYS_32"), Literal("DAYS_93")]).annotate({
    identifier: "LookBackPeriodPreference",
  }),
);

export type LookBackPeriodPreference = typeof LookBackPeriodPreference.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Active"),
    Literal("Inactive"),
    Literal("Pending"),
    Literal("Failed"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const InferredWorkloadTypesPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Active"), Literal("Inactive")]).annotate({
      identifier: "InferredWorkloadTypesPreference",
    }),
);

export type InferredWorkloadTypesPreference =
  typeof InferredWorkloadTypesPreference.Type;

export const SavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AfterDiscounts"), Literal("BeforeDiscounts")]).annotate({
    identifier: "SavingsEstimationMode",
  }),
);

export type SavingsEstimationMode = typeof SavingsEstimationMode.Type;

export const ScopeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Organization"),
    Literal("AccountId"),
    Literal("ResourceArn"),
  ]).annotate({ identifier: "ScopeName" }),
);

export type ScopeName = typeof ScopeName.Type;

export const JobFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ResourceType"), Literal("JobStatus")]).annotate({
    identifier: "JobFilterName",
  }),
);

export type JobFilterName = typeof JobFilterName.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Queued"),
    Literal("InProgress"),
    Literal("Complete"),
    Literal("Failed"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Finding"),
    Literal("FindingReasonCodes"),
    Literal("RecommendationSourceType"),
    Literal("InferredWorkloadTypes"),
  ]).annotate({ identifier: "FilterName" }),
);

export type FilterName = typeof FilterName.Type;

export const CpuVendorArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS_ARM64"), Literal("CURRENT")]).annotate({
    identifier: "CpuVendorArchitecture",
  }),
);

export type CpuVendorArchitecture = typeof CpuVendorArchitecture.Type;

export const EBSFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("Finding").annotate({ identifier: "EBSFilterName" }),
);

export type EBSFilterName = typeof EBSFilterName.Type;

export const ECSServiceRecommendationFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("Finding"), Literal("FindingReasonCode")]).annotate({
      identifier: "ECSServiceRecommendationFilterName",
    }),
  );

export type ECSServiceRecommendationFilterName =
  typeof ECSServiceRecommendationFilterName.Type;

export const IdleRecommendationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Finding"), Literal("ResourceType")]).annotate({
      identifier: "IdleRecommendationFilterName",
    }),
);

export type IdleRecommendationFilterName =
  typeof IdleRecommendationFilterName.Type;

export const LambdaFunctionRecommendationFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("Finding"), Literal("FindingReasonCode")]).annotate({
      identifier: "LambdaFunctionRecommendationFilterName",
    }),
  );

export type LambdaFunctionRecommendationFilterName =
  typeof LambdaFunctionRecommendationFilterName.Type;

export const LicenseRecommendationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("Finding"),
      Literal("FindingReasonCode"),
      Literal("LicenseName"),
    ]).annotate({ identifier: "LicenseRecommendationFilterName" }),
);

export type LicenseRecommendationFilterName =
  typeof LicenseRecommendationFilterName.Type;

export const RDSDBRecommendationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("InstanceFinding"),
      Literal("InstanceFindingReasonCode"),
      Literal("StorageFinding"),
      Literal("StorageFindingReasonCode"),
      Literal("Idle"),
    ]).annotate({ identifier: "RDSDBRecommendationFilterName" }),
);

export type RDSDBRecommendationFilterName =
  typeof RDSDBRecommendationFilterName.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Underprovisioned"),
    Literal("Overprovisioned"),
    Literal("Optimized"),
    Literal("NotOptimized"),
  ]).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const CurrentPerformanceRisk = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VeryLow"),
    Literal("Low"),
    Literal("Medium"),
    Literal("High"),
  ]).annotate({ identifier: "CurrentPerformanceRisk" }),
);

export type CurrentPerformanceRisk = typeof CurrentPerformanceRisk.Type;

export const InferredWorkloadType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AmazonEmr"),
    Literal("ApacheCassandra"),
    Literal("ApacheHadoop"),
    Literal("Memcached"),
    Literal("Nginx"),
    Literal("PostgreSql"),
    Literal("Redis"),
    Literal("Kafka"),
    Literal("SQLServer"),
  ]).annotate({ identifier: "InferredWorkloadType" }),
);

export type InferredWorkloadType = typeof InferredWorkloadType.Type;

export const VolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    volumeType: optionalKey(Schema_String),
    volumeSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    volumeBaselineIOPS: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    volumeBurstIOPS: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    volumeBaselineThroughput: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    volumeBurstThroughput: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    rootVolume: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "VolumeConfiguration" }),
);

export type VolumeConfiguration = typeof VolumeConfiguration.Type;

export const EBSFinding = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Optimized"), Literal("NotOptimized")]).annotate({
    identifier: "EBSFinding",
  }),
);

export type EBSFinding = typeof EBSFinding.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(Schema_String),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const InstanceRecommendationFindingReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("CPUOverprovisioned"),
      Literal("CPUUnderprovisioned"),
      Literal("MemoryOverprovisioned"),
      Literal("MemoryUnderprovisioned"),
      Literal("EBSThroughputOverprovisioned"),
      Literal("EBSThroughputUnderprovisioned"),
      Literal("EBSIOPSOverprovisioned"),
      Literal("EBSIOPSUnderprovisioned"),
      Literal("NetworkBandwidthOverprovisioned"),
      Literal("NetworkBandwidthUnderprovisioned"),
      Literal("NetworkPPSOverprovisioned"),
      Literal("NetworkPPSUnderprovisioned"),
      Literal("DiskIOPSOverprovisioned"),
      Literal("DiskIOPSUnderprovisioned"),
      Literal("DiskThroughputOverprovisioned"),
      Literal("DiskThroughputUnderprovisioned"),
      Literal("GPUUnderprovisioned"),
      Literal("GPUOverprovisioned"),
      Literal("GPUMemoryUnderprovisioned"),
      Literal("GPUMemoryOverprovisioned"),
    ]).annotate({ identifier: "InstanceRecommendationFindingReasonCode" }),
  );

export type InstanceRecommendationFindingReasonCode =
  typeof InstanceRecommendationFindingReasonCode.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("running"),
    Literal("shutting-down"),
    Literal("terminated"),
    Literal("stopping"),
    Literal("stopped"),
  ]).annotate({ identifier: "InstanceState" }),
);

export type InstanceState = typeof InstanceState.Type;

export const InstanceIdle = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("True"), Literal("False")]).annotate({
    identifier: "InstanceIdle",
  }),
);

export type InstanceIdle = typeof InstanceIdle.Type;

export const ECSServiceLaunchType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EC2"), Literal("Fargate")]).annotate({
    identifier: "ECSServiceLaunchType",
  }),
);

export type ECSServiceLaunchType = typeof ECSServiceLaunchType.Type;

export const ECSServiceRecommendationFinding = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("Optimized"),
      Literal("Underprovisioned"),
      Literal("Overprovisioned"),
    ]).annotate({ identifier: "ECSServiceRecommendationFinding" }),
);

export type ECSServiceRecommendationFinding =
  typeof ECSServiceRecommendationFinding.Type;

export const ECSServiceRecommendationFindingReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("MemoryOverprovisioned"),
      Literal("MemoryUnderprovisioned"),
      Literal("CPUOverprovisioned"),
      Literal("CPUUnderprovisioned"),
    ]).annotate({ identifier: "ECSServiceRecommendationFindingReasonCode" }),
  );

export type ECSServiceRecommendationFindingReasonCode =
  typeof ECSServiceRecommendationFindingReasonCode.Type;

export const ExternalMetricsSource = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Datadog"),
    Literal("Dynatrace"),
    Literal("NewRelic"),
    Literal("Instana"),
  ]).annotate({ identifier: "ExternalMetricsSource" }),
);

export type ExternalMetricsSource = typeof ExternalMetricsSource.Type;

export const CustomizableMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CpuUtilization"), Literal("MemoryUtilization")]).annotate({
    identifier: "CustomizableMetricName",
  }),
);

export type CustomizableMetricName = typeof CustomizableMetricName.Type;

export const PreferredResourceName = /* @__PURE__ */ initializeSchema(() =>
  Literal("Ec2InstanceTypes").annotate({ identifier: "PreferredResourceName" }),
);

export type PreferredResourceName = typeof PreferredResourceName.Type;

export const EnrollmentFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("Status").annotate({ identifier: "EnrollmentFilterName" }),
);

export type EnrollmentFilterName = typeof EnrollmentFilterName.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SavingsValue"),
    Literal("SavingsValueAfterDiscount"),
  ]).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Asc"), Literal("Desc")]).annotate({ identifier: "Order" }),
);

export type Order = typeof Order.Type;

export const IdleRecommendationResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("EC2Instance"),
      Literal("AutoScalingGroup"),
      Literal("EBSVolume"),
      Literal("ECSService"),
      Literal("RDSDBInstance"),
      Literal("NatGateway"),
      Literal("DynamoDBTable"),
      Literal("ElastiCacheCluster"),
      Literal("MemoryDBCluster"),
      Literal("DocumentDBCluster"),
      Literal("WorkSpaces"),
      Literal("SageMakerEndpoint"),
    ]).annotate({ identifier: "IdleRecommendationResourceType" }),
);

export type IdleRecommendationResourceType =
  typeof IdleRecommendationResourceType.Type;

export const IdleFinding = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Idle"), Literal("Unattached"), Literal("Unused")]).annotate({
    identifier: "IdleFinding",
  }),
);

export type IdleFinding = typeof IdleFinding.Type;

export const LambdaFunctionRecommendationFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("Optimized"),
      Literal("NotOptimized"),
      Literal("Unavailable"),
    ]).annotate({ identifier: "LambdaFunctionRecommendationFinding" }),
  );

export type LambdaFunctionRecommendationFinding =
  typeof LambdaFunctionRecommendationFinding.Type;

export const LambdaFunctionRecommendationFindingReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("MemoryOverprovisioned"),
      Literal("MemoryUnderprovisioned"),
      Literal("InsufficientData"),
      Literal("Inconclusive"),
    ]).annotate({
      identifier: "LambdaFunctionRecommendationFindingReasonCode",
    }),
  );

export type LambdaFunctionRecommendationFindingReasonCode =
  typeof LambdaFunctionRecommendationFindingReasonCode.Type;

export const LicenseFinding = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InsufficientMetrics"),
    Literal("Optimized"),
    Literal("NotOptimized"),
  ]).annotate({ identifier: "LicenseFinding" }),
);

export type LicenseFinding = typeof LicenseFinding.Type;

export const LicenseFindingReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InvalidCloudWatchApplicationInsightsSetup"),
    Literal("CloudWatchApplicationInsightsError"),
    Literal("LicenseOverprovisioned"),
    Literal("Optimized"),
  ]).annotate({ identifier: "LicenseFindingReasonCode" }),
);

export type LicenseFindingReasonCode = typeof LicenseFindingReasonCode.Type;

export const DBStorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    storageType: optionalKey(Schema_String),
    allocatedStorage: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    iops: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxAllocatedStorage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    storageThroughput: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "DBStorageConfiguration" }),
);

export type DBStorageConfiguration = typeof DBStorageConfiguration.Type;

export const Idle = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("True"), Literal("False")]).annotate({ identifier: "Idle" }),
);

export type Idle = typeof Idle.Type;

export const RDSInstanceFinding = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Optimized"),
    Literal("Underprovisioned"),
    Literal("Overprovisioned"),
  ]).annotate({ identifier: "RDSInstanceFinding" }),
);

export type RDSInstanceFinding = typeof RDSInstanceFinding.Type;

export const RDSStorageFinding = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Optimized"),
    Literal("Underprovisioned"),
    Literal("Overprovisioned"),
    Literal("NotOptimized"),
  ]).annotate({ identifier: "RDSStorageFinding" }),
);

export type RDSStorageFinding = typeof RDSStorageFinding.Type;

export const RDSInstanceFindingReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CPUOverprovisioned"),
      Literal("NetworkBandwidthOverprovisioned"),
      Literal("EBSIOPSOverprovisioned"),
      Literal("EBSIOPSUnderprovisioned"),
      Literal("EBSThroughputOverprovisioned"),
      Literal("CPUUnderprovisioned"),
      Literal("NetworkBandwidthUnderprovisioned"),
      Literal("EBSThroughputUnderprovisioned"),
      Literal("NewGenerationDBInstanceClassAvailable"),
      Literal("NewEngineVersionAvailable"),
      Literal("DBClusterWriterUnderprovisioned"),
      Literal("MemoryUnderprovisioned"),
      Literal("InstanceStorageReadIOPSUnderprovisioned"),
      Literal("InstanceStorageWriteIOPSUnderprovisioned"),
    ]).annotate({ identifier: "RDSInstanceFindingReasonCode" }),
);

export type RDSInstanceFindingReasonCode =
  typeof RDSInstanceFindingReasonCode.Type;

export const RDSCurrentInstancePerformanceRisk =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("VeryLow"),
      Literal("Low"),
      Literal("Medium"),
      Literal("High"),
    ]).annotate({ identifier: "RDSCurrentInstancePerformanceRisk" }),
  );

export type RDSCurrentInstancePerformanceRisk =
  typeof RDSCurrentInstancePerformanceRisk.Type;

export const RDSEstimatedMonthlyVolumeIOPsCostVariation =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("None"),
      Literal("Low"),
      Literal("Medium"),
      Literal("High"),
    ]).annotate({ identifier: "RDSEstimatedMonthlyVolumeIOPsCostVariation" }),
  );

export type RDSEstimatedMonthlyVolumeIOPsCostVariation =
  typeof RDSEstimatedMonthlyVolumeIOPsCostVariation.Type;

export const RDSStorageFindingReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("EBSVolumeAllocatedStorageUnderprovisioned"),
      Literal("EBSVolumeThroughputUnderprovisioned"),
      Literal("EBSVolumeIOPSOverprovisioned"),
      Literal("EBSVolumeThroughputOverprovisioned"),
      Literal("NewGenerationStorageTypeAvailable"),
      Literal("DBClusterStorageOptionAvailable"),
      Literal("DBClusterStorageSavingsAvailable"),
    ]).annotate({ identifier: "RDSStorageFindingReasonCode" }),
);

export type RDSStorageFindingReasonCode =
  typeof RDSStorageFindingReasonCode.Type;

export const RecommendationSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Ec2Instance"),
    Literal("AutoScalingGroup"),
    Literal("EbsVolume"),
    Literal("LambdaFunction"),
    Literal("EcsService"),
    Literal("License"),
    Literal("RdsDBInstance"),
    Literal("RdsDBInstanceStorage"),
    Literal("AuroraDBClusterStorage"),
    Literal("NatGateway"),
    Literal("DynamoDBTable"),
    Literal("ElastiCacheCluster"),
    Literal("MemoryDBCluster"),
    Literal("DocumentDBCluster"),
    Literal("WorkSpaces"),
    Literal("SageMakerEndpoint"),
  ]).annotate({ identifier: "RecommendationSourceType" }),
);

export type RecommendationSourceType = typeof RecommendationSourceType.Type;

export const CurrentPerformanceRiskRatings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      high: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      medium: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      low: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      veryLow: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "CurrentPerformanceRiskRatings" }),
);

export type CurrentPerformanceRiskRatings =
  typeof CurrentPerformanceRiskRatings.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Cpu"),
    Literal("Memory"),
    Literal("EBS_READ_OPS_PER_SECOND"),
    Literal("EBS_WRITE_OPS_PER_SECOND"),
    Literal("EBS_READ_BYTES_PER_SECOND"),
    Literal("EBS_WRITE_BYTES_PER_SECOND"),
    Literal("DISK_READ_OPS_PER_SECOND"),
    Literal("DISK_WRITE_OPS_PER_SECOND"),
    Literal("DISK_READ_BYTES_PER_SECOND"),
    Literal("DISK_WRITE_BYTES_PER_SECOND"),
    Literal("NETWORK_IN_BYTES_PER_SECOND"),
    Literal("NETWORK_OUT_BYTES_PER_SECOND"),
    Literal("NETWORK_PACKETS_IN_PER_SECOND"),
    Literal("NETWORK_PACKETS_OUT_PER_SECOND"),
    Literal("GPU_PERCENTAGE"),
    Literal("GPU_MEMORY_PERCENTAGE"),
  ]).annotate({ identifier: "MetricName" }),
);

export type MetricName = typeof MetricName.Type;

export const AllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Prioritized"), Literal("LowestPrice")]).annotate({
    identifier: "AllocationStrategy",
  }),
);

export type AllocationStrategy = typeof AllocationStrategy.Type;

export const AsgType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SingleInstanceType"),
    Literal("MixedInstanceTypes"),
  ]).annotate({ identifier: "AsgType" }),
);

export type AsgType = typeof AsgType.Type;

export const Gpu = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gpuCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    gpuMemorySizeInMiB: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "Gpu" }),
);

export type Gpu = typeof Gpu.Type;

export const MigrationEffort = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VeryLow"),
    Literal("Low"),
    Literal("Medium"),
    Literal("High"),
  ]).annotate({ identifier: "MigrationEffort" }),
);

export type MigrationEffort = typeof MigrationEffort.Type;

export const EBSMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VolumeReadOpsPerSecond"),
    Literal("VolumeWriteOpsPerSecond"),
    Literal("VolumeReadBytesPerSecond"),
    Literal("VolumeWriteBytesPerSecond"),
    Literal("VolumeIOPSExceeded"),
    Literal("VolumeThroughputExceeded"),
    Literal("VolumeConsumedBytes"),
  ]).annotate({ identifier: "EBSMetricName" }),
);

export type EBSMetricName = typeof EBSMetricName.Type;

export const PlatformDifference = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Hypervisor"),
    Literal("NetworkInterface"),
    Literal("StorageInterface"),
    Literal("InstanceStoreAvailability"),
    Literal("VirtualizationType"),
    Literal("Architecture"),
  ]).annotate({ identifier: "PlatformDifference" }),
);

export type PlatformDifference = typeof PlatformDifference.Type;

export const ExternalMetricStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_EXTERNAL_METRIC_SET"),
    Literal("INTEGRATION_SUCCESS"),
    Literal("DATADOG_INTEGRATION_ERROR"),
    Literal("DYNATRACE_INTEGRATION_ERROR"),
    Literal("NEWRELIC_INTEGRATION_ERROR"),
    Literal("INSTANA_INTEGRATION_ERROR"),
    Literal("INSUFFICIENT_DATADOG_METRICS"),
    Literal("INSUFFICIENT_DYNATRACE_METRICS"),
    Literal("INSUFFICIENT_NEWRELIC_METRICS"),
    Literal("INSUFFICIENT_INSTANA_METRICS"),
  ]).annotate({ identifier: "ExternalMetricStatusCode" }),
);

export type ExternalMetricStatusCode = typeof ExternalMetricStatusCode.Type;

export const ECSServiceMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Cpu"), Literal("Memory")]).annotate({
    identifier: "ECSServiceMetricName",
  }),
);

export type ECSServiceMetricName = typeof ECSServiceMetricName.Type;

export const AutoScalingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TargetTrackingScalingCpu"),
    Literal("TargetTrackingScalingMemory"),
  ]).annotate({ identifier: "AutoScalingConfiguration" }),
);

export type AutoScalingConfiguration = typeof AutoScalingConfiguration.Type;

export const ECSServiceMetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Maximum"), Literal("Average")]).annotate({
    identifier: "ECSServiceMetricStatistic",
  }),
);

export type ECSServiceMetricStatistic = typeof ECSServiceMetricStatistic.Type;

export const CustomizableMetricThreshold = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("P90"), Literal("P95"), Literal("P99_5")]).annotate({
      identifier: "CustomizableMetricThreshold",
    }),
);

export type CustomizableMetricThreshold =
  typeof CustomizableMetricThreshold.Type;

export const CustomizableMetricHeadroom = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PERCENT_30"),
    Literal("PERCENT_20"),
    Literal("PERCENT_10"),
    Literal("PERCENT_0"),
  ]).annotate({ identifier: "CustomizableMetricHeadroom" }),
);

export type CustomizableMetricHeadroom = typeof CustomizableMetricHeadroom.Type;

export const IdleMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CPU"),
    Literal("Memory"),
    Literal("NetworkOutBytesPerSecond"),
    Literal("NetworkInBytesPerSecond"),
    Literal("DatabaseConnections"),
    Literal("EBSVolumeReadIOPS"),
    Literal("EBSVolumeWriteIOPS"),
    Literal("VolumeReadOpsPerSecond"),
    Literal("VolumeWriteOpsPerSecond"),
    Literal("ActiveConnectionCount"),
    Literal("PacketsInFromSource"),
    Literal("PacketsInFromDestination"),
    Literal("ConsumedReadCapacityUnits"),
    Literal("ConsumedWriteCapacityUnits"),
    Literal("ConsumedChangeDataCaptureUnits"),
    Literal("NewConnections"),
    Literal("EngineCPUUtilization"),
    Literal("CacheHits"),
    Literal("CacheMisses"),
    Literal("KeyspaceHits"),
    Literal("KeyspaceMisses"),
    Literal("IsIdle"),
    Literal("UserConnected"),
    Literal("Invocations"),
    Literal("GetTypeCmds"),
    Literal("SetTypeCmds"),
    Literal("ElastiCacheProcessingUnits"),
    Literal("CurrConnections"),
    Literal("VolumeConsumedBytes"),
  ]).annotate({ identifier: "IdleMetricName" }),
);

export type IdleMetricName = typeof IdleMetricName.Type;

export const IdleDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(Schema_String),
    values: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "IdleDimension" }),
);

export type IdleDimension = typeof IdleDimension.Type;

export const LambdaFunctionMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Duration"), Literal("Memory")]).annotate({
    identifier: "LambdaFunctionMetricName",
  }),
);

export type LambdaFunctionMetricName = typeof LambdaFunctionMetricName.Type;

export const LambdaFunctionMetricStatistic = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Maximum"), Literal("Average")]).annotate({
      identifier: "LambdaFunctionMetricStatistic",
    }),
);

export type LambdaFunctionMetricStatistic =
  typeof LambdaFunctionMetricStatistic.Type;

export const LicenseEdition = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Enterprise"),
    Literal("Standard"),
    Literal("Free"),
    Literal("NoLicenseEditionFound"),
  ]).annotate({ identifier: "LicenseEdition" }),
);

export type LicenseEdition = typeof LicenseEdition.Type;

export const LicenseName = /* @__PURE__ */ initializeSchema(() =>
  Literal("SQLServer").annotate({ identifier: "LicenseName" }),
);

export type LicenseName = typeof LicenseName.Type;

export const LicenseModel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LicenseIncluded"), Literal("BringYourOwnLicense")]).annotate({
    identifier: "LicenseModel",
  }),
);

export type LicenseModel = typeof LicenseModel.Type;

export const RDSDBMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CPU"),
    Literal("Memory"),
    Literal("EBSVolumeStorageSpaceUtilization"),
    Literal("NetworkReceiveThroughput"),
    Literal("NetworkTransmitThroughput"),
    Literal("EBSVolumeReadIOPS"),
    Literal("EBSVolumeWriteIOPS"),
    Literal("EBSVolumeReadThroughput"),
    Literal("EBSVolumeWriteThroughput"),
    Literal("DatabaseConnections"),
    Literal("StorageNetworkReceiveThroughput"),
    Literal("StorageNetworkTransmitThroughput"),
    Literal("AuroraMemoryHealthState"),
    Literal("AuroraMemoryNumDeclinedSql"),
    Literal("AuroraMemoryNumKillConnTotal"),
    Literal("AuroraMemoryNumKillQueryTotal"),
    Literal("ReadIOPSEphemeralStorage"),
    Literal("WriteIOPSEphemeralStorage"),
    Literal("VolumeReadIOPs"),
    Literal("VolumeBytesUsed"),
    Literal("VolumeWriteIOPs"),
  ]).annotate({ identifier: "RDSDBMetricName" }),
);

export type RDSDBMetricName = typeof RDSDBMetricName.Type;

export const RDSDBMetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Maximum"), Literal("Minimum"), Literal("Average")]).annotate({
    identifier: "RDSDBMetricStatistic",
  }),
);

export type RDSDBMetricStatistic = typeof RDSDBMetricStatistic.Type;

export const InstanceSavingsEstimationModeSource =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PublicPricing"),
      Literal("CostExplorerRightsizing"),
      Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "InstanceSavingsEstimationModeSource" }),
  );

export type InstanceSavingsEstimationModeSource =
  typeof InstanceSavingsEstimationModeSource.Type;

export const EBSSavingsEstimationModeSource = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PublicPricing"),
      Literal("CostExplorerRightsizing"),
      Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "EBSSavingsEstimationModeSource" }),
);

export type EBSSavingsEstimationModeSource =
  typeof EBSSavingsEstimationModeSource.Type;

export const MemorySizeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memory: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memoryReservation: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "MemorySizeConfiguration" }),
);

export type MemorySizeConfiguration = typeof MemorySizeConfiguration.Type;

export const ECSSavingsEstimationModeSource = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PublicPricing"),
      Literal("CostExplorerRightsizing"),
      Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "ECSSavingsEstimationModeSource" }),
);

export type ECSSavingsEstimationModeSource =
  typeof ECSSavingsEstimationModeSource.Type;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USD"), Literal("CNY")]).annotate({ identifier: "Currency" }),
);

export type Currency = typeof Currency.Type;

export const LambdaFunctionMemoryMetricName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("Duration").annotate({
      identifier: "LambdaFunctionMemoryMetricName",
    }),
);

export type LambdaFunctionMemoryMetricName =
  typeof LambdaFunctionMemoryMetricName.Type;

export const LambdaFunctionMemoryMetricStatistic =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("LowerBound"),
      Literal("UpperBound"),
      Literal("Expected"),
    ]).annotate({ identifier: "LambdaFunctionMemoryMetricStatistic" }),
  );

export type LambdaFunctionMemoryMetricStatistic =
  typeof LambdaFunctionMemoryMetricStatistic.Type;

export const LambdaSavingsEstimationModeSource =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PublicPricing"),
      Literal("CostExplorerRightsizing"),
      Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "LambdaSavingsEstimationModeSource" }),
  );

export type LambdaSavingsEstimationModeSource =
  typeof LambdaSavingsEstimationModeSource.Type;

export const MetricSourceProvider = /* @__PURE__ */ initializeSchema(() =>
  Literal("CloudWatchApplicationInsights").annotate({
    identifier: "MetricSourceProvider",
  }),
);

export type MetricSourceProvider = typeof MetricSourceProvider.Type;

export const RDSSavingsEstimationModeSource = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PublicPricing"),
      Literal("CostExplorerRightsizing"),
      Literal("CostOptimizationHub"),
    ]).annotate({ identifier: "RDSSavingsEstimationModeSource" }),
);

export type RDSSavingsEstimationModeSource =
  typeof RDSSavingsEstimationModeSource.Type;

export const FindingReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MemoryOverprovisioned"),
    Literal("MemoryUnderprovisioned"),
  ]).annotate({ identifier: "FindingReasonCode" }),
);

export type FindingReasonCode = typeof FindingReasonCode.Type;

export const ExportAutoScalingGroupRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: optionalKey(Schema_String),
      s3Destination: optionalKey(S3Destination),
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
  Struct({
    s3: optionalKey(S3Destination),
  }).annotate({ identifier: "ExportDestination" }),
);

export type ExportDestination = typeof ExportDestination.Type;

export const GetECSServiceRecommendationProjectedMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: Schema_String,
      stat: MetricStatistic,
      period: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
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
    Struct({
      status: optionalKey(Status),
      statusReason: optionalKey(Schema_String),
      memberAccountsEnrolled: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      lastUpdatedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      numberOfMemberAccountsOptedIn: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type GetEnrollmentStatusResponse =
  typeof GetEnrollmentStatusResponse.Type;

export const UpdateEnrollmentStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: Status,
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type UpdateEnrollmentStatusRequest =
  typeof UpdateEnrollmentStatusRequest.Type;

export const UpdateEnrollmentStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(Status),
      statusReason: optionalKey(Schema_String),
    }),
);

export type UpdateEnrollmentStatusResponse =
  typeof UpdateEnrollmentStatusResponse.Type;

export const AccountEnrollmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(Schema_String),
    status: optionalKey(Status),
    statusReason: optionalKey(Schema_String),
    lastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AccountEnrollmentStatus" }),
);

export type AccountEnrollmentStatus = typeof AccountEnrollmentStatus.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ScopeName),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "Scope" }),
);

export type Scope = typeof Scope.Type;

export const JobFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(JobFilterName),
    values: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "JobFilter" }),
);

export type JobFilter = typeof JobFilter.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(FilterName),
    values: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const RecommendationPreferences = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cpuVendorArchitectures: optionalKey(Schema_Array(CpuVendorArchitecture)),
  }).annotate({ identifier: "RecommendationPreferences" }),
);

export type RecommendationPreferences = typeof RecommendationPreferences.Type;

export const EBSFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(EBSFilterName),
    values: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EBSFilter" }),
);

export type EBSFilter = typeof EBSFilter.Type;

export const ECSServiceRecommendationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(ECSServiceRecommendationFilterName),
      values: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "ECSServiceRecommendationFilter" }),
);

export type ECSServiceRecommendationFilter =
  typeof ECSServiceRecommendationFilter.Type;

export const IdleRecommendationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(IdleRecommendationFilterName),
    values: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "IdleRecommendationFilter" }),
);

export type IdleRecommendationFilter = typeof IdleRecommendationFilter.Type;

export const LambdaFunctionRecommendationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(LambdaFunctionRecommendationFilterName),
      values: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "LambdaFunctionRecommendationFilter" }),
  );

export type LambdaFunctionRecommendationFilter =
  typeof LambdaFunctionRecommendationFilter.Type;

export const LicenseRecommendationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(LicenseRecommendationFilterName),
      values: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "LicenseRecommendationFilter" }),
);

export type LicenseRecommendationFilter =
  typeof LicenseRecommendationFilter.Type;

export const RDSDBRecommendationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(RDSDBRecommendationFilterName),
    values: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "RDSDBRecommendationFilter" }),
);

export type RDSDBRecommendationFilter = typeof RDSDBRecommendationFilter.Type;

export const ExternalMetricsPreference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(ExternalMetricsSource),
  }).annotate({ identifier: "ExternalMetricsPreference" }),
);

export type ExternalMetricsPreference = typeof ExternalMetricsPreference.Type;

export const EffectivePreferredResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(PreferredResourceName),
    includeList: optionalKey(Schema_Array(Schema_String)),
    effectiveIncludeList: optionalKey(Schema_Array(Schema_String)),
    excludeList: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EffectivePreferredResource" }),
);

export type EffectivePreferredResource = typeof EffectivePreferredResource.Type;

export const PreferredResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(PreferredResourceName),
    includeList: optionalKey(Schema_Array(Schema_String)),
    excludeList: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "PreferredResource" }),
);

export type PreferredResource = typeof PreferredResource.Type;

export const EnrollmentFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(EnrollmentFilterName),
    values: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EnrollmentFilter" }),
);

export type EnrollmentFilter = typeof EnrollmentFilter.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimension: optionalKey(Dimension),
    order: optionalKey(Order),
  }).annotate({ identifier: "OrderBy" }),
);

export type OrderBy = typeof OrderBy.Type;

export const IdleRecommendationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(Schema_String),
    code: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
    resourceType: optionalKey(IdleRecommendationResourceType),
  }).annotate({ identifier: "IdleRecommendationError" }),
);

export type IdleRecommendationError = typeof IdleRecommendationError.Type;

export const IdleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(IdleFinding),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "IdleSummary" }),
);

export type IdleSummary = typeof IdleSummary.Type;

export const RecommendationSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendationSourceArn: optionalKey(Schema_String),
    recommendationSourceType: optionalKey(RecommendationSourceType),
  }).annotate({ identifier: "RecommendationSource" }),
);

export type RecommendationSource = typeof RecommendationSource.Type;

export const UtilizationMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(MetricName),
    statistic: optionalKey(MetricStatistic),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "UtilizationMetric" }),
);

export type UtilizationMetric = typeof UtilizationMetric.Type;

export const ProjectedMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(MetricName),
    timestamps: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    values: optionalKey(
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
    Struct({
      desiredCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      minSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      maxSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      instanceType: optionalKey(Schema_String),
      allocationStrategy: optionalKey(AllocationStrategy),
      estimatedInstanceHourReductionPercentage: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      type: optionalKey(AsgType),
      mixedInstanceTypes: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "AutoScalingGroupConfiguration" }),
);

export type AutoScalingGroupConfiguration =
  typeof AutoScalingGroupConfiguration.Type;

export const GpuInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gpus: optionalKey(Schema_Array(Gpu)),
  }).annotate({ identifier: "GpuInfo" }),
);

export type GpuInfo = typeof GpuInfo.Type;

export const EBSUtilizationMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(EBSMetricName),
    statistic: optionalKey(MetricStatistic),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "EBSUtilizationMetric" }),
);

export type EBSUtilizationMetric = typeof EBSUtilizationMetric.Type;

export const ExternalMetricStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: optionalKey(ExternalMetricStatusCode),
    statusReason: optionalKey(Schema_String),
  }).annotate({ identifier: "ExternalMetricStatus" }),
);

export type ExternalMetricStatus = typeof ExternalMetricStatus.Type;

export const ECSServiceProjectedMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ECSServiceMetricName),
    timestamps: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    upperBoundValues: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    lowerBoundValues: optionalKey(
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
    Struct({
      name: optionalKey(ECSServiceMetricName),
      statistic: optionalKey(ECSServiceMetricStatistic),
      value: optionalKey(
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
    Struct({
      name: optionalKey(ECSServiceMetricName),
      statistic: optionalKey(ECSServiceMetricStatistic),
      lowerBoundValue: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      upperBoundValue: optionalKey(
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
    Struct({
      threshold: optionalKey(CustomizableMetricThreshold),
      headroom: optionalKey(CustomizableMetricHeadroom),
    }).annotate({ identifier: "CustomizableMetricParameters" }),
);

export type CustomizableMetricParameters =
  typeof CustomizableMetricParameters.Type;

export const IdleUtilizationMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(IdleMetricName),
    statistic: optionalKey(MetricStatistic),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    dimensions: optionalKey(Schema_Array(IdleDimension)),
  }).annotate({ identifier: "IdleUtilizationMetric" }),
);

export type IdleUtilizationMetric = typeof IdleUtilizationMetric.Type;

export const LambdaFunctionUtilizationMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(LambdaFunctionMetricName),
      statistic: optionalKey(LambdaFunctionMetricStatistic),
      value: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "LambdaFunctionUtilizationMetric" }),
);

export type LambdaFunctionUtilizationMetric =
  typeof LambdaFunctionUtilizationMetric.Type;

export const RDSDatabaseProjectedMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(RDSDBMetricName),
    timestamps: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    values: optionalKey(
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
  Struct({
    name: optionalKey(RDSDBMetricName),
    statistic: optionalKey(RDSDBMetricStatistic),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "RDSDBUtilizationMetric" }),
);

export type RDSDBUtilizationMetric = typeof RDSDBUtilizationMetric.Type;

export const InstanceSavingsEstimationMode = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      source: optionalKey(InstanceSavingsEstimationModeSource),
    }).annotate({ identifier: "InstanceSavingsEstimationMode" }),
);

export type InstanceSavingsEstimationMode =
  typeof InstanceSavingsEstimationMode.Type;

export const EBSSavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(EBSSavingsEstimationModeSource),
  }).annotate({ identifier: "EBSSavingsEstimationMode" }),
);

export type EBSSavingsEstimationMode = typeof EBSSavingsEstimationMode.Type;

export const ContainerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: optionalKey(Schema_String),
    memorySizeConfiguration: optionalKey(MemorySizeConfiguration),
    cpu: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ContainerConfiguration" }),
);

export type ContainerConfiguration = typeof ContainerConfiguration.Type;

export const ContainerRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: optionalKey(Schema_String),
    memorySizeConfiguration: optionalKey(MemorySizeConfiguration),
    cpu: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ContainerRecommendation" }),
);

export type ContainerRecommendation = typeof ContainerRecommendation.Type;

export const ECSSavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(ECSSavingsEstimationModeSource),
  }).annotate({ identifier: "ECSSavingsEstimationMode" }),
);

export type ECSSavingsEstimationMode = typeof ECSSavingsEstimationMode.Type;

export const IdleEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      currency: optionalKey(Currency),
      value: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "IdleEstimatedMonthlySavings" }),
);

export type IdleEstimatedMonthlySavings =
  typeof IdleEstimatedMonthlySavings.Type;

export const EstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currency: optionalKey(Currency),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "EstimatedMonthlySavings" }),
);

export type EstimatedMonthlySavings = typeof EstimatedMonthlySavings.Type;

export const AutoScalingGroupEstimatedMonthlySavings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      currency: optionalKey(Currency),
      value: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "AutoScalingGroupEstimatedMonthlySavings" }),
  );

export type AutoScalingGroupEstimatedMonthlySavings =
  typeof AutoScalingGroupEstimatedMonthlySavings.Type;

export const EBSEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currency: optionalKey(Currency),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "EBSEstimatedMonthlySavings" }),
);

export type EBSEstimatedMonthlySavings = typeof EBSEstimatedMonthlySavings.Type;

export const InstanceEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      currency: optionalKey(Currency),
      value: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }).annotate({ identifier: "InstanceEstimatedMonthlySavings" }),
);

export type InstanceEstimatedMonthlySavings =
  typeof InstanceEstimatedMonthlySavings.Type;

export const ECSEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currency: optionalKey(Currency),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "ECSEstimatedMonthlySavings" }),
);

export type ECSEstimatedMonthlySavings = typeof ECSEstimatedMonthlySavings.Type;

export const LambdaEstimatedMonthlySavings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      currency: optionalKey(Currency),
      value: optionalKey(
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
    Struct({
      currency: optionalKey(Currency),
      value: optionalKey(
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
    Struct({
      currency: optionalKey(Currency),
      value: optionalKey(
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
    Struct({
      name: optionalKey(LambdaFunctionMemoryMetricName),
      statistic: optionalKey(LambdaFunctionMemoryMetricStatistic),
      value: optionalKey(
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
    Struct({
      source: optionalKey(LambdaSavingsEstimationModeSource),
    }).annotate({ identifier: "LambdaSavingsEstimationMode" }),
);

export type LambdaSavingsEstimationMode =
  typeof LambdaSavingsEstimationMode.Type;

export const MetricSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    provider: optionalKey(MetricSourceProvider),
    providerArn: optionalKey(Schema_String),
  }).annotate({ identifier: "MetricSource" }),
);

export type MetricSource = typeof MetricSource.Type;

export const RDSSavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(RDSSavingsEstimationModeSource),
  }).annotate({ identifier: "RDSSavingsEstimationMode" }),
);

export type RDSSavingsEstimationMode = typeof RDSSavingsEstimationMode.Type;

export const ReasonCodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(FindingReasonCode),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "ReasonCodeSummary" }),
);

export type ReasonCodeSummary = typeof ReasonCodeSummary.Type;

export const RecommendationExportJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: optionalKey(Schema_String),
    destination: optionalKey(ExportDestination),
    resourceType: optionalKey(ResourceType),
    status: optionalKey(JobStatus),
    creationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: optionalKey(Schema_String),
  }).annotate({ identifier: "RecommendationExportJob" }),
);

export type RecommendationExportJob = typeof RecommendationExportJob.Type;

export const GetEnrollmentStatusesForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountEnrollmentStatuses: optionalKey(
        Schema_Array(AccountEnrollmentStatus),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type GetEnrollmentStatusesForOrganizationResponse =
  typeof GetEnrollmentStatusesForOrganizationResponse.Type;

export const DeleteRecommendationPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceType: ResourceType,
      scope: optionalKey(Scope),
      recommendationPreferenceNames: Schema_Array(RecommendationPreferenceName),
    }),
  );

export type DeleteRecommendationPreferencesRequest =
  typeof DeleteRecommendationPreferencesRequest.Type;

export const GetRecommendationPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceType: ResourceType,
      scope: optionalKey(Scope),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      jobIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(JobFilter)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(Filter)),
      fieldsToExport: optionalKey(
        Schema_Array(ExportableAutoScalingGroupField),
      ),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: optionalKey(FileFormat),
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      recommendationPreferences: optionalKey(RecommendationPreferences),
    }),
  );

export type ExportAutoScalingGroupRecommendationsRequest =
  typeof ExportAutoScalingGroupRecommendationsRequest.Type;

export const ExportEC2InstanceRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(Filter)),
      fieldsToExport: optionalKey(Schema_Array(ExportableInstanceField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: optionalKey(FileFormat),
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      recommendationPreferences: optionalKey(RecommendationPreferences),
    }),
  );

export type ExportEC2InstanceRecommendationsRequest =
  typeof ExportEC2InstanceRecommendationsRequest.Type;

export const GetAutoScalingGroupRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      autoScalingGroupArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: optionalKey(Schema_Array(Filter)),
      recommendationPreferences: optionalKey(RecommendationPreferences),
    }),
  );

export type GetAutoScalingGroupRecommendationsRequest =
  typeof GetAutoScalingGroupRecommendationsRequest.Type;

export const GetEC2InstanceRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: optionalKey(Schema_Array(Filter)),
      accountIds: optionalKey(Schema_Array(Schema_String)),
      recommendationPreferences: optionalKey(RecommendationPreferences),
    }),
  );

export type GetEC2InstanceRecommendationsRequest =
  typeof GetEC2InstanceRecommendationsRequest.Type;

export const GetEC2RecommendationProjectedMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceArn: Schema_String,
      stat: MetricStatistic,
      period: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      recommendationPreferences: optionalKey(RecommendationPreferences),
    }),
  );

export type GetEC2RecommendationProjectedMetricsRequest =
  typeof GetEC2RecommendationProjectedMetricsRequest.Type;

export const GetRDSDatabaseRecommendationProjectedMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArn: Schema_String,
      stat: MetricStatistic,
      period: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      recommendationPreferences: optionalKey(RecommendationPreferences),
    }),
  );

export type GetRDSDatabaseRecommendationProjectedMetricsRequest =
  typeof GetRDSDatabaseRecommendationProjectedMetricsRequest.Type;

export const ExportEBSVolumeRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(EBSFilter)),
      fieldsToExport: optionalKey(Schema_Array(ExportableVolumeField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: optionalKey(FileFormat),
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportEBSVolumeRecommendationsRequest =
  typeof ExportEBSVolumeRecommendationsRequest.Type;

export const GetEBSVolumeRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      volumeArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: optionalKey(Schema_Array(EBSFilter)),
      accountIds: optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type GetEBSVolumeRecommendationsRequest =
  typeof GetEBSVolumeRecommendationsRequest.Type;

export const ExportECSServiceRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(ECSServiceRecommendationFilter)),
      fieldsToExport: optionalKey(Schema_Array(ExportableECSServiceField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: optionalKey(FileFormat),
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportECSServiceRecommendationsRequest =
  typeof ExportECSServiceRecommendationsRequest.Type;

export const GetECSServiceRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: optionalKey(Schema_Array(ECSServiceRecommendationFilter)),
      accountIds: optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type GetECSServiceRecommendationsRequest =
  typeof GetECSServiceRecommendationsRequest.Type;

export const ExportIdleRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(IdleRecommendationFilter)),
      fieldsToExport: optionalKey(Schema_Array(ExportableIdleField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: optionalKey(FileFormat),
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportIdleRecommendationsRequest =
  typeof ExportIdleRecommendationsRequest.Type;

export const ExportLambdaFunctionRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(LambdaFunctionRecommendationFilter)),
      fieldsToExport: optionalKey(Schema_Array(ExportableLambdaFunctionField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: optionalKey(FileFormat),
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportLambdaFunctionRecommendationsRequest =
  typeof ExportLambdaFunctionRecommendationsRequest.Type;

export const GetLambdaFunctionRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      functionArns: optionalKey(Schema_Array(Schema_String)),
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(LambdaFunctionRecommendationFilter)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(LicenseRecommendationFilter)),
      fieldsToExport: optionalKey(Schema_Array(ExportableLicenseField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: optionalKey(FileFormat),
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type ExportLicenseRecommendationsRequest =
  typeof ExportLicenseRecommendationsRequest.Type;

export const GetLicenseRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: optionalKey(Schema_Array(LicenseRecommendationFilter)),
      accountIds: optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type GetLicenseRecommendationsRequest =
  typeof GetLicenseRecommendationsRequest.Type;

export const ExportRDSDatabaseRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(Schema_Array(Schema_String)),
      filters: optionalKey(Schema_Array(RDSDBRecommendationFilter)),
      fieldsToExport: optionalKey(Schema_Array(ExportableRDSDBField)),
      s3DestinationConfig: S3DestinationConfig,
      fileFormat: optionalKey(FileFormat),
      includeMemberAccounts: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      recommendationPreferences: optionalKey(RecommendationPreferences),
    }),
  );

export type ExportRDSDatabaseRecommendationsRequest =
  typeof ExportRDSDatabaseRecommendationsRequest.Type;

export const GetRDSDatabaseRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      filters: optionalKey(Schema_Array(RDSDBRecommendationFilter)),
      accountIds: optionalKey(Schema_Array(Schema_String)),
      recommendationPreferences: optionalKey(RecommendationPreferences),
    }),
  );

export type GetRDSDatabaseRecommendationsRequest =
  typeof GetRDSDatabaseRecommendationsRequest.Type;

export const GetEnrollmentStatusesForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: optionalKey(Schema_Array(EnrollmentFilter)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      resourceArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      filters: optionalKey(Schema_Array(IdleRecommendationFilter)),
      accountIds: optionalKey(Schema_Array(Schema_String)),
      orderBy: optionalKey(OrderBy),
    }),
);

export type GetIdleRecommendationsRequest =
  typeof GetIdleRecommendationsRequest.Type;

export const RecommendedOptionProjectedMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendedInstanceType: optionalKey(Schema_String),
      rank: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      projectedMetrics: optionalKey(Schema_Array(ProjectedMetric)),
    }).annotate({ identifier: "RecommendedOptionProjectedMetric" }),
  );

export type RecommendedOptionProjectedMetric =
  typeof RecommendedOptionProjectedMetric.Type;

export const ECSServiceRecommendedOptionProjectedMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendedCpuUnits: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      recommendedMemorySize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      projectedMetrics: optionalKey(Schema_Array(ECSServiceProjectedMetric)),
    }).annotate({ identifier: "ECSServiceRecommendedOptionProjectedMetric" }),
  );

export type ECSServiceRecommendedOptionProjectedMetric =
  typeof ECSServiceRecommendedOptionProjectedMetric.Type;

export const UtilizationPreference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricName: optionalKey(CustomizableMetricName),
    metricParameters: optionalKey(CustomizableMetricParameters),
  }).annotate({ identifier: "UtilizationPreference" }),
);

export type UtilizationPreference = typeof UtilizationPreference.Type;

export const RDSDatabaseRecommendedOptionProjectedMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendedDBInstanceClass: optionalKey(Schema_String),
      rank: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      projectedMetrics: optionalKey(Schema_Array(RDSDatabaseProjectedMetric)),
    }).annotate({ identifier: "RDSDatabaseRecommendedOptionProjectedMetric" }),
  );

export type RDSDatabaseRecommendedOptionProjectedMetric =
  typeof RDSDatabaseRecommendedOptionProjectedMetric.Type;

export const EBSEffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsEstimationMode: optionalKey(EBSSavingsEstimationMode),
      lookBackPeriod: optionalKey(LookBackPeriodPreference),
    }).annotate({ identifier: "EBSEffectiveRecommendationPreferences" }),
  );

export type EBSEffectiveRecommendationPreferences =
  typeof EBSEffectiveRecommendationPreferences.Type;

export const ServiceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memory: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    cpu: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    containerConfigurations: optionalKey(Schema_Array(ContainerConfiguration)),
    autoScalingConfiguration: optionalKey(AutoScalingConfiguration),
    taskDefinitionArn: optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceConfiguration" }),
);

export type ServiceConfiguration = typeof ServiceConfiguration.Type;

export const ECSEffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsEstimationMode: optionalKey(ECSSavingsEstimationMode),
      lookBackPeriod: optionalKey(LookBackPeriodPreference),
    }).annotate({ identifier: "ECSEffectiveRecommendationPreferences" }),
  );

export type ECSEffectiveRecommendationPreferences =
  typeof ECSEffectiveRecommendationPreferences.Type;

export const IdleSavingsOpportunity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    savingsOpportunityPercentage: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    estimatedMonthlySavings: optionalKey(IdleEstimatedMonthlySavings),
  }).annotate({ identifier: "IdleSavingsOpportunity" }),
);

export type IdleSavingsOpportunity = typeof IdleSavingsOpportunity.Type;

export const IdleSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsOpportunityPercentage: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: optionalKey(IdleEstimatedMonthlySavings),
    }).annotate({ identifier: "IdleSavingsOpportunityAfterDiscounts" }),
  );

export type IdleSavingsOpportunityAfterDiscounts =
  typeof IdleSavingsOpportunityAfterDiscounts.Type;

export const SavingsOpportunity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    savingsOpportunityPercentage: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    estimatedMonthlySavings: optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "SavingsOpportunity" }),
);

export type SavingsOpportunity = typeof SavingsOpportunity.Type;

export const InferredWorkloadSaving = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inferredWorkloadTypes: optionalKey(Schema_Array(InferredWorkloadType)),
    estimatedMonthlySavings: optionalKey(EstimatedMonthlySavings),
  }).annotate({ identifier: "InferredWorkloadSaving" }),
);

export type InferredWorkloadSaving = typeof InferredWorkloadSaving.Type;

export const AutoScalingGroupSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsOpportunityPercentage: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: optionalKey(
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
    Struct({
      savingsOpportunityPercentage: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: optionalKey(EBSEstimatedMonthlySavings),
    }).annotate({ identifier: "EBSSavingsOpportunityAfterDiscounts" }),
  );

export type EBSSavingsOpportunityAfterDiscounts =
  typeof EBSSavingsOpportunityAfterDiscounts.Type;

export const InstanceSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsOpportunityPercentage: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: optionalKey(InstanceEstimatedMonthlySavings),
    }).annotate({ identifier: "InstanceSavingsOpportunityAfterDiscounts" }),
  );

export type InstanceSavingsOpportunityAfterDiscounts =
  typeof InstanceSavingsOpportunityAfterDiscounts.Type;

export const ECSSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsOpportunityPercentage: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: optionalKey(ECSEstimatedMonthlySavings),
    }).annotate({ identifier: "ECSSavingsOpportunityAfterDiscounts" }),
  );

export type ECSSavingsOpportunityAfterDiscounts =
  typeof ECSSavingsOpportunityAfterDiscounts.Type;

export const LambdaSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsOpportunityPercentage: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: optionalKey(LambdaEstimatedMonthlySavings),
    }).annotate({ identifier: "LambdaSavingsOpportunityAfterDiscounts" }),
  );

export type LambdaSavingsOpportunityAfterDiscounts =
  typeof LambdaSavingsOpportunityAfterDiscounts.Type;

export const RDSInstanceSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsOpportunityPercentage: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: optionalKey(RDSInstanceEstimatedMonthlySavings),
    }).annotate({ identifier: "RDSInstanceSavingsOpportunityAfterDiscounts" }),
  );

export type RDSInstanceSavingsOpportunityAfterDiscounts =
  typeof RDSInstanceSavingsOpportunityAfterDiscounts.Type;

export const RDSStorageSavingsOpportunityAfterDiscounts =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsOpportunityPercentage: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      estimatedMonthlySavings: optionalKey(RDSStorageEstimatedMonthlySavings),
    }).annotate({ identifier: "RDSStorageSavingsOpportunityAfterDiscounts" }),
  );

export type RDSStorageSavingsOpportunityAfterDiscounts =
  typeof RDSStorageSavingsOpportunityAfterDiscounts.Type;

export const LambdaEffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      savingsEstimationMode: optionalKey(LambdaSavingsEstimationMode),
    }).annotate({ identifier: "LambdaEffectiveRecommendationPreferences" }),
  );

export type LambdaEffectiveRecommendationPreferences =
  typeof LambdaEffectiveRecommendationPreferences.Type;

export const LicenseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    numberOfCores: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    instanceType: optionalKey(Schema_String),
    operatingSystem: optionalKey(Schema_String),
    licenseEdition: optionalKey(LicenseEdition),
    licenseName: optionalKey(LicenseName),
    licenseModel: optionalKey(LicenseModel),
    licenseVersion: optionalKey(Schema_String),
    metricsSource: optionalKey(Schema_Array(MetricSource)),
  }).annotate({ identifier: "LicenseConfiguration" }),
);

export type LicenseConfiguration = typeof LicenseConfiguration.Type;

export const RDSEffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cpuVendorArchitectures: optionalKey(Schema_Array(CpuVendorArchitecture)),
      enhancedInfrastructureMetrics: optionalKey(EnhancedInfrastructureMetrics),
      lookBackPeriod: optionalKey(LookBackPeriodPreference),
      savingsEstimationMode: optionalKey(RDSSavingsEstimationMode),
    }).annotate({ identifier: "RDSEffectiveRecommendationPreferences" }),
  );

export type RDSEffectiveRecommendationPreferences =
  typeof RDSEffectiveRecommendationPreferences.Type;

export const Summary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Finding),
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    reasonCodeSummaries: optionalKey(Schema_Array(ReasonCodeSummary)),
  }).annotate({ identifier: "Summary" }),
);

export type Summary = typeof Summary.Type;

export const DescribeRecommendationExportJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationExportJobs: optionalKey(
        Schema_Array(RecommendationExportJob),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeRecommendationExportJobsResponse =
  typeof DescribeRecommendationExportJobsResponse.Type;

export const GetEC2RecommendationProjectedMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendedOptionProjectedMetrics: optionalKey(
        Schema_Array(RecommendedOptionProjectedMetric),
      ),
    }),
  );

export type GetEC2RecommendationProjectedMetricsResponse =
  typeof GetEC2RecommendationProjectedMetricsResponse.Type;

export const GetECSServiceRecommendationProjectedMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendedOptionProjectedMetrics: optionalKey(
        Schema_Array(ECSServiceRecommendedOptionProjectedMetric),
      ),
    }),
  );

export type GetECSServiceRecommendationProjectedMetricsResponse =
  typeof GetECSServiceRecommendationProjectedMetricsResponse.Type;

export const GetEffectiveRecommendationPreferencesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      enhancedInfrastructureMetrics: optionalKey(EnhancedInfrastructureMetrics),
      externalMetricsPreference: optionalKey(ExternalMetricsPreference),
      lookBackPeriod: optionalKey(LookBackPeriodPreference),
      utilizationPreferences: optionalKey(Schema_Array(UtilizationPreference)),
      preferredResources: optionalKey(Schema_Array(EffectivePreferredResource)),
    }),
  );

export type GetEffectiveRecommendationPreferencesResponse =
  typeof GetEffectiveRecommendationPreferencesResponse.Type;

export const PutRecommendationPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceType: ResourceType,
      scope: optionalKey(Scope),
      enhancedInfrastructureMetrics: optionalKey(EnhancedInfrastructureMetrics),
      inferredWorkloadTypes: optionalKey(InferredWorkloadTypesPreference),
      externalMetricsPreference: optionalKey(ExternalMetricsPreference),
      lookBackPeriod: optionalKey(LookBackPeriodPreference),
      utilizationPreferences: optionalKey(Schema_Array(UtilizationPreference)),
      preferredResources: optionalKey(Schema_Array(PreferredResource)),
      savingsEstimationMode: optionalKey(SavingsEstimationMode),
    }),
  );

export type PutRecommendationPreferencesRequest =
  typeof PutRecommendationPreferencesRequest.Type;

export const RecommendationPreferencesDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scope: optionalKey(Scope),
      resourceType: optionalKey(ResourceType),
      enhancedInfrastructureMetrics: optionalKey(EnhancedInfrastructureMetrics),
      inferredWorkloadTypes: optionalKey(InferredWorkloadTypesPreference),
      externalMetricsPreference: optionalKey(ExternalMetricsPreference),
      lookBackPeriod: optionalKey(LookBackPeriodPreference),
      utilizationPreferences: optionalKey(Schema_Array(UtilizationPreference)),
      preferredResources: optionalKey(Schema_Array(EffectivePreferredResource)),
      savingsEstimationMode: optionalKey(SavingsEstimationMode),
    }).annotate({ identifier: "RecommendationPreferencesDetail" }),
);

export type RecommendationPreferencesDetail =
  typeof RecommendationPreferencesDetail.Type;

export const EffectiveRecommendationPreferences =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cpuVendorArchitectures: optionalKey(Schema_Array(CpuVendorArchitecture)),
      enhancedInfrastructureMetrics: optionalKey(EnhancedInfrastructureMetrics),
      inferredWorkloadTypes: optionalKey(InferredWorkloadTypesPreference),
      externalMetricsPreference: optionalKey(ExternalMetricsPreference),
      lookBackPeriod: optionalKey(LookBackPeriodPreference),
      utilizationPreferences: optionalKey(Schema_Array(UtilizationPreference)),
      preferredResources: optionalKey(Schema_Array(EffectivePreferredResource)),
      savingsEstimationMode: optionalKey(InstanceSavingsEstimationMode),
    }).annotate({ identifier: "EffectiveRecommendationPreferences" }),
  );

export type EffectiveRecommendationPreferences =
  typeof EffectiveRecommendationPreferences.Type;

export const GetRDSDatabaseRecommendationProjectedMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendedOptionProjectedMetrics: optionalKey(
        Schema_Array(RDSDatabaseRecommendedOptionProjectedMetric),
      ),
    }),
  );

export type GetRDSDatabaseRecommendationProjectedMetricsResponse =
  typeof GetRDSDatabaseRecommendationProjectedMetricsResponse.Type;

export const IdleRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(Schema_String),
    resourceId: optionalKey(Schema_String),
    resourceType: optionalKey(IdleRecommendationResourceType),
    accountId: optionalKey(Schema_String),
    finding: optionalKey(IdleFinding),
    findingDescription: optionalKey(Schema_String),
    savingsOpportunity: optionalKey(IdleSavingsOpportunity),
    savingsOpportunityAfterDiscounts: optionalKey(
      IdleSavingsOpportunityAfterDiscounts,
    ),
    utilizationMetrics: optionalKey(Schema_Array(IdleUtilizationMetric)),
    lookBackPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    lastRefreshTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "IdleRecommendation" }),
);

export type IdleRecommendation = typeof IdleRecommendation.Type;

export const LicenseRecommendationOption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      rank: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      operatingSystem: optionalKey(Schema_String),
      licenseEdition: optionalKey(LicenseEdition),
      licenseModel: optionalKey(LicenseModel),
      savingsOpportunity: optionalKey(SavingsOpportunity),
    }).annotate({ identifier: "LicenseRecommendationOption" }),
);

export type LicenseRecommendationOption =
  typeof LicenseRecommendationOption.Type;

export const AutoScalingGroupRecommendationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configuration: optionalKey(AutoScalingGroupConfiguration),
      instanceGpuInfo: optionalKey(GpuInfo),
      projectedUtilizationMetrics: optionalKey(Schema_Array(UtilizationMetric)),
      performanceRisk: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
      rank: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      savingsOpportunity: optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: optionalKey(
        AutoScalingGroupSavingsOpportunityAfterDiscounts,
      ),
      migrationEffort: optionalKey(MigrationEffort),
    }).annotate({ identifier: "AutoScalingGroupRecommendationOption" }),
  );

export type AutoScalingGroupRecommendationOption =
  typeof AutoScalingGroupRecommendationOption.Type;

export const VolumeRecommendationOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configuration: optionalKey(VolumeConfiguration),
    performanceRisk: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(4).annotate({
          expected: "a value less than or equal to 4",
        }),
      ),
    ),
    rank: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    savingsOpportunity: optionalKey(SavingsOpportunity),
    savingsOpportunityAfterDiscounts: optionalKey(
      EBSSavingsOpportunityAfterDiscounts,
    ),
  }).annotate({ identifier: "VolumeRecommendationOption" }),
);

export type VolumeRecommendationOption = typeof VolumeRecommendationOption.Type;

export const InstanceRecommendationOption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceType: optionalKey(Schema_String),
      instanceGpuInfo: optionalKey(GpuInfo),
      projectedUtilizationMetrics: optionalKey(Schema_Array(UtilizationMetric)),
      platformDifferences: optionalKey(Schema_Array(PlatformDifference)),
      performanceRisk: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
      rank: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      savingsOpportunity: optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: optionalKey(
        InstanceSavingsOpportunityAfterDiscounts,
      ),
      migrationEffort: optionalKey(MigrationEffort),
    }).annotate({ identifier: "InstanceRecommendationOption" }),
);

export type InstanceRecommendationOption =
  typeof InstanceRecommendationOption.Type;

export const ECSServiceRecommendationOption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      memory: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      cpu: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      savingsOpportunity: optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: optionalKey(
        ECSSavingsOpportunityAfterDiscounts,
      ),
      projectedUtilizationMetrics: optionalKey(
        Schema_Array(ECSServiceProjectedUtilizationMetric),
      ),
      containerRecommendations: optionalKey(
        Schema_Array(ContainerRecommendation),
      ),
    }).annotate({ identifier: "ECSServiceRecommendationOption" }),
);

export type ECSServiceRecommendationOption =
  typeof ECSServiceRecommendationOption.Type;

export const LambdaFunctionMemoryRecommendationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rank: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      memorySize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      projectedUtilizationMetrics: optionalKey(
        Schema_Array(LambdaFunctionMemoryProjectedMetric),
      ),
      savingsOpportunity: optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: optionalKey(
        LambdaSavingsOpportunityAfterDiscounts,
      ),
    }).annotate({ identifier: "LambdaFunctionMemoryRecommendationOption" }),
  );

export type LambdaFunctionMemoryRecommendationOption =
  typeof LambdaFunctionMemoryRecommendationOption.Type;

export const RDSDBInstanceRecommendationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dbInstanceClass: optionalKey(Schema_String),
      projectedUtilizationMetrics: optionalKey(
        Schema_Array(RDSDBUtilizationMetric),
      ),
      performanceRisk: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
      rank: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      savingsOpportunity: optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: optionalKey(
        RDSInstanceSavingsOpportunityAfterDiscounts,
      ),
    }).annotate({ identifier: "RDSDBInstanceRecommendationOption" }),
  );

export type RDSDBInstanceRecommendationOption =
  typeof RDSDBInstanceRecommendationOption.Type;

export const RDSDBStorageRecommendationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storageConfiguration: optionalKey(DBStorageConfiguration),
      rank: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      savingsOpportunity: optionalKey(SavingsOpportunity),
      savingsOpportunityAfterDiscounts: optionalKey(
        RDSStorageSavingsOpportunityAfterDiscounts,
      ),
      estimatedMonthlyVolumeIOPsCostVariation: optionalKey(
        RDSEstimatedMonthlyVolumeIOPsCostVariation,
      ),
    }).annotate({ identifier: "RDSDBStorageRecommendationOption" }),
  );

export type RDSDBStorageRecommendationOption =
  typeof RDSDBStorageRecommendationOption.Type;

export const RecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    summaries: optionalKey(Schema_Array(Summary)),
    idleSummaries: optionalKey(Schema_Array(IdleSummary)),
    recommendationResourceType: optionalKey(RecommendationSourceType),
    accountId: optionalKey(Schema_String),
    savingsOpportunity: optionalKey(SavingsOpportunity),
    idleSavingsOpportunity: optionalKey(SavingsOpportunity),
    aggregatedSavingsOpportunity: optionalKey(SavingsOpportunity),
    currentPerformanceRiskRatings: optionalKey(CurrentPerformanceRiskRatings),
    inferredWorkloadSavings: optionalKey(Schema_Array(InferredWorkloadSaving)),
  }).annotate({ identifier: "RecommendationSummary" }),
);

export type RecommendationSummary = typeof RecommendationSummary.Type;

export const GetRecommendationPreferencesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      recommendationPreferencesDetails: optionalKey(
        Schema_Array(RecommendationPreferencesDetail),
      ),
    }),
  );

export type GetRecommendationPreferencesResponse =
  typeof GetRecommendationPreferencesResponse.Type;

export const GetIdleRecommendationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(Schema_String),
      idleRecommendations: optionalKey(Schema_Array(IdleRecommendation)),
      errors: optionalKey(Schema_Array(IdleRecommendationError)),
    }),
);

export type GetIdleRecommendationsResponse =
  typeof GetIdleRecommendationsResponse.Type;

export const LicenseRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(Schema_String),
    accountId: optionalKey(Schema_String),
    currentLicenseConfiguration: optionalKey(LicenseConfiguration),
    lookbackPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    lastRefreshTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    finding: optionalKey(LicenseFinding),
    findingReasonCodes: optionalKey(Schema_Array(LicenseFindingReasonCode)),
    licenseRecommendationOptions: optionalKey(
      Schema_Array(LicenseRecommendationOption),
    ),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "LicenseRecommendation" }),
);

export type LicenseRecommendation = typeof LicenseRecommendation.Type;

export const AutoScalingGroupRecommendation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: optionalKey(Schema_String),
      autoScalingGroupArn: optionalKey(Schema_String),
      autoScalingGroupName: optionalKey(Schema_String),
      finding: optionalKey(Finding),
      utilizationMetrics: optionalKey(Schema_Array(UtilizationMetric)),
      lookBackPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      currentConfiguration: optionalKey(AutoScalingGroupConfiguration),
      currentInstanceGpuInfo: optionalKey(GpuInfo),
      recommendationOptions: optionalKey(
        Schema_Array(AutoScalingGroupRecommendationOption),
      ),
      lastRefreshTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      currentPerformanceRisk: optionalKey(CurrentPerformanceRisk),
      effectiveRecommendationPreferences: optionalKey(
        EffectiveRecommendationPreferences,
      ),
      inferredWorkloadTypes: optionalKey(Schema_Array(InferredWorkloadType)),
    }).annotate({ identifier: "AutoScalingGroupRecommendation" }),
);

export type AutoScalingGroupRecommendation =
  typeof AutoScalingGroupRecommendation.Type;

export const VolumeRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    volumeArn: optionalKey(Schema_String),
    accountId: optionalKey(Schema_String),
    currentConfiguration: optionalKey(VolumeConfiguration),
    finding: optionalKey(EBSFinding),
    utilizationMetrics: optionalKey(Schema_Array(EBSUtilizationMetric)),
    lookBackPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    volumeRecommendationOptions: optionalKey(
      Schema_Array(VolumeRecommendationOption),
    ),
    lastRefreshTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentPerformanceRisk: optionalKey(CurrentPerformanceRisk),
    effectiveRecommendationPreferences: optionalKey(
      EBSEffectiveRecommendationPreferences,
    ),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "VolumeRecommendation" }),
);

export type VolumeRecommendation = typeof VolumeRecommendation.Type;

export const InstanceRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceArn: optionalKey(Schema_String),
    accountId: optionalKey(Schema_String),
    instanceName: optionalKey(Schema_String),
    currentInstanceType: optionalKey(Schema_String),
    finding: optionalKey(Finding),
    findingReasonCodes: optionalKey(
      Schema_Array(InstanceRecommendationFindingReasonCode),
    ),
    utilizationMetrics: optionalKey(Schema_Array(UtilizationMetric)),
    lookBackPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    recommendationOptions: optionalKey(
      Schema_Array(InstanceRecommendationOption),
    ),
    recommendationSources: optionalKey(Schema_Array(RecommendationSource)),
    lastRefreshTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentPerformanceRisk: optionalKey(CurrentPerformanceRisk),
    effectiveRecommendationPreferences: optionalKey(
      EffectiveRecommendationPreferences,
    ),
    inferredWorkloadTypes: optionalKey(Schema_Array(InferredWorkloadType)),
    instanceState: optionalKey(InstanceState),
    tags: optionalKey(Schema_Array(Tag)),
    externalMetricStatus: optionalKey(ExternalMetricStatus),
    currentInstanceGpuInfo: optionalKey(GpuInfo),
    idle: optionalKey(InstanceIdle),
  }).annotate({ identifier: "InstanceRecommendation" }),
);

export type InstanceRecommendation = typeof InstanceRecommendation.Type;

export const ECSServiceRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: optionalKey(Schema_String),
    accountId: optionalKey(Schema_String),
    currentServiceConfiguration: optionalKey(ServiceConfiguration),
    utilizationMetrics: optionalKey(Schema_Array(ECSServiceUtilizationMetric)),
    lookbackPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    launchType: optionalKey(ECSServiceLaunchType),
    lastRefreshTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    finding: optionalKey(ECSServiceRecommendationFinding),
    findingReasonCodes: optionalKey(
      Schema_Array(ECSServiceRecommendationFindingReasonCode),
    ),
    serviceRecommendationOptions: optionalKey(
      Schema_Array(ECSServiceRecommendationOption),
    ),
    currentPerformanceRisk: optionalKey(CurrentPerformanceRisk),
    effectiveRecommendationPreferences: optionalKey(
      ECSEffectiveRecommendationPreferences,
    ),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "ECSServiceRecommendation" }),
);

export type ECSServiceRecommendation = typeof ECSServiceRecommendation.Type;

export const LambdaFunctionRecommendation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      functionArn: optionalKey(Schema_String),
      functionVersion: optionalKey(Schema_String),
      accountId: optionalKey(Schema_String),
      currentMemorySize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      numberOfInvocations: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      utilizationMetrics: optionalKey(
        Schema_Array(LambdaFunctionUtilizationMetric),
      ),
      lookbackPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      lastRefreshTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      finding: optionalKey(LambdaFunctionRecommendationFinding),
      findingReasonCodes: optionalKey(
        Schema_Array(LambdaFunctionRecommendationFindingReasonCode),
      ),
      memorySizeRecommendationOptions: optionalKey(
        Schema_Array(LambdaFunctionMemoryRecommendationOption),
      ),
      currentPerformanceRisk: optionalKey(CurrentPerformanceRisk),
      effectiveRecommendationPreferences: optionalKey(
        LambdaEffectiveRecommendationPreferences,
      ),
      tags: optionalKey(Schema_Array(Tag)),
    }).annotate({ identifier: "LambdaFunctionRecommendation" }),
);

export type LambdaFunctionRecommendation =
  typeof LambdaFunctionRecommendation.Type;

export const RDSDBRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(Schema_String),
    accountId: optionalKey(Schema_String),
    engine: optionalKey(Schema_String),
    engineVersion: optionalKey(Schema_String),
    promotionTier: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    currentDBInstanceClass: optionalKey(Schema_String),
    currentStorageConfiguration: optionalKey(DBStorageConfiguration),
    dbClusterIdentifier: optionalKey(Schema_String),
    idle: optionalKey(Idle),
    instanceFinding: optionalKey(RDSInstanceFinding),
    storageFinding: optionalKey(RDSStorageFinding),
    instanceFindingReasonCodes: optionalKey(
      Schema_Array(RDSInstanceFindingReasonCode),
    ),
    currentInstancePerformanceRisk: optionalKey(
      RDSCurrentInstancePerformanceRisk,
    ),
    currentStorageEstimatedMonthlyVolumeIOPsCostVariation: optionalKey(
      RDSEstimatedMonthlyVolumeIOPsCostVariation,
    ),
    storageFindingReasonCodes: optionalKey(
      Schema_Array(RDSStorageFindingReasonCode),
    ),
    instanceRecommendationOptions: optionalKey(
      Schema_Array(RDSDBInstanceRecommendationOption),
    ),
    storageRecommendationOptions: optionalKey(
      Schema_Array(RDSDBStorageRecommendationOption),
    ),
    utilizationMetrics: optionalKey(Schema_Array(RDSDBUtilizationMetric)),
    effectiveRecommendationPreferences: optionalKey(
      RDSEffectiveRecommendationPreferences,
    ),
    lookbackPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    lastRefreshTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "RDSDBRecommendation" }),
);

export type RDSDBRecommendation = typeof RDSDBRecommendation.Type;

export const GetRecommendationSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      recommendationSummaries: optionalKey(Schema_Array(RecommendationSummary)),
    }),
  );

export type GetRecommendationSummariesResponse =
  typeof GetRecommendationSummariesResponse.Type;

export const GetLicenseRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      licenseRecommendations: optionalKey(Schema_Array(LicenseRecommendation)),
      errors: optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetLicenseRecommendationsResponse =
  typeof GetLicenseRecommendationsResponse.Type;

export const GetAutoScalingGroupRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      autoScalingGroupRecommendations: optionalKey(
        Schema_Array(AutoScalingGroupRecommendation),
      ),
      errors: optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetAutoScalingGroupRecommendationsResponse =
  typeof GetAutoScalingGroupRecommendationsResponse.Type;

export const GetEBSVolumeRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      volumeRecommendations: optionalKey(Schema_Array(VolumeRecommendation)),
      errors: optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetEBSVolumeRecommendationsResponse =
  typeof GetEBSVolumeRecommendationsResponse.Type;

export const GetEC2InstanceRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      instanceRecommendations: optionalKey(
        Schema_Array(InstanceRecommendation),
      ),
      errors: optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetEC2InstanceRecommendationsResponse =
  typeof GetEC2InstanceRecommendationsResponse.Type;

export const GetECSServiceRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      ecsServiceRecommendations: optionalKey(
        Schema_Array(ECSServiceRecommendation),
      ),
      errors: optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetECSServiceRecommendationsResponse =
  typeof GetECSServiceRecommendationsResponse.Type;

export const GetLambdaFunctionRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      lambdaFunctionRecommendations: optionalKey(
        Schema_Array(LambdaFunctionRecommendation),
      ),
    }),
  );

export type GetLambdaFunctionRecommendationsResponse =
  typeof GetLambdaFunctionRecommendationsResponse.Type;

export const GetRDSDatabaseRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      rdsDBRecommendations: optionalKey(Schema_Array(RDSDBRecommendation)),
      errors: optionalKey(Schema_Array(GetRecommendationError)),
    }),
  );

export type GetRDSDatabaseRecommendationsResponse =
  typeof GetRDSDatabaseRecommendationsResponse.Type;
