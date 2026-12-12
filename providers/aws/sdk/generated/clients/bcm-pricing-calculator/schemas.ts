// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\s:+=@/-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:ce::[0-9]{12}:costcategory\\/[a-f0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:bcm-pricing-calculator:[-a-z0-9]*:[0-9]{12}:[-a-z0-9/:_]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[-a-zA-Z0-9\\.\\-_:, \\/()]*$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\s:+=@/-]*$", "u")),
);

export const DataUnavailableException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type DataUnavailableException = {
  readonly message: typeof Schema_String.Type;
};

export const AccessDeniedException = DataUnavailableException;

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ConflictException = ResourceNotFoundException;

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(Schema_String),
    quotaCode: Schema_optionalKey(Schema_String),
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_optionalKey(Schema_String),
      quotaCode: Schema_optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const GetPreferencesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetPreferencesRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("invalidRequestFromMember"),
    Schema_Literal("disallowedRate"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "unknownOperation"
  | "cannotParse"
  | "fieldValidationFailed"
  | "invalidRequestFromMember"
  | "disallowedRate"
  | "other";

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const BillEstimateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "BillEstimateName" }),
  ),
);

export type BillEstimateName = typeof Schema_String.Type;

export const BillEstimateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETE"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "BillEstimateStatus" }),
);

export type BillEstimateStatus = "IN_PROGRESS" | "COMPLETE" | "FAILED";

export const BillInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    end: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BillInterval" }),
);

export type BillInterval = {
  readonly start?: typeof Schema_Number.Type;
  readonly end?: typeof Schema_Number.Type;
};

export const GroupSharingPreferenceEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OPEN"),
    Schema_Literal("PRIORITIZED"),
    Schema_Literal("RESTRICTED"),
  ]).annotate({ identifier: "GroupSharingPreferenceEnum" }),
);

export type GroupSharingPreferenceEnum = "OPEN" | "PRIORITIZED" | "RESTRICTED";

export const CostCategoryArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "CostCategoryArn" }),
  ),
);

export type CostCategoryArn = typeof Schema_String.Type;

export const BillScenarioName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "BillScenarioName" }),
  ),
);

export type BillScenarioName = typeof Schema_String.Type;

export const BillScenarioStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("READY"),
    Schema_Literal("LOCKED"),
    Schema_Literal("FAILED"),
    Schema_Literal("STALE"),
  ]).annotate({ identifier: "BillScenarioStatus" }),
);

export type BillScenarioStatus = "READY" | "LOCKED" | "FAILED" | "STALE";

export const WorkloadEstimateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "WorkloadEstimateName" }),
  ),
);

export type WorkloadEstimateName = typeof Schema_String.Type;

export const WorkloadEstimateRateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BEFORE_DISCOUNTS"),
    Schema_Literal("AFTER_DISCOUNTS"),
    Schema_Literal("AFTER_DISCOUNTS_AND_COMMITMENTS"),
  ]).annotate({ identifier: "WorkloadEstimateRateType" }),
);

export type WorkloadEstimateRateType =
  | "BEFORE_DISCOUNTS"
  | "AFTER_DISCOUNTS"
  | "AFTER_DISCOUNTS_AND_COMMITMENTS";

export const WorkloadEstimateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UPDATING"),
    Schema_Literal("VALID"),
    Schema_Literal("INVALID"),
    Schema_Literal("ACTION_NEEDED"),
  ]).annotate({ identifier: "WorkloadEstimateStatus" }),
);

export type WorkloadEstimateStatus =
  | "UPDATING"
  | "VALID"
  | "INVALID"
  | "ACTION_NEEDED";

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("USD").annotate({ identifier: "CurrencyCode" }),
);

export type CurrencyCode = "USD";

export const RateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BEFORE_DISCOUNTS"),
    Schema_Literal("AFTER_DISCOUNTS"),
    Schema_Literal("AFTER_DISCOUNTS_AND_COMMITMENTS"),
  ]).annotate({ identifier: "RateType" }),
);

export type RateType =
  | "BEFORE_DISCOUNTS"
  | "AFTER_DISCOUNTS"
  | "AFTER_DISCOUNTS_AND_COMMITMENTS";

export const NextPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "NextPageToken" }),
  ),
);

export type NextPageToken = typeof Schema_String.Type;

export const FilterTimestamp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    afterTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    beforeTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FilterTimestamp" }),
);

export type FilterTimestamp = {
  readonly afterTimestamp?: typeof Schema_Number.Type;
  readonly beforeTimestamp?: typeof Schema_Number.Type;
};

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Schema_String.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof Schema_String.Type;

export const Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(10),
    schemaPattern_8.annotate({ identifier: "Key" }),
  ),
);

export type Key = typeof Schema_String.Type;

export const UsageGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(30),
    schemaPattern_9.annotate({ identifier: "UsageGroup" }),
  ),
);

export type UsageGroup = typeof Schema_String.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_10.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema_String.Type;

export const BatchCreateBillScenarioCommitmentModificationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("CONFLICT"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
      Schema_Literal("INVALID_ACCOUNT"),
    ]).annotate({
      identifier: "BatchCreateBillScenarioCommitmentModificationErrorCode",
    }),
  );

export type BatchCreateBillScenarioCommitmentModificationErrorCode =
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR"
  | "INVALID_ACCOUNT";

export const ServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
    schemaPattern_11.annotate({ identifier: "ServiceCode" }),
  ),
);

export type ServiceCode = typeof Schema_String.Type;

export const UsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "UsageType" }),
  ),
);

export type UsageType = typeof Schema_String.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
    schemaPattern_11.annotate({ identifier: "Operation" }),
  ),
);

export type Operation = typeof Schema_String.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
    schemaPattern_11.annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof Schema_String.Type;

export const UsageAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startHour: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    amount: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "UsageAmount" }),
);

export type UsageAmount = {
  readonly startHour: typeof Schema_Number.Type;
  readonly amount: typeof Schema_Number.Type;
};

export const UsageQuantity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startHour: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    unit: Schema_optionalKey(Schema_String),
    amount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "UsageQuantity" }),
);

export type UsageQuantity = {
  readonly startHour?: typeof Schema_Number.Type;
  readonly unit?: typeof Schema_String.Type;
  readonly amount?: typeof Schema_Number.Type;
};

export const BatchCreateBillScenarioUsageModificationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("BAD_REQUEST"),
      Schema_Literal("NOT_FOUND"),
      Schema_Literal("CONFLICT"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
    ]).annotate({
      identifier: "BatchCreateBillScenarioUsageModificationErrorCode",
    }),
  );

export type BatchCreateBillScenarioUsageModificationErrorCode =
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR";

export const WorkloadEstimateUsageQuantity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      unit: Schema_optionalKey(Schema_String),
      amount: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "WorkloadEstimateUsageQuantity" }),
);

export type WorkloadEstimateUsageQuantity = {
  readonly unit?: typeof Schema_String.Type;
  readonly amount?: typeof Schema_Number.Type;
};

export const WorkloadEstimateCostStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VALID"),
    Schema_Literal("INVALID"),
    Schema_Literal("STALE"),
  ]).annotate({ identifier: "WorkloadEstimateCostStatus" }),
);

export type WorkloadEstimateCostStatus = "VALID" | "INVALID" | "STALE";

export const BatchCreateWorkloadEstimateUsageCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("BAD_REQUEST"),
      Schema_Literal("NOT_FOUND"),
      Schema_Literal("CONFLICT"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
    ]).annotate({ identifier: "BatchCreateWorkloadEstimateUsageCode" }),
  );

export type BatchCreateWorkloadEstimateUsageCode =
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR";

export const BatchDeleteBillScenarioCommitmentModificationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("BAD_REQUEST"),
      Schema_Literal("CONFLICT"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
    ]).annotate({
      identifier: "BatchDeleteBillScenarioCommitmentModificationErrorCode",
    }),
  );

export type BatchDeleteBillScenarioCommitmentModificationErrorCode =
  | "BAD_REQUEST"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR";

export const BatchDeleteBillScenarioUsageModificationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("BAD_REQUEST"),
      Schema_Literal("CONFLICT"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
    ]).annotate({
      identifier: "BatchDeleteBillScenarioUsageModificationErrorCode",
    }),
  );

