// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxProperties as Schema_isMaxProperties,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const GenerateDataSetResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSetRequestId: Schema_optionalKey(Schema_String),
  }),
);

export type GenerateDataSetResult = typeof GenerateDataSetResult.Type;

export const MarketplaceCommerceAnalyticsException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
  );

export type MarketplaceCommerceAnalyticsException =
  typeof MarketplaceCommerceAnalyticsException.Type;

export const StartSupportDataExportResult = GenerateDataSetResult;

export type StartSupportDataExportResult =
  typeof StartSupportDataExportResult.Type;

export const DataSetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("customer_subscriber_hourly_monthly_subscriptions"),
    Schema_Literal("customer_subscriber_annual_subscriptions"),
    Schema_Literal("daily_business_usage_by_instance_type"),
    Schema_Literal("daily_business_fees"),
    Schema_Literal("daily_business_free_trial_conversions"),
    Schema_Literal("daily_business_new_instances"),
    Schema_Literal("daily_business_new_product_subscribers"),
    Schema_Literal("daily_business_canceled_product_subscribers"),
    Schema_Literal("monthly_revenue_billing_and_revenue_data"),
    Schema_Literal("monthly_revenue_annual_subscriptions"),
    Schema_Literal("monthly_revenue_field_demonstration_usage"),
    Schema_Literal("monthly_revenue_flexible_payment_schedule"),
    Schema_Literal("disbursed_amount_by_product"),
    Schema_Literal("disbursed_amount_by_product_with_uncollected_funds"),
    Schema_Literal("disbursed_amount_by_instance_hours"),
    Schema_Literal("disbursed_amount_by_customer_geo"),
    Schema_Literal("disbursed_amount_by_age_of_uncollected_funds"),
    Schema_Literal("disbursed_amount_by_age_of_disbursed_funds"),
    Schema_Literal("disbursed_amount_by_age_of_past_due_funds"),
    Schema_Literal("disbursed_amount_by_uncollected_funds_breakdown"),
    Schema_Literal("customer_profile_by_industry"),
    Schema_Literal("customer_profile_by_revenue"),
    Schema_Literal("customer_profile_by_geography"),
    Schema_Literal("sales_compensation_billed_revenue"),
    Schema_Literal("us_sales_and_use_tax_records"),
  ]).annotate({ identifier: "DataSetType" }),
);

export type DataSetType = typeof DataSetType.Type;

export const RoleNameArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "RoleNameArn" }),
  ),
);

export type RoleNameArn = typeof RoleNameArn.Type;

export const DestinationS3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63).annotate({
      identifier: "DestinationS3BucketName",
    }),
  ),
);

export type DestinationS3BucketName = typeof DestinationS3BucketName.Type;

export const SnsTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "SnsTopicArn" }),
  ),
);

export type SnsTopicArn = typeof SnsTopicArn.Type;

export const SupportDataSetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("customer_support_contacts_data"),
    Schema_Literal("test_customer_support_contacts_data"),
  ]).annotate({ identifier: "SupportDataSetType" }),
);

export type SupportDataSetType = typeof SupportDataSetType.Type;

export const OptionalValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "OptionalValue" }),
  ),
);

export type OptionalValue = typeof OptionalValue.Type;

export const CustomerDefinedValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, OptionalValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ).annotate({
      identifier: "CustomerDefinedValues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomerDefinedValues = typeof CustomerDefinedValues.Type;

export const GenerateDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSetType: DataSetType,
    dataSetPublicationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    roleNameArn: RoleNameArn,
    destinationS3BucketName: DestinationS3BucketName,
    destinationS3Prefix: Schema_optionalKey(Schema_String),
    snsTopicArn: SnsTopicArn,
    customerDefinedValues: Schema_optionalKey(CustomerDefinedValues),
  }),
);

export type GenerateDataSetRequest = typeof GenerateDataSetRequest.Type;

export const StartSupportDataExportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataSetType: SupportDataSetType,
      fromDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      roleNameArn: RoleNameArn,
      destinationS3BucketName: DestinationS3BucketName,
      destinationS3Prefix: Schema_optionalKey(Schema_String),
      snsTopicArn: SnsTopicArn,
      customerDefinedValues: Schema_optionalKey(CustomerDefinedValues),
    }),
);

export type StartSupportDataExportRequest =
  typeof StartSupportDataExportRequest.Type;
