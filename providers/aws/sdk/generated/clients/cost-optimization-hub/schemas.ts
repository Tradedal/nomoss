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
  isMaxLength as Schema_isMaxLength,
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
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

export const GetPreferencesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetPreferencesRequest = typeof GetPreferencesRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const GetRecommendationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationId: Schema_String,
  }),
);

export type GetRecommendationRequest = typeof GetRecommendationRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const UpdateEnrollmentStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(Schema_String),
    }),
);

export type UpdateEnrollmentStatusResponse =
  typeof UpdateEnrollmentStatusResponse.Type;

export const SavingsEstimationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BeforeDiscounts"),
    Schema_Literal("AfterDiscounts"),
  ]).annotate({ identifier: "SavingsEstimationMode" }),
);

export type SavingsEstimationMode = typeof SavingsEstimationMode.Type;

export const MemberAccountDiscountVisibility = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("All"), Schema_Literal("None")]).annotate({
      identifier: "MemberAccountDiscountVisibility",
    }),
);

export type MemberAccountDiscountVisibility =
  typeof MemberAccountDiscountVisibility.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FieldValidationFailed"),
    Schema_Literal("Other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldName: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionDetail" }),
);

export type ValidationExceptionDetail = typeof ValidationExceptionDetail.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Ec2Instance"),
    Schema_Literal("LambdaFunction"),
    Schema_Literal("EbsVolume"),
    Schema_Literal("EcsService"),
    Schema_Literal("Ec2AutoScalingGroup"),
    Schema_Literal("Ec2InstanceSavingsPlans"),
    Schema_Literal("ComputeSavingsPlans"),
    Schema_Literal("SageMakerSavingsPlans"),
    Schema_Literal("Ec2ReservedInstances"),
    Schema_Literal("RdsReservedInstances"),
    Schema_Literal("OpenSearchReservedInstances"),
    Schema_Literal("RedshiftReservedInstances"),
    Schema_Literal("ElastiCacheReservedInstances"),
    Schema_Literal("RdsDbInstanceStorage"),
    Schema_Literal("RdsDbInstance"),
    Schema_Literal("AuroraDbClusterStorage"),
    Schema_Literal("DynamoDbReservedCapacity"),
    Schema_Literal("MemoryDbReservedInstances"),
    Schema_Literal("NatGateway"),
    Schema_Literal("DynamoDBTable"),
    Schema_Literal("ElastiCacheCluster"),
    Schema_Literal("MemoryDBCluster"),
    Schema_Literal("DocumentDBCluster"),
    Schema_Literal("WorkSpaces"),
    Schema_Literal("SageMakerEndpoint"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ComputeOptimizer"),
    Schema_Literal("CostExplorer"),
  ]).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const ImplementationEffort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VeryLow"),
    Schema_Literal("Low"),
    Schema_Literal("Medium"),
    Schema_Literal("High"),
    Schema_Literal("VeryHigh"),
  ]).annotate({ identifier: "ImplementationEffort" }),
);

export type ImplementationEffort = typeof ImplementationEffort.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Rightsize"),
    Schema_Literal("Stop"),
    Schema_Literal("Upgrade"),
    Schema_Literal("PurchaseSavingsPlans"),
    Schema_Literal("PurchaseReservedInstances"),
    Schema_Literal("MigrateToGraviton"),
    Schema_Literal("Delete"),
    Schema_Literal("ScaleIn"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(Schema_String),
    value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const GranularityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Daily"), Schema_Literal("Monthly")]).annotate({
    identifier: "GranularityType",
  }),
);

export type GranularityType = typeof GranularityType.Type;

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Schema_String,
    end: Schema_String,
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = typeof TimePeriod.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const SummaryMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SavingsPercentage").annotate({
    identifier: "SummaryMetrics",
  }),
);

export type SummaryMetrics = typeof SummaryMetrics.Type;

export const RecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    group: Schema_optionalKey(Schema_String),
    estimatedMonthlySavings: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    recommendationCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "RecommendationSummary" }),
);

export type RecommendationSummary = typeof RecommendationSummary.Type;

export const SummaryMetricsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsPercentage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SummaryMetricsResult" }),
);

export type SummaryMetricsResult = typeof SummaryMetricsResult.Type;

export const EnrollmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Active"), Schema_Literal("Inactive")]).annotate(
    { identifier: "EnrollmentStatus" },
  ),
);