export type BatchDeleteBillScenarioUsageModificationErrorCode =
  | "BAD_REQUEST"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR";

export const WorkloadEstimateUpdateUsageErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("BAD_REQUEST"),
      Schema_Literal("NOT_FOUND"),
      Schema_Literal("CONFLICT"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
    ]).annotate({ identifier: "WorkloadEstimateUpdateUsageErrorCode" }),
  );

export type WorkloadEstimateUpdateUsageErrorCode =
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR";

export const BatchUpdateBillScenarioCommitmentModificationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("BAD_REQUEST"),
      Schema_Literal("NOT_FOUND"),
      Schema_Literal("CONFLICT"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
    ]).annotate({
      identifier: "BatchUpdateBillScenarioCommitmentModificationErrorCode",
    }),
  );

export type BatchUpdateBillScenarioCommitmentModificationErrorCode =
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR";

export const BatchUpdateBillScenarioUsageModificationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("BAD_REQUEST"),
      Schema_Literal("NOT_FOUND"),
      Schema_Literal("CONFLICT"),
      Schema_Literal("INTERNAL_SERVER_ERROR"),
    ]).annotate({
      identifier: "BatchUpdateBillScenarioUsageModificationErrorCode",
    }),
  );

export type BatchUpdateBillScenarioUsageModificationErrorCode =
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR";

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof Schema_String.Type;

export const PurchaseAgreementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SAVINGS_PLANS"),
    Schema_Literal("RESERVED_INSTANCE"),
  ]).annotate({ identifier: "PurchaseAgreementType" }),
);

export type PurchaseAgreementType = "SAVINGS_PLANS" | "RESERVED_INSTANCE";

export const Uuid = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern.annotate({ identifier: "Uuid" }),
  ),
);

export type Uuid = typeof Schema_String.Type;

export const ListUsageFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("USAGE_ACCOUNT_ID"),
    Schema_Literal("SERVICE_CODE"),
    Schema_Literal("USAGE_TYPE"),
    Schema_Literal("OPERATION"),
    Schema_Literal("LOCATION"),
    Schema_Literal("USAGE_GROUP"),
    Schema_Literal("HISTORICAL_USAGE_ACCOUNT_ID"),
    Schema_Literal("HISTORICAL_SERVICE_CODE"),
    Schema_Literal("HISTORICAL_USAGE_TYPE"),
    Schema_Literal("HISTORICAL_OPERATION"),
    Schema_Literal("HISTORICAL_LOCATION"),
  ]).annotate({ identifier: "ListUsageFilterName" }),
);

export type ListUsageFilterName =
  | "USAGE_ACCOUNT_ID"
  | "SERVICE_CODE"
  | "USAGE_TYPE"
  | "OPERATION"
  | "LOCATION"
  | "USAGE_GROUP"
  | "HISTORICAL_USAGE_ACCOUNT_ID"
  | "HISTORICAL_SERVICE_CODE"
  | "HISTORICAL_USAGE_TYPE"
  | "HISTORICAL_OPERATION"
  | "HISTORICAL_LOCATION";

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("STARTS_WITH"),
    Schema_Literal("CONTAINS"),
  ]).annotate({ identifier: "MatchOption" }),
);

export type MatchOption = "EQUALS" | "STARTS_WITH" | "CONTAINS";

export const ListBillEstimateLineItemsFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("USAGE_ACCOUNT_ID"),
      Schema_Literal("SERVICE_CODE"),
      Schema_Literal("USAGE_TYPE"),
      Schema_Literal("OPERATION"),
      Schema_Literal("LOCATION"),
      Schema_Literal("LINE_ITEM_TYPE"),
    ]).annotate({ identifier: "ListBillEstimateLineItemsFilterName" }),
  );

export type ListBillEstimateLineItemsFilterName =
  | "USAGE_ACCOUNT_ID"
  | "SERVICE_CODE"
  | "USAGE_TYPE"
  | "OPERATION"
  | "LOCATION"
  | "LINE_ITEM_TYPE";

export const UsageQuantityResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    unit: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UsageQuantityResult" }),
);

export type UsageQuantityResult = {
  readonly amount?: typeof Schema_Number.Type;
  readonly unit?: typeof Schema_String.Type;
};

export const ListBillEstimatesFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("STATUS"), Schema_Literal("NAME")]).annotate({
      identifier: "ListBillEstimatesFilterName",
    }),
);

export type ListBillEstimatesFilterName = "STATUS" | "NAME";

export const ListBillScenariosFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("STATUS"),
      Schema_Literal("NAME"),
      Schema_Literal("GROUP_SHARING_PREFERENCE"),
      Schema_Literal("COST_CATEGORY_ARN"),
    ]).annotate({ identifier: "ListBillScenariosFilterName" }),
);

export type ListBillScenariosFilterName =
  | "STATUS"
  | "NAME"
  | "GROUP_SHARING_PREFERENCE"
  | "COST_CATEGORY_ARN";

export const ListWorkloadEstimatesFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("STATUS"), Schema_Literal("NAME")]).annotate({
      identifier: "ListWorkloadEstimatesFilterName",
    }),
);

export type ListWorkloadEstimatesFilterName = "STATUS" | "NAME";

export const ExpressionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(Schema_String),
    matchOptions: Schema_optionalKey(Schema_Array(Schema_String)),
    values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ExpressionFilter" }),
);

export type ExpressionFilter = {
  readonly key?: typeof Schema_String.Type;
  readonly matchOptions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchDeleteBillScenarioCommitmentModificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billScenarioId: ResourceId,
      ids: Schema_Array(ResourceId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
  );

export type BatchDeleteBillScenarioCommitmentModificationRequest = {
  readonly billScenarioId: ResourceId;
  readonly ids: ReadonlyArray<ResourceId>;
};

export const BatchDeleteBillScenarioUsageModificationRequest =
  BatchDeleteBillScenarioCommitmentModificationRequest;

export type BatchDeleteBillScenarioUsageModificationRequest = {
  readonly billScenarioId: ResourceId;
  readonly ids: ReadonlyArray<ResourceId>;
};

export const BatchDeleteWorkloadEstimateUsageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadEstimateId: ResourceId,
      ids: Schema_Array(ResourceId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
  );

export type BatchDeleteWorkloadEstimateUsageRequest = {
  readonly workloadEstimateId: ResourceId;
  readonly ids: ReadonlyArray<ResourceId>;
};

export const DeleteBillEstimateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ResourceId,
  }),
);

export type DeleteBillEstimateRequest = {
  readonly identifier: ResourceId;
};

export const DeleteBillScenarioRequest = DeleteBillEstimateRequest;

export type DeleteBillScenarioRequest = {
  readonly identifier: ResourceId;
};

export const DeleteWorkloadEstimateRequest = DeleteBillEstimateRequest;

export type DeleteWorkloadEstimateRequest = {
  readonly identifier: ResourceId;
};

export const GetBillEstimateRequest = DeleteBillEstimateRequest;

export type GetBillEstimateRequest = {
  readonly identifier: ResourceId;
};

export const GetBillScenarioRequest = DeleteBillEstimateRequest;

export type GetBillScenarioRequest = {
  readonly identifier: ResourceId;
};

export const GetWorkloadEstimateRequest = DeleteBillEstimateRequest;

export type GetWorkloadEstimateRequest = {
  readonly identifier: ResourceId;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(ValidationExceptionReason),
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const UpdateBillEstimateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ResourceId,
    name: Schema_optionalKey(BillEstimateName),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdateBillEstimateRequest = {
  readonly identifier: ResourceId;
  readonly name?: BillEstimateName;
  readonly expiresAt?: typeof Schema_Number.Type;
};

export const BillEstimateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: ResourceId,
    name: Schema_optionalKey(BillEstimateName),
    status: Schema_optionalKey(BillEstimateStatus),
    billInterval: Schema_optionalKey(BillInterval),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BillEstimateSummary" }),
);

export type BillEstimateSummary = {
  readonly id: ResourceId;
  readonly name?: BillEstimateName;
  readonly status?: BillEstimateStatus;
  readonly billInterval?: BillInterval;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
};

