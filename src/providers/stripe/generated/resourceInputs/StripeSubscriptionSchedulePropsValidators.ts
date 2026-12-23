// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties =
  {
    readonly flexible?: {
      readonly proration_discounts?: "included" | "itemized";
    } & { readonly [x: string]: Schema.Json };
    readonly type: "classic" | "flexible";
  } & { readonly [x: string]: Schema.Json };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives =
  | "account"
  | "self";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_1 =
  | "automatic"
  | "phase_start";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_2 =
  | ({
      readonly amount_gte?: number;
      readonly reset_billing_cycle_anchor?: boolean;
    } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_3 =
  | "charge_automatically"
  | "send_invoice";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_4 =
  | string
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_5 =
  | globalThis.ReadonlyArray<
      { readonly name: string; readonly value: string } & {
        readonly [x: string]: Schema.Json;
      }
    >
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_6 =
  | string
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_7 =
  | string
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_8 =
  | "account"
  | "self";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_9 =
  | "cancel"
  | "none"
  | "release"
  | "renew";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_10 =
  | { readonly [x: string]: string }
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<
    {
      readonly key?: string;
      readonly pause?: {
        readonly pause_at: {
          readonly timestamp?: number;
          readonly type: "now" | "timestamp";
        } & { readonly [x: string]: Schema.Json };
        readonly settings?: {
          readonly bill_for?: {
            readonly outstanding_usage_through?: {
              readonly type?: "none" | "pause_at";
            } & { readonly [x: string]: Schema.Json };
            readonly unused_time_from?: {
              readonly type?: "item_current_period_start" | "none" | "pause_at";
            } & { readonly [x: string]: Schema.Json };
          } & { readonly [x: string]: Schema.Json };
          readonly invoicing_behavior?: "invoice" | "pending_invoice_item";
          readonly type?: "subscription";
        } & { readonly [x: string]: Schema.Json };
      } & { readonly [x: string]: Schema.Json };
      readonly resume?: {
        readonly resume_at: {
          readonly duration?: {
            readonly interval: "day" | "month" | "week" | "year";
            readonly interval_count?: number;
          } & { readonly [x: string]: Schema.Json };
          readonly timestamp?: number;
          readonly type: "duration" | "now" | "timestamp";
        } & { readonly [x: string]: Schema.Json };
        readonly settings?: {
          readonly billing_cycle_anchor?: "resume_at" | "unchanged";
          readonly payment_behavior?:
            | "resume_on_payment_attempt"
            | "resume_on_payment_success";
          readonly proration_behavior?:
            | "always_invoice"
            | "create_prorations"
            | "none";
        } & { readonly [x: string]: Schema.Json };
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_1 =
  { readonly [x: string]: string };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_2 =
  {
    readonly end: {
      readonly timestamp?: number;
      readonly type: "min_item_period_end" | "phase_end" | "timestamp";
    } & { readonly [x: string]: Schema.Json };
    readonly start: {
      readonly timestamp?: number;
      readonly type: "max_item_period_start" | "phase_start" | "timestamp";
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_3 =
  {
    readonly currency: string;
    readonly product: string;
    readonly tax_behavior?: "exclusive" | "inclusive" | "unspecified";
    readonly unit_amount?: number;
    readonly unit_amount_decimal?: string;
  } & { readonly [x: string]: Schema.Json };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_11 =
  | globalThis.ReadonlyArray<string>
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_12 =
  | "account"
  | "self";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_13 =
  | "automatic"
  | "phase_start";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_14 =
  | ({
      readonly amount_gte?: number;
      readonly reset_billing_cycle_anchor?: boolean;
    } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_15 =
  | "charge_automatically"
  | "send_invoice";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_16 =
  | globalThis.ReadonlyArray<string>
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_17 =
  | string
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_4 =
  {
    readonly interval: "day" | "month" | "week" | "year";
    readonly interval_count?: number;
  } & { readonly [x: string]: Schema.Json };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_18 =
  | globalThis.ReadonlyArray<
      { readonly name: string; readonly value: string } & {
        readonly [x: string]: Schema.Json;
      }
    >
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_19 =
  | string
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_20 =
  | string
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_21 =
  | "account"
  | "self";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_22 =
  | ({ readonly usage_gte: number } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_5 =
  { readonly [x: string]: string };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_6 =
  {
    readonly currency: string;
    readonly product: string;
    readonly recurring: {
      readonly interval: "day" | "month" | "week" | "year";
      readonly interval_count?: number;
    } & { readonly [x: string]: Schema.Json };
    readonly tax_behavior?: "exclusive" | "inclusive" | "unspecified";
    readonly unit_amount?: number;
    readonly unit_amount_decimal?: string;
  } & { readonly [x: string]: Schema.Json };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_23 =
  | globalThis.ReadonlyArray<string>
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_7 =
  { readonly [x: string]: string };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_24 =
  | "always_invoice"
  | "create_prorations"
  | "none";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_25 =
  | number
  | "now";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_26 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_9 =
  {
    readonly account?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_26;
    readonly type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_26;
  };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_8 =
  {
    readonly enabled: boolean;
    readonly liability?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_9;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_9;
  };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_27 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "payment-method";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_28 =
  | globalThis.ReadonlyArray<
      ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "tax-id";
      }>
    >
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_29 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_11 =
  {
    readonly account?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_29;
    readonly type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_8;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_29;
  };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_10 =
  {
    readonly account_tax_ids?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_28;
    readonly custom_fields?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_5;
    readonly days_until_due?: number;
    readonly description?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_6;
    readonly footer?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_7;
    readonly issuer?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_11;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_28
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_11;
  };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_30 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_32 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_31 =
  | ({
      readonly amount_percent?: number;
      readonly destination: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_32;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_32;
    })
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_33 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "coupon";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_34 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "promotion-code";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_3 =
  globalThis.ReadonlyArray<
    {
      readonly coupon?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_33;
      readonly discount?: string;
      readonly promotion_code?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_34;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_33
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_34;
    }
  >;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_35 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "price";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_2 =
  globalThis.ReadonlyArray<
    {
      readonly discountable?: boolean;
      readonly discounts?: StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_3;
      readonly metadata?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_1;
      readonly period?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_2;
      readonly price?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_35;
      readonly price_data?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_3;
      readonly quantity?: number;
      readonly tax_rates?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_11;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_3
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_35;
    }
  >;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_36 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_13 =
  {
    readonly account?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_36;
    readonly type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_12;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_36;
  };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_12 =
  {
    readonly enabled: boolean;
    readonly liability?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_13;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_13;
  };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_37 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "payment-method";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_39 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "coupon";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_40 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "promotion-code";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_38 =
  | globalThis.ReadonlyArray<
      {
        readonly coupon?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_39;
        readonly discount?: string;
        readonly promotion_code?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_40;
      } & {
        readonly [x: string]:
          | ResourceInputJson
          | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_39
          | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_40;
      }
    >
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_41 =
  | globalThis.ReadonlyArray<
      ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "tax-id";
      }>
    >
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_42 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_15 =
  {
    readonly account?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_42;
    readonly type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_21;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_42;
  };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_14 =
  {
    readonly account_tax_ids?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_41;
    readonly custom_fields?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_18;
    readonly days_until_due?: number;
    readonly description?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_19;
    readonly footer?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_20;
    readonly issuer?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_15;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_41
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_15;
  };
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_44 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "coupon";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_45 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "promotion-code";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_43 =
  | globalThis.ReadonlyArray<
      {
        readonly coupon?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_44;
        readonly discount?: string;
        readonly promotion_code?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_45;
      } & {
        readonly [x: string]:
          | ResourceInputJson
          | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_44
          | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_45;
      }
    >
  | "";
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_46 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "price";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_4 =
  globalThis.ReadonlyArray<
    {
      readonly billing_thresholds?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_22;
      readonly discounts?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_43;
      readonly metadata?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_5;
      readonly price?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_46;
      readonly price_data?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_6;
      readonly quantity?: number;
      readonly tax_rates?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_23;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_43
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_46;
    }
  >;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_47 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_48 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_16 =
  {
    readonly amount_percent?: number;
    readonly destination: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_48;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_48;
  };

export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      flexible: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            proration_discounts: Schema.optionalKey(
              Schema.Literals(["included", "itemized"]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "flexible_params" }),
      ),
      type: Schema.Literals(["classic", "flexible"]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "billing_mode",
    description:
      "Controls how prorations and invoices for subscriptions are calculated and orchestrated.",
  });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["account", "self"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals(["automatic", "phase_start"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_2 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        amount_gte: Schema.optionalKey(
          Schema.Int.check(
            Schema.isGreaterThanOrEqualTo(50).annotate({
              expected: "a value greater than or equal to 50",
            }),
          ).check(
            Schema.isLessThanOrEqualTo(99999999999999).annotate({
              expected: "a value less than or equal to 99999999999999",
            }),
          ),
        ),
        reset_billing_cycle_anchor: Schema.optionalKey(Schema.Boolean),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "billing_thresholds_param" }),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_3 =
  Schema.Literals(["charge_automatically", "send_invoice"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_4 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_5 =
  Schema.Union([
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isMaxCodePoints(40).annotate({
              expected: "a string with at most 40 code points",
            }),
          ),
          value: Schema.String.check(
            Schema.isMaxCodePoints(140).annotate({
              expected: "a string with at most 140 code points",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "custom_field_params" }),
    ).check(
      Schema.isMaxLength(4).annotate({
        expected: "a value with a length of at most 4",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_6 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_7 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_8 =
  Schema.Literals(["account", "self"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_9 =
  Schema.Literals(["cancel", "none", "release", "renew"]).annotate({
    description:
      "Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.",
  });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_10 =
  Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_1 =
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(40).annotate({
              expected: "a string with at most 40 code points",
            }),
          ),
        ),
        pause: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              pause_at: Schema.StructWithRest(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
                    Schema.Number.annotate({ format: "unix-time" })
                      .check(
                        Schema.isInt().annotate({ expected: "an integer" }),
                      )
                      .check(
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                  ),
                  type: Schema.Literals(["now", "timestamp"]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "pause_at_params" }),
              settings: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    bill_for: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          outstanding_usage_through: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.optionalKey(
                                  Schema.Literals(["none", "pause_at"]),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              title:
                                "pause_settings_bill_for_outstanding_usage_through_params",
                            }),
                          ),
                          unused_time_from: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.optionalKey(
                                  Schema.Literals([
                                    "item_current_period_start",
                                    "none",
                                    "pause_at",
                                  ]),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              title:
                                "pause_settings_bill_for_unused_time_from_params",
                            }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "pause_settings_bill_for_params" }),
                    ),
                    invoicing_behavior: Schema.optionalKey(
                      Schema.Literals(["invoice", "pending_invoice_item"]),
                    ),
                    type: Schema.optionalKey(Schema.Literal("subscription")),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "pause_settings_params" }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "pause_schedule_create_pause_params" }),
        ),
        resume: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              resume_at: Schema.StructWithRest(
                Schema.Struct({
                  duration: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        interval: Schema.Literals([
                          "day",
                          "month",
                          "week",
                          "year",
                        ]),
                        interval_count: Schema.optionalKey(
                          Schema.Int.check(
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "resume_at_duration_params" }),
                  ),
                  timestamp: Schema.optionalKey(
                    Schema.Number.annotate({ format: "unix-time" })
                      .check(
                        Schema.isInt().annotate({ expected: "an integer" }),
                      )
                      .check(
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                  ),
                  type: Schema.Literals(["duration", "now", "timestamp"]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "resume_at_params" }),
              settings: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    billing_cycle_anchor: Schema.optionalKey(
                      Schema.Literals(["resume_at", "unchanged"]),
                    ),
                    payment_behavior: Schema.optionalKey(
                      Schema.Literals([
                        "resume_on_payment_attempt",
                        "resume_on_payment_success",
                      ]),
                    ),
                    proration_behavior: Schema.optionalKey(
                      Schema.Literals([
                        "always_invoice",
                        "create_prorations",
                        "none",
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "resume_settings_params" }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "pause_schedule_create_resume_params" }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "pause_schedules_create_params" }),
  )
    .annotate({
      description:
        "Configures the subscription's pause behavior and, optionally, its resume behavior. Only one entry is supported.",
    })
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    );
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_1 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  );
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      end: Schema.StructWithRest(
        Schema.Struct({
          timestamp: Schema.optionalKey(
            Schema.Number.annotate({ format: "unix-time" })
              .check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
          ),
          type: Schema.Literals([
            "min_item_period_end",
            "phase_end",
            "timestamp",
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "invoice_item_period_end" }),
      start: Schema.StructWithRest(
        Schema.Struct({
          timestamp: Schema.optionalKey(
            Schema.Number.annotate({ format: "unix-time" })
              .check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
          ),
          type: Schema.Literals([
            "max_item_period_start",
            "phase_start",
            "timestamp",
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "invoice_item_period_start" }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "invoice_item_period" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_3 =
  Schema.StructWithRest(
    Schema.Struct({
      currency: Schema.String.annotate({ format: "currency" }),
      product: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      tax_behavior: Schema.optionalKey(
        Schema.Literals(["exclusive", "inclusive", "unspecified"]),
      ),
      unit_amount: Schema.optionalKey(
        Schema.Int.check(
          Schema.isLessThanOrEqualTo(99999999999999).annotate({
            expected: "a value less than or equal to 99999999999999",
          }),
        ),
      ),
      unit_amount_decimal: Schema.optionalKey(
        Schema.String.annotate({ format: "decimal" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "one_time_price_data_with_negative_amounts" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_11 =
  Schema.Union([
    Schema.Array(
      Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_12 =
  Schema.Literals(["account", "self"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_13 =
  Schema.Literals(["automatic", "phase_start"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_14 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        amount_gte: Schema.optionalKey(
          Schema.Int.check(
            Schema.isGreaterThanOrEqualTo(50).annotate({
              expected: "a value greater than or equal to 50",
            }),
          ).check(
            Schema.isLessThanOrEqualTo(99999999999999).annotate({
              expected: "a value less than or equal to 99999999999999",
            }),
          ),
        ),
        reset_billing_cycle_anchor: Schema.optionalKey(Schema.Boolean),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "billing_thresholds_param" }),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_15 =
  Schema.Literals(["charge_automatically", "send_invoice"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_16 =
  Schema.Union([
    Schema.Array(
      Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_17 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_4 =
  Schema.StructWithRest(
    Schema.Struct({
      interval: Schema.Literals(["day", "month", "week", "year"]),
      interval_count: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "duration_params" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_18 =
  Schema.Union([
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isMaxCodePoints(40).annotate({
              expected: "a string with at most 40 code points",
            }),
          ),
          value: Schema.String.check(
            Schema.isMaxCodePoints(140).annotate({
              expected: "a string with at most 140 code points",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "custom_field_params" }),
    ).check(
      Schema.isMaxLength(4).annotate({
        expected: "a value with a length of at most 4",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_19 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_20 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_21 =
  Schema.Literals(["account", "self"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_22 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        usage_gte: Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "item_billing_thresholds_param" }),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_5 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  );
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_6 =
  Schema.StructWithRest(
    Schema.Struct({
      currency: Schema.String.annotate({ format: "currency" }),
      product: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      recurring: Schema.StructWithRest(
        Schema.Struct({
          interval: Schema.Literals(["day", "month", "week", "year"]),
          interval_count: Schema.optionalKey(
            Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "recurring_adhoc" }),
      tax_behavior: Schema.optionalKey(
        Schema.Literals(["exclusive", "inclusive", "unspecified"]),
      ),
      unit_amount: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(99999999999999).annotate({
            expected: "a value less than or equal to 99999999999999",
          }),
        ),
      ),
      unit_amount_decimal: Schema.optionalKey(
        Schema.String.annotate({ format: "decimal" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "recurring_price_data" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_23 =
  Schema.Union([
    Schema.Array(
      Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_7 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  );
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_24 =
  Schema.Literals(["always_invoice", "create_prorations", "none"]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_25 =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal("now"),
  ]).annotate({
    description:
      "When the subscription schedule starts. We recommend using `now` so that it starts the subscription immediately, and to avoid unexpected behavior due to request delays or clock skew resulting in a slightly backdated or postdated start. You can also use a Unix timestamp to backdate the subscription so that it starts on a past date, or set a future date for the subscription to start on.",
  });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_26 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_9 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_26,
      ),
      type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_26,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_8 =
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean,
      liability: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_9,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_9,
        ]),
      ),
    ],
  ).annotate({ title: "automatic_tax_config" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_27 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("payment-method"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PaymentMethodId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_28 =
  Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("tax-id"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TaxIdId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ).check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_29 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_11 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_29,
      ),
      type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_8,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_29,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_10 =
  Schema.StructWithRest(
    Schema.Struct({
      account_tax_ids: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_28,
      ),
      custom_fields: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_5,
      ),
      days_until_due: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(1826).annotate({
            expected: "a value less than or equal to 1826",
          }),
        ),
      ),
      description: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_6,
      ),
      footer: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_7,
      ),
      issuer: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_11,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_28,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_11,
        ]),
      ),
    ],
  ).annotate({ title: "subscription_schedule_default_settings_param" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_30 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_32 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_31 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        amount_percent: Schema.optionalKey(
          Schema.Finite.check(
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ).check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        destination:
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_32,
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_32,
          ]),
        ),
      ],
    ).annotate({ title: "transfer_data_specs" }),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_33 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("coupon"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["CouponId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_34 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("promotion-code"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PromotionCodeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_3 =
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        coupon: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_33,
        ),
        discount: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
        promotion_code: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_34,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_33,
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_34,
          ]),
        ),
      ],
    ).annotate({ title: "discounts_data_param" }),
  ).check(
    Schema.isMaxLength(20).annotate({
      expected: "a value with a length of at most 20",
    }),
  );
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_35 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("price"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PriceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_2 =
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        discountable: Schema.optionalKey(Schema.Boolean),
        discounts: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_3,
        ),
        metadata: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_1,
        ),
        period: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_2,
        ),
        price: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_35,
        ),
        price_data: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_3,
        ),
        quantity: Schema.optionalKey(
          Schema.Int.check(
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        tax_rates: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_11,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_3,
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_35,
          ]),
        ),
      ],
    ).annotate({ title: "add_invoice_item_entry" }),
  ).check(
    Schema.isMaxLength(20).annotate({
      expected: "a value with a length of at most 20",
    }),
  );
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_36 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_13 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_36,
      ),
      type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_12,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_36,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_12 =
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean,
      liability: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_13,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_13,
        ]),
      ),
    ],
  ).annotate({ title: "automatic_tax_config" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_37 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("payment-method"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PaymentMethodId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_39 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("coupon"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["CouponId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_40 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("promotion-code"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PromotionCodeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_38 =
  Schema.Union([
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          coupon: Schema.optionalKey(
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_39,
          ),
          discount: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          promotion_code: Schema.optionalKey(
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_40,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_39,
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_40,
            ]),
          ),
        ],
      ).annotate({ title: "schedule_discounts_data_param" }),
    ).check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_41 =
  Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("tax-id"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TaxIdId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ).check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_42 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_15 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_42,
      ),
      type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_21,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_42,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_14 =
  Schema.StructWithRest(
    Schema.Struct({
      account_tax_ids: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_41,
      ),
      custom_fields: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_18,
      ),
      days_until_due: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(1826).annotate({
            expected: "a value less than or equal to 1826",
          }),
        ),
      ),
      description: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_19,
      ),
      footer: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_20,
      ),
      issuer: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_15,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_41,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_15,
        ]),
      ),
    ],
  ).annotate({ title: "schedule_phase_invoice_settings" });
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_44 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("coupon"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["CouponId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_45 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("promotion-code"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PromotionCodeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_43 =
  Schema.Union([
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          coupon: Schema.optionalKey(
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_44,
          ),
          discount: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          promotion_code: Schema.optionalKey(
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_45,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_44,
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_45,
            ]),
          ),
        ],
      ).annotate({ title: "schedule_discounts_data_param" }),
    ).check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_46 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("price"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PriceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_4 =
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        billing_thresholds: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_22,
        ),
        discounts: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_43,
        ),
        metadata: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_5,
        ),
        price: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_46,
        ),
        price_data: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_6,
        ),
        quantity: Schema.optionalKey(
          Schema.Int.check(
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        tax_rates: Schema.optionalKey(
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_23,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_43,
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_46,
          ]),
        ),
      ],
    ).annotate({ title: "configuration_item_params" }),
  );
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_47 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_48 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_16 =
  Schema.StructWithRest(
    Schema.Struct({
      amount_percent: Schema.optionalKey(
        Schema.Finite.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      destination:
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_48,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_48,
        ]),
      ),
    ],
  ).annotate({ title: "transfer_data_specs" });
