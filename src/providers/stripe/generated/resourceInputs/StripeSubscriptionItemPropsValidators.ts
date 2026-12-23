// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives =
  | ({ readonly usage_gte: number } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeSubscriptionItemPropsSchemaInputResourceInputProperties = {
  readonly trial_offer: string;
} & { readonly [x: string]: Schema.Json };
export type StripeSubscriptionItemPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeSubscriptionItemPropsSchemaInputResourceInputProperties_1 = {
  readonly [x: string]: string;
};
export type StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_1 =
  | "allow_incomplete"
  | "default_incomplete"
  | "error_if_incomplete"
  | "pending_if_incomplete";
export type StripeSubscriptionItemPropsSchemaInputResourceInputProperties_2 = {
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
export type StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_2 =
  | "always_invoice"
  | "create_prorations"
  | "none";
export type StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_3 =
  | globalThis.ReadonlyArray<string>
  | "";
export type StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_4 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "promotion-code";
  }>;

export const StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives =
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
  ]).annotate({
    description:
      "Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.",
  });
export const StripeSubscriptionItemPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      trial_offer: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "current_trial_param",
    description: "The trial offer to apply to this subscription item.",
  });
export const StripeSubscriptionItemPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeSubscriptionItemPropsSchemaInputResourceInputProperties_1 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals([
    "allow_incomplete",
    "default_incomplete",
    "error_if_incomplete",
    "pending_if_incomplete",
  ]).annotate({
    description:
      "Controls how Stripe handles payment when a subscription update requires payment and `collection_method=charge_automatically`.",
  });
export const StripeSubscriptionItemPropsSchemaInputResourceInputProperties_2 =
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
  ).annotate({
    title: "recurring_price_data",
    description:
      "Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.",
  });
export const StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Literals(["always_invoice", "create_prorations", "none"]).annotate({
    description:
      "Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item's `quantity` changes. The default value is `create_prorations`.",
  });
export const StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_3 =
  Schema.Union([
    Schema.Array(
      Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will override the [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates) on the Subscription. When updating, pass an empty string to remove previously-defined tax rates.",
  });
export const StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_4 =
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