export const UpdateBillScenarioRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ResourceId,
    name: Schema_optionalKey(BillScenarioName),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    groupSharingPreference: Schema_optionalKey(GroupSharingPreferenceEnum),
    costCategoryGroupSharingPreferenceArn: Schema_optionalKey(CostCategoryArn),
  }),
);

export type UpdateBillScenarioRequest = {
  readonly identifier: ResourceId;
  readonly name?: BillScenarioName;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
};

export const CreateBillScenarioResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: ResourceId,
    name: Schema_optionalKey(BillScenarioName),
    billInterval: Schema_optionalKey(BillInterval),
    status: Schema_optionalKey(BillScenarioStatus),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureMessage: Schema_optionalKey(Schema_String),
    groupSharingPreference: Schema_optionalKey(GroupSharingPreferenceEnum),
    costCategoryGroupSharingPreferenceArn: Schema_optionalKey(CostCategoryArn),
  }),
);

export type CreateBillScenarioResponse = {
  readonly id: ResourceId;
  readonly name?: BillScenarioName;
  readonly billInterval?: BillInterval;
  readonly status?: BillScenarioStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
};

export const GetBillScenarioResponse = CreateBillScenarioResponse;

export type GetBillScenarioResponse = {
  readonly id: ResourceId;
  readonly name?: BillScenarioName;
  readonly billInterval?: BillInterval;
  readonly status?: BillScenarioStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
};

export const UpdateBillScenarioResponse = CreateBillScenarioResponse;

export type UpdateBillScenarioResponse = {
  readonly id: ResourceId;
  readonly name?: BillScenarioName;
  readonly billInterval?: BillInterval;
  readonly status?: BillScenarioStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
};

export const BillScenarioSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: ResourceId,
    name: Schema_optionalKey(BillScenarioName),
    billInterval: Schema_optionalKey(BillInterval),
    status: Schema_optionalKey(BillScenarioStatus),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureMessage: Schema_optionalKey(Schema_String),
    groupSharingPreference: Schema_optionalKey(GroupSharingPreferenceEnum),
    costCategoryGroupSharingPreferenceArn: Schema_optionalKey(CostCategoryArn),
  }).annotate({ identifier: "BillScenarioSummary" }),
);

export type BillScenarioSummary = {
  readonly id: ResourceId;
  readonly name?: BillScenarioName;
  readonly billInterval?: BillInterval;
  readonly status?: BillScenarioStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
};

export const UpdateWorkloadEstimateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: ResourceId,
      name: Schema_optionalKey(WorkloadEstimateName),
      expiresAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type UpdateWorkloadEstimateRequest = {
  readonly identifier: ResourceId;
  readonly name?: WorkloadEstimateName;
  readonly expiresAt?: typeof Schema_Number.Type;
};

export const CreateWorkloadEstimateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: ResourceId,
      name: Schema_optionalKey(WorkloadEstimateName),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      expiresAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      rateType: Schema_optionalKey(WorkloadEstimateRateType),
      rateTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      status: Schema_optionalKey(WorkloadEstimateStatus),
      totalCost: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      costCurrency: Schema_optionalKey(CurrencyCode),
      failureMessage: Schema_optionalKey(Schema_String),
    }),
);

export type CreateWorkloadEstimateResponse = {
  readonly id: ResourceId;
  readonly name?: WorkloadEstimateName;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly rateType?: WorkloadEstimateRateType;
  readonly rateTimestamp?: typeof Schema_Number.Type;
  readonly status?: WorkloadEstimateStatus;
  readonly totalCost?: typeof Schema_Number.Type;
  readonly costCurrency?: CurrencyCode;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const GetWorkloadEstimateResponse = CreateWorkloadEstimateResponse;

export type GetWorkloadEstimateResponse = {
  readonly id: ResourceId;
  readonly name?: WorkloadEstimateName;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly rateType?: WorkloadEstimateRateType;
  readonly rateTimestamp?: typeof Schema_Number.Type;
  readonly status?: WorkloadEstimateStatus;
  readonly totalCost?: typeof Schema_Number.Type;
  readonly costCurrency?: CurrencyCode;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const UpdateWorkloadEstimateResponse = CreateWorkloadEstimateResponse;

export type UpdateWorkloadEstimateResponse = {
  readonly id: ResourceId;
  readonly name?: WorkloadEstimateName;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly rateType?: WorkloadEstimateRateType;
  readonly rateTimestamp?: typeof Schema_Number.Type;
  readonly status?: WorkloadEstimateStatus;
  readonly totalCost?: typeof Schema_Number.Type;
  readonly costCurrency?: CurrencyCode;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const WorkloadEstimateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: ResourceId,
    name: Schema_optionalKey(WorkloadEstimateName),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    rateType: Schema_optionalKey(WorkloadEstimateRateType),
    rateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(WorkloadEstimateStatus),
    totalCost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    costCurrency: Schema_optionalKey(CurrencyCode),
    failureMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "WorkloadEstimateSummary" }),
);

export type WorkloadEstimateSummary = {
  readonly id: ResourceId;
  readonly name?: WorkloadEstimateName;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly rateType?: WorkloadEstimateRateType;
  readonly rateTimestamp?: typeof Schema_Number.Type;
  readonly status?: WorkloadEstimateStatus;
  readonly totalCost?: typeof Schema_Number.Type;
  readonly costCurrency?: CurrencyCode;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const CostAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currency: Schema_optionalKey(CurrencyCode),
  }).annotate({ identifier: "CostAmount" }),
);

export type CostAmount = {
  readonly amount?: typeof Schema_Number.Type;
  readonly currency?: CurrencyCode;
};

export const GetPreferencesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    managementAccountRateTypeSelections: Schema_optionalKey(
      Schema_Array(RateType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    memberAccountRateTypeSelections: Schema_optionalKey(
      Schema_Array(RateType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    standaloneAccountRateTypeSelections: Schema_optionalKey(
      Schema_Array(RateType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
  }),
);

export type GetPreferencesResponse = {
  readonly managementAccountRateTypeSelections?: ReadonlyArray<RateType>;
  readonly memberAccountRateTypeSelections?: ReadonlyArray<RateType>;
  readonly standaloneAccountRateTypeSelections?: ReadonlyArray<RateType>;
};

export const UpdatePreferencesRequest = GetPreferencesResponse;

export type UpdatePreferencesRequest = {
  readonly managementAccountRateTypeSelections?: ReadonlyArray<RateType>;
  readonly memberAccountRateTypeSelections?: ReadonlyArray<RateType>;
  readonly standaloneAccountRateTypeSelections?: ReadonlyArray<RateType>;
};

export const UpdatePreferencesResponse = GetPreferencesResponse;

export type UpdatePreferencesResponse = {
  readonly managementAccountRateTypeSelections?: ReadonlyArray<RateType>;
  readonly memberAccountRateTypeSelections?: ReadonlyArray<RateType>;
  readonly standaloneAccountRateTypeSelections?: ReadonlyArray<RateType>;
};

export const ListBillEstimateCommitmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billEstimateId: ResourceId,
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type ListBillEstimateCommitmentsRequest = {
  readonly billEstimateId: ResourceId;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBillEstimateInputCommitmentModificationsRequest =
  ListBillEstimateCommitmentsRequest;

export type ListBillEstimateInputCommitmentModificationsRequest = {
  readonly billEstimateId: ResourceId;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBillScenarioCommitmentModificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billScenarioId: ResourceId,
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type ListBillScenarioCommitmentModificationsRequest = {
  readonly billScenarioId: ResourceId;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly arn: Arn;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    tagKeys: Schema_Array(ResourceTagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly arn: Arn;
  readonly tagKeys: ReadonlyArray<ResourceTagKey>;
};

export const BatchUpdateBillScenarioCommitmentModificationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: ResourceId,
      group: Schema_optionalKey(UsageGroup),
    }).annotate({
      identifier: "BatchUpdateBillScenarioCommitmentModificationEntry",
    }),
  );

export type BatchUpdateBillScenarioCommitmentModificationEntry = {
  readonly id: ResourceId;
  readonly group?: UsageGroup;
};

export const BatchUpdateWorkloadEstimateUsageEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: ResourceId,
      group: Schema_optionalKey(UsageGroup),
      amount: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "BatchUpdateWorkloadEstimateUsageEntry" }),
  );