export type EnrollmentStatus = typeof EnrollmentStatus.Type;

export const Term = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OneYear"),
    Schema_Literal("ThreeYears"),
  ]).annotate({ identifier: "Term" }),
);

export type Term = typeof Term.Type;

export const PaymentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AllUpfront"),
    Schema_Literal("PartialUpfront"),
    Schema_Literal("NoUpfront"),
  ]).annotate({ identifier: "PaymentOption" }),
);

export type PaymentOption = typeof PaymentOption.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Asc"), Schema_Literal("Desc")]).annotate({
    identifier: "Order",
  }),
);

export type Order = typeof Order.Type;

export const MetricsByTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    score: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    savings: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    spend: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    timestamp: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MetricsByTime" }),
);

export type MetricsByTime = typeof MetricsByTime.Type;

export const Ec2ReservedInstancesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      service: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      reservedInstancesRegion: Schema_optionalKey(Schema_String),
      upfrontCost: Schema_optionalKey(Schema_String),
      monthlyRecurringCost: Schema_optionalKey(Schema_String),
      normalizedUnitsToPurchase: Schema_optionalKey(Schema_String),
      numberOfInstancesToPurchase: Schema_optionalKey(Schema_String),
      offeringClass: Schema_optionalKey(Schema_String),
      instanceFamily: Schema_optionalKey(Schema_String),
      instanceType: Schema_optionalKey(Schema_String),
      currentGeneration: Schema_optionalKey(Schema_String),
      platform: Schema_optionalKey(Schema_String),
      tenancy: Schema_optionalKey(Schema_String),
      sizeFlexEligible: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "Ec2ReservedInstancesConfiguration" }),
  );

export type Ec2ReservedInstancesConfiguration =
  typeof Ec2ReservedInstancesConfiguration.Type;

export const RdsReservedInstancesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      service: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      reservedInstancesRegion: Schema_optionalKey(Schema_String),
      upfrontCost: Schema_optionalKey(Schema_String),
      monthlyRecurringCost: Schema_optionalKey(Schema_String),
      normalizedUnitsToPurchase: Schema_optionalKey(Schema_String),
      numberOfInstancesToPurchase: Schema_optionalKey(Schema_String),
      instanceFamily: Schema_optionalKey(Schema_String),
      instanceType: Schema_optionalKey(Schema_String),
      sizeFlexEligible: Schema_optionalKey(Schema_Boolean),
      currentGeneration: Schema_optionalKey(Schema_String),
      licenseModel: Schema_optionalKey(Schema_String),
      databaseEdition: Schema_optionalKey(Schema_String),
      databaseEngine: Schema_optionalKey(Schema_String),
      deploymentOption: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RdsReservedInstancesConfiguration" }),
  );

export type RdsReservedInstancesConfiguration =
  typeof RdsReservedInstancesConfiguration.Type;

export const ElastiCacheReservedInstancesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      service: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      reservedInstancesRegion: Schema_optionalKey(Schema_String),
      upfrontCost: Schema_optionalKey(Schema_String),
      monthlyRecurringCost: Schema_optionalKey(Schema_String),
      normalizedUnitsToPurchase: Schema_optionalKey(Schema_String),
      numberOfInstancesToPurchase: Schema_optionalKey(Schema_String),
      instanceFamily: Schema_optionalKey(Schema_String),
      instanceType: Schema_optionalKey(Schema_String),
      currentGeneration: Schema_optionalKey(Schema_String),
      sizeFlexEligible: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ElastiCacheReservedInstancesConfiguration" }),
  );

export type ElastiCacheReservedInstancesConfiguration =
  typeof ElastiCacheReservedInstancesConfiguration.Type;

export const OpenSearchReservedInstancesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      service: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      reservedInstancesRegion: Schema_optionalKey(Schema_String),
      upfrontCost: Schema_optionalKey(Schema_String),
      monthlyRecurringCost: Schema_optionalKey(Schema_String),
      normalizedUnitsToPurchase: Schema_optionalKey(Schema_String),
      numberOfInstancesToPurchase: Schema_optionalKey(Schema_String),
      instanceType: Schema_optionalKey(Schema_String),
      currentGeneration: Schema_optionalKey(Schema_String),
      sizeFlexEligible: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "OpenSearchReservedInstancesConfiguration" }),
  );

export type OpenSearchReservedInstancesConfiguration =
  typeof OpenSearchReservedInstancesConfiguration.Type;

export const RedshiftReservedInstancesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      service: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      reservedInstancesRegion: Schema_optionalKey(Schema_String),
      upfrontCost: Schema_optionalKey(Schema_String),
      monthlyRecurringCost: Schema_optionalKey(Schema_String),
      normalizedUnitsToPurchase: Schema_optionalKey(Schema_String),
      numberOfInstancesToPurchase: Schema_optionalKey(Schema_String),
      instanceFamily: Schema_optionalKey(Schema_String),
      instanceType: Schema_optionalKey(Schema_String),
      sizeFlexEligible: Schema_optionalKey(Schema_Boolean),
      currentGeneration: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RedshiftReservedInstancesConfiguration" }),
  );

export type RedshiftReservedInstancesConfiguration =
  typeof RedshiftReservedInstancesConfiguration.Type;

export const Ec2InstanceSavingsPlansConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      hourlyCommitment: Schema_optionalKey(Schema_String),
      instanceFamily: Schema_optionalKey(Schema_String),
      savingsPlansRegion: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Ec2InstanceSavingsPlansConfiguration" }),
  );

export type Ec2InstanceSavingsPlansConfiguration =
  typeof Ec2InstanceSavingsPlansConfiguration.Type;

export const ComputeSavingsPlansConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      hourlyCommitment: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ComputeSavingsPlansConfiguration" }),
  );

export type ComputeSavingsPlansConfiguration =
  typeof ComputeSavingsPlansConfiguration.Type;

export const SageMakerSavingsPlansConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      hourlyCommitment: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SageMakerSavingsPlansConfiguration" }),
  );

export type SageMakerSavingsPlansConfiguration =
  typeof SageMakerSavingsPlansConfiguration.Type;

export const RdsDbInstanceStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageType: Schema_optionalKey(Schema_String),
      allocatedStorageInGb: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      iops: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      storageThroughput: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "RdsDbInstanceStorageConfiguration" }),
  );

export type RdsDbInstanceStorageConfiguration =
  typeof RdsDbInstanceStorageConfiguration.Type;

export const AuroraDbClusterStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageType: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AuroraDbClusterStorageConfiguration" }),
  );

export type AuroraDbClusterStorageConfiguration =
  typeof AuroraDbClusterStorageConfiguration.Type;

export const DynamoDbReservedCapacityConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      service: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      reservedInstancesRegion: Schema_optionalKey(Schema_String),
      upfrontCost: Schema_optionalKey(Schema_String),
      monthlyRecurringCost: Schema_optionalKey(Schema_String),
      numberOfCapacityUnitsToPurchase: Schema_optionalKey(Schema_String),
      capacityUnits: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DynamoDbReservedCapacityConfiguration" }),
  );

export type DynamoDbReservedCapacityConfiguration =
  typeof DynamoDbReservedCapacityConfiguration.Type;

export const MemoryDbReservedInstancesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountScope: Schema_optionalKey(Schema_String),
      service: Schema_optionalKey(Schema_String),
      term: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      reservedInstancesRegion: Schema_optionalKey(Schema_String),
      upfrontCost: Schema_optionalKey(Schema_String),
      monthlyRecurringCost: Schema_optionalKey(Schema_String),
      normalizedUnitsToPurchase: Schema_optionalKey(Schema_String),
      numberOfInstancesToPurchase: Schema_optionalKey(Schema_String),
      instanceType: Schema_optionalKey(Schema_String),
      instanceFamily: Schema_optionalKey(Schema_String),
      sizeFlexEligible: Schema_optionalKey(Schema_Boolean),
      currentGeneration: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "MemoryDbReservedInstancesConfiguration" }),
  );

export type MemoryDbReservedInstancesConfiguration =
  typeof MemoryDbReservedInstancesConfiguration.Type;

export const NatGatewayConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeConnectionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    packetsInFromSource: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    packetsInFromDestination: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "NatGatewayConfiguration" }),
);

export type NatGatewayConfiguration = typeof NatGatewayConfiguration.Type;

export const ComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vCpu: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    memorySizeInMB: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    architecture: Schema_optionalKey(Schema_String),
    platform: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ComputeConfiguration" }),
);

export type ComputeConfiguration = typeof ComputeConfiguration.Type;

export const Usage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usageType: Schema_optionalKey(Schema_String),
    usageAmount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    operation: Schema_optionalKey(Schema_String),
    productCode: Schema_optionalKey(Schema_String),
    unit: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Usage" }),
);