export type BatchUpdateWorkloadEstimateUsageEntry = {
  readonly id: ResourceId;
  readonly group?: UsageGroup;
  readonly amount?: typeof Schema_Number.Type;
};

export const BatchCreateBillScenarioCommitmentModificationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      key: Schema_optionalKey(Key),
      errorMessage: Schema_optionalKey(Schema_String),
      errorCode: Schema_optionalKey(
        BatchCreateBillScenarioCommitmentModificationErrorCode,
      ),
    }).annotate({
      identifier: "BatchCreateBillScenarioCommitmentModificationError",
    }),
  );

export type BatchCreateBillScenarioCommitmentModificationError = {
  readonly key?: Key;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: BatchCreateBillScenarioCommitmentModificationErrorCode;
};

export const BatchUpdateBillScenarioUsageModificationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: ResourceId,
      group: Schema_optionalKey(UsageGroup),
      amounts: Schema_optionalKey(Schema_Array(UsageAmount)),
    }).annotate({
      identifier: "BatchUpdateBillScenarioUsageModificationEntry",
    }),
  );

export type BatchUpdateBillScenarioUsageModificationEntry = {
  readonly id: ResourceId;
  readonly group?: UsageGroup;
  readonly amounts?: ReadonlyArray<UsageAmount>;
};

export const BatchCreateBillScenarioUsageModificationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      key: Schema_optionalKey(Key),
      errorMessage: Schema_optionalKey(Schema_String),
      errorCode: Schema_optionalKey(
        BatchCreateBillScenarioUsageModificationErrorCode,
      ),
    }).annotate({
      identifier: "BatchCreateBillScenarioUsageModificationError",
    }),
  );

export type BatchCreateBillScenarioUsageModificationError = {
  readonly key?: Key;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: BatchCreateBillScenarioUsageModificationErrorCode;
};

export const BatchCreateWorkloadEstimateUsageError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      key: Schema_optionalKey(Key),
      errorCode: Schema_optionalKey(BatchCreateWorkloadEstimateUsageCode),
      errorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "BatchCreateWorkloadEstimateUsageError" }),
  );

export type BatchCreateWorkloadEstimateUsageError = {
  readonly key?: Key;
  readonly errorCode?: BatchCreateWorkloadEstimateUsageCode;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const BatchDeleteBillScenarioCommitmentModificationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      errorCode: Schema_optionalKey(
        BatchDeleteBillScenarioCommitmentModificationErrorCode,
      ),
      errorMessage: Schema_optionalKey(Schema_String),
    }).annotate({
      identifier: "BatchDeleteBillScenarioCommitmentModificationError",
    }),
  );

export type BatchDeleteBillScenarioCommitmentModificationError = {
  readonly id?: ResourceId;
  readonly errorCode?: BatchDeleteBillScenarioCommitmentModificationErrorCode;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const BatchDeleteBillScenarioUsageModificationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      errorMessage: Schema_optionalKey(Schema_String),
      errorCode: Schema_optionalKey(
        BatchDeleteBillScenarioUsageModificationErrorCode,
      ),
    }).annotate({
      identifier: "BatchDeleteBillScenarioUsageModificationError",
    }),
  );

export type BatchDeleteBillScenarioUsageModificationError = {
  readonly id?: ResourceId;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: BatchDeleteBillScenarioUsageModificationErrorCode;
};

export const BatchDeleteWorkloadEstimateUsageError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      errorMessage: Schema_optionalKey(Schema_String),
      errorCode: Schema_optionalKey(WorkloadEstimateUpdateUsageErrorCode),
    }).annotate({ identifier: "BatchDeleteWorkloadEstimateUsageError" }),
  );

export type BatchDeleteWorkloadEstimateUsageError = {
  readonly id?: ResourceId;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: WorkloadEstimateUpdateUsageErrorCode;
};

export const BatchUpdateWorkloadEstimateUsageError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      errorMessage: Schema_optionalKey(Schema_String),
      errorCode: Schema_optionalKey(WorkloadEstimateUpdateUsageErrorCode),
    }).annotate({ identifier: "BatchUpdateWorkloadEstimateUsageError" }),
  );

export type BatchUpdateWorkloadEstimateUsageError = {
  readonly id?: ResourceId;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: WorkloadEstimateUpdateUsageErrorCode;
};

export const BatchUpdateBillScenarioCommitmentModificationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      errorCode: Schema_optionalKey(
        BatchUpdateBillScenarioCommitmentModificationErrorCode,
      ),
      errorMessage: Schema_optionalKey(Schema_String),
    }).annotate({
      identifier: "BatchUpdateBillScenarioCommitmentModificationError",
    }),
  );

export type BatchUpdateBillScenarioCommitmentModificationError = {
  readonly id?: ResourceId;
  readonly errorCode?: BatchUpdateBillScenarioCommitmentModificationErrorCode;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const BatchUpdateBillScenarioUsageModificationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      errorMessage: Schema_optionalKey(Schema_String),
      errorCode: Schema_optionalKey(
        BatchUpdateBillScenarioUsageModificationErrorCode,
      ),
    }).annotate({
      identifier: "BatchUpdateBillScenarioUsageModificationError",
    }),
  );

export type BatchUpdateBillScenarioUsageModificationError = {
  readonly id?: ResourceId;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: BatchUpdateBillScenarioUsageModificationErrorCode;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ResourceTagValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, ResourceTagValue>
>;

export const AddReservedInstanceAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reservedInstancesOfferingId: Schema_optionalKey(Uuid),
    instanceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "AddReservedInstanceAction" }),
);

export type AddReservedInstanceAction = {
  readonly reservedInstancesOfferingId?: Uuid;
  readonly instanceCount?: typeof Schema_Number.Type;
};

export const AddSavingsPlanAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsPlanOfferingId: Schema_optionalKey(Uuid),
    commitment: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0.001).annotate({
          expected: "a value greater than or equal to 0.001",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  }).annotate({ identifier: "AddSavingsPlanAction" }),
);

export type AddSavingsPlanAction = {
  readonly savingsPlanOfferingId?: Uuid;
  readonly commitment?: typeof Schema_Number.Type;
};

export const NegateReservedInstanceAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      reservedInstancesId: Schema_optionalKey(Uuid),
    }).annotate({ identifier: "NegateReservedInstanceAction" }),
);

export type NegateReservedInstanceAction = {
  readonly reservedInstancesId?: Uuid;
};

export const NegateSavingsPlanAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsPlanId: Schema_optionalKey(Uuid),
  }).annotate({ identifier: "NegateSavingsPlanAction" }),
);

export type NegateSavingsPlanAction = {
  readonly savingsPlanId?: Uuid;
};

export const ListUsageFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ListUsageFilterName,
    values: Schema_Array(Schema_String),
    matchOption: Schema_optionalKey(MatchOption),
  }).annotate({ identifier: "ListUsageFilter" }),
);

export type ListUsageFilter = {
  readonly name: ListUsageFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchOption?: MatchOption;
};

export const ListBillEstimateLineItemsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ListBillEstimateLineItemsFilterName,
      values: Schema_Array(Schema_String),
      matchOption: Schema_optionalKey(MatchOption),
    }).annotate({ identifier: "ListBillEstimateLineItemsFilter" }),
);

export type ListBillEstimateLineItemsFilter = {
  readonly name: ListBillEstimateLineItemsFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchOption?: MatchOption;
};

export const ListBillEstimatesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ListBillEstimatesFilterName,
    values: Schema_Array(Schema_String),
    matchOption: Schema_optionalKey(MatchOption),
  }).annotate({ identifier: "ListBillEstimatesFilter" }),
);

export type ListBillEstimatesFilter = {
  readonly name: ListBillEstimatesFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchOption?: MatchOption;
};

export const ListBillScenariosFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ListBillScenariosFilterName,
    values: Schema_Array(Schema_String),
    matchOption: Schema_optionalKey(MatchOption),
  }).annotate({ identifier: "ListBillScenariosFilter" }),
);