export type Usage = typeof Usage.Type;

export const InstanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "InstanceConfiguration" }),
);

export type InstanceConfiguration = typeof InstanceConfiguration.Type;

export const StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(Schema_String),
    sizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "StorageConfiguration" }),
);

export type StorageConfiguration = typeof StorageConfiguration.Type;

export const BlockStoragePerformanceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      iops: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      throughput: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "BlockStoragePerformanceConfiguration" }),
  );

export type BlockStoragePerformanceConfiguration =
  typeof BlockStoragePerformanceConfiguration.Type;

export const MixedInstanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MixedInstanceConfiguration" }),
);

export type MixedInstanceConfiguration = typeof MixedInstanceConfiguration.Type;

export const Ec2AutoScalingGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SingleInstanceType"),
    Schema_Literal("MixedInstanceTypes"),
  ]).annotate({ identifier: "Ec2AutoScalingGroupType" }),
);

export type Ec2AutoScalingGroupType = typeof Ec2AutoScalingGroupType.Type;

export const AllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Prioritized"),
    Schema_Literal("LowestPrice"),
  ]).annotate({ identifier: "AllocationStrategy" }),
);

export type AllocationStrategy = typeof AllocationStrategy.Type;

export const ReservedInstancesPricing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    estimatedOnDemandCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    monthlyReservationEligibleCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    savingsPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlyAmortizedReservationCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReservedInstancesPricing" }),
);

export type ReservedInstancesPricing = typeof ReservedInstancesPricing.Type;

export const SavingsPlansPricing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monthlySavingsPlansEligibleCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlyCommitment: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    savingsPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedOnDemandCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SavingsPlansPricing" }),
);

export type SavingsPlansPricing = typeof SavingsPlansPricing.Type;

export const DbInstanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbInstanceClass: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DbInstanceConfiguration" }),
);

export type DbInstanceConfiguration = typeof DbInstanceConfiguration.Type;

export const EstimatedDiscounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsPlansDiscount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    reservedInstancesDiscount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    otherDiscount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EstimatedDiscounts" }),
);

export type EstimatedDiscounts = typeof EstimatedDiscounts.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(ValidationExceptionReason),
    fields: Schema_optionalKey(Schema_Array(ValidationExceptionDetail)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationId: Schema_optionalKey(Schema_String),
    accountId: Schema_optionalKey(Schema_String),
    region: Schema_optionalKey(Schema_String),
    resourceId: Schema_optionalKey(Schema_String),
    resourceArn: Schema_optionalKey(Schema_String),
    currentResourceType: Schema_optionalKey(Schema_String),
    recommendedResourceType: Schema_optionalKey(Schema_String),
    estimatedMonthlySavings: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedSavingsPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlyCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currencyCode: Schema_optionalKey(Schema_String),
    implementationEffort: Schema_optionalKey(Schema_String),
    restartNeeded: Schema_optionalKey(Schema_Boolean),
    actionType: Schema_optionalKey(Schema_String),
    rollbackPossible: Schema_optionalKey(Schema_Boolean),
    currentResourceSummary: Schema_optionalKey(Schema_String),
    recommendedResourceSummary: Schema_optionalKey(Schema_String),
    lastRefreshTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    recommendationLookbackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    source: Schema_optionalKey(Source),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    ),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const ListEnrollmentStatusesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      includeOrganizationInfo: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      accountId: Schema_optionalKey(AccountId),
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
    }),
);

export type ListEnrollmentStatusesRequest =
  typeof ListEnrollmentStatusesRequest.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    restartNeeded: Schema_optionalKey(Schema_Boolean),
    rollbackPossible: Schema_optionalKey(Schema_Boolean),
    implementationEfforts: Schema_optionalKey(
      Schema_Array(ImplementationEffort).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    accountIds: Schema_optionalKey(
      Schema_Array(AccountId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    regions: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    resourceTypes: Schema_optionalKey(
      Schema_Array(ResourceType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    actionTypes: Schema_optionalKey(
      Schema_Array(ActionType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    ),
    resourceIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    resourceArns: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    recommendationIds: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ListRecommendationSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      estimatedTotalDedupedSavings: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      items: Schema_optionalKey(Schema_Array(RecommendationSummary)),
      groupBy: Schema_optionalKey(Schema_String),
      currencyCode: Schema_optionalKey(Schema_String),
      metrics: Schema_optionalKey(SummaryMetricsResult),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListRecommendationSummariesResponse =
  typeof ListRecommendationSummariesResponse.Type;

export const UpdateEnrollmentStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: EnrollmentStatus,
      includeMemberAccounts: Schema_optionalKey(Schema_Boolean),
    }),
);

export type UpdateEnrollmentStatusRequest =
  typeof UpdateEnrollmentStatusRequest.Type;

export const AccountEnrollmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(AccountId),
    status: Schema_optionalKey(EnrollmentStatus),
    lastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    createdTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AccountEnrollmentStatus" }),
);

export type AccountEnrollmentStatus = typeof AccountEnrollmentStatus.Type;

export const PreferredCommitment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    term: Schema_optionalKey(Term),
    paymentOption: Schema_optionalKey(PaymentOption),
  }).annotate({ identifier: "PreferredCommitment" }),
);

export type PreferredCommitment = typeof PreferredCommitment.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimension: Schema_optionalKey(Schema_String),
    order: Schema_optionalKey(Order),
  }).annotate({ identifier: "OrderBy" }),
);

export type OrderBy = typeof OrderBy.Type;

export const EfficiencyMetricsByGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricsByTime: Schema_optionalKey(Schema_Array(MetricsByTime)),
    group: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EfficiencyMetricsByGroup" }),
);

export type EfficiencyMetricsByGroup = typeof EfficiencyMetricsByGroup.Type;

export const LambdaFunctionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      compute: Schema_optionalKey(ComputeConfiguration),
    }).annotate({ identifier: "LambdaFunctionConfiguration" }),
);

export type LambdaFunctionConfiguration =
  typeof LambdaFunctionConfiguration.Type;

export const EcsServiceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    compute: Schema_optionalKey(ComputeConfiguration),
  }).annotate({ identifier: "EcsServiceConfiguration" }),
);

export type EcsServiceConfiguration = typeof EcsServiceConfiguration.Type;

export const Ec2InstanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instance: Schema_optionalKey(InstanceConfiguration),
  }).annotate({ identifier: "Ec2InstanceConfiguration" }),
);

export type Ec2InstanceConfiguration = typeof Ec2InstanceConfiguration.Type;

export const EbsVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    storage: Schema_optionalKey(StorageConfiguration),
    performance: Schema_optionalKey(BlockStoragePerformanceConfiguration),
    attachmentState: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EbsVolumeConfiguration" }),
);

export type EbsVolumeConfiguration = typeof EbsVolumeConfiguration.Type;

export const Ec2AutoScalingGroupConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instance: Schema_optionalKey(InstanceConfiguration),
      mixedInstances: Schema_optionalKey(
        Schema_Array(MixedInstanceConfiguration),
      ),
      type: Schema_optionalKey(Ec2AutoScalingGroupType),
      allocationStrategy: Schema_optionalKey(AllocationStrategy),
    }).annotate({ identifier: "Ec2AutoScalingGroupConfiguration" }),
  );

export type Ec2AutoScalingGroupConfiguration =
  typeof Ec2AutoScalingGroupConfiguration.Type;

export const ReservedInstancesCostCalculation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pricing: Schema_optionalKey(ReservedInstancesPricing),
    }).annotate({ identifier: "ReservedInstancesCostCalculation" }),
  );

export type ReservedInstancesCostCalculation =
  typeof ReservedInstancesCostCalculation.Type;

export const SavingsPlansCostCalculation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pricing: Schema_optionalKey(SavingsPlansPricing),
    }).annotate({ identifier: "SavingsPlansCostCalculation" }),
);

export type SavingsPlansCostCalculation =
  typeof SavingsPlansCostCalculation.Type;

export const RdsDbInstanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instance: Schema_optionalKey(DbInstanceConfiguration),
  }).annotate({ identifier: "RdsDbInstanceConfiguration" }),
);

export type RdsDbInstanceConfiguration = typeof RdsDbInstanceConfiguration.Type;

export const ResourcePricing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    estimatedCostBeforeDiscounts: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedNetUnusedAmortizedCommitments: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedDiscounts: Schema_optionalKey(EstimatedDiscounts),
    estimatedCostAfterDiscounts: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourcePricing" }),
);

export type ResourcePricing = typeof ResourcePricing.Type;