export type ListBillScenariosFilter = {
  readonly name: ListBillScenariosFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchOption?: MatchOption;
};

export const ListWorkloadEstimatesFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ListWorkloadEstimatesFilterName,
      values: Schema_Array(Schema_String),
      matchOption: Schema_optionalKey(MatchOption),
    }).annotate({ identifier: "ListWorkloadEstimatesFilter" }),
);

export type ListWorkloadEstimatesFilter = {
  readonly name: ListWorkloadEstimatesFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchOption?: MatchOption;
};

export const Expression: Schema_Codec<Expression> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      and: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Expression> => Expression),
        ),
      ),
      or: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Expression> => Expression),
        ),
      ),
      not: Schema_optionalKey(
        Schema_suspend((): Schema_Codec<Expression> => Expression),
      ),
      costCategories: Schema_optionalKey(ExpressionFilter),
      dimensions: Schema_optionalKey(ExpressionFilter),
      tags: Schema_optionalKey(ExpressionFilter),
    }).annotate({ identifier: "Expression" }),
  );

export type Expression = {
  readonly and?: ReadonlyArray<Expression>;
  readonly or?: ReadonlyArray<Expression>;
  readonly not?: Expression;
  readonly costCategories?: ExpressionFilter;
  readonly dimensions?: ExpressionFilter;
  readonly tags?: ExpressionFilter;
};

export const ListBillEstimatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(Schema_Array(BillEstimateSummary)),
    nextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListBillEstimatesResponse = {
  readonly items?: ReadonlyArray<BillEstimateSummary>;
  readonly nextToken?: NextPageToken;
};

export const ListBillScenariosResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(Schema_Array(BillScenarioSummary)),
    nextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListBillScenariosResponse = {
  readonly items?: ReadonlyArray<BillScenarioSummary>;
  readonly nextToken?: NextPageToken;
};

export const ListWorkloadEstimatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(WorkloadEstimateSummary)),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
);

export type ListWorkloadEstimatesResponse = {
  readonly items?: ReadonlyArray<WorkloadEstimateSummary>;
  readonly nextToken?: NextPageToken;
};

export const BillEstimateCommitmentSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      purchaseAgreementType: Schema_optionalKey(PurchaseAgreementType),
      offeringId: Schema_optionalKey(Uuid),
      usageAccountId: Schema_optionalKey(AccountId),
      region: Schema_optionalKey(Schema_String),
      termLength: Schema_optionalKey(Schema_String),
      paymentOption: Schema_optionalKey(Schema_String),
      upfrontPayment: Schema_optionalKey(CostAmount),
      monthlyPayment: Schema_optionalKey(CostAmount),
    }).annotate({ identifier: "BillEstimateCommitmentSummary" }),
);

export type BillEstimateCommitmentSummary = {
  readonly id?: ResourceId;
  readonly purchaseAgreementType?: PurchaseAgreementType;
  readonly offeringId?: Uuid;
  readonly usageAccountId?: AccountId;
  readonly region?: typeof Schema_String.Type;
  readonly termLength?: typeof Schema_String.Type;
  readonly paymentOption?: typeof Schema_String.Type;
  readonly upfrontPayment?: CostAmount;
  readonly monthlyPayment?: CostAmount;
};

export const BillEstimateLineItemSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceCode: ServiceCode,
      usageType: UsageType,
      operation: Operation,
      location: Schema_optionalKey(Schema_String),
      availabilityZone: Schema_optionalKey(AvailabilityZone),
      id: Schema_optionalKey(ResourceId),
      lineItemId: Schema_optionalKey(Schema_String),
      lineItemType: Schema_optionalKey(Schema_String),
      payerAccountId: Schema_optionalKey(AccountId),
      usageAccountId: Schema_optionalKey(AccountId),
      estimatedUsageQuantity: Schema_optionalKey(UsageQuantityResult),
      estimatedCost: Schema_optionalKey(CostAmount),
      historicalUsageQuantity: Schema_optionalKey(UsageQuantityResult),
      historicalCost: Schema_optionalKey(CostAmount),
      savingsPlanArns: Schema_optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "BillEstimateLineItemSummary" }),
);

export type BillEstimateLineItemSummary = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly location?: typeof Schema_String.Type;
  readonly availabilityZone?: AvailabilityZone;
  readonly id?: ResourceId;
  readonly lineItemId?: typeof Schema_String.Type;
  readonly lineItemType?: typeof Schema_String.Type;
  readonly payerAccountId?: AccountId;
  readonly usageAccountId?: AccountId;
  readonly estimatedUsageQuantity?: UsageQuantityResult;
  readonly estimatedCost?: CostAmount;
  readonly historicalUsageQuantity?: UsageQuantityResult;
  readonly historicalCost?: CostAmount;
  readonly savingsPlanArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CostDifference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    historicalCost: Schema_optionalKey(CostAmount),
    estimatedCost: Schema_optionalKey(CostAmount),
  }).annotate({ identifier: "CostDifference" }),
);

export type CostDifference = {
  readonly historicalCost?: CostAmount;
  readonly estimatedCost?: CostAmount;
};

export const BatchUpdateBillScenarioCommitmentModificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billScenarioId: ResourceId,
      commitmentModifications: Schema_Array(
        BatchUpdateBillScenarioCommitmentModificationEntry,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    }),
  );

export type BatchUpdateBillScenarioCommitmentModificationRequest = {
  readonly billScenarioId: ResourceId;
  readonly commitmentModifications: ReadonlyArray<BatchUpdateBillScenarioCommitmentModificationEntry>;
};

export const BatchUpdateWorkloadEstimateUsageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadEstimateId: ResourceId,
      usage: Schema_Array(BatchUpdateWorkloadEstimateUsageEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
  );

export type BatchUpdateWorkloadEstimateUsageRequest = {
  readonly workloadEstimateId: ResourceId;
  readonly usage: ReadonlyArray<BatchUpdateWorkloadEstimateUsageEntry>;
};

export const BatchUpdateBillScenarioUsageModificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billScenarioId: ResourceId,
      usageModifications: Schema_Array(
        BatchUpdateBillScenarioUsageModificationEntry,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    }),
  );

export type BatchUpdateBillScenarioUsageModificationRequest = {
  readonly billScenarioId: ResourceId;
  readonly usageModifications: ReadonlyArray<BatchUpdateBillScenarioUsageModificationEntry>;
};

export const BatchDeleteBillScenarioCommitmentModificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        Schema_Array(BatchDeleteBillScenarioCommitmentModificationError),
      ),
    }),
  );

export type BatchDeleteBillScenarioCommitmentModificationResponse = {
  readonly errors?: ReadonlyArray<BatchDeleteBillScenarioCommitmentModificationError>;
};

export const BatchDeleteBillScenarioUsageModificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        Schema_Array(BatchDeleteBillScenarioUsageModificationError),
      ),
    }),
  );

export type BatchDeleteBillScenarioUsageModificationResponse = {
  readonly errors?: ReadonlyArray<BatchDeleteBillScenarioUsageModificationError>;
};

export const BatchDeleteWorkloadEstimateUsageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        Schema_Array(BatchDeleteWorkloadEstimateUsageError),
      ),
    }),
  );

export type BatchDeleteWorkloadEstimateUsageResponse = {
  readonly errors?: ReadonlyArray<BatchDeleteWorkloadEstimateUsageError>;
};

export const CreateBillEstimateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billScenarioId: ResourceId,
    name: BillEstimateName,
    clientToken: Schema_optionalKey(ClientToken),
    tags: Schema_optionalKey(Tags),
  }),
);

export type CreateBillEstimateRequest = {
  readonly billScenarioId: ResourceId;
  readonly name: BillEstimateName;
  readonly clientToken?: ClientToken;
  readonly tags?: Tags;
};

export const CreateBillScenarioRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: BillScenarioName,
    clientToken: Schema_optionalKey(ClientToken),
    tags: Schema_optionalKey(Tags),
    groupSharingPreference: Schema_optionalKey(GroupSharingPreferenceEnum),
    costCategoryGroupSharingPreferenceArn: Schema_optionalKey(CostCategoryArn),
  }),
);

export type CreateBillScenarioRequest = {
  readonly name: BillScenarioName;
  readonly clientToken?: ClientToken;
  readonly tags?: Tags;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
};

export const CreateWorkloadEstimateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: WorkloadEstimateName,
      clientToken: Schema_optionalKey(ClientToken),
      rateType: Schema_optionalKey(WorkloadEstimateRateType),
      tags: Schema_optionalKey(Tags),
    }),
);

export type CreateWorkloadEstimateRequest = {
  readonly name: WorkloadEstimateName;
  readonly clientToken?: ClientToken;
  readonly rateType?: WorkloadEstimateRateType;
  readonly tags?: Tags;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(Tags),
    }),
);

export type ListTagsForResourceResponse = {
  readonly tags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly arn: Arn;
  readonly tags: Tags;
};

export const BillScenarioCommitmentModificationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          addReservedInstanceAction: AddReservedInstanceAction,
        }).annotate({ title: "addReservedInstanceAction" }),
        Schema_Struct({
          addSavingsPlanAction: AddSavingsPlanAction,
        }).annotate({ title: "addSavingsPlanAction" }),
        Schema_Struct({
          negateReservedInstanceAction: NegateReservedInstanceAction,
        }).annotate({ title: "negateReservedInstanceAction" }),
        Schema_Struct({
          negateSavingsPlanAction: NegateSavingsPlanAction,
        }).annotate({ title: "negateSavingsPlanAction" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "BillScenarioCommitmentModificationAction" }),
  );

export type BillScenarioCommitmentModificationAction =
  | {
      readonly addReservedInstanceAction: AddReservedInstanceAction;
    }
  | {
      readonly addSavingsPlanAction: AddSavingsPlanAction;
    }
  | {
      readonly negateReservedInstanceAction: NegateReservedInstanceAction;
    }
  | {
      readonly negateSavingsPlanAction: NegateSavingsPlanAction;
    };

export const ListBillEstimateInputUsageModificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billEstimateId: ResourceId,
      filters: Schema_optionalKey(Schema_Array(ListUsageFilter)),
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type ListBillEstimateInputUsageModificationsRequest = {
  readonly billEstimateId: ResourceId;
  readonly filters?: ReadonlyArray<ListUsageFilter>;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBillScenarioUsageModificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billScenarioId: ResourceId,
      filters: Schema_optionalKey(Schema_Array(ListUsageFilter)),
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type ListBillScenarioUsageModificationsRequest = {
  readonly billScenarioId: ResourceId;
  readonly filters?: ReadonlyArray<ListUsageFilter>;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListWorkloadEstimateUsageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadEstimateId: ResourceId,
      filters: Schema_optionalKey(Schema_Array(ListUsageFilter)),
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    }),
  );

export type ListWorkloadEstimateUsageRequest = {
  readonly workloadEstimateId: ResourceId;
  readonly filters?: ReadonlyArray<ListUsageFilter>;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBillEstimateLineItemsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billEstimateId: ResourceId,
      filters: Schema_optionalKey(
        Schema_Array(ListBillEstimateLineItemsFilter),
      ),
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type ListBillEstimateLineItemsRequest = {
  readonly billEstimateId: ResourceId;
  readonly filters?: ReadonlyArray<ListBillEstimateLineItemsFilter>;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBillEstimatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(Schema_Array(ListBillEstimatesFilter)),
    createdAtFilter: Schema_optionalKey(FilterTimestamp),
    expiresAtFilter: Schema_optionalKey(FilterTimestamp),
    nextToken: Schema_optionalKey(NextPageToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type ListBillEstimatesRequest = {
  readonly filters?: ReadonlyArray<ListBillEstimatesFilter>;
  readonly createdAtFilter?: FilterTimestamp;
  readonly expiresAtFilter?: FilterTimestamp;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBillScenariosRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(Schema_Array(ListBillScenariosFilter)),
    createdAtFilter: Schema_optionalKey(FilterTimestamp),
    expiresAtFilter: Schema_optionalKey(FilterTimestamp),
    nextToken: Schema_optionalKey(NextPageToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type ListBillScenariosRequest = {
  readonly filters?: ReadonlyArray<ListBillScenariosFilter>;
  readonly createdAtFilter?: FilterTimestamp;
  readonly expiresAtFilter?: FilterTimestamp;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListWorkloadEstimatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      createdAtFilter: Schema_optionalKey(FilterTimestamp),
      expiresAtFilter: Schema_optionalKey(FilterTimestamp),
      filters: Schema_optionalKey(Schema_Array(ListWorkloadEstimatesFilter)),
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
);

export type ListWorkloadEstimatesRequest = {
  readonly createdAtFilter?: FilterTimestamp;
  readonly expiresAtFilter?: FilterTimestamp;
  readonly filters?: ReadonlyArray<ListWorkloadEstimatesFilter>;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const HistoricalUsageEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceCode: ServiceCode,
    usageType: UsageType,
    operation: Operation,
    location: Schema_optionalKey(Schema_String),
    usageAccountId: AccountId,
    billInterval: BillInterval,
    filterExpression: Expression,
  }).annotate({ identifier: "HistoricalUsageEntity" }),
);

export type HistoricalUsageEntity = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly location?: typeof Schema_String.Type;
  readonly usageAccountId: AccountId;
  readonly billInterval: BillInterval;
  readonly filterExpression: Expression;
};

export const ListBillEstimateCommitmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(BillEstimateCommitmentSummary)),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListBillEstimateCommitmentsResponse = {
  readonly items?: ReadonlyArray<BillEstimateCommitmentSummary>;
  readonly nextToken?: NextPageToken;
};

export const ListBillEstimateLineItemsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(BillEstimateLineItemSummary)),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListBillEstimateLineItemsResponse = {
  readonly items?: ReadonlyArray<BillEstimateLineItemSummary>;
  readonly nextToken?: NextPageToken;
};

export const ServiceCostDifferenceMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CostDifference).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ServiceCostDifferenceMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ServiceCostDifferenceMap = Readonly<
  Record<typeof Schema_String.Type, CostDifference>
>;

export const BatchCreateBillScenarioCommitmentModificationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      key: Key,
      group: Schema_optionalKey(UsageGroup),
      usageAccountId: AccountId,
      commitmentAction: BillScenarioCommitmentModificationAction,
    }).annotate({
      identifier: "BatchCreateBillScenarioCommitmentModificationEntry",
    }),
  );

export type BatchCreateBillScenarioCommitmentModificationEntry = {
  readonly key: Key;
  readonly group?: UsageGroup;
  readonly usageAccountId: AccountId;
  readonly commitmentAction: BillScenarioCommitmentModificationAction;
};

export const BatchCreateBillScenarioCommitmentModificationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      key: Schema_optionalKey(Key),
      id: Schema_optionalKey(ResourceId),
      group: Schema_optionalKey(UsageGroup),
      usageAccountId: Schema_optionalKey(AccountId),
      commitmentAction: Schema_optionalKey(
        BillScenarioCommitmentModificationAction,
      ),
    }).annotate({
      identifier: "BatchCreateBillScenarioCommitmentModificationItem",
    }),
  );

export type BatchCreateBillScenarioCommitmentModificationItem = {
  readonly key?: Key;
  readonly id?: ResourceId;
  readonly group?: UsageGroup;
  readonly usageAccountId?: AccountId;
  readonly commitmentAction?: BillScenarioCommitmentModificationAction;
};

export const BillScenarioCommitmentModificationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      usageAccountId: Schema_optionalKey(AccountId),
      group: Schema_optionalKey(UsageGroup),
      commitmentAction: Schema_optionalKey(
        BillScenarioCommitmentModificationAction,
      ),
    }).annotate({ identifier: "BillScenarioCommitmentModificationItem" }),
  );

export type BillScenarioCommitmentModificationItem = {
  readonly id?: ResourceId;
  readonly usageAccountId?: AccountId;
  readonly group?: UsageGroup;
  readonly commitmentAction?: BillScenarioCommitmentModificationAction;
};

export const BillEstimateInputCommitmentModificationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ResourceId),
      group: Schema_optionalKey(UsageGroup),
      usageAccountId: Schema_optionalKey(AccountId),
      commitmentAction: Schema_optionalKey(
        BillScenarioCommitmentModificationAction,
      ),
    }).annotate({
      identifier: "BillEstimateInputCommitmentModificationSummary",
    }),
  );

export type BillEstimateInputCommitmentModificationSummary = {
  readonly id?: ResourceId;
  readonly group?: UsageGroup;
  readonly usageAccountId?: AccountId;
  readonly commitmentAction?: BillScenarioCommitmentModificationAction;
};

export const BatchCreateBillScenarioUsageModificationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceCode: ServiceCode,
      usageType: UsageType,
      operation: Operation,
      availabilityZone: Schema_optionalKey(AvailabilityZone),
      key: Key,
      group: Schema_optionalKey(UsageGroup),
      usageAccountId: AccountId,
      amounts: Schema_optionalKey(Schema_Array(UsageAmount)),
      historicalUsage: Schema_optionalKey(HistoricalUsageEntity),
    }).annotate({
      identifier: "BatchCreateBillScenarioUsageModificationEntry",
    }),
  );

export type BatchCreateBillScenarioUsageModificationEntry = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly availabilityZone?: AvailabilityZone;
  readonly key: Key;
  readonly group?: UsageGroup;
  readonly usageAccountId: AccountId;
  readonly amounts?: ReadonlyArray<UsageAmount>;
  readonly historicalUsage?: HistoricalUsageEntity;
};

export const BatchCreateBillScenarioUsageModificationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceCode: ServiceCode,
      usageType: UsageType,
      operation: Operation,
      location: Schema_optionalKey(Schema_String),
      availabilityZone: Schema_optionalKey(AvailabilityZone),
      id: Schema_optionalKey(ResourceId),
      group: Schema_optionalKey(UsageGroup),
      usageAccountId: Schema_optionalKey(AccountId),
      quantities: Schema_optionalKey(Schema_Array(UsageQuantity)),
      historicalUsage: Schema_optionalKey(HistoricalUsageEntity),
      key: Schema_optionalKey(Key),
    }).annotate({ identifier: "BatchCreateBillScenarioUsageModificationItem" }),
  );

export type BatchCreateBillScenarioUsageModificationItem = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly location?: typeof Schema_String.Type;
  readonly availabilityZone?: AvailabilityZone;
  readonly id?: ResourceId;
  readonly group?: UsageGroup;
  readonly usageAccountId?: AccountId;
  readonly quantities?: ReadonlyArray<UsageQuantity>;
  readonly historicalUsage?: HistoricalUsageEntity;
  readonly key?: Key;
};

export const BatchCreateWorkloadEstimateUsageEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceCode: ServiceCode,
      usageType: UsageType,
      operation: Operation,
      key: Key,
      group: Schema_optionalKey(UsageGroup),
      usageAccountId: AccountId,
      amount: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      historicalUsage: Schema_optionalKey(HistoricalUsageEntity),
    }).annotate({ identifier: "BatchCreateWorkloadEstimateUsageEntry" }),
  );

export type BatchCreateWorkloadEstimateUsageEntry = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly key: Key;
  readonly group?: UsageGroup;
  readonly usageAccountId: AccountId;
  readonly amount: typeof Schema_Number.Type;
  readonly historicalUsage?: HistoricalUsageEntity;
};

export const BatchCreateWorkloadEstimateUsageItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceCode: ServiceCode,
      usageType: UsageType,
      operation: Operation,
      location: Schema_optionalKey(Schema_String),
      id: Schema_optionalKey(ResourceId),
      usageAccountId: Schema_optionalKey(AccountId),
      group: Schema_optionalKey(UsageGroup),
      quantity: Schema_optionalKey(WorkloadEstimateUsageQuantity),
      cost: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      currency: Schema_optionalKey(CurrencyCode),
      status: Schema_optionalKey(WorkloadEstimateCostStatus),
      historicalUsage: Schema_optionalKey(HistoricalUsageEntity),
      key: Schema_optionalKey(Key),
    }).annotate({ identifier: "BatchCreateWorkloadEstimateUsageItem" }),
  );

export type BatchCreateWorkloadEstimateUsageItem = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly location?: typeof Schema_String.Type;
  readonly id?: ResourceId;
  readonly usageAccountId?: AccountId;
  readonly group?: UsageGroup;
  readonly quantity?: WorkloadEstimateUsageQuantity;
  readonly cost?: typeof Schema_Number.Type;
  readonly currency?: CurrencyCode;
  readonly status?: WorkloadEstimateCostStatus;
  readonly historicalUsage?: HistoricalUsageEntity;
  readonly key?: Key;
};

export const BillScenarioUsageModificationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceCode: ServiceCode,
      usageType: UsageType,
      operation: Operation,
      location: Schema_optionalKey(Schema_String),
      availabilityZone: Schema_optionalKey(AvailabilityZone),
      id: Schema_optionalKey(ResourceId),
      group: Schema_optionalKey(UsageGroup),
      usageAccountId: Schema_optionalKey(AccountId),
      quantities: Schema_optionalKey(Schema_Array(UsageQuantity)),
      historicalUsage: Schema_optionalKey(HistoricalUsageEntity),
    }).annotate({ identifier: "BillScenarioUsageModificationItem" }),
  );

export type BillScenarioUsageModificationItem = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly location?: typeof Schema_String.Type;
  readonly availabilityZone?: AvailabilityZone;
  readonly id?: ResourceId;
  readonly group?: UsageGroup;
  readonly usageAccountId?: AccountId;
  readonly quantities?: ReadonlyArray<UsageQuantity>;
  readonly historicalUsage?: HistoricalUsageEntity;
};

export const WorkloadEstimateUsageItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceCode: ServiceCode,
    usageType: UsageType,
    operation: Operation,
    location: Schema_optionalKey(Schema_String),
    id: Schema_optionalKey(ResourceId),
    usageAccountId: Schema_optionalKey(AccountId),
    group: Schema_optionalKey(UsageGroup),
    quantity: Schema_optionalKey(WorkloadEstimateUsageQuantity),
    cost: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currency: Schema_optionalKey(CurrencyCode),
    status: Schema_optionalKey(WorkloadEstimateCostStatus),
    historicalUsage: Schema_optionalKey(HistoricalUsageEntity),
  }).annotate({ identifier: "WorkloadEstimateUsageItem" }),
);

export type WorkloadEstimateUsageItem = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly location?: typeof Schema_String.Type;
  readonly id?: ResourceId;
  readonly usageAccountId?: AccountId;
  readonly group?: UsageGroup;
  readonly quantity?: WorkloadEstimateUsageQuantity;
  readonly cost?: typeof Schema_Number.Type;
  readonly currency?: CurrencyCode;
  readonly status?: WorkloadEstimateCostStatus;
  readonly historicalUsage?: HistoricalUsageEntity;
};

export const BillEstimateInputUsageModificationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceCode: ServiceCode,
      usageType: UsageType,
      operation: Operation,
      location: Schema_optionalKey(Schema_String),
      availabilityZone: Schema_optionalKey(AvailabilityZone),
      id: Schema_optionalKey(ResourceId),
      group: Schema_optionalKey(UsageGroup),
      usageAccountId: Schema_optionalKey(AccountId),
      quantities: Schema_optionalKey(Schema_Array(UsageQuantity)),
      historicalUsage: Schema_optionalKey(HistoricalUsageEntity),
    }).annotate({ identifier: "BillEstimateInputUsageModificationSummary" }),
  );

export type BillEstimateInputUsageModificationSummary = {
  readonly serviceCode: ServiceCode;
  readonly usageType: UsageType;
  readonly operation: Operation;
  readonly location?: typeof Schema_String.Type;
  readonly availabilityZone?: AvailabilityZone;
  readonly id?: ResourceId;
  readonly group?: UsageGroup;
  readonly usageAccountId?: AccountId;
  readonly quantities?: ReadonlyArray<UsageQuantity>;
  readonly historicalUsage?: HistoricalUsageEntity;
};

export const BillEstimateCostSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalCostDifference: Schema_optionalKey(CostDifference),
    serviceCostDifferences: Schema_optionalKey(ServiceCostDifferenceMap),
  }).annotate({ identifier: "BillEstimateCostSummary" }),
);