export const ListRecommendationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(Recommendation)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListRecommendationsResponse =
  typeof ListRecommendationsResponse.Type;

export const ListRecommendationSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filter: Schema_optionalKey(Filter),
      groupBy: Schema_String,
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
      metrics: Schema_optionalKey(
        Schema_Array(SummaryMetrics).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListRecommendationSummariesRequest =
  typeof ListRecommendationSummariesRequest.Type;

export const ListEnrollmentStatusesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(AccountEnrollmentStatus)),
      includeMemberAccounts: Schema_optionalKey(Schema_Boolean),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListEnrollmentStatusesResponse =
  typeof ListEnrollmentStatusesResponse.Type;

export const GetPreferencesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsEstimationMode: Schema_optionalKey(SavingsEstimationMode),
    memberAccountDiscountVisibility: Schema_optionalKey(
      MemberAccountDiscountVisibility,
    ),
    preferredCommitment: Schema_optionalKey(PreferredCommitment),
  }),
);

export type GetPreferencesResponse = typeof GetPreferencesResponse.Type;

export const UpdatePreferencesRequest = GetPreferencesResponse;

export type UpdatePreferencesRequest = typeof UpdatePreferencesRequest.Type;

export const UpdatePreferencesResponse = GetPreferencesResponse;

export type UpdatePreferencesResponse = typeof UpdatePreferencesResponse.Type;

export const ListEfficiencyMetricsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      groupBy: Schema_optionalKey(Schema_String),
      granularity: GranularityType,
      timePeriod: TimePeriod,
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
      orderBy: Schema_optionalKey(OrderBy),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListEfficiencyMetricsRequest =
  typeof ListEfficiencyMetricsRequest.Type;

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(Filter),
    orderBy: Schema_optionalKey(OrderBy),
    includeAllRecommendations: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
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
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListRecommendationsRequest = typeof ListRecommendationsRequest.Type;

export const ListEfficiencyMetricsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      efficiencyMetricsByGroup: Schema_optionalKey(
        Schema_Array(EfficiencyMetricsByGroup),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListEfficiencyMetricsResponse =
  typeof ListEfficiencyMetricsResponse.Type;

export const Ec2ReservedInstances = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(Ec2ReservedInstancesConfiguration),
    costCalculation: Schema_optionalKey(ReservedInstancesCostCalculation),
  }).annotate({ identifier: "Ec2ReservedInstances" }),
);

export type Ec2ReservedInstances = typeof Ec2ReservedInstances.Type;

export const RdsReservedInstances = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(RdsReservedInstancesConfiguration),
    costCalculation: Schema_optionalKey(ReservedInstancesCostCalculation),
  }).annotate({ identifier: "RdsReservedInstances" }),
);

export type RdsReservedInstances = typeof RdsReservedInstances.Type;

export const ElastiCacheReservedInstances = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configuration: Schema_optionalKey(
        ElastiCacheReservedInstancesConfiguration,
      ),
      costCalculation: Schema_optionalKey(ReservedInstancesCostCalculation),
    }).annotate({ identifier: "ElastiCacheReservedInstances" }),
);

export type ElastiCacheReservedInstances =
  typeof ElastiCacheReservedInstances.Type;

export const OpenSearchReservedInstances = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configuration: Schema_optionalKey(
        OpenSearchReservedInstancesConfiguration,
      ),
      costCalculation: Schema_optionalKey(ReservedInstancesCostCalculation),
    }).annotate({ identifier: "OpenSearchReservedInstances" }),
);

export type OpenSearchReservedInstances =
  typeof OpenSearchReservedInstances.Type;

export const RedshiftReservedInstances = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(RedshiftReservedInstancesConfiguration),
    costCalculation: Schema_optionalKey(ReservedInstancesCostCalculation),
  }).annotate({ identifier: "RedshiftReservedInstances" }),
);

export type RedshiftReservedInstances = typeof RedshiftReservedInstances.Type;

export const DynamoDbReservedCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(DynamoDbReservedCapacityConfiguration),
    costCalculation: Schema_optionalKey(ReservedInstancesCostCalculation),
  }).annotate({ identifier: "DynamoDbReservedCapacity" }),
);

export type DynamoDbReservedCapacity = typeof DynamoDbReservedCapacity.Type;

export const MemoryDbReservedInstances = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(MemoryDbReservedInstancesConfiguration),
    costCalculation: Schema_optionalKey(ReservedInstancesCostCalculation),
  }).annotate({ identifier: "MemoryDbReservedInstances" }),
);