export type BillEstimateCostSummary = {
  readonly totalCostDifference?: CostDifference;
  readonly serviceCostDifferences?: ServiceCostDifferenceMap;
};

export const BatchCreateBillScenarioCommitmentModificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billScenarioId: ResourceId,
      commitmentModifications: Schema_Array(
        BatchCreateBillScenarioCommitmentModificationEntry,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
      clientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type BatchCreateBillScenarioCommitmentModificationRequest = {
  readonly billScenarioId: ResourceId;
  readonly commitmentModifications: ReadonlyArray<BatchCreateBillScenarioCommitmentModificationEntry>;
  readonly clientToken?: ClientToken;
};

export const BatchCreateBillScenarioCommitmentModificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BatchCreateBillScenarioCommitmentModificationItem),
      ),
      errors: Schema_optionalKey(
        Schema_Array(BatchCreateBillScenarioCommitmentModificationError),
      ),
    }),
  );

export type BatchCreateBillScenarioCommitmentModificationResponse = {
  readonly items?: ReadonlyArray<BatchCreateBillScenarioCommitmentModificationItem>;
  readonly errors?: ReadonlyArray<BatchCreateBillScenarioCommitmentModificationError>;
};

export const BatchUpdateBillScenarioCommitmentModificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BillScenarioCommitmentModificationItem),
      ),
      errors: Schema_optionalKey(
        Schema_Array(BatchUpdateBillScenarioCommitmentModificationError),
      ),
    }),
  );

export type BatchUpdateBillScenarioCommitmentModificationResponse = {
  readonly items?: ReadonlyArray<BillScenarioCommitmentModificationItem>;
  readonly errors?: ReadonlyArray<BatchUpdateBillScenarioCommitmentModificationError>;
};

export const ListBillScenarioCommitmentModificationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BillScenarioCommitmentModificationItem),
      ),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListBillScenarioCommitmentModificationsResponse = {
  readonly items?: ReadonlyArray<BillScenarioCommitmentModificationItem>;
  readonly nextToken?: NextPageToken;
};

export const ListBillEstimateInputCommitmentModificationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BillEstimateInputCommitmentModificationSummary),
      ),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListBillEstimateInputCommitmentModificationsResponse = {
  readonly items?: ReadonlyArray<BillEstimateInputCommitmentModificationSummary>;
  readonly nextToken?: NextPageToken;
};

export const BatchCreateBillScenarioUsageModificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billScenarioId: ResourceId,
      usageModifications: Schema_Array(
        BatchCreateBillScenarioUsageModificationEntry,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
      clientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type BatchCreateBillScenarioUsageModificationRequest = {
  readonly billScenarioId: ResourceId;
  readonly usageModifications: ReadonlyArray<BatchCreateBillScenarioUsageModificationEntry>;
  readonly clientToken?: ClientToken;
};

export const BatchCreateBillScenarioUsageModificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BatchCreateBillScenarioUsageModificationItem),
      ),
      errors: Schema_optionalKey(
        Schema_Array(BatchCreateBillScenarioUsageModificationError),
      ),
    }),
  );

export type BatchCreateBillScenarioUsageModificationResponse = {
  readonly items?: ReadonlyArray<BatchCreateBillScenarioUsageModificationItem>;
  readonly errors?: ReadonlyArray<BatchCreateBillScenarioUsageModificationError>;
};

export const BatchCreateWorkloadEstimateUsageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadEstimateId: ResourceId,
      usage: Schema_Array(BatchCreateWorkloadEstimateUsageEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
      clientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type BatchCreateWorkloadEstimateUsageRequest = {
  readonly workloadEstimateId: ResourceId;
  readonly usage: ReadonlyArray<BatchCreateWorkloadEstimateUsageEntry>;
  readonly clientToken?: ClientToken;
};

export const BatchCreateWorkloadEstimateUsageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BatchCreateWorkloadEstimateUsageItem),
      ),
      errors: Schema_optionalKey(
        Schema_Array(BatchCreateWorkloadEstimateUsageError),
      ),
    }),
  );

export type BatchCreateWorkloadEstimateUsageResponse = {
  readonly items?: ReadonlyArray<BatchCreateWorkloadEstimateUsageItem>;
  readonly errors?: ReadonlyArray<BatchCreateWorkloadEstimateUsageError>;
};

export const BatchUpdateBillScenarioUsageModificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BillScenarioUsageModificationItem),
      ),
      errors: Schema_optionalKey(
        Schema_Array(BatchUpdateBillScenarioUsageModificationError),
      ),
    }),
  );

export type BatchUpdateBillScenarioUsageModificationResponse = {
  readonly items?: ReadonlyArray<BillScenarioUsageModificationItem>;
  readonly errors?: ReadonlyArray<BatchUpdateBillScenarioUsageModificationError>;
};

export const ListBillScenarioUsageModificationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BillScenarioUsageModificationItem),
      ),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListBillScenarioUsageModificationsResponse = {
  readonly items?: ReadonlyArray<BillScenarioUsageModificationItem>;
  readonly nextToken?: NextPageToken;
};

export const BatchUpdateWorkloadEstimateUsageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(WorkloadEstimateUsageItem)),
      errors: Schema_optionalKey(
        Schema_Array(BatchUpdateWorkloadEstimateUsageError),
      ),
    }),
  );

export type BatchUpdateWorkloadEstimateUsageResponse = {
  readonly items?: ReadonlyArray<WorkloadEstimateUsageItem>;
  readonly errors?: ReadonlyArray<BatchUpdateWorkloadEstimateUsageError>;
};

export const ListWorkloadEstimateUsageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(WorkloadEstimateUsageItem)),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListWorkloadEstimateUsageResponse = {
  readonly items?: ReadonlyArray<WorkloadEstimateUsageItem>;
  readonly nextToken?: NextPageToken;
};

export const ListBillEstimateInputUsageModificationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        Schema_Array(BillEstimateInputUsageModificationSummary),
      ),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListBillEstimateInputUsageModificationsResponse = {
  readonly items?: ReadonlyArray<BillEstimateInputUsageModificationSummary>;
  readonly nextToken?: NextPageToken;
};

export const CreateBillEstimateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: ResourceId,
    name: Schema_optionalKey(BillEstimateName),
    status: Schema_optionalKey(BillEstimateStatus),
    failureMessage: Schema_optionalKey(Schema_String),
    billInterval: Schema_optionalKey(BillInterval),
    costSummary: Schema_optionalKey(BillEstimateCostSummary),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    groupSharingPreference: Schema_optionalKey(GroupSharingPreferenceEnum),
    costCategoryGroupSharingPreferenceArn: Schema_optionalKey(CostCategoryArn),
    costCategoryGroupSharingPreferenceEffectiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateBillEstimateResponse = {
  readonly id: ResourceId;
  readonly name?: BillEstimateName;
  readonly status?: BillEstimateStatus;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly billInterval?: BillInterval;
  readonly costSummary?: BillEstimateCostSummary;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
  readonly costCategoryGroupSharingPreferenceEffectiveDate?: typeof Schema_Number.Type;
};

export const GetBillEstimateResponse = CreateBillEstimateResponse;

export type GetBillEstimateResponse = {
  readonly id: ResourceId;
  readonly name?: BillEstimateName;
  readonly status?: BillEstimateStatus;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly billInterval?: BillInterval;
  readonly costSummary?: BillEstimateCostSummary;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
  readonly costCategoryGroupSharingPreferenceEffectiveDate?: typeof Schema_Number.Type;
};

export const UpdateBillEstimateResponse = CreateBillEstimateResponse;

export type UpdateBillEstimateResponse = {
  readonly id: ResourceId;
  readonly name?: BillEstimateName;
  readonly status?: BillEstimateStatus;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly billInterval?: BillInterval;
  readonly costSummary?: BillEstimateCostSummary;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly groupSharingPreference?: GroupSharingPreferenceEnum;
  readonly costCategoryGroupSharingPreferenceArn?: CostCategoryArn;
  readonly costCategoryGroupSharingPreferenceEffectiveDate?: typeof Schema_Number.Type;
};