export type MemoryDbReservedInstances = typeof MemoryDbReservedInstances.Type;

export const Ec2InstanceSavingsPlans = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(Ec2InstanceSavingsPlansConfiguration),
    costCalculation: Schema_optionalKey(SavingsPlansCostCalculation),
  }).annotate({ identifier: "Ec2InstanceSavingsPlans" }),
);

export type Ec2InstanceSavingsPlans = typeof Ec2InstanceSavingsPlans.Type;

export const ComputeSavingsPlans = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(ComputeSavingsPlansConfiguration),
    costCalculation: Schema_optionalKey(SavingsPlansCostCalculation),
  }).annotate({ identifier: "ComputeSavingsPlans" }),
);

export type ComputeSavingsPlans = typeof ComputeSavingsPlans.Type;

export const SageMakerSavingsPlans = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(SageMakerSavingsPlansConfiguration),
    costCalculation: Schema_optionalKey(SavingsPlansCostCalculation),
  }).annotate({ identifier: "SageMakerSavingsPlans" }),
);

export type SageMakerSavingsPlans = typeof SageMakerSavingsPlans.Type;

export const ResourceCostCalculation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usages: Schema_optionalKey(Schema_Array(Usage)),
    pricing: Schema_optionalKey(ResourcePricing),
  }).annotate({ identifier: "ResourceCostCalculation" }),
);

export type ResourceCostCalculation = typeof ResourceCostCalculation.Type;

export const LambdaFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(LambdaFunctionConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "LambdaFunction" }),
);

export type LambdaFunction = typeof LambdaFunction.Type;

export const EcsService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(EcsServiceConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "EcsService" }),
);

export type EcsService = typeof EcsService.Type;

export const Ec2Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(Ec2InstanceConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "Ec2Instance" }),
);

export type Ec2Instance = typeof Ec2Instance.Type;

export const EbsVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(EbsVolumeConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "EbsVolume" }),
);

export type EbsVolume = typeof EbsVolume.Type;

export const Ec2AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(Ec2AutoScalingGroupConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "Ec2AutoScalingGroup" }),
);

export type Ec2AutoScalingGroup = typeof Ec2AutoScalingGroup.Type;

export const RdsDbInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(RdsDbInstanceConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "RdsDbInstance" }),
);

export type RdsDbInstance = typeof RdsDbInstance.Type;

export const RdsDbInstanceStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(RdsDbInstanceStorageConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "RdsDbInstanceStorage" }),
);

export type RdsDbInstanceStorage = typeof RdsDbInstanceStorage.Type;

export const AuroraDbClusterStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(AuroraDbClusterStorageConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "AuroraDbClusterStorage" }),
);

export type AuroraDbClusterStorage = typeof AuroraDbClusterStorage.Type;

export const NatGateway = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_optionalKey(NatGatewayConfiguration),
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "NatGateway" }),
);

export type NatGateway = typeof NatGateway.Type;

export const DynamoDbTable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "DynamoDbTable" }),
);

export type DynamoDbTable = typeof DynamoDbTable.Type;

export const ElastiCacheCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "ElastiCacheCluster" }),
);

export type ElastiCacheCluster = typeof ElastiCacheCluster.Type;

export const MemoryDbCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "MemoryDbCluster" }),
);

export type MemoryDbCluster = typeof MemoryDbCluster.Type;

export const DocumentDbCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "DocumentDbCluster" }),
);

export type DocumentDbCluster = typeof DocumentDbCluster.Type;

export const WorkSpaces = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "WorkSpaces" }),
);

export type WorkSpaces = typeof WorkSpaces.Type;

export const SageMakerEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    costCalculation: Schema_optionalKey(ResourceCostCalculation),
  }).annotate({ identifier: "SageMakerEndpoint" }),
);

export type SageMakerEndpoint = typeof SageMakerEndpoint.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        lambdaFunction: LambdaFunction,
      }).annotate({ title: "lambdaFunction" }),
      Schema_Struct({
        ecsService: EcsService,
      }).annotate({ title: "ecsService" }),
      Schema_Struct({
        ec2Instance: Ec2Instance,
      }).annotate({ title: "ec2Instance" }),
      Schema_Struct({
        ebsVolume: EbsVolume,
      }).annotate({ title: "ebsVolume" }),
      Schema_Struct({
        ec2AutoScalingGroup: Ec2AutoScalingGroup,
      }).annotate({ title: "ec2AutoScalingGroup" }),
      Schema_Struct({
        ec2ReservedInstances: Ec2ReservedInstances,
      }).annotate({ title: "ec2ReservedInstances" }),
      Schema_Struct({
        rdsReservedInstances: RdsReservedInstances,
      }).annotate({ title: "rdsReservedInstances" }),
      Schema_Struct({
        elastiCacheReservedInstances: ElastiCacheReservedInstances,
      }).annotate({ title: "elastiCacheReservedInstances" }),
      Schema_Struct({
        openSearchReservedInstances: OpenSearchReservedInstances,
      }).annotate({ title: "openSearchReservedInstances" }),
      Schema_Struct({
        redshiftReservedInstances: RedshiftReservedInstances,
      }).annotate({ title: "redshiftReservedInstances" }),
      Schema_Struct({
        ec2InstanceSavingsPlans: Ec2InstanceSavingsPlans,
      }).annotate({ title: "ec2InstanceSavingsPlans" }),
      Schema_Struct({
        computeSavingsPlans: ComputeSavingsPlans,
      }).annotate({ title: "computeSavingsPlans" }),
      Schema_Struct({
        sageMakerSavingsPlans: SageMakerSavingsPlans,
      }).annotate({ title: "sageMakerSavingsPlans" }),
      Schema_Struct({
        rdsDbInstance: RdsDbInstance,
      }).annotate({ title: "rdsDbInstance" }),
      Schema_Struct({
        rdsDbInstanceStorage: RdsDbInstanceStorage,
      }).annotate({ title: "rdsDbInstanceStorage" }),
      Schema_Struct({
        auroraDbClusterStorage: AuroraDbClusterStorage,
      }).annotate({ title: "auroraDbClusterStorage" }),
      Schema_Struct({
        dynamoDbReservedCapacity: DynamoDbReservedCapacity,
      }).annotate({ title: "dynamoDbReservedCapacity" }),
      Schema_Struct({
        memoryDbReservedInstances: MemoryDbReservedInstances,
      }).annotate({ title: "memoryDbReservedInstances" }),
      Schema_Struct({
        natGateway: NatGateway,
      }).annotate({ title: "natGateway" }),
      Schema_Struct({
        dynamoDbTable: DynamoDbTable,
      }).annotate({ title: "dynamoDbTable" }),
      Schema_Struct({
        elastiCacheCluster: ElastiCacheCluster,
      }).annotate({ title: "elastiCacheCluster" }),
      Schema_Struct({
        memoryDbCluster: MemoryDbCluster,
      }).annotate({ title: "memoryDbCluster" }),
      Schema_Struct({
        documentDbCluster: DocumentDbCluster,
      }).annotate({ title: "documentDbCluster" }),
      Schema_Struct({
        workSpaces: WorkSpaces,
      }).annotate({ title: "workSpaces" }),
      Schema_Struct({
        sageMakerEndpoint: SageMakerEndpoint,
      }).annotate({ title: "sageMakerEndpoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const GetRecommendationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationId: Schema_optionalKey(Schema_String),
    resourceId: Schema_optionalKey(Schema_String),
    resourceArn: Schema_optionalKey(Schema_String),
    accountId: Schema_optionalKey(Schema_String),
    currencyCode: Schema_optionalKey(Schema_String),
    recommendationLookbackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    costCalculationLookbackPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    estimatedSavingsPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedSavingsOverCostCalculationLookbackPeriod: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentResourceType: Schema_optionalKey(ResourceType),
    recommendedResourceType: Schema_optionalKey(ResourceType),
    region: Schema_optionalKey(Schema_String),
    source: Schema_optionalKey(Source),
    lastRefreshTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlySavings: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedMonthlyCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    implementationEffort: Schema_optionalKey(ImplementationEffort),
    restartNeeded: Schema_optionalKey(Schema_Boolean),
    actionType: Schema_optionalKey(ActionType),
    rollbackPossible: Schema_optionalKey(Schema_Boolean),
    currentResourceDetails: Schema_optionalKey(ResourceDetails),
    recommendedResourceDetails: Schema_optionalKey(ResourceDetails),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    ),
  }),
);

export type GetRecommendationResponse = typeof GetRecommendationResponse.Type;
